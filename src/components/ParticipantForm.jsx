import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import ParticipantList from './ParticipantList.jsx';
import {
  isDuplicateName,
  normalizeName,
  normalizeSecretCode,
} from '../utils/generateAssignments.js';

const SAMPLE_FRIENDS = ['Alex', 'John', 'Sarah', 'Michael', 'Emma'];

export default function ParticipantForm({
  participants,
  onAddParticipant,
  onAddBatch,
  onRemoveParticipant,
  onGenerate,
  hasCircle,
  onViewResults,
  onRequestRegenerate,
  onRequestReset,
  isGenerating,
}) {
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState('');
  const [privacyMode, setPrivacyMode] = useState(true);
  const [customPin, setCustomPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const inputRef = useRef(null);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const cleaned = normalizeName(nameInput);

    if (!cleaned) {
      setError('Please enter a friend’s name before adding.');
      inputRef.current?.focus();
      return;
    }

    if (cleaned.length > 40) {
      setError('Please keep names under 40 characters.');
      inputRef.current?.focus();
      return;
    }

    if (isDuplicateName(participants, cleaned)) {
      setError(`"${cleaned}" is already in your Christmas circle.`);
      inputRef.current?.focus();
      return;
    }

    setError('');
    onAddParticipant(cleaned);
    setNameInput('');
    inputRef.current?.focus();
  };

  const handleGenerateClick = () => {
    if (participants.length < 2) {
      setError('Add at least two participants to generate your Christmas Friend circle.');
      return;
    }

    if (privacyMode && customPin.trim()) {
      const normalizedPin = normalizeSecretCode(customPin);
      if (normalizedPin.length < 4) {
        setError('Custom Organizer PIN must be at least 4 letters or numbers (or leave blank to auto-generate).');
        return;
      }
    }

    setError('');
    onGenerate({
      privacyMode,
      customOrganizerPin: privacyMode && customPin.trim() ? customPin.trim() : '',
    });
  };

  const canGenerate = participants.length >= 2 && !isGenerating;

  return (
    <section
      id="generate"
      className="relative scroll-mt-24 overflow-hidden bg-[#F8F5EB] pb-24 pt-6 sm:pb-28 sm:pt-10"
    >
      <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55 }}
          className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]"
        >
          <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
            {/* Header */}
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C62828]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C62828]">
                🎅 Gather Your Circle
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#081C15] sm:text-4xl">
                Who&apos;s Celebrating Christmas With You?
              </h2>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#0B3D2E]/75 sm:text-base">
                Add everyone&apos;s name to create your Christmas friendship circle.
              </p>
            </div>

            {/* Active circle banner */}
            {hasCircle && (
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4AF37]/45 bg-[#0B3D2E] p-4 text-[#FFFDF7] sm:flex-row sm:items-center sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#F3DC8A]">
                    <Lock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#FFFDF7]">
                      Your Christmas Friend Circle is locked in!
                    </p>
                    <p className="mt-0.5 text-xs text-[#FFFDF7]/75">
                      Results stay consistent unless you explicitly regenerate or reset.
                    </p>
                  </div>
                </div>
                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={onViewResults}
                    className="flex-1 rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#081C15] transition hover:bg-[#F3DC8A] sm:flex-none"
                  >
                    View Circle
                  </button>
                  <button
                    type="button"
                    onClick={onRequestRegenerate}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#FFFDF7] transition hover:bg-white/18"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Regenerate
                  </button>
                  <button
                    type="button"
                    onClick={onRequestReset}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FCA5A5]/30 bg-[#C62828]/25 px-3.5 py-2 text-xs font-semibold text-[#FEE2E2] transition hover:bg-[#C62828]/45"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            )}

            {/* Add Participant Form */}
            <form onSubmit={handleAddSubmit} className="mt-7" noValidate>
              <label
                htmlFor="participant-name-input"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[#0B3D2E]/80"
              >
                Friend&apos;s Name
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  ref={inputRef}
                  id="participant-name-input"
                  type="text"
                  value={nameInput}
                  disabled={hasCircle}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={
                    hasCircle
                      ? 'Reset or regenerate circle to edit participants'
                      : 'e.g., Alex, Sarah, John...'
                  }
                  maxLength={40}
                  autoComplete="off"
                  className="flex-1 rounded-2xl border border-[#0B3D2E]/20 bg-[#F8F5EB]/65 px-4 py-3.5 text-base text-[#081C15] placeholder:text-[#0B3D2E]/40 focus:border-[#D4AF37] focus:bg-[#FFFDF7] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20 disabled:cursor-not-allowed disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={hasCircle}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B3D2E] px-6 py-3.5 text-sm font-semibold text-[#FFFDF7] shadow-md transition hover:bg-[#14532D] active:scale-[0.98] disabled:opacity-50"
                >
                  <UserPlus className="h-4 w-4 text-[#F3DC8A]" />
                  Add Friend
                </button>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#C62828]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </motion.p>
              )}

              {!hasCircle && participants.length === 0 && (
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onAddBatch(SAMPLE_FRIENDS)}
                    className="text-xs font-semibold text-[#14532D] underline decoration-[#D4AF37] decoration-2 underline-offset-4 transition hover:text-[#C62828]"
                  >
                    Try with 5 sample friends (Alex, John, Sarah, Michael, Emma)
                  </button>
                </div>
              )}
            </form>

            {/* Added Participants List */}
            <ParticipantList
              participants={participants}
              onRemove={onRemoveParticipant}
              disabled={hasCircle}
            />

            {/* Privacy & Secret Code Configuration */}
            {!hasCircle && (
              <div className="mt-7 rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/85 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#F3DC8A]">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#081C15]">
                        Private Reveal Mode (Secret Codes)
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#0B3D2E]/72">
                        Each friend unlocks only their own match using a unique secret
                        code encrypted locally in this browser{' '}
                        <span className="whitespace-nowrap">(AES&#8209;GCM)</span>.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={privacyMode}
                    onClick={() => setPrivacyMode((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition ${
                      privacyMode
                        ? 'border-[#14532D] bg-[#14532D]'
                        : 'border-[#0B3D2E]/25 bg-[#0B3D2E]/15'
                    }`}
                  >
                    <span className="sr-only">Toggle Private Reveal Mode</span>
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-[#FFFDF7] shadow transition ${
                        privacyMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {privacyMode && (
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    className="mt-4 border-t border-[#0B3D2E]/10 pt-4"
                  >
                    <label
                      htmlFor="organizer-pin-input"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#0B3D2E]"
                    >
                      <KeyRound className="h-3.5 w-3.5 text-[#C62828]" />
                      Organizer PIN{' '}
                      <span className="font-normal text-[#0B3D2E]/60">
                        (optional — leave blank to auto-generate)
                      </span>
                    </label>
                    <div className="relative mt-2 max-w-xs">
                      <input
                        id="organizer-pin-input"
                        type={showPin ? 'text' : 'password'}
                        value={customPin}
                        onChange={(e) => setCustomPin(e.target.value)}
                        placeholder="Auto-generated if left blank"
                        autoComplete="new-password"
                        maxLength={16}
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] py-2.5 pl-3.5 pr-10 font-mono text-sm tracking-wider text-[#081C15] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#0B3D2E]/40 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPin((s) => !s)}
                        aria-label={showPin ? 'Hide Organizer PIN' : 'Show Organizer PIN'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#0B3D2E]/50 hover:text-[#0B3D2E]"
                      >
                        {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Primary Generate Action */}
            {!hasCircle && (
              <div className="mt-8 flex flex-col items-center">
                <motion.button
                  type="button"
                  disabled={!canGenerate}
                  whileHover={canGenerate ? { scale: 1.025, y: -2 } : {}}
                  whileTap={canGenerate ? { scale: 0.98 } : {}}
                  onClick={handleGenerateClick}
                  className={`inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-base font-bold transition sm:w-auto sm:min-w-[300px] ${
                    canGenerate
                      ? 'bg-gradient-to-r from-[#C62828] via-[#D83430] to-[#B71C1C] text-[#FFFDF7] shadow-[0_14px_34px_rgba(198,40,40,0.38)] ring-1 ring-[#F3DC8A]/45 hover:brightness-105'
                      : 'bg-[#0B3D2E]/15 text-[#0B3D2E]/45 shadow-none'
                  }`}
                >
                  <Sparkles className={`h-5 w-5 ${canGenerate ? 'text-[#F3DC8A]' : ''}`} />
                  Shuffle the Christmas Magic!
                </motion.button>

                {participants.length < 2 && (
                  <p className="mt-3 text-xs text-[#0B3D2E]/60">
                    Add at least 2 valid friends to enable the generator.
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
