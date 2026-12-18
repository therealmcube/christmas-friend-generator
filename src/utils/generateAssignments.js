export const FESTIVE_AVATARS = [
  '🎅',
  '🎄',
  '🎁',
  '⭐',
  '🦌',
  '❄️',
  '🔔',
  '🕯️',
  '🍪',
  '🧦',
  '☃️',
  '🎀',
  '🤶',
  '✨',
];

const SAFE_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/**
 * Trim surrounding spaces and collapse repeated internal whitespace.
 */
export function normalizeName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/\s+/g, ' ');
}

/**
 * Generate a normalized key for case-insensitive duplicate checks.
 */
export function nameKey(name) {
  return normalizeName(name).toLocaleLowerCase();
}

/**
 * Check whether candidate already exists in a list of participants (objects or strings).
 */
export function isDuplicateName(participants, candidate) {
  const key = nameKey(candidate);
  if (!key) return false;
  return participants.some((entry) => {
    const existing = typeof entry === 'string' ? entry : entry.name;
    return nameKey(existing) === key;
  });
}

/**
 * Deterministic festive avatar selection based on index and name hash.
 */
export function getAvatarForName(name, index = 0) {
  const clean = normalizeName(name);
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return FESTIVE_AVATARS[(index + hash) % FESTIVE_AVATARS.length];
}

/**
 * Create a clean participant record with a unique ID and festive avatar.
 */
export function createParticipant(rawName, index = 0) {
  const name = normalizeName(rawName);
  const id =
    typeof globalThis.crypto?.randomUUID === 'function'
      ? globalThis.crypto.randomUUID()
      : `p-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  return {
    id,
    name,
    avatar: getAvatarForName(name, index),
  };
}

/**
 * Cryptographically strong unbiased random integer in [0, max).
 */
export function secureRandomInt(max) {
  if (!Number.isInteger(max) || max <= 0) {
    throw new Error('max must be a positive integer.');
  }
  const cryptoObj = globalThis.crypto;
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    const array = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let value;
    do {
      cryptoObj.getRandomValues(array);
      value = array[0];
    } while (value >= limit);
    return value % max;
  }
  return Math.floor(Math.random() * max);
}

/**
 * Normalize secret codes for forgiving comparison (uppercase, alphanumeric only).
 */
export function normalizeSecretCode(raw) {
  if (typeof raw !== 'string') return '';
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Generate a readable 6-character secret code formatted as XXX-XXX.
 * Over 887 million combinations using an unambiguous alphabet (no 0/O/1/I/L).
 */
export function generateSecretCode(length = 6) {
  let chars = '';
  for (let i = 0; i < length; i++) {
    chars += SAFE_CODE_ALPHABET[secureRandomInt(SAFE_CODE_ALPHABET.length)];
  }
  if (chars.length === 6) {
    return `${chars.slice(0, 3)}-${chars.slice(3)}`;
  }
  return chars;
}

/**
 * Generate a readable Organizer PIN formatted as XXX-XXX.
 */
export function generateOrganizerPin() {
  return generateSecretCode(6);
}

/**
 * Generate unique secret codes for every participant.
 */
export function generateParticipantCodes(participants) {
  const used = new Set();
  const codesById = {};
  for (const participant of participants) {
    let code;
    do {
      code = generateSecretCode(6);
    } while (used.has(normalizeSecretCode(code)));
    used.add(normalizeSecretCode(code));
    codesById[participant.id] = code;
  }
  return codesById;
}

/**
 * Validate participant array before shuffling.
 */
function extractEntryKey(entry) {
  if (typeof entry === 'string') return nameKey(entry);
  if (entry && typeof entry === 'object') {
    return entry.id ?? nameKey(entry.name);
  }
  return String(entry);
}

/**
 * Core randomized one-to-one Christmas Friend assignment algorithm.
 * Uses Fisher-Yates shuffle followed by circular assignment so that:
 * - Nobody is assigned themselves
 * - Every participant gives to exactly one friend
 * - Every participant receives from exactly one friend
 * - Works for any group size >= 2
 */
export function generateChristmasFriends(participants) {
  if (!Array.isArray(participants) || participants.length < 2) {
    throw new Error('At least two participants are required.');
  }

  const seenKeys = new Set();
  for (const entry of participants) {
    const k = extractEntryKey(entry);
    if (!k) {
      throw new Error('Participant names cannot be empty.');
    }
    if (seenKeys.has(k)) {
      throw new Error('Duplicate participants are not allowed.');
    }
    seenKeys.add(k);
  }

  const shuffled = [...participants];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const assignments = [];
  for (let i = 0; i < shuffled.length; i++) {
    assignments.push({
      giver: shuffled[i],
      receiver: shuffled[(i + 1) % shuffled.length],
    });
  }

  const verification = verifyAssignments(participants, assignments);
  if (!verification.valid) {
    throw new Error(`Assignment verification failed: ${verification.errors.join('; ')}`);
  }

  return assignments;
}

/**
 * Verify all Christmas Friend assignment invariants.
 */
export function verifyAssignments(participants, assignments) {
  const errors = [];

  if (!Array.isArray(participants) || !Array.isArray(assignments)) {
    return { valid: false, errors: ['Participants and assignments must be arrays.'] };
  }

  if (participants.length < 2) {
    errors.push('At least two participants are required.');
  }

  if (assignments.length !== participants.length) {
    errors.push(`Expected ${participants.length} assignments, got ${assignments.length}.`);
  }

  const participantKeys = new Set(participants.map(extractEntryKey));
  const giverCounts = new Map();
  const receiverCounts = new Map();

  for (const pair of assignments) {
    if (!pair || !('giver' in pair) || !('receiver' in pair)) {
      errors.push('Malformed assignment pair.');
      continue;
    }

    const gKey = extractEntryKey(pair.giver);
    const rKey = extractEntryKey(pair.receiver);

    if (gKey === rKey) {
      errors.push(`Self-assignment detected for ${typeof pair.giver === 'string' ? pair.giver : pair.giver.name}.`);
    }

    if (!participantKeys.has(gKey)) {
      errors.push(`Unknown giver: ${gKey}`);
    }

    if (!participantKeys.has(rKey)) {
      errors.push(`Unknown receiver: ${rKey}`);
    }

    giverCounts.set(gKey, (giverCounts.get(gKey) || 0) + 1);
    receiverCounts.set(rKey, (receiverCounts.get(rKey) || 0) + 1);
  }

  for (const key of participantKeys) {
    if (giverCounts.get(key) !== 1) {
      errors.push(`Participant ${key} gives ${giverCounts.get(key) || 0} times (expected 1).`);
    }
    if (receiverCounts.get(key) !== 1) {
      errors.push(`Participant ${key} receives ${receiverCounts.get(key) || 0} times (expected 1).`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Format a single assignment for clipboard copying.
 */
export function formatAssignmentText(giverName, receiverName) {
  return `🎄 Christmas Friend Assignment\n${giverName} → ${receiverName}\nSpread some Christmas happiness! 🎁`;
}

/**
 * Format the complete assignment list for clipboard or .txt download.
 */
export function formatAllAssignmentsText(assignments, generatedAt = new Date().toISOString()) {
  const formattedDate = new Date(generatedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const lines = [
    '========================================',
    '  CHRISTMAS FRIEND GENERATOR 🎄',
    '========================================',
    `Generated: ${formattedDate}`,
    `Total Participants: ${assignments.length}`,
    '----------------------------------------',
    '',
    ...assignments.map((pair, idx) => {
      const giver = typeof pair.giver === 'string' ? pair.giver : pair.giver.name;
      const receiver = typeof pair.receiver === 'string' ? pair.receiver : pair.receiver.name;
      return `${idx + 1}. ${giver}  →  ${receiver}`;
    }),
    '',
    '----------------------------------------',
    'May your Christmas be filled with',
    'friendship, joy, and unforgettable memories!',
    '========================================',
  ];

  return lines.join('\n');
}

/**
 * Format secret codes handout sheet (without spoiling assignments).
 */
export function formatCodesSheetText(participants, codesById, organizerPin, generatedAt = new Date().toISOString()) {
  const formattedDate = new Date(generatedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const lines = [
    '========================================',
    '  CHRISTMAS FRIEND SECRET CODES 🎄',
    '========================================',
    `Created: ${formattedDate}`,
    `Organizer PIN: ${organizerPin}`,
    '(Keep the Organizer PIN private!)',
    '----------------------------------------',
    'Share each friend ONLY their own code:',
    '',
    ...participants.map((p) => `• ${p.name}:  ${codesById[p.id]}`),
    '',
    '----------------------------------------',
    'Note: Secret codes unlock assignments',
    'encrypted inside the browser where this',
    'circle was created.',
    '========================================',
  ];

  return lines.join('\n');
}

/**
 * Trigger a client-side text file download.
 */
export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
