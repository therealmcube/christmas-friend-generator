import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

const SESSION_STORAGE_KEY = 'cfg_cloud_session_v1';

export function getSavedSessionToken() {
  try {
    return localStorage.getItem(SESSION_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveSessionToken(token) {
  try {
    if (token) {
      localStorage.setItem(SESSION_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function clearSessionToken() {
  saveSessionToken('');
}

async function callRpc(fnName, params = {}) {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local.'
    );
  }

  const { data, error } = await supabase.rpc(fnName, params);
  if (error) {
    throw new Error(error.message || 'Could not reach the Christmas Friend server.');
  }

  if (!data || data.ok === false) {
    const err = new Error(data?.error || 'Request failed.');
    err.expired = Boolean(data?.expired);
    throw err;
  }

  return data;
}

export async function listClasses() {
  const data = await callRpc('cfg_list_classes');
  return data.classes || [];
}

export async function createClass(className, organizerPin) {
  const data = await callRpc('cfg_create_class', {
    p_class_name: className,
    p_organizer_pin: organizerPin,
  });
  saveSessionToken(data.sessionToken);
  return data;
}

export async function organizerLogin(className, organizerPin) {
  const data = await callRpc('cfg_organizer_login', {
    p_class_name: className,
    p_organizer_pin: organizerPin,
  });
  saveSessionToken(data.sessionToken);
  return data;
}

export async function registerParticipant(className, name, pin) {
  const data = await callRpc('cfg_register_participant', {
    p_class_name: className,
    p_name: name,
    p_pin: pin,
  });
  saveSessionToken(data.sessionToken);
  return data;
}

export async function loginParticipant(className, name, pin) {
  const data = await callRpc('cfg_login_participant', {
    p_class_name: className,
    p_name: name,
    p_pin: pin,
  });
  saveSessionToken(data.sessionToken);
  return data;
}

export async function fetchSessionMe(token = getSavedSessionToken()) {
  if (!token) return null;
  return callRpc('cfg_me', { p_session_token: token });
}

export async function logoutSession(token = getSavedSessionToken()) {
  try {
    if (token && supabase) {
      await callRpc('cfg_logout', { p_session_token: token });
    }
  } catch {
    // always clear local token even if server session already expired
  } finally {
    clearSessionToken();
  }
}

export async function revealMyFriend(token = getSavedSessionToken()) {
  return callRpc('cfg_reveal_my_friend', { p_session_token: token });
}

export async function organizerAddParticipant(name, pin, token = getSavedSessionToken()) {
  return callRpc('cfg_organizer_add_participant', {
    p_session_token: token,
    p_name: name,
    p_pin: pin,
  });
}

export async function organizerRemoveParticipant(
  participantId,
  token = getSavedSessionToken()
) {
  return callRpc('cfg_organizer_remove_participant', {
    p_session_token: token,
    p_participant_id: participantId,
  });
}

export async function organizerUnlockParticipant(
  participantId,
  token = getSavedSessionToken()
) {
  return callRpc('cfg_organizer_unlock_participant', {
    p_session_token: token,
    p_participant_id: participantId,
  });
}

export async function organizerGenerate(token = getSavedSessionToken()) {
  return callRpc('cfg_organizer_generate', { p_session_token: token });
}

export async function organizerFetchAssignments(token = getSavedSessionToken()) {
  const data = await callRpc('cfg_organizer_assignments', { p_session_token: token });
  return data.assignments || [];
}

export async function organizerResetAssignments(token = getSavedSessionToken()) {
  return callRpc('cfg_organizer_reset_assignments', { p_session_token: token });
}

export async function organizerDeleteClass(token = getSavedSessionToken()) {
  const data = await callRpc('cfg_organizer_delete_class', { p_session_token: token });
  clearSessionToken();
  return data;
}

export function formatClassAssignmentsText(
  assignments,
  className,
  generatedAt = new Date().toISOString()
) {
  const formattedDate = new Date(generatedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return [
    '========================================',
    '  CHRISTMAS FRIEND GENERATOR 🎄',
    `  CLASS: ${className}`,
    '========================================',
    `Generated: ${formattedDate}`,
    `Total Participants: ${assignments.length}`,
    '----------------------------------------',
    '',
    ...assignments.map(
      (pair, idx) => `${idx + 1}. ${pair.giver.name}  →  ${pair.receiver.name}`
    ),
    '',
    '----------------------------------------',
    'May your Christmas be filled with',
    'friendship, joy, and unforgettable memories!',
    '========================================',
  ].join('\n');
}
