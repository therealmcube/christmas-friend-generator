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
  GraduationCap,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  downloadTextFile,
  formatAssignmentText,
} from '../utils/generateAssignments.js';
import { formatClassAssignmentsText } from '../utils/supabaseApi.js';

function MiniGiftReveal({ giver, receiver, className, onCopy, onHide }) {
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
              <span aria-hidden="true" className="opacity-50">•</span>
              <span>Class {className}</span>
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

export default function ClassPortal({
  classes,
  loadingClasses,
  onRefreshClasses,
  session,
  sessionLoading,
  onStudentRegister,
  onStudentLogin,
  onOrganizerCreate,
  onOrganizerLogin,
  onLogout,
  onRefreshMe,
  onRevealMyFriend,
  onOrganizerAddStudent,
  onOrganizerRemoveStudent,
  onOrganizerUnlockStudent,
  onOrganizerGenerate,
  onOrganizerLoadAssignments,
  onRequestResetAssignments,
  onRequestDeleteClass,
  onNotify,
  initialClassName = '',
}) {
  const [roleTab, setRoleTab] = useState('student');
  const [studentMode, setStudentMode] = useState('login');
  const [orgMode, setOrgMode] = useState('create');

  // Auth form fields
  const [classNameInput, setClassNameInput] = useState(initialClassName);
  const [studentName, setStudentName] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Student reveal state
  const [revealedMatch, setRevealedMatch] = useState(null);
  const [revealing, setRevealing] = useState(false);

  // Organizer dashboard state
  const [showAddForm, setShowAddForm] = useState(false);
  const [addStudentName, setAddStudentName] = useState('');
  const [addStudentPin, setAddStudentPin] = useState('');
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

  const handleShareClassLink = async (clsName) => {
    const url = new URL(window.location.href);
    url.searchParams.set('class', clsName);
    url.hash = 'generate';
    const shareUrl = url.toString();

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Christmas Friend — Class ${clsName} 🎄`,
          text: `Join our Class ${clsName} Christmas Friend circle using your Name, Class, and personal PIN!`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    copyText(
      shareUrl,
      'Class Invite Link Copied! 🔗',
      `Share this link with Class ${clsName} so their class is pre-filled.`
    );
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!classNameInput.trim()) {
      setFormError('Please select or enter your class.');
      return;
    }
    if (!studentName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (pinInput.trim().length < 4) {
      setFormError('Your personal PIN/password must be at least 4 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (studentMode === 'register') {
        await onStudentRegister(classNameInput, studentName, pinInput);
      } else {
        await onStudentLogin(classNameInput, studentName, pinInput);
      }
      setPinInput('');
    } catch (err) {
      setFormError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOrganizerSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!classNameInput.trim()) {
      setFormError('Please enter a class name (e.g., 10A, CS-2026).');
      return;
    }
    if (pinInput.trim().length < 4) {
      setFormError('Organizer PIN/password must be at least 4 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (orgMode === 'create') {
        await onOrganizerCreate(classNameInput, pinInput);
      } else {
        await onOrganizerLogin(classNameInput, pinInput);
      }
      setPinInput('');
    } catch (err) {
      setFormError(err.message || 'Could not open organizer console.');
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
    if (!addStudentName.trim() || addStudentPin.trim().length < 4) {
      onNotify({
        type: 'error',
        title: 'Check details',
        message: 'Enter a student name and a temporary PIN (4+ characters).',
      });
      return;
    }
    try {
      await onOrganizerAddStudent(addStudentName, addStudentPin);
      setAddStudentName('');
      setAddStudentPin('');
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
    if (!orgAssignments || !session?.classInfo) return;
    const text = formatClassAssignmentsText(
      orgAssignments,
      session.classInfo.name,
      session.classInfo.generatedAt
    );
    const safeName = session.classInfo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(`christmas-friend-${safeName}.txt`, text);
    onNotify({
      type: 'success',
      title: 'Downloaded Results 📄',
      message: `Saved christmas-friend-${safeName}.txt`,
    });
  };

  // =========================================================
  // RENDER: LOADING EXISTING SESSION
  // =========================================================
  if (sessionLoading) {
    return (
      <section id="generate" className="relative scroll-mt-24 bg-[#F8F5EB] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF7] p-12 shadow-lg">
            <Sparkles className="mx-auto h-8 w-8 animate-pulse text-[#D4AF37]" />
            <p className="mt-3 text-sm font-semibold text-[#0B3D2E]">
              Connecting to your Christmas circle...
            </p>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================
  // RENDER: AUTHENTICATED STUDENT VIEW
  // =========================================================
  if (session?.role === 'participant') {
    const { classInfo, participant } = session;
    return (
      <section
        id="generate"
        className="relative scroll-mt-28 overflow-hidden bg-[#F8F5EB] pb-24 pt-6 sm:pb-28 sm:pt-10"
      >
        <div className="relative z-20 mx-auto max-w-3xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]"
          >
            <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
              {/* Student Header */}
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F8F5EB] text-3xl shadow-inner ring-1 ring-[#D4AF37]/35">
                    {participant.avatar}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C62828]">
                      Class {classInfo.name}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#081C15] sm:text-3xl">
                      Welcome, {participant.name}!
                    </h2>
                    <p className="mt-0.5 text-xs text-[#0B3D2E]/70">
                      {classInfo.participantCount}{' '}
                      {classInfo.participantCount === 1 ? 'student' : 'students'} in your
                      class circle
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onRefreshMe}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/18 bg-[#F8F5EB] px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:border-[#D4AF37]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#C62828]/25 bg-[#C62828]/8 px-3.5 py-2 text-xs font-semibold text-[#C62828] transition hover:bg-[#C62828]/15"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </button>
                </div>
              </div>

              {/* Match Reveal Area */}
              <div className="mt-8">
                {!classInfo.isGenerated ? (
                  <div className="rounded-3xl border border-dashed border-[#D4AF37]/50 bg-[#F8F5EB]/85 p-8 text-center">
                    <span aria-hidden="true" className="text-5xl">
                      🎄
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#081C15]">
                      You&apos;re in the Christmas Circle!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#0B3D2E]/75">
                      Waiting for your Class <strong>{classInfo.name}</strong> organizer
                      to shuffle the magic. Check back anytime from any device using your
                      Name, Class, and personal PIN!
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
                    className={classInfo.name}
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
                      Only your account can decrypt and view your match. Nobody else in
                      Class {classInfo.name} can see it.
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

              <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-[#0B3D2E]/60">
                <ShieldCheck className="h-3.5 w-3.5 text-[#14532D]" />
                Secured with server-side bcrypt PIN verification &amp; private session
                access.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  // =========================================================
  // RENDER: AUTHENTICATED ORGANIZER CONSOLE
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
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]"
          >
            <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
              {/* Top Organizer Header */}
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-6 lg:flex-row lg:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3D2E] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#F3DC8A]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Organizer Console • Class {classInfo.name}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold text-[#081C15]">
                    Manage Your Class Circle 🎄
                  </h2>
                  <p className="mt-1 text-xs text-[#0B3D2E]/72 sm:text-sm">
                    Share the invite link so students register with their own Name +
                    Class + personal PIN.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
                  <button
                    type="button"
                    onClick={() => handleShareClassLink(classInfo.name)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#081C15] transition hover:bg-[#F3DC8A]"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    Share Class Link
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
                    Log Out
                  </button>
                </div>
              </div>

              {/* Status Bar */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/60">
                    Students Joined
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

              {/* Roster Header & Manual Add */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#081C15]">
                  <Users className="h-5 w-5 text-[#C62828]" />
                  Class {classInfo.name} Roster
                </h3>

                {!classInfo.isGenerated && (
                  <button
                    type="button"
                    onClick={() => setShowAddForm((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {showAddForm ? 'Close' : 'Add Student Manually'}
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
                        placeholder="Student Name"
                        autoComplete="off"
                        maxLength={40}
                        className="rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none"
                      />
                      <input
                        id="manual-student-pin"
                        name="manualStudentPin"
                        type="text"
                        value={addStudentPin}
                        onChange={(e) => setAddStudentPin(e.target.value)}
                        placeholder="Temp PIN (4+ chars)"
                        autoComplete="off"
                        maxLength={32}
                        className="rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-sm font-semibold text-[#FFFDF7] transition hover:bg-[#14532D]"
                      >
                        Add to Class
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Roster List */}
              {participants.length === 0 ? (
                <div className="mt-4 rounded-2xl border-2 border-dashed border-[#0B3D2E]/15 bg-[#F8F5EB]/70 px-6 py-10 text-center">
                  <span aria-hidden="true" className="text-3xl">
                    🎅
                  </span>
                  <p className="mt-2 text-sm font-semibold text-[#0B3D2E]">
                    No students have joined Class {classInfo.name} yet!
                  </p>
                  <p className="mt-1 text-xs text-[#0B3D2E]/60">
                    Click &ldquo;Share Class Link&rdquo; above so everyone can register
                    from their phones.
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
                          <p className="text-[11px] text-[#0B3D2E]/60">
                            {p.hasRevealed
                              ? 'Revealed ✓'
                              : classInfo.isGenerated
                              ? 'Waiting to reveal'
                              : 'Joined'}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        {p.isLocked && (
                          <button
                            type="button"
                            onClick={() => onOrganizerUnlockStudent(p.id, p.name)}
                            title={`Unlock ${p.name}'s account`}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#C62828]/12 px-2 py-1 text-[10px] font-bold text-[#C62828] hover:bg-[#C62828]/20"
                          >
                            <Unlock className="h-3 w-3" />
                            Unlock
                          </button>
                        )}
                        {!classInfo.isGenerated && (
                          <button
                            type="button"
                            onClick={() => onOrganizerRemoveStudent(p.id, p.name)}
                            aria-label={`Remove ${p.name}`}
                            className="rounded-lg p-1.5 text-[#0B3D2E]/45 transition hover:bg-[#C62828]/12 hover:text-[#C62828]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Primary Organizer Controls */}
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
                  onClick={onRequestDeleteClass}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C62828]/80 transition hover:text-[#C62828]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete Class
                </button>
              </div>

              {/* Optional Spoiler-Protected Assignments Grid */}
              {orgAssignments && (
                <div className="mt-7 rounded-3xl border border-[#D4AF37]/35 bg-[#F8F5EB]/85 p-5 sm:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#081C15]">
                        Class {classInfo.name} Complete Assignments
                      </h4>
                      <p className="text-xs text-[#0B3D2E]/65">
                        Every student is paired with one different classmate inside Class{' '}
                        {classInfo.name}.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            formatClassAssignmentsText(
                              orgAssignments,
                              classInfo.name,
                              classInfo.generatedAt
                            ),
                            'Complete List Copied! 🎄',
                            `Copied all ${orgAssignments.length} assignments for Class ${classInfo.name}.`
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
          </motion.div>
        </div>
      </section>
    );
  }

  // =========================================================
  // RENDER: SIGNED-OUT LOGIN / REGISTER / ORGANIZER PORTAL
  // =========================================================
  return (
    <section
      id="generate"
      className="relative scroll-mt-28 overflow-hidden bg-[#F8F5EB] pb-24 pt-6 sm:pb-28 sm:pt-10"
    >
      <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/55 via-[#C62828]/20 to-[#D4AF37]/55 p-[1.5px] shadow-[0_24px_70px_rgba(11,61,46,0.12)]"
        >
          <div className="rounded-[calc(2rem-1.5px)] bg-[#FFFDF7] p-6 sm:p-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C62828]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C62828]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Live Multi-Device Sync
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#081C15] sm:text-4xl">
                Join Your Class Christmas Circle
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#0B3D2E]/75 sm:text-base">
                Every student joins from their own phone using{' '}
                <strong>Name + Class + a personal PIN</strong> — matches stay private on
                the server within each class.
              </p>
            </div>

            {/* Role Toggle */}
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
                Student Portal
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

            {/* Live Available Classes Chips */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0B3D2E]/65">
                  Active Classes ({classes.length})
                </p>
                <button
                  type="button"
                  onClick={onRefreshClasses}
                  disabled={loadingClasses}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#C62828]"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${loadingClasses ? 'animate-spin' : ''}`}
                  />
                  Refresh
                </button>
              </div>

              {classes.length > 0 ? (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {classes.map((cls) => {
                    const selected =
                      classNameInput.trim().toLocaleLowerCase() ===
                      cls.name.trim().toLocaleLowerCase();
                    return (
                      <button
                        key={cls.id}
                        type="button"
                        onClick={() => {
                          setClassNameInput(cls.name);
                          setFormError('');
                        }}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          selected
                            ? 'border-[#C62828] bg-[#C62828] text-[#FFFDF7] shadow-sm'
                            : 'border-[#0B3D2E]/15 bg-[#F8F5EB] text-[#081C15] hover:border-[#D4AF37]'
                        }`}
                      >
                        <GraduationCap className="h-3.5 w-3.5" />
                        <span>{cls.name}</span>
                        <span className={selected ? 'text-[#FFFDF7]/80' : 'text-[#0B3D2E]/55'}>
                          {cls.participantCount} joined
                          {cls.isGenerated ? ' • Shuffled' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-dashed border-[#0B3D2E]/18 bg-[#F8F5EB]/70 px-4 py-3 text-xs text-[#0B3D2E]/70">
                  <span>No classes created yet.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setRoleTab('organizer');
                      setOrgMode('create');
                      setFormError('');
                    }}
                    className="font-bold text-[#C62828] underline underline-offset-4 hover:text-[#0B3D2E]"
                  >
                    Create the first class →
                  </button>
                </div>
              )}
            </div>

            {/* Form Card */}
            {roleTab === 'student' ? (
              <div className="mt-6 rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/70 p-5 sm:p-7">
                <div className="mb-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStudentMode('login');
                      setFormError('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      studentMode === 'login'
                        ? 'bg-[#C62828] text-[#FFFDF7] shadow-sm'
                        : 'bg-white text-[#0B3D2E] hover:bg-[#FFFDF7]'
                    }`}
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStudentMode('register');
                      setFormError('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      studentMode === 'register'
                        ? 'bg-[#C62828] text-[#FFFDF7] shadow-sm'
                        : 'bg-white text-[#0B3D2E] hover:bg-[#FFFDF7]'
                    }`}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    First Time? Register
                  </button>
                </div>

                <form onSubmit={handleStudentSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                      >
                        Your Name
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
                        placeholder="e.g., Alex"
                        maxLength={40}
                        autoComplete="username"
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-4 py-3 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-class"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                      >
                        Your Class
                      </label>
                      <input
                        id="student-class"
                        name="studentClass"
                        type="text"
                        list="class-suggestions"
                        value={classNameInput}
                        onChange={(e) => {
                          setClassNameInput(e.target.value);
                          setFormError('');
                        }}
                        placeholder="e.g., 10A or S6 CS"
                        autoComplete="organization"
                        maxLength={40}
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-4 py-3 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                      />
                      <datalist id="class-suggestions">
                        {classes.map((cls) => (
                          <option key={cls.id} value={cls.name} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="student-pin"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#C62828]" />
                      {studentMode === 'register'
                        ? 'Create Personal PIN / Password (4+ chars)'
                        : 'Your Personal PIN / Password'}
                    </label>
                    <div className="relative">
                      <input
                        id="student-pin"
                        type={showPin ? 'text' : 'password'}
                        value={pinInput}
                        onChange={(e) => {
                          setPinInput(e.target.value);
                          setFormError('');
                        }}
                        placeholder={
                          studentMode === 'register'
                            ? 'Keep this private so classmates cannot peek!'
                            : 'Enter your personal PIN'
                        }
                        maxLength={32}
                        autoComplete={
                          studentMode === 'register' ? 'new-password' : 'current-password'
                        }
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] py-3 pl-4 pr-11 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPin((s) => !s)}
                        aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#0B3D2E]/50 hover:text-[#0B3D2E]"
                      >
                        {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs text-[#0B3D2E]/65">
                      Why a PIN? Name + Class alone isn&apos;t secret—your personal PIN is
                      bcrypt-hashed on the server so only <strong>you</strong> can view
                      your Christmas Friend.
                    </p>
                  </div>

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
                    {studentMode === 'register' ? (
                      <>
                        <UserPlus className="h-4 w-4 text-[#F3DC8A]" />
                        {submitting ? 'Joining...' : 'Join My Class Circle'}
                      </>
                    ) : (
                      <>
                        <LogIn className="h-4 w-4 text-[#F3DC8A]" />
                        {submitting ? 'Signing In...' : 'Sign In & Check My Match'}
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F5EB]/70 p-5 sm:p-7">
                <div className="mb-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOrgMode('create');
                      setFormError('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      orgMode === 'create'
                        ? 'bg-[#0B3D2E] text-[#FFFDF7] shadow-sm'
                        : 'bg-white text-[#0B3D2E] hover:bg-[#FFFDF7]'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Create Class
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOrgMode('manage');
                      setFormError('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      orgMode === 'manage'
                        ? 'bg-[#0B3D2E] text-[#FFFDF7] shadow-sm'
                        : 'bg-white text-[#0B3D2E] hover:bg-[#FFFDF7]'
                    }`}
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Manage Existing Class
                  </button>
                </div>

                <form onSubmit={handleOrganizerSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="org-class"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      Class Name
                    </label>
                    <input
                      id="org-class"
                      name="organizerClass"
                      type="text"
                      value={classNameInput}
                      onChange={(e) => {
                        setClassNameInput(e.target.value);
                        setFormError('');
                      }}
                      placeholder="e.g., 10A, S6 CS, Design Batch"
                      autoComplete="organization"
                      maxLength={40}
                      className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] px-4 py-3 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="org-pin"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      <KeyRound className="h-3.5 w-3.5 text-[#C62828]" />
                      {orgMode === 'create'
                        ? 'Set Organizer PIN / Password (keep private!)'
                        : 'Organizer PIN / Password'}
                    </label>
                    <div className="relative">
                      <input
                        id="org-pin"
                        type={showPin ? 'text' : 'password'}
                        value={pinInput}
                        onChange={(e) => {
                          setPinInput(e.target.value);
                          setFormError('');
                        }}
                        placeholder="4 to 32 characters"
                        maxLength={32}
                        autoComplete={
                          orgMode === 'create' ? 'new-password' : 'current-password'
                        }
                        className="w-full rounded-xl border border-[#0B3D2E]/20 bg-[#FFFDF7] py-3 pl-4 pr-11 text-sm text-[#081C15] focus:border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPin((s) => !s)}
                        aria-label={showPin ? 'Hide Organizer PIN' : 'Show Organizer PIN'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#0B3D2E]/50 hover:text-[#0B3D2E]"
                      >
                        {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0B3D2E] px-7 py-3.5 text-sm font-bold text-[#FFFDF7] shadow-md transition hover:bg-[#14532D] disabled:opacity-60"
                  >
                    <Sparkles className="h-4 w-4 text-[#F3DC8A]" />
                    {orgMode === 'create'
                      ? submitting
                        ? 'Creating...'
                        : 'Create Class Circle'
                      : submitting
                      ? 'Opening...'
                      : 'Open Organizer Console'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
