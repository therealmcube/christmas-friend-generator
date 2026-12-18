import { normalizeSecretCode } from './generateAssignments.js';

const STORAGE_KEY_CIRCLE = 'cfg_circle_v2';
const STORAGE_KEY_DRAFT = 'cfg_draft_participants_v2';
const PBKDF2_ITERATIONS = 100000;

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function getSubtleCrypto() {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Secure Web Crypto API is unavailable in this browser context.');
  }
  return globalThis.crypto.subtle;
}

async function deriveAesKey(secret, saltBytes) {
  const subtle = getSubtleCrypto();
  const normalized = normalizeSecretCode(secret);
  if (!normalized) {
    throw new Error('Secret code cannot be empty.');
  }

  const baseKey = await subtle.importKey(
    'raw',
    encoder.encode(normalized),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypt any JSON-serializable payload with AES-GCM + PBKDF2 derived from secret code.
 */
export async function encryptPayload(payload, secret) {
  const subtle = getSubtleCrypto();
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(secret, salt);

  const plaintext = encoder.encode(JSON.stringify(payload));
  const cipherBuffer = await subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);

  return {
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(cipherBuffer)),
  };
}

/**
 * Decrypt an AES-GCM envelope using the supplied secret code.
 * Throws a clear error if the code is incorrect or tampered with.
 */
export async function decryptPayload(envelope, secret) {
  const subtle = getSubtleCrypto();
  if (!envelope?.salt || !envelope?.iv || !envelope?.ciphertext) {
    throw new Error('Encrypted assignment data is missing or corrupted.');
  }

  const salt = base64ToBytes(envelope.salt);
  const iv = base64ToBytes(envelope.iv);
  const ciphertext = base64ToBytes(envelope.ciphertext);
  const key = await deriveAesKey(secret, salt);

  try {
    const plainBuffer = await subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    return JSON.parse(decoder.decode(plainBuffer));
  } catch {
    throw new Error('That secret code does not match. Please double-check and try again.');
  }
}

/**
 * Build an encrypted circle object safe to persist in localStorage.
 * In private mode, NO plaintext assignments or secret codes are stored on disk or kept in React state.
 */
export async function createEncryptedCircle({
  participants,
  assignments,
  codesById,
  organizerPin,
  privacyMode = true,
}) {
  const createdAt = new Date().toISOString();

  if (!privacyMode) {
    return {
      version: 2,
      privacyMode: false,
      createdAt,
      participants,
      openAssignments: assignments,
      envelopesById: {},
      organizerEnvelope: null,
      revealedIds: [],
    };
  }

  const envelopesById = {};
  for (const pair of assignments) {
    const code = codesById[pair.giver.id];
    envelopesById[pair.giver.id] = await encryptPayload(
      { giver: pair.giver, receiver: pair.receiver },
      code
    );
  }

  const organizerEnvelope = await encryptPayload(
    { assignments, codesById },
    organizerPin
  );

  return {
    version: 2,
    privacyMode: true,
    createdAt,
    participants,
    openAssignments: null,
    envelopesById,
    organizerEnvelope,
    revealedIds: [],
  };
}

/**
 * Verify a participant's secret code by decrypting only their own assignment envelope.
 */
export async function verifyAndUnlockParticipant(circleData, participantId, enteredCode) {
  if (!circleData?.privacyMode) {
    const match = circleData?.openAssignments?.find((p) => p.giver.id === participantId);
    if (!match) throw new Error('Assignment not found.');
    return match;
  }

  const envelope = circleData.envelopesById?.[participantId];
  if (!envelope) {
    throw new Error('No encrypted assignment found for this participant.');
  }

  return decryptPayload(envelope, enteredCode);
}

/**
 * Verify the Organizer PIN by decrypting the full organizer bundle.
 */
export async function verifyAndUnlockOrganizer(circleData, enteredPin) {
  if (!circleData?.privacyMode) {
    return { assignments: circleData?.openAssignments || [], codesById: {} };
  }

  if (!circleData.organizerEnvelope) {
    throw new Error('Organizer vault is unavailable.');
  }

  try {
    return await decryptPayload(circleData.organizerEnvelope, enteredPin);
  } catch {
    throw new Error('Incorrect Organizer PIN. Please try again.');
  }
}

export function saveCircleData(circleData) {
  try {
    localStorage.setItem(STORAGE_KEY_CIRCLE, JSON.stringify(circleData));
  } catch {
    // Ignore storage quota / private mode failures gracefully
  }
}

export function loadCircleData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CIRCLE);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== 2 || !Array.isArray(parsed.participants)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearCircleData() {
  try {
    localStorage.removeItem(STORAGE_KEY_CIRCLE);
  } catch {
    // ignore
  }
}

export function saveDraftParticipants(participants) {
  try {
    localStorage.setItem(STORAGE_KEY_DRAFT, JSON.stringify(participants));
  } catch {
    // ignore
  }
}

export function loadDraftParticipants() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DRAFT);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function clearDraftParticipants() {
  try {
    localStorage.removeItem(STORAGE_KEY_DRAFT);
  } catch {
    // ignore
  }
}
