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
  enterStudent,
  fetchSessionMe,
  getCircle,
  getSavedSessionToken,
  logoutSession,
  organizerAddStudent,
  organizerClearCircle,
  organizerFetchAssignments,
  organizerGenerate,
  organizerLoginWithPin,
  organizerRemoveParticipant,
  organizerResetAssignments,
  revealMyFriend,
} from './utils/supabaseApi.js';

export default function App() {
  const [circle, setCircle] = useState(null);
  const [loadingCircle, setLoadingCircle] = useState(true);
  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(() => Boolean(getSavedSessionToken()));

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

  const refreshCircle = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoadingCircle(true);
      try {
        const data = await getCircle();
        setCircle(data);
      } catch (err) {
        if (!silent) {
          notify({
            type: 'error',
            title: 'Could not load circle',
            message: err.message || 'Check your connection and try again.',
          });
        }
      } finally {
        setLoadingCircle(false);
      }
    },
    [notify]
  );

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      try {
        const data = await getCircle();
        if (active) setCircle(data);
      } catch {
        // silent initial load
      } finally {
        if (active) setLoadingCircle(false);
      }

      const token = getSavedSessionToken();
      if (!token) {
        if (active) setSessionLoading(false);
        return;
      }

      try {
        const me = await fetchSessionMe(token);
        if (active && me) setSession(me);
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
          message: 'Please sign in again.',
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
      await refreshCircle({ silent: true });
      notify({
        type: 'info',
        title: 'Synced!',
        message: 'Latest circle tally loaded.',
        duration: 2000,
      });
    } catch (err) {
      try {
        handleSessionError(err);
      } catch {
        notify({ type: 'error', title: 'Refresh failed', message: err.message });
      }
    }
  }, [refreshCircle, handleSessionError, notify]);

  const handleEnterStudent = useCallback(
    async (name, email) => {
      const data = await enterStudent(name, email);
      setSession(data);
      await refreshCircle({ silent: true });
      notify({
        type: data.mode === 'registered' ? 'magic' : 'success',
        title:
          data.mode === 'registered'
            ? `Welcome to the Circle, ${data.participant.name}! 🎄`
            : `Welcome back, ${data.participant.name}!`,
        message: data.classInfo.isGenerated
          ? 'Your Christmas Friend is ready to unwrap!'
          : 'You are now listed in the Christmas Friend Circle tally.',
      });
      setTimeout(() => scrollToSection('generate'), 120);
    },
    [refreshCircle, notify, scrollToSection]
  );

  const handleOrganizerLogin = useCallback(
    async (pin) => {
      const data = await organizerLoginWithPin(pin);
      setSession(data);
      await refreshCircle({ silent: true });
      notify({
        type: 'success',
        title: 'Organizer Console Unlocked',
        message: 'You have full organizer access.',
      });
      setTimeout(() => scrollToSection('generate'), 120);
    },
    [refreshCircle, notify, scrollToSection]
  );

  const handleLogout = useCallback(async () => {
    await logoutSession();
    setSession(null);
    await refreshCircle({ silent: true });
    notify({
      type: 'info',
      title: 'Signed Out',
      message: 'Your session has been securely ended.',
      duration: 2400,
    });
  }, [refreshCircle, notify]);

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
      refreshCircle({ silent: true });
      return data;
    } catch (err) {
      return handleSessionError(err);
    }
  }, [handleSessionError, refreshCircle]);

  const handleOrganizerAddStudent = useCallback(
    async (name, email) => {
      try {
        const res = await organizerAddStudent(name, email);
        setSession((prev) => ({
          ...prev,
          classInfo: res.classInfo,
          participants: res.participants,
        }));
        refreshCircle({ silent: true });
        notify({
          type: 'success',
          title: 'Member Added',
          message: `${name.trim()} joined the Christmas Friend Circle.`,
        });
      } catch (err) {
        handleSessionError(err);
      }
    },
    [refreshCircle, handleSessionError, notify]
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
        refreshCircle({ silent: true });
        notify({
          type: 'info',
          title: 'Member Removed',
          message: `${name} was removed from the circle.`,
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
    [refreshCircle, handleSessionError, notify]
  );

  const executeOrganizerGenerate = useCallback(async () => {
    try {
      const res = await organizerGenerate();
      setSession((prev) => ({
        ...prev,
        classInfo: res.classInfo,
        participants: res.participants,
      }));
      refreshCircle({ silent: true });
      setIsAnimating(true);
    } catch (err) {
      try {
        handleSessionError(err);
      } catch {
        notify({ type: 'error', title: 'Could not shuffle', message: err.message });
      }
    }
  }, [refreshCircle, handleSessionError, notify]);

  const handleOrganizerGenerate = useCallback(() => {
    if (session?.classInfo?.isGenerated) {
      setConfirmState({
        title: 'Regenerate All Assignments?',
        message:
          'This will replace every existing pairing with brand-new random matches and reset everyone’s reveal status.',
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
    setConfirmState({
      title: 'Reset All Pairings?',
      message:
        'Generated matches will be cleared and signups will reopen so latecomers can join. All registered members stay in the circle.',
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
          refreshCircle({ silent: true });
          notify({
            type: 'info',
            title: 'Pairings Reset',
            message: 'The circle is open for new members again.',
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
  }, [refreshCircle, handleSessionError, notify]);

  const handleRequestClearCircle = useCallback(() => {
    setConfirmState({
      title: 'Clear All Members & Pairings?',
      message:
        'This removes every registered member and assignment from the circle so you can start completely fresh. Your Organizer PIN stays unchanged.',
      confirmLabel: 'Yes, Clear Everything',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        try {
          const res = await organizerClearCircle();
          setSession((prev) => ({
            ...prev,
            classInfo: res.classInfo,
            participants: res.participants,
          }));
          refreshCircle({ silent: true });
          notify({
            type: 'info',
            title: 'Circle Cleared',
            message: 'All members and pairings have been removed.',
          });
        } catch (err) {
          try {
            handleSessionError(err);
          } catch {
            notify({ type: 'error', title: 'Clear failed', message: err.message });
          }
        }
      },
    });
  }, [refreshCircle, handleSessionError, notify]);

  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
    notify({
      type: 'magic',
      title: 'Ho Ho Ho! Magic Complete! 🎄',
      message: 'Everyone can now sign in with their Name & Email to reveal their match!',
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
            key={`${session?.role || 'guest'}-${session?.classInfo?.generatedAt || 'unshuffled'}`}
            circle={circle}
            loadingCircle={loadingCircle}
            onRefreshCircle={() => refreshCircle()}
            session={session}
            sessionLoading={sessionLoading}
            onEnterStudent={handleEnterStudent}
            onOrganizerLogin={handleOrganizerLogin}
            onLogout={handleLogout}
            onRefreshMe={handleRefreshMe}
            onRevealMyFriend={handleRevealMyFriend}
            onOrganizerAddStudent={handleOrganizerAddStudent}
            onOrganizerRemoveStudent={handleOrganizerRemoveStudent}
            onOrganizerGenerate={handleOrganizerGenerate}
            onOrganizerLoadAssignments={handleOrganizerLoadAssignments}
            onRequestResetAssignments={handleRequestResetAssignments}
            onRequestClearCircle={handleRequestClearCircle}
            onNotify={notify}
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
