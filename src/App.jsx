import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Snowfall from './components/Snowfall.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import ClassPortal from './components/ClassPortal.jsx';
import ChristmasAnimation from './components/ChristmasAnimation.jsx';
import Footer from './components/Footer.jsx';
import ToastContainer from './components/Toast.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import {
  clearSessionToken,
  createClass,
  fetchSessionMe,
  getSavedSessionToken,
  listClasses,
  loginParticipant,
  logoutSession,
  organizerAddParticipant,
  organizerDeleteClass,
  organizerFetchAssignments,
  organizerGenerate,
  organizerLogin,
  organizerRemoveParticipant,
  organizerResetAssignments,
  organizerUnlockParticipant,
  registerParticipant,
  revealMyFriend,
} from './utils/supabaseApi.js';

function getInitialClassFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('class') || '').trim();
  } catch {
    return '';
  }
}

export default function App() {
  const [classes, setClasses] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(() => Boolean(getSavedSessionToken()));
  const [initialClassName] = useState(getInitialClassFromUrl);

  const [isAnimating, setIsAnimating] = useState(false);
  const [confirmState, setConfirmState] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef(new Map());

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = toastTimersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
  }, []);

  const notify = useCallback(
    ({ type = 'success', title, message, duration = 3600 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      const timer = setTimeout(() => dismissToast(id), duration);
      toastTimersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const refreshClasses = useCallback(async () => {
    setLoadingClasses(true);
    try {
      const list = await listClasses();
      setClasses(list);
    } catch (err) {
      notify({
        type: 'error',
        title: 'Could not load classes',
        message: err.message || 'Check your connection and try again.',
      });
    } finally {
      setLoadingClasses(false);
    }
  }, [notify]);

  // Initial load: fetch class metadata + restore existing session
  useEffect(() => {
    let active = true;

    async function bootstrap() {
      try {
        const list = await listClasses();
        if (active) setClasses(list);
      } catch {
        // silent initial retry via manual refresh
      } finally {
        if (active) setLoadingClasses(false);
      }

      const token = getSavedSessionToken();
      if (!token) {
        if (active) setSessionLoading(false);
        return;
      }

      try {
        const me = await fetchSessionMe(token);
        if (active && me) {
          setSession(me);
        }
      } catch {
        clearSessionToken();
        if (active) setSession(null);
      } finally {
        if (active) setSessionLoading(false);
      }
    }

    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const handleSessionError = useCallback(
    (err) => {
      if (err?.expired) {
        clearSessionToken();
        setSession(null);
        notify({
          type: 'info',
          title: 'Session Expired',
          message: 'Please sign in again with your Name, Class, and PIN.',
        });
      }
      throw err;
    },
    [notify]
  );

  const handleRefreshMe = useCallback(async () => {
    try {
      const me = await fetchSessionMe();
      if (me) setSession(me);
      await refreshClasses();
      notify({
        type: 'info',
        title: 'Synced!',
        message: 'Latest class status loaded from the cloud.',
        duration: 2000,
      });
    } catch (err) {
      try {
        handleSessionError(err);
      } catch {
        notify({ type: 'error', title: 'Refresh failed', message: err.message });
      }
    }
  }, [refreshClasses, handleSessionError, notify]);

  const handleStudentRegister = useCallback(
    async (className, name, pin) => {
      const data = await registerParticipant(className, name, pin);
      setSession(data);
      refreshClasses();
      notify({
        type: 'magic',
        title: `Welcome to Class ${data.classInfo.name}! 🎄`,
        message: `Registered as ${data.participant.name}. Your personal PIN keeps your match private!`,
      });
      setTimeout(() => scrollToSection('generate'), 120);
    },
    [refreshClasses, notify, scrollToSection]
  );

  const handleStudentLogin = useCallback(
    async (className, name, pin) => {
      const data = await loginParticipant(className, name, pin);
      setSession(data);
      notify({
        type: 'success',
        title: `Welcome back, ${data.participant.name}!`,
        message: data.classInfo.isGenerated
          ? 'Your Christmas Friend is ready to reveal!'
          : 'Waiting for your organizer to shuffle the class.',
      });
      setTimeout(() => scrollToSection('generate'), 120);
    },
    [notify, scrollToSection]
  );

  const handleOrganizerCreate = useCallback(
    async (className, organizerPin) => {
      const data = await createClass(className, organizerPin);
      setSession(data);
      refreshClasses();
      notify({
        type: 'magic',
        title: `Class ${data.classInfo.name} Created! 🎄`,
        message: 'Share the class invite link so students can register from their phones.',
        duration: 4200,
      });
      setTimeout(() => scrollToSection('generate'), 120);
    },
    [refreshClasses, notify, scrollToSection]
  );

  const handleOrganizerLogin = useCallback(
    async (className, organizerPin) => {
      const data = await organizerLogin(className, organizerPin);
      setSession(data);
      notify({
        type: 'success',
        title: `Organizer Console Unlocked`,
        message: `Managing Class ${data.classInfo.name}.`,
      });
      setTimeout(() => scrollToSection('generate'), 120);
    },
    [notify, scrollToSection]
  );

  const handleLogout = useCallback(async () => {
    await logoutSession();
    setSession(null);
    refreshClasses();
    notify({
      type: 'info',
      title: 'Signed Out',
      message: 'Your session was securely ended.',
      duration: 2400,
    });
  }, [refreshClasses, notify]);

  const handleRevealMyFriend = useCallback(async () => {
    try {
      const data = await revealMyFriend();
      setSession((prev) =>
        prev?.role === 'participant'
          ? {
              ...prev,
              participant: {
                ...prev.participant,
                hasRevealed: true,
                revealedAt: data.revealedAt,
              },
            }
          : prev
      );
      return data;
    } catch (err) {
      return handleSessionError(err);
    }
  }, [handleSessionError]);

  const handleOrganizerAddStudent = useCallback(
    async (name, pin) => {
      try {
        const res = await organizerAddParticipant(name, pin);
        setSession((prev) => ({
          ...prev,
          classInfo: res.classInfo,
          participants: res.participants,
        }));
        refreshClasses();
        notify({
          type: 'success',
          title: 'Student Added',
          message: `${name.trim()} joined Class ${res.classInfo.name}.`,
        });
      } catch (err) {
        handleSessionError(err);
      }
    },
    [refreshClasses, handleSessionError, notify]
  );

  const handleOrganizerRemoveStudent = useCallback(
    async (id, name) => {
      try {
        const res = await organizerRemoveParticipant(id);
        setSession((prev) => ({
          ...prev,
          classInfo: res.classInfo,
          participants: res.participants,
        }));
        refreshClasses();
        notify({
          type: 'info',
          title: 'Student Removed',
          message: `${name} was removed from the class roster.`,
          duration: 2200,
        });
      } catch (err) {
        try {
          handleSessionError(err);
        } catch {
          notify({ type: 'error', title: 'Remove failed', message: err.message });
        }
      }
    },
    [refreshClasses, handleSessionError, notify]
  );

  const handleOrganizerUnlockStudent = useCallback(
    async (id, name) => {
      try {
        const res = await organizerUnlockParticipant(id);
        setSession((prev) => ({
          ...prev,
          participants: res.participants,
        }));
        notify({
          type: 'success',
          title: 'Account Unlocked',
          message: `${name} can try entering their PIN again.`,
        });
      } catch (err) {
        try {
          handleSessionError(err);
        } catch {
          notify({ type: 'error', title: 'Unlock failed', message: err.message });
        }
      }
    },
    [handleSessionError, notify]
  );

  const executeOrganizerGenerate = useCallback(async () => {
    try {
      const res = await organizerGenerate();
      setSession((prev) => ({
        ...prev,
        classInfo: res.classInfo,
        participants: res.participants,
      }));
      refreshClasses();
      setIsAnimating(true);
    } catch (err) {
      try {
        handleSessionError(err);
      } catch {
        notify({ type: 'error', title: 'Could not shuffle', message: err.message });
      }
    }
  }, [refreshClasses, handleSessionError, notify]);

  const handleOrganizerGenerate = useCallback(() => {
    if (session?.classInfo?.isGenerated) {
      setConfirmState({
        title: `Regenerate Class ${session.classInfo.name}?`,
        message:
          'This will replace every existing pairing in this class with brand-new random matches and reset everyone’s reveal status.',
        confirmLabel: 'Yes, Regenerate',
        variant: 'default',
        onConfirm: () => {
          setConfirmState(null);
          executeOrganizerGenerate();
        },
      });
      return;
    }
    executeOrganizerGenerate();
  }, [session, executeOrganizerGenerate]);

  const handleOrganizerLoadAssignments = useCallback(async () => {
    try {
      return await organizerFetchAssignments();
    } catch (err) {
      return handleSessionError(err);
    }
  }, [handleSessionError]);

  const handleRequestResetAssignments = useCallback(() => {
    if (!session?.classInfo) return;
    setConfirmState({
      title: `Reset Pairings for Class ${session.classInfo.name}?`,
      message:
        'All generated matches will be cleared and registration will reopen so latecomers can join. All existing students stay registered.',
      confirmLabel: 'Yes, Reset Pairings',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        try {
          const res = await organizerResetAssignments();
          setSession((prev) => ({
            ...prev,
            classInfo: res.classInfo,
            participants: res.participants,
          }));
          refreshClasses();
          notify({
            type: 'info',
            title: 'Pairings Reset',
            message: `Class ${res.classInfo.name} is open for new signups again.`,
          });
        } catch (err) {
          try {
            handleSessionError(err);
          } catch {
            notify({ type: 'error', title: 'Reset failed', message: err.message });
          }
        }
      },
    });
  }, [session, refreshClasses, handleSessionError, notify]);

  const handleRequestDeleteClass = useCallback(() => {
    if (!session?.classInfo) return;
    const clsName = session.classInfo.name;
    setConfirmState({
      title: `Delete Class ${clsName}?`,
      message:
        'This permanently deletes this class, all student accounts in it, and all assignments from Supabase. This cannot be undone.',
      confirmLabel: 'Yes, Delete Class',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        try {
          await organizerDeleteClass();
          setSession(null);
          refreshClasses();
          notify({
            type: 'info',
            title: 'Class Deleted',
            message: `Class ${clsName} has been permanently removed.`,
          });
        } catch (err) {
          try {
            handleSessionError(err);
          } catch {
            notify({ type: 'error', title: 'Delete failed', message: err.message });
          }
        }
      },
    });
  }, [session, refreshClasses, handleSessionError, notify]);

  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
    notify({
      type: 'magic',
      title: 'Ho Ho Ho! Magic Complete! 🎄',
      message: 'Students can now log in on their own phones to reveal their match!',
      duration: 4500,
    });
  }, [notify]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8F5EB]">
        <Snowfall intensity={isAnimating ? 'heavy' : 'normal'} />

        <Navbar hasCircle={Boolean(session)} onNavigate={scrollToSection} />

        <main>
          <Hero
            hasCircle={Boolean(session)}
            onCreateClick={() => scrollToSection('generate')}
            onHowItWorksClick={() => scrollToSection('how-it-works')}
            onViewResultsClick={() => scrollToSection('generate')}
          />

          <HowItWorks />

          <ClassPortal
            key={`${session?.role || 'guest'}-${session?.classInfo?.id || 'none'}-${session?.classInfo?.generatedAt || 'unshuffled'}`}
            classes={classes}
            loadingClasses={loadingClasses}
            onRefreshClasses={refreshClasses}
            session={session}
            sessionLoading={sessionLoading}
            onStudentRegister={handleStudentRegister}
            onStudentLogin={handleStudentLogin}
            onOrganizerCreate={handleOrganizerCreate}
            onOrganizerLogin={handleOrganizerLogin}
            onLogout={handleLogout}
            onRefreshMe={handleRefreshMe}
            onRevealMyFriend={handleRevealMyFriend}
            onOrganizerAddStudent={handleOrganizerAddStudent}
            onOrganizerRemoveStudent={handleOrganizerRemoveStudent}
            onOrganizerUnlockStudent={handleOrganizerUnlockStudent}
            onOrganizerGenerate={handleOrganizerGenerate}
            onOrganizerLoadAssignments={handleOrganizerLoadAssignments}
            onRequestResetAssignments={handleRequestResetAssignments}
            onRequestDeleteClass={handleRequestDeleteClass}
            onNotify={notify}
            initialClassName={initialClassName}
          />
        </main>

        <Footer onNavigate={scrollToSection} />

        <ChristmasAnimation
          open={isAnimating}
          onComplete={handleAnimationComplete}
        />

        <ConfirmModal
          open={Boolean(confirmState)}
          title={confirmState?.title || ''}
          message={confirmState?.message || ''}
          confirmLabel={confirmState?.confirmLabel}
          variant={confirmState?.variant}
          onConfirm={() => confirmState?.onConfirm?.()}
          onCancel={() => setConfirmState(null)}
        />

        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
