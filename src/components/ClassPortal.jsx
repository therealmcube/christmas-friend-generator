import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Gift,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  downloadTextFile,
  formatAssignmentText,
} from '../utils/generateAssignments.js';
import { formatCircleAssignmentsText } from '../utils/supabaseApi.js';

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
      className="evergreen-card relative overflow-hidden rounded-3xl border border-[#D4AF37]/55 p-7 text-center text-[#FFFDF7] shadow-[0_24px_60px_rgba(8,28,21,0.38)] sm:p-10"
    >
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
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F3DC8A] sm:text-sm">
              <span aria-hidden="true">{giver.avatar}</span>
              <span>{giver.name}</span>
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
              {receiver.hint && (
                <span className="mt-2 rounded-full bg-white/10 px-3 py-0.5 font-mono text-xs text-[#F3DC8A]">
                  {receiver.hint}
                </span>
              )}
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
                Hide Result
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

  const handleClick = () => {
    onCopy(giver.name, receiver.name);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="evergreen-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/38 p-6 text-center text-[#FFFDF7] shadow-[0_14px_34px_rgba(8,28,21,0.18)] transition hover:border-[#D4AF37]"
    >
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#F3DC8A]">
          <span aria-hidden="true">{giver.avatar}</span>
          <span className="max-w-[160px] truncate">{giver.name}</span>
        </div>
        <p className="mt-1 truncate text-[11px] text-[#FFFDF7]/50">{giver.email}</p>

        <p className="mt-4 text-xs font-medium text-[#FFFDF7]/68">
          Your Christmas Friend is...
        </p>

        <p className="mt-1.5 break-words font-display text-2xl font-bold text-[#F3DC8A] sm:text-3xl">
          &lt; {receiver.name.toUpperCase()} &gt;
        </p>
        <p className="mt-1 truncate text-[11px] text-[#FFFDF7]/55">{receiver.email}</p>

        <p className="mt-3 text-xs text-[#FFFDF7]/75">
          🎁 Spread some Christmas happiness!
        </p>
      </div>

      <button
        type="button"
        onClick={handleClick}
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

function TallyCircleCard({ circle, loading, onRefresh, highlightId }) {
  const members = circle?.members || [];
  const count = circle?.classInfo?.participantCount ?? members.length;
  const isGenerated = Boolean(circle?.classInfo?.isGenerated);
  const revealedCount = members.filter((m) => m.hasRevealed).length;

  return (
    <div className="mt-8 rounded-3xl border border-[#D4AF37]/38 bg-[#FFFDF7] p-6 shadow-[0_18px_50px_rgba(11,61,46,0.1)] sm:p-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14532D]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#14532D]">
            <Users className="h-3.5 w-3.5" />
            Live Tally
          </span>
          <h3 className="mt-2.5 font-display text-2xl font-bold text-[#081C15] sm:text-3xl">
            Christmas Friend Circle 🎄
          </h3>
          <p className="mt-1 text-xs text-[#0B3D2E]/70 sm:text-sm">
            Everyone who has joined so far — check your name to confirm the count!
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3D2E] px-3.5 py-1.5 text-xs font-bold text-[#F3DC8A]">
            {count} {count === 1 ? 'Friend' : 'Friends'} Joined
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
              isGenerated
                ? 'bg-[#C62828]/12 text-[#C62828]'
                : 'bg-[#14532D]/10 text-[#14532D]'
            }`}
          >
            {isGenerated ? 'Shuffled & Locked 🔒' : 'Open for Joining'}
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            aria-label="Refresh Christmas Friend Circle tally"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3D2E]/18 bg-[#F8F5EB] px-3.5 py-1.5 text-xs font-semibold text-[#0B3D2E] transition hover:border-[#D4AF37]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {isGenerated && count > 0 && (
        <p className="mt-4 text-xs font-medium text-[#0B3D2E]/72">
          {revealedCount} of {count} friends have unwrapped their Christmas Friend so far.
        </p>
      )}

      {members.length === 0 ? (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0B3D2E]/15 bg-[#F8F5EB]/70 px-6 py-10 text-center">
          <span aria-hidden="true" className="text-4xl">
            🎅
          </span>
          <p className="mt-2.5 text-sm font-semibold text-[#0B3D2E]">
            Nobody has joined yet — be the first!
          </p>
          <p className="mt-1 text-xs text-[#0B3D2E]/60">
            Enter your Name and Email above to appear in the circle.
          </p>
        </div>
      ) : (
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {members.map((member) => {
            const isYou = highlightId && member.id === highlightId;
            return (
              <li
                key={member.id}
                className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 transition ${
                  isYou
                    ? 'border-[#C62828] bg-[#C62828]/8 shadow-sm'
                    : 'border-[#D4AF37]/28 bg-[#F8F5EB]/75'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF7] text-base shadow-inner ring-1 ring-[#D4AF37]/25"
                  >
                    {member.avatar}
                  </span>
                  <span className="truncate text-sm font-semibold text-[#081C15]">
                    {member.name}
                    {isYou && (
                      <span className="ml-1.5 text-[11px] font-bold text-[#C62828]">
                        (You)
                      </span>
                    )}
                  </span>
                </div>

                {isGenerated && member.hasRevealed && (
                  <span
                    title="Already revealed their match"
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14532D]/15 text-[#14532D]"
                  >
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#0B3D2E]/58">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#14532D]" />
        For privacy, email addresses are hidden from the public circle tally.
      </p>
    </div>
  );
}

export default function ClassPortal({
  circle,
  loadingCircle,
  onRefreshCircle,
  session,
  sessionLoading,
  onEnterStudent,
  onOrganizerLogin,
  onLogout,
  onRefreshMe,
  onRevealMyFriend,
  onOrganizerAddStudent,
  onOrganizerRemoveStudent,
  onOrganizerGenerate,
  onOrganizerLoadAssignments,
  onRequestResetAssignments,
  onRequestClearCircle,
  onNotify,
}) {
  const [roleTab, setRoleTab] = useState('student');

  // Student form fields
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  // Organizer PIN field
  const [orgPinInput, setOrgPinInput] = useState('');
  const [showOrgPin, setShowOrgPin] = useState(false);

  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Student reveal state
  const [revealedMatch, setRevealedMatch] = useState(null);
  const [revealing, setRevealing] = useState(false);

  // Organizer dashboard state
  const [showAddForm, setShowAddForm] = useState(false);
  const [addStudentName, setAddStudentName] = useState('');
  const [addStudentEmail, setAddStudentEmail] = useState('');
  const [orgAssignments, setOrgAssignments] = useState(null);
  const [loadingAssignments, setLoadingAssignments] = useState(false);

  const copyText = async (text, title, message) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify({ type: 'success', title, message });
    } catch {
      onNotify({ type: 'error', title: 'Copy failed', message: 'Please copy manually.' });
    }
  };

  const handleCopySingle = (giverName, receiverName) => {
    copyText(
      formatAssignmentText(giverName, receiverName),
      'Assignment Copied! 📋',
      `${giverName}'s match is ready to share.`
    );
  };

  const handleShareWebsite = async () => {
    const shareUrl = window.location.href.split('#')[0];
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Christmas Friend Generator 🎄',
          text: 'Join our Christmas Friend Circle by entering your Name and Email!',
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    copyText(
      shareUrl,
      'Website Link Copied! 🔗',
      'Share this link with your classmates so they can join!'
    );
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = studentName.trim();
    const trimmedEmail = studentEmail.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await onEnterStudent(trimmedName, trimmedEmail);
    } catch (err) {
      setFormError(err.message || 'Could not join the circle.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOrganizerSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!orgPinInput.trim()) {
      setFormError('Please enter the Organizer PIN.');
      return;
    }

    setSubmitting(true);
    try {
      await onOrganizerLogin(orgPinInput.trim());
      setOrgPinInput('');
    } catch (err) {
      setFormError(err.message || 'Incorrect Organizer PIN.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevealClick = async () => {
    setRevealing(true);
    try {
      const data = await onRevealMyFriend();
      setRevealedMatch(data);
    } catch (err) {
      onNotify({ type: 'error', title: 'Not ready yet', message: err.message });
    } finally {
      setRevealing(false);
    }
  };

  const handleAddStudentSubmit = async (e) => {
    e.preventDefault();
    const name = addStudentName.trim();
    const email = addStudentEmail.trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      onNotify({
        type: 'error',
        title: 'Check details',
        message: 'Enter a valid student name and email address.',
      });
      return;
    }

    try {
      await onOrganizerAddStudent(name, email);
      setAddStudentName('');
      setAddStudentEmail('');
    } catch (err) {
      onNotify({ type: 'error', title: 'Could not add student', message: err.message });
    }
  };

  const handleToggleAssignments = async () => {
    if (orgAssignments) {
      setOrgAssignments(null);
      return;
    }
    setLoadingAssignments(true);
    try {
      const list = await onOrganizerLoadAssignments();
      setOrgAssignments(list);
    } catch (err) {
      onNotify({ type: 'error', title: 'Could not load list', message: err.message });
    } finally {
      setLoadingAssignments(false);
    }
  };

  const handleDownloadAssignments = () => {
    if (!orgAssignments) return;
    const text = formatCircleAssignmentsText(
      orgAssignments,
      session?.classInfo?.generatedAt
    );
    downloadTextFile('christmas-friend-assignments.txt', text);
    onNotify({
      type: 'success',
      title: 'Downloaded Results 📄',
      message: 'Saved christmas-friend-assignments.txt',
    });
  };

  if (sessionLoading) {
    return (
      <section id="generate" className="relative scroll-mt-28 bg-[#F8F5EB] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF7] p-12 shadow-lg">
            <Sparkles className="mx-auto h-8 w-8 animate-pulse text-[#D4AF37]" />
            <p className="mt-3 text-sm font-semibold text-[#0B3D2E]">
              Loading your Christmas Friend Circle...
            </p>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================
  // AUTHENTICATED STUDENT VIEW
  // =========================================================
  if (session?.role === 'participant') {
    const { classInfo, participant } = session;
    return (
      <section
        id="generate"
        className="relative scroll-mt-28 overflow-hidden bg-[#F8F5EB] pb-24 pt-6 sm:pb-28 sm:pt-10"
      >
        <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]">
            <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F8F5EB] text-3xl shadow-inner ring-1 ring-[#D4AF37]/35">
                    {participant.avatar}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C62828]">
                      Christmas Circle Member
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#081C15] sm:text-3xl">
                      Welcome, {participant.name}!
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-[#0B3D2E]/65">
                      {participant.email}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
                  <button
                    type="button"
                    onClick={onRefreshMe}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0B3D2E]/18 bg-[#F8F5EB] px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:border-[#D4AF37]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C62828]/25 bg-[#C62828]/8 px-3.5 py-2 text-xs font-semibold text-[#C62828] transition hover:bg-[#C62828]/15"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </button>
                </div>
              </div>

              <div className="mt-8">
                {!classInfo.isGenerated ? (
                  <div className="rounded-3xl border border-dashed border-[#D4AF37]/50 bg-[#F8F5EB]/85 p-8 text-center">
                    <span aria-hidden="true" className="text-5xl">
                      🎄
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#081C15]">
                      You&apos;re in the Christmas Friend Circle!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#0B3D2E]/75">
                      Waiting for the organizer to shuffle the magic. Check the tally
                      below to make sure everyone has joined!
                    </p>
                    <button
                      type="button"
                      onClick={onRefreshMe}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF7] transition hover:bg-[#14532D]"
                    >
                      <RefreshCw className="h-4 w-4 text-[#F3DC8A]" />
                      Check If Shuffled
                    </button>
                  </div>
                ) : revealedMatch ? (
                  <MiniGiftReveal
                    key={`${revealedMatch.giver.id}-${revealedMatch.receiver.id}`}
                    giver={revealedMatch.giver}
                    receiver={revealedMatch.receiver}
                    onCopy={() =>
                      handleCopySingle(
                        revealedMatch.giver.name,
                        revealedMatch.receiver.name
                      )
                    }
                    onHide={() => setRevealedMatch(null)}
                  />
                ) : (
                  <div className="evergreen-card rounded-3xl border border-[#D4AF37]/45 p-8 text-center text-[#FFFDF7] shadow-xl">
                    <span aria-hidden="true" className="text-5xl">
                      🎁
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
                      Your Christmas Friend Is Ready!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#FFFDF7]/80">
                      Click below to unwrap your assigned Christmas Friend!
                    </p>
                    <motion.button
                      type="button"
                      disabled={revealing}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleRevealClick}
                      className="mt-6 inline-flex items-center gap-2.5 rounded-2xl bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#081C15] shadow-[0_12px_28px_rgba(212,175,55,0.38)] transition hover:bg-[#F3DC8A] disabled:opacity-60"
                    >
                      <Gift className="h-5 w-5" />
                      {revealing
                        ? 'Opening...'
                        : participant.hasRevealed
                        ? 'View My Christmas Friend Again'
                        : 'Reveal My Christmas Friend'}
                    </motion.button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <TallyCircleCard
            circle={circle}
            loading={loadingCircle}
            onRefresh={onRefreshCircle}
            highlightId={participant.id}
          />
        </div>
      </section>
    );
  }

  // =========================================================
  // AUTHENTICATED ORGANIZER CONSOLE
  // =========================================================
  if (session?.role === 'organizer') {
    const { classInfo, participants = [] } = session;
    const revealedCount = participants.filter((p) => p.hasRevealed).length;
    const canShuffle = participants.length >= 2;
    const progressPct =
      participants.length > 0 ? Math.round((revealedCount / participants.length) * 100) : 0;

    return (
      <section
        id="generate"
        className="relative scroll-mt-28 overflow-hidden bg-[#F8F5EB] pb-24 pt-6 sm:pb-28 sm:pt-10"
      >
        <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]">
            <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-6 lg:flex-row lg:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3D2E] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#F3DC8A]">
                    <KeyRound className="h-3.5 w-3.5" />
                    Organizer Console • PIN Verified
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold text-[#081C15]">
                    Manage the Christmas Circle 🎄
                  </h2>
                  <p className="mt-1 text-xs text-[#0B3D2E]/72 sm:text-sm">
                    Verify the tally below, then shuffle once everyone has joined!
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
                  <button
                    type="button"
                    onClick={handleShareWebsite}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#081C15] transition hover:bg-[#F3DC8A]"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    Share Link
                  </button>
                  <button
                    type="button"
                    onClick={onRefreshMe}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0B3D2E]/18 bg-[#F8F5EB] px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:border-[#D4AF37]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C62828]/25 bg-[#C62828]/8 px-3.5 py-2 text-xs font-semibold text-[#C62828] transition hover:bg-[#C62828]/15"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Lock &amp; Log Out
                  </button>
                </div>
              </div>

              {/* Status Cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/60">
                    Friends Joined
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#081C15]">
                    {participants.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/60">
                    Circle Status
                  </p>
                  <p className="mt-1 text-base font-bold text-[#14532D]">
                    {classInfo.isGenerated ? 'Shuffled & Locked 🔒' : 'Open for Signups'}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/60">
                    Revealed Progress
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="font-display text-2xl font-bold text-[#081C15]">
                      {revealedCount}/{participants.length}
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#0B3D2E]/12">
                      <div
                        className="h-full rounded-full bg-[#14532D] transition-all duration-500"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Roster */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#081C15]">
                  <Users className="h-5 w-5 text-[#C62828]" />
                  Joined Members ({participants.length})
                </h3>

                {!classInfo.isGenerated && (
                  <button
                    type="button"
                    onClick={() => setShowAddForm((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {showAddForm ? 'Close' : 'Add Member Manually'}
                  </button>
                )}
              </div>

              <AnimatePresence>
                {showAddForm && !classInfo.isGenerated && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleAddStudentSubmit}
                    className="mt-3 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#F8F5EB] p-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        id="manual-student-name"
                        name="manualStudentName"
                        type="text"
                        value={addStudentName}
                        onChange={(e) => setAddStudentName(e.target.value)}
                        placeholder="Full Name"
                        autoComplete="off"
                        maxLength={40}
                        className="rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none"
                      />
                      <input
                        id="manual-student-email"
                        name="manualStudentEmail"
                        type="email"
                        value={addStudentEmail}
                        onChange={(e) => setAddStudentEmail(e.target.value)}
                        placeholder="Email Address"
                        autoComplete="off"
                        maxLength={120}
                        className="rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-sm font-semibold text-[#FFFDF7] transition hover:bg-[#14532D]"
                      >
                        Add to Circle
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {participants.length === 0 ? (
                <div className="mt-4 rounded-2xl border-2 border-dashed border-[#0B3D2E]/15 bg-[#F8F5EB]/70 px-6 py-10 text-center">
                  <span aria-hidden="true" className="text-3xl">
                    🎅
                  </span>
                  <p className="mt-2 text-sm font-semibold text-[#0B3D2E]">
                    Nobody has joined yet!
                  </p>
                  <p className="mt-1 text-xs text-[#0B3D2E]/60">
                    Share the website link so everyone can join with their Name and Email.
                  </p>
                </div>
              ) : (
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {participants.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/30 bg-[#FFFDF7] px-3.5 py-2.5 shadow-sm"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F5EB] text-lg ring-1 ring-[#D4AF37]/25"
                        >
                          {p.avatar}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#081C15]">
                            {p.name}
                          </p>
                          <p className="truncate text-[11px] text-[#0B3D2E]/60">
                            {p.email}
                          </p>
                          {classInfo.isGenerated && (
                            <p className="text-[10px] font-bold uppercase text-[#14532D]">
                              {p.hasRevealed ? 'Revealed ✓' : 'Waiting'}
                            </p>
                          )}
                        </div>
                      </div>

                      {!classInfo.isGenerated && (
                        <button
                          type="button"
                          onClick={() => onOrganizerRemoveStudent(p.id, p.name)}
                          aria-label={`Remove ${p.name}`}
                          className="shrink-0 rounded-lg p-1.5 text-[#0B3D2E]/45 transition hover:bg-[#C62828]/12 hover:text-[#C62828]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* Organizer Controls */}
              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#0B3D2E]/10 pt-6 sm:flex-row">
                {!classInfo.isGenerated ? (
                  <motion.button
                    type="button"
                    disabled={!canShuffle}
                    whileHover={canShuffle ? { scale: 1.025, y: -2 } : {}}
                    whileTap={canShuffle ? { scale: 0.98 } : {}}
                    onClick={onOrganizerGenerate}
                    className={`inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-base font-bold transition sm:w-auto ${
                      canShuffle
                        ? 'bg-gradient-to-r from-[#C62828] via-[#D83430] to-[#B71C1C] text-[#FFFDF7] shadow-[0_14px_34px_rgba(198,40,40,0.35)] ring-1 ring-[#F3DC8A]/45'
                        : 'bg-[#0B3D2E]/15 text-[#0B3D2E]/45'
                    }`}
                  >
                    <Sparkles className="h-5 w-5 text-[#F3DC8A]" />
                    Shuffle the Christmas Magic!
                  </motion.button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleToggleAssignments}
                      disabled={loadingAssignments}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-2.5 text-sm font-bold text-[#FFFDF7] transition hover:bg-[#14532D]"
                    >
                      {orgAssignments ? (
                        <>
                          <EyeOff className="h-4 w-4 text-[#F3DC8A]" />
                          Hide Assignments
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 text-[#F3DC8A]" />
                          {loadingAssignments ? 'Loading...' : 'View All Assignments'}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onOrganizerGenerate}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Regenerate
                    </button>
                    <button
                      type="button"
                      onClick={onRequestResetAssignments}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#C62828]/25 bg-[#C62828]/8 px-4 py-2.5 text-xs font-semibold text-[#C62828] transition hover:bg-[#C62828]/15"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset Pairings
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onRequestClearCircle}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C62828]/80 transition hover:text-[#C62828]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear All Members
                </button>
              </div>

              {/* Spoiler-Protected Organizer Assignments */}
              {orgAssignments && (
                <div className="mt-7 rounded-3xl border border-[#D4AF37]/35 bg-[#F8F5EB]/85 p-5 sm:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#081C15]">
                        Complete Christmas Friend Assignments
                      </h4>
                      <p className="text-xs text-[#0B3D2E]/65">
                        Every member is matched with exactly one different person.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            formatCircleAssignmentsText(
                              orgAssignments,
                              classInfo.generatedAt
                            ),
                            'Complete List Copied! 🎄',
                            `Copied all ${orgAssignments.length} assignments.`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] hover:bg-[#FFFDF7]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy All
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadAssignments}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-3.5 py-2 text-xs font-semibold text-[#FFFDF7] hover:bg-[#14532D]"
                      >
                        <Download className="h-3.5 w-3.5 text-[#F3DC8A]" />
                        Download (.txt)
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {orgAssignments.map((pair) => (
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
            </div>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================
  // SIGNED-OUT PORTAL + PUBLIC CHRISTMAS FRIEND CIRCLE TALLY
  // =========================================================
  return (
    <section
      id="generate"
      className="relative scroll-mt-28 overflow-hidden bg-[#F8F5EB] pb-24 pt-6 sm:pb-28 sm:pt-10"
    >
      <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]">
          <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C62828]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C62828]">
                🎅 Join the Celebration
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#081C15] sm:text-4xl">
                Who&apos;s Celebrating Christmas With You?
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#0B3D2E]/75 sm:text-base">
                Enter your <strong>Name</strong> and <strong>Email</strong> to join the
                circle or sign back in to reveal your Christmas Friend.
              </p>
            </div>

            {/* Student / Organizer Toggle */}
            <div className="mx-auto mt-7 flex max-w-md rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setRoleTab('student');
                  setFormError('');
                }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  roleTab === 'student'
                    ? 'bg-[#0B3D2E] text-[#FFFDF7] shadow'
                    : 'text-[#0B3D2E]/75 hover:text-[#081C15]'
                }`}
              >
                <Gift
                  className={`h-4 w-4 ${
                    roleTab === 'student' ? 'text-[#F3DC8A]' : 'text-[#0B3D2E]/65'
                  }`}
                />
                Join / Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoleTab('organizer');
                  setFormError('');
                }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  roleTab === 'organizer'
                    ? 'bg-[#0B3D2E] text-[#FFFDF7] shadow'
                    : 'text-[#0B3D2E]/75 hover:text-[#081C15]'
                }`}
              >
                <KeyRound
                  className={`h-4 w-4 ${
                    roleTab === 'organizer' ? 'text-[#F3DC8A]' : 'text-[#0B3D2E]/65'
                  }`}
                />
                Organizer
              </button>
            </div>

            {roleTab === 'student' ? (
              <div className="mt-6 rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/75 p-5 sm:p-7">
                <form onSubmit={handleStudentSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                      >
                        <User className="h-3.5 w-3.5 text-[#C62828]" />
                        Full Name
                      </label>
                      <input
                        id="student-name"
                        name="studentName"
                        type="text"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          setFormError('');
                        }}
                        placeholder="e.g., Alex Thomas"
                        maxLength={40}
                        autoComplete="name"
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-4 py-3 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-email"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#C62828]" />
                        Email Address
                      </label>
                      <input
                        id="student-email"
                        name="studentEmail"
                        type="email"
                        value={studentEmail}
                        onChange={(e) => {
                          setStudentEmail(e.target.value);
                          setFormError('');
                        }}
                        placeholder="e.g., alex@example.com"
                        maxLength={120}
                        autoComplete="email"
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-4 py-3 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                      />
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[#0B3D2E]/68">
                    First time here? You&apos;ll automatically be added to the Christmas
                    Friend Circle. Already joined? Enter the same Name &amp; Email to log
                    back in and check your match!
                  </p>

                  {formError && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 rounded-xl bg-[#C62828]/10 px-3.5 py-2.5 text-xs font-medium text-[#C62828]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#C62828] via-[#D83430] to-[#B71C1C] px-7 py-3.5 text-sm font-bold text-[#FFFDF7] shadow-[0_12px_30px_rgba(198,40,40,0.34)] transition hover:brightness-105 disabled:opacity-60"
                  >
                    <LogIn className="h-4 w-4 text-[#F3DC8A]" />
                    {submitting ? 'Entering Circle...' : 'Join / Sign In'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/75 p-5 sm:p-7">
                <form
                  onSubmit={handleOrganizerSubmit}
                  className="mx-auto max-w-md space-y-4 text-center"
                  noValidate
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D2E] text-[#F3DC8A] shadow-md">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#081C15]">
                      Organizer Access Only
                    </h3>
                    <p className="mt-1 text-xs text-[#0B3D2E]/70">
                      Enter the secret Organizer PIN to manage the circle, shuffle
                      pairings, or view results.
                    </p>
                  </div>

                  <div className="relative text-left">
                    <label
                      htmlFor="org-pin"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      Organizer PIN
                    </label>
                    <input
                      id="org-pin"
                      name="organizerPin"
                      type={showOrgPin ? 'text' : 'password'}
                      value={orgPinInput}
                      onChange={(e) => {
                        setOrgPinInput(e.target.value);
                        setFormError('');
                      }}
                      placeholder="Enter Organizer PIN"
                      autoComplete="current-password"
                      maxLength={32}
                      className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] py-3 pl-4 pr-11 text-center font-mono text-base tracking-[0.18em] text-[#081C15] placeholder:font-sans placeholder:text-sm placeholder:tracking-normal focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOrgPin((s) => !s)}
                      aria-label={showOrgPin ? 'Hide Organizer PIN' : 'Show Organizer PIN'}
                      className="absolute bottom-2.5 right-3 rounded-lg p-1 text-[#0B3D2E]/50 hover:text-[#0B3D2E]"
                    >
                      {showOrgPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-[#C62828]/10 px-3.5 py-2.5 text-xs font-medium text-[#C62828]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0B3D2E] px-7 py-3.5 text-sm font-bold text-[#FFFDF7] shadow-md transition hover:bg-[#14532D] disabled:opacity-60"
                  >
                    <KeyRound className="h-4 w-4 text-[#F3DC8A]" />
                    {submitting ? 'Verifying...' : 'Unlock Organizer Console'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Always-visible Christmas Friend Circle Tally */}
        <TallyCircleCard
          circle={circle}
          loading={loadingCircle}
          onRefresh={onRefreshCircle}
        />
      </div>
    </section>
  );
}
