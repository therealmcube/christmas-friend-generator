import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  EyeOff,
  Gift,
  Info,
  KeyRound,
  Lock,
  LockOpen,
  RefreshCw,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Unlock,
} from 'lucide-react';
import {
  downloadTextFile,
  formatAllAssignmentsText,
  formatAssignmentText,
  formatCodesSheetText,
} from '../utils/generateAssignments.js';
import {
  verifyAndUnlockOrganizer,
  verifyAndUnlockParticipant,
} from '../utils/cryptoStorage.js';

function MiniGiftReveal({ giver, receiver, onCopy, onHide }) {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 650);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      className="evergreen-card relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 p-7 text-center text-[#FFFDF7] shadow-[0_24px_60px_rgba(8,28,21,0.4)] sm:p-10"
    >
      {/* Ambient golden light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-52 w-72 -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F3DC8A, transparent 70%)' }}
      />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="unwrapping"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: [1, 1.08, 1],
              rotate: [-4, 4, -4, 4, 0],
            }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center py-8"
          >
            <span className="text-6xl drop-shadow-[0_8px_18px_rgba(212,175,55,0.4)]">
              🎁
            </span>
            <p className="mt-4 font-display text-xl font-semibold text-[#F3DC8A]">
              Unwrapping your Christmas gift...
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative z-10"
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-4 py-1.5 text-sm font-semibold text-[#F3DC8A]">
              <span aria-hidden="true">{giver.avatar}</span>
              <span className="uppercase tracking-wider">{giver.name}</span>
            </div>

            <p className="mt-5 text-sm font-medium text-[#FFFDF7]/78 sm:text-base">
              Your Christmas Friend is...
            </p>

            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.12, type: 'spring', stiffness: 280, damping: 18 }}
              className="mx-auto my-5 inline-flex max-w-full flex-col items-center rounded-2xl border border-[#D4AF37]/60 bg-[#FFFDF7]/8 px-8 py-5 backdrop-blur-sm sm:px-12"
            >
              <span aria-hidden="true" className="mb-1 text-3xl">
                {receiver.avatar}
              </span>
              <span className="gold-text-shimmer break-words font-display text-3xl font-extrabold tracking-wide sm:text-5xl">
                &lt; {receiver.name.toUpperCase()} &gt;
              </span>
            </motion.div>

            <p className="text-sm font-medium text-[#FFFDF7]/85">
              🎁 Spread some Christmas happiness!
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#081C15] transition hover:bg-[#F3DC8A] active:scale-[0.98] sm:w-auto"
              >
                <Copy className="h-4 w-4" />
                Copy My Assignment
              </button>
              <button
                type="button"
                onClick={onHide}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-[#FFFDF7] transition hover:bg-white/18 sm:w-auto"
              >
                <EyeOff className="h-4 w-4" />
                Hide &amp; Pass Device
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function AssignmentCard({ giver, receiver, onCopy }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy(giver.name, receiver.name);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="evergreen-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/38 p-6 text-center text-[#FFFDF7] shadow-[0_14px_34px_rgba(8,28,21,0.18)] transition hover:border-[#D4AF37]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#D4AF37]/10 blur-xl transition group-hover:bg-[#D4AF37]/20"
      />
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#F3DC8A]">
          <span aria-hidden="true">{giver.avatar}</span>
          <span className="truncate max-w-[160px]">{giver.name}</span>
        </div>

        <p className="mt-4 text-xs font-medium text-[#FFFDF7]/68">
          Your Christmas Friend is...
        </p>

        <p className="mt-2 break-words font-display text-2xl font-bold text-[#F3DC8A] sm:text-3xl">
          &lt; {receiver.name.toUpperCase()} &gt;
        </p>

        <p className="mt-3 text-xs text-[#FFFDF7]/75">
          🎁 Spread some Christmas happiness!
        </p>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="relative z-10 mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-white/8 px-3.5 py-2 text-xs font-semibold text-[#FFFDF7] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#081C15]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy Assignment
          </>
        )}
      </button>
    </motion.article>
  );
}

export default function Results({
  circleData,
  onMarkRevealed,
  onRequestRegenerate,
  onRequestReset,
  onShare,
  onNotify,
  setupHandout,
  onDismissHandout,
}) {
  const isPrivate = circleData.privacyMode;
  const participants = circleData.participants;
  const revealedSet = new Set(circleData.revealedIds || []);

  const [activeTab, setActiveTab] = useState(isPrivate ? 'private' : 'organizer');
  const [selectedId, setSelectedId] = useState(participants[0]?.id || '');
  const [secretInput, setSecretInput] = useState('');
  const [revealError, setRevealError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [unlockedPair, setUnlockedPair] = useState(null);

  // Organizer vault state (cleared on lock or unmount)
  const [orgPinInput, setOrgPinInput] = useState('');
  const [orgError, setOrgError] = useState('');
  const [orgVerifying, setOrgVerifying] = useState(false);
  const [orgVault, setOrgVault] = useState(null);
  const [orgPinUsed, setOrgPinUsed] = useState('');
  const [orgSubTab, setOrgSubTab] = useState('assignments');

  // Clear unlocked secret assignment when switching participant
  const handleSelectParticipant = (id) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setSecretInput('');
    setRevealError('');
    setUnlockedPair(null);
  };

  // Clear decrypted organizer vault when switching back to private tab
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'private') {
      setOrgVault(null);
      setOrgPinUsed('');
      setOrgPinInput('');
      setOrgError('');
    } else {
      setUnlockedPair(null);
      setSecretInput('');
      setRevealError('');
    }
  };

  const copyText = async (text, successTitle, successMessage) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify({ type: 'success', title: successTitle, message: successMessage });
    } catch {
      // Fallback for older/restricted contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        onNotify({ type: 'success', title: successTitle, message: successMessage });
      } catch {
        onNotify({
          type: 'error',
          title: 'Copy failed',
          message: 'Please copy the text manually.',
        });
      }
      document.body.removeChild(ta);
    }
  };

  const handleRevealSubmit = async (e) => {
    e.preventDefault();
    if (!selectedId) return;
    if (isPrivate && !secretInput.trim()) {
      setRevealError('Please enter your personal secret code to unlock your match.');
      return;
    }

    setRevealError('');
    setIsVerifying(true);
    try {
      const pair = await verifyAndUnlockParticipant(circleData, selectedId, secretInput);
      setUnlockedPair(pair);
      setSecretInput('');
      onMarkRevealed(selectedId);
    } catch (err) {
      setRevealError(err.message || 'Invalid secret code.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleUnlockOrganizer = async (e) => {
    e.preventDefault();
    if (!orgPinInput.trim()) {
      setOrgError('Please enter the Organizer PIN.');
      return;
    }

    setOrgError('');
    setOrgVerifying(true);
    try {
      const vault = await verifyAndUnlockOrganizer(circleData, orgPinInput);
      setOrgVault(vault);
      setOrgPinUsed(orgPinInput.trim().toUpperCase());
      setOrgPinInput('');
    } catch (err) {
      setOrgError(err.message || 'Incorrect Organizer PIN.');
    } finally {
      setOrgVerifying(false);
    }
  };

  const handleCopySingle = (giverName, receiverName) => {
    copyText(
      formatAssignmentText(giverName, receiverName),
      'Assignment Copied! 📋',
      `${giverName}'s Christmas Friend assignment is ready to share.`
    );
  };

  const handleCopyAllAssignments = (assignmentsList) => {
    copyText(
      formatAllAssignmentsText(assignmentsList, circleData.createdAt),
      'Complete List Copied! 🎄',
      `All ${assignmentsList.length} Christmas Friend assignments copied to clipboard.`
    );
  };

  const handleDownloadAssignments = (assignmentsList) => {
    const content = formatAllAssignmentsText(assignmentsList, circleData.createdAt);
    downloadTextFile('christmas-friend-assignments.txt', content);
    onNotify({
      type: 'success',
      title: 'Downloaded Results 📄',
      message: 'Saved christmas-friend-assignments.txt to your device.',
    });
  };

  const handleCopyCodesSheet = (codesById, pin) => {
    copyText(
      formatCodesSheetText(participants, codesById, pin, circleData.createdAt),
      'Secret Codes Copied! 🔑',
      'Share each participant only their own private code.'
    );
  };

  const handleDownloadCodesSheet = (codesById, pin) => {
    const content = formatCodesSheetText(participants, codesById, pin, circleData.createdAt);
    downloadTextFile('christmas-friend-secret-codes.txt', content);
    onNotify({
      type: 'success',
      title: 'Downloaded Secret Codes 🔑',
      message: 'Saved christmas-friend-secret-codes.txt safely.',
    });
  };

  const selectedParticipant = participants.find((p) => p.id === selectedId);
  const displayedOpenAssignments = !isPrivate ? circleData.openAssignments || [] : [];

  return (
    <section
      id="results"
      className="relative scroll-mt-24 overflow-hidden bg-[#0B3D2E] py-20 text-[#FFFDF7] sm:py-24"
    >
      {/* Decorative soft radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#C62828]/14 blur-3xl" />
      </div>

      {/* One-time Organizer Secret Codes Modal right after generation */}
      <AnimatePresence>
        {setupHandout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="codes-handout-title"
            className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-[#081C15]/85 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#D4AF37]/55 bg-[#FFFDF7] p-6 text-[#081C15] shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:p-8"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0B3D2E] text-[#F3DC8A]">
                  <KeyRound className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    id="codes-handout-title"
                    className="font-display text-2xl font-bold text-[#081C15]"
                  >
                    Save Your Secret Codes!
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#0B3D2E]/78">
                    No spoilers here — assignments stay hidden! Copy or download
                    these codes to share privately with each friend before closing.
                  </p>
                </div>
              </div>

              {/* Organizer PIN highlight */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/50 bg-[#0B3D2E] p-4 text-[#FFFDF7]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F3DC8A]">
                    Organizer PIN (Keep Private!)
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tracking-[0.18em] text-[#FFFDF7]">
                    {setupHandout.organizerPin}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      setupHandout.organizerPin,
                      'Organizer PIN Copied',
                      'Use this PIN later to unlock the Organizer View.'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#081C15] transition hover:bg-[#F3DC8A]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy PIN
                </button>
              </div>

              {/* Participant codes */}
              <ul className="mt-4 divide-y divide-[#0B3D2E]/10 rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/70">
                {participants.map((person) => {
                  const code = setupHandout.codesById[person.id];
                  return (
                    <li
                      key={person.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span aria-hidden="true">{person.avatar}</span>
                        <span className="truncate text-sm font-semibold text-[#081C15]">
                          {person.name}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <code className="rounded-lg bg-[#FFFDF7] px-2.5 py-1 font-mono text-sm font-bold tracking-wider text-[#0B3D2E] ring-1 ring-[#D4AF37]/35">
                          {code}
                        </code>
                        <button
                          type="button"
                          onClick={() =>
                            copyText(
                              `🎄 Hi ${person.name}! Your private Christmas Friend secret code is: ${code}`,
                              `Copied ${person.name}'s Code`,
                              'Send this code privately to them.'
                            )
                          }
                          aria-label={`Copy secret code for ${person.name}`}
                          className="rounded-lg p-1.5 text-[#0B3D2E]/65 transition hover:bg-[#0B3D2E]/10 hover:text-[#0B3D2E]"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopyCodesSheet(setupHandout.codesById, setupHandout.organizerPin)
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                >
                  <Copy className="h-4 w-4" />
                  Copy All Codes
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleDownloadCodesSheet(setupHandout.codesById, setupHandout.organizerPin)
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                >
                  <Download className="h-4 w-4" />
                  Download Codes (.txt)
                </button>
              </div>

              <button
                type="button"
                onClick={onDismissHandout}
                className="mt-3 w-full rounded-2xl bg-[#C62828] px-5 py-3.5 text-sm font-bold text-[#FFFDF7] shadow-md transition hover:bg-[#E53935]"
              >
                I&apos;ve Saved the Codes — Lock &amp; Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#F3DC8A]">
            <Sparkles className="h-3.5 w-3.5" />
            {participants.length} Friends Paired
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#FFFDF7] sm:text-4xl lg:text-5xl">
            Your Christmas Friend Circle 🎄
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#FFFDF7]/80 sm:text-base">
            The magic is complete! Here are your Christmas Friend assignments.
          </p>

          {/* Action Toolbar */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#FFFDF7]/10 px-4 py-2 text-xs font-semibold text-[#FFFDF7] backdrop-blur-sm transition hover:border-[#F3DC8A] hover:bg-[#FFFDF7]/18 sm:text-sm"
            >
              <Share2 className="h-4 w-4 text-[#F3DC8A]" />
              Share Website
            </button>
            <button
              type="button"
              onClick={onRequestRegenerate}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#FFFDF7]/10 px-4 py-2 text-xs font-semibold text-[#FFFDF7] backdrop-blur-sm transition hover:bg-[#FFFDF7]/18 sm:text-sm"
            >
              <RefreshCw className="h-4 w-4 text-[#F3DC8A]" />
              Regenerate
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#FCA5A5]/35 bg-[#C62828]/35 px-4 py-2 text-xs font-semibold text-[#FEE2E2] backdrop-blur-sm transition hover:bg-[#C62828]/55 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Game
            </button>
          </div>
        </motion.div>

        {/* Tabs when Private Mode is enabled */}
        {isPrivate ? (
          <>
            <div className="mx-auto mt-10 flex max-w-md rounded-2xl border border-[#D4AF37]/30 bg-[#081C15]/70 p-1.5 shadow-inner">
              <button
                type="button"
                onClick={() => handleTabChange('private')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === 'private'
                    ? 'bg-[#D4AF37] text-[#081C15] shadow'
                    : 'text-[#FFFDF7]/80 hover:text-[#FFFDF7]'
                }`}
              >
                <Gift className="h-4 w-4" />
                Private Reveal
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('organizer')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === 'organizer'
                    ? 'bg-[#D4AF37] text-[#081C15] shadow'
                    : 'text-[#FFFDF7]/80 hover:text-[#FFFDF7]'
                }`}
              >
                {orgVault ? <LockOpen className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                Organizer View
              </button>
            </div>

            <div className="mt-8">
              <AnimatePresence mode="wait">
                {activeTab === 'private' ? (
                  <motion.div
                    key="private-panel"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.25 }}
                    className="mx-auto max-w-2xl rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF7] p-6 text-[#081C15] shadow-[0_24px_64px_rgba(0,0,0,0.3)] sm:p-9"
                  >
                    <div className="text-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14532D]/10 px-3 py-1 text-xs font-semibold text-[#14532D]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Secret-Code Verified
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-[#081C15] sm:text-3xl">
                        Select Your Name &amp; Unlock
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#0B3D2E]/72 sm:text-sm">
                        Choose your name and enter the personal secret code shared by
                        your organizer to decrypt only your Christmas Friend.
                      </p>
                    </div>

                    {/* Name Picker Pills */}
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                      {participants.map((person) => {
                        const isSelected = person.id === selectedId;
                        const wasRevealed = revealedSet.has(person.id);
                        return (
                          <button
                            key={person.id}
                            type="button"
                            onClick={() => handleSelectParticipant(person.id)}
                            className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-sm font-semibold transition ${
                              isSelected
                                ? 'border-[#C62828] bg-[#C62828] text-[#FFFDF7] shadow-md'
                                : 'border-[#0B3D2E]/18 bg-[#F8F5EB] text-[#081C15] hover:border-[#D4AF37]'
                            }`}
                          >
                            <span aria-hidden="true">{person.avatar}</span>
                            <span>{person.name}</span>
                            {wasRevealed && (
                              <span
                                title="Already revealed at least once"
                                className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                                  isSelected
                                    ? 'bg-[#FFFDF7]/25 text-[#FFFDF7]'
                                    : 'bg-[#14532D]/15 text-[#14532D]'
                                }`}
                              >
                                <Check className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7">
                      {unlockedPair ? (
                        <MiniGiftReveal
                          key={`${unlockedPair.giver.id}-${unlockedPair.receiver.id}`}
                          giver={unlockedPair.giver}
                          receiver={unlockedPair.receiver}
                          onCopy={() =>
                            handleCopySingle(
                              unlockedPair.giver.name,
                              unlockedPair.receiver.name
                            )
                          }
                          onHide={() => {
                            setUnlockedPair(null);
                            setSecretInput('');
                          }}
                        />
                      ) : (
                        <form
                          onSubmit={handleRevealSubmit}
                          className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/85 p-5 sm:p-6"
                        >
                          <label
                            htmlFor="secret-code-input"
                            className="block text-sm font-semibold text-[#081C15]"
                          >
                            Secret code for{' '}
                            <span className="text-[#C62828]">
                              {selectedParticipant?.avatar} {selectedParticipant?.name}
                            </span>
                          </label>
                          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                            <input
                              id="secret-code-input"
                              type="text"
                              value={secretInput}
                              onChange={(e) => {
                                setSecretInput(e.target.value.toUpperCase());
                                if (revealError) setRevealError('');
                              }}
                              placeholder="e.g. K7M-4P9"
                              autoComplete="off"
                              spellCheck={false}
                              className="flex-1 rounded-xl border border-[#0B3D2E]/22 bg-[#FFFDF7] px-4 py-3 font-mono text-base font-semibold uppercase tracking-[0.14em] text-[#081C15] placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#0B3D2E]/40 focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/25"
                            />
                            <button
                              type="submit"
                              disabled={isVerifying}
                              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B3D2E] px-6 py-3 text-sm font-bold text-[#FFFDF7] shadow-md transition hover:bg-[#14532D] active:scale-[0.98] disabled:opacity-60"
                            >
                              <Gift className="h-4 w-4 text-[#F3DC8A]" />
                              {isVerifying
                                ? 'Verifying...'
                                : 'Reveal My Christmas Friend'}
                            </button>
                          </div>

                          {revealError && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              role="alert"
                              className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#C62828]"
                            >
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {revealError}
                            </motion.p>
                          )}

                          {revealedSet.has(selectedId) && (
                            <p className="mt-3 text-xs text-[#0B3D2E]/65">
                              Already revealed earlier? Enter your code again to view
                              your match anytime without regenerating.
                            </p>
                          )}
                        </form>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="organizer-panel"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.25 }}
                  >
                    {!orgVault ? (
                      <div className="mx-auto max-w-md rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF7] p-7 text-center text-[#081C15] shadow-[0_24px_64px_rgba(0,0,0,0.3)] sm:p-9">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B3D2E] text-[#F3DC8A] shadow-lg">
                          <Lock className="h-6 w-6" />
                        </div>
                        <h3 className="mt-5 font-display text-2xl font-bold text-[#081C15]">
                          Organizer Vault
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#0B3D2E]/75 sm:text-sm">
                          Enter the Organizer PIN to view all assignments, copy or
                          download results, or retrieve participant secret codes.
                        </p>

                        <form onSubmit={handleUnlockOrganizer} className="mt-6">
                          <input
                            type="password"
                            value={orgPinInput}
                            onChange={(e) => {
                              setOrgPinInput(e.target.value);
                              if (orgError) setOrgError('');
                            }}
                            placeholder="Enter Organizer PIN"
                            autoComplete="off"
                            className="w-full rounded-xl border border-[#0B3D2E]/22 bg-[#F8F5EB] px-4 py-3 text-center font-mono text-base font-semibold uppercase tracking-[0.16em] text-[#081C15] placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#0B3D2E]/40 focus:border-[#D4AF37] focus:bg-[#FFFDF7] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/25"
                          />
                          {orgError && (
                            <p
                              role="alert"
                              className="mt-2.5 flex items-center justify-center gap-1.5 text-xs font-medium text-[#C62828]"
                            >
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {orgError}
                            </p>
                          )}
                          <button
                            type="submit"
                            disabled={orgVerifying}
                            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-3 text-sm font-bold text-[#FFFDF7] shadow-md transition hover:bg-[#14532D] disabled:opacity-60"
                          >
                            <Unlock className="h-4 w-4 text-[#F3DC8A]" />
                            {orgVerifying ? 'Unlocking...' : 'Unlock Organizer View'}
                          </button>
                        </form>
                      </div>
                    ) : (
                      <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#FFFDF7] p-6 text-[#081C15] shadow-[0_24px_64px_rgba(0,0,0,0.3)] sm:p-8">
                        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-5 sm:flex-row sm:items-center">
                          <div>
                            <h3 className="font-display text-2xl font-bold text-[#081C15]">
                              Organizer Overview
                            </h3>
                            <p className="text-xs text-[#0B3D2E]/70">
                              Remember to lock the vault before handing the device back
                              to friends.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setOrgVault(null);
                              setOrgPinUsed('');
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C62828] px-4 py-2 text-xs font-bold text-[#FFFDF7] transition hover:bg-[#E53935]"
                          >
                            <Lock className="h-3.5 w-3.5" />
                            Lock Vault
                          </button>
                        </div>

                        {/* Sub-tabs */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                          <div className="inline-flex rounded-xl bg-[#F8F5EB] p-1">
                            <button
                              type="button"
                              onClick={() => setOrgSubTab('assignments')}
                              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                                orgSubTab === 'assignments'
                                  ? 'bg-[#0B3D2E] text-[#FFFDF7]'
                                  : 'text-[#0B3D2E]/75 hover:text-[#081C15]'
                              }`}
                            >
                              All Assignments
                            </button>
                            <button
                              type="button"
                              onClick={() => setOrgSubTab('codes')}
                              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                                orgSubTab === 'codes'
                                  ? 'bg-[#0B3D2E] text-[#FFFDF7]'
                                  : 'text-[#0B3D2E]/75 hover:text-[#081C15]'
                              }`}
                            >
                              Secret Codes
                            </button>
                          </div>

                          {orgSubTab === 'assignments' ? (
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyAllAssignments(orgVault.assignments)
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                              >
                                <Copy className="h-3.5 w-3.5" />
                                Copy Complete List
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDownloadAssignments(orgVault.assignments)
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-3.5 py-2 text-xs font-semibold text-[#FFFDF7] transition hover:bg-[#14532D]"
                              >
                                <Download className="h-3.5 w-3.5 text-[#F3DC8A]" />
                                Download Results (.txt)
                              </button>
                            </div>
                          ) : (
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyCodesSheet(orgVault.codesById, orgPinUsed)
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                              >
                                <Copy className="h-3.5 w-3.5" />
                                Copy All Codes
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDownloadCodesSheet(orgVault.codesById, orgPinUsed)
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-3.5 py-2 text-xs font-semibold text-[#FFFDF7] transition hover:bg-[#14532D]"
                              >
                                <Download className="h-3.5 w-3.5 text-[#F3DC8A]" />
                                Download Codes (.txt)
                              </button>
                            </div>
                          )}
                        </div>

                        {orgSubTab === 'assignments' ? (
                          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {orgVault.assignments.map((pair) => (
                              <AssignmentCard
                                key={pair.giver.id}
                                giver={pair.giver}
                                receiver={pair.receiver}
                                onCopy={handleCopySingle}
                              />
                            ))}
                          </div>
                        ) : (
                          <ul className="mt-6 divide-y divide-[#0B3D2E]/10 rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/70">
                            {participants.map((person) => {
                              const code = orgVault.codesById[person.id];
                              return (
                                <li
                                  key={person.id}
                                  className="flex items-center justify-between gap-3 px-4 py-3"
                                >
                                  <div className="flex min-w-0 items-center gap-2.5">
                                    <span aria-hidden="true">{person.avatar}</span>
                                    <span className="truncate text-sm font-semibold text-[#081C15]">
                                      {person.name}
                                    </span>
                                    {revealedSet.has(person.id) && (
                                      <span className="rounded-full bg-[#14532D]/12 px-2 py-0.5 text-[10px] font-bold uppercase text-[#14532D]">
                                        Revealed
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <code className="rounded-lg bg-[#FFFDF7] px-2.5 py-1 font-mono text-sm font-bold tracking-wider text-[#0B3D2E] ring-1 ring-[#D4AF37]/35">
                                      {code}
                                    </code>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        copyText(
                                          `🎄 Hi ${person.name}! Your private Christmas Friend secret code is: ${code}`,
                                          `Copied ${person.name}'s Code`,
                                          'Share this code privately with them.'
                                        )
                                      }
                                      aria-label={`Copy secret code for ${person.name}`}
                                      className="rounded-lg p-1.5 text-[#0B3D2E]/65 transition hover:bg-[#0B3D2E]/10 hover:text-[#0B3D2E]"
                                    >
                                      <Copy className="h-4 w-4" />
                                    </button>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          /* Open Mode: Show All Cards */
          <div className="mt-10">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => handleCopyAllAssignments(displayedOpenAssignments)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#081C15] transition hover:bg-[#F3DC8A]"
              >
                <Copy className="h-4 w-4" />
                Copy Complete List
              </button>
              <button
                type="button"
                onClick={() => handleDownloadAssignments(displayedOpenAssignments)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7]/10 px-5 py-2.5 text-sm font-semibold text-[#FFFDF7] transition hover:bg-[#FFFDF7]/20"
              >
                <Download className="h-4 w-4 text-[#F3DC8A]" />
                Download Results (.txt)
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {displayedOpenAssignments.map((pair) => (
                <AssignmentCard
                  key={pair.giver.id}
                  giver={pair.giver}
                  receiver={pair.receiver}
                  onCopy={handleCopySingle}
                />
              ))}
            </div>
          </div>
        )}

        {/* Honest local storage privacy notice */}
        <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-[#FFFDF7]/60">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]/80" />
          <span>
            {isPrivate
              ? 'Assignments are encrypted with AES-GCM and stored locally in this browser only. This mode works for pass-around reveals on this device and does not sync across separate devices; multi-device play requires a backend such as Supabase or Firebase.'
              : 'Open mode stores assignments in this browser only and does not sync across separate devices.'}
          </span>
        </p>
      </div>
    </section>
  );
}
