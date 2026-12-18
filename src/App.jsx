import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Snowfall from './components/Snowfall.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import ParticipantForm from './components/ParticipantForm.jsx';
import ChristmasAnimation from './components/ChristmasAnimation.jsx';
import Results from './components/Results.jsx';
import Footer from './components/Footer.jsx';
import ToastContainer from './components/Toast.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import {
  createParticipant,
  generateChristmasFriends,
  generateOrganizerPin,
  generateParticipantCodes,
  isDuplicateName,
  normalizeName,
} from './utils/generateAssignments.js';
import {
  clearCircleData,
  clearDraftParticipants,
  createEncryptedCircle,
  loadCircleData,
  loadDraftParticipants,
  saveCircleData,
  saveDraftParticipants,
} from './utils/cryptoStorage.js';

export default function App() {
  const [circleData, setCircleData] = useState(() => loadCircleData());
  const [participants, setParticipants] = useState(() => {
    const existing = loadCircleData();
    if (existing?.participants?.length) return existing.participants;
    return loadDraftParticipants();
  });

  const [isAnimating, setIsAnimating] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pendingHandout, setPendingHandout] = useState(null);
  const [activeHandout, setActiveHandout] = useState(null);
  const [confirmState, setConfirmState] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef(new Map());

  // Persist draft participants before generation
  useEffect(() => {
    if (!circleData) {
      saveDraftParticipants(participants);
    }
  }, [participants, circleData]);

  // Cleanup toast timers on unmount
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
      const timer = setTimeout(() => {
        dismissToast(id);
      }, duration);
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

  const handleAddParticipant = useCallback(
    (rawName) => {
      const cleaned = normalizeName(rawName);
      if (!cleaned) return;
      setParticipants((prev) => {
        if (isDuplicateName(prev, cleaned)) return prev;
        return [...prev, createParticipant(cleaned, prev.length)];
      });
      notify({
        type: 'success',
        title: 'Friend Added',
        message: `${cleaned} joined your Christmas circle!`,
        duration: 2400,
      });
    },
    [notify]
  );

  const handleAddBatch = useCallback(
    (names) => {
      setParticipants((prev) => {
        const next = [...prev];
        for (const raw of names) {
          const cleaned = normalizeName(raw);
          if (cleaned && !isDuplicateName(next, cleaned)) {
            next.push(createParticipant(cleaned, next.length));
          }
        }
        return next;
      });
      notify({
        type: 'magic',
        title: 'Sample Circle Ready 🎄',
        message: `Added ${names.length} friends. Click Shuffle the Christmas Magic!`,
        duration: 3200,
      });
    },
    [notify]
  );

  const handleRemoveParticipant = useCallback(
    (id) => {
      setParticipants((prev) => {
        const target = prev.find((p) => p.id === id);
        if (target) {
          notify({
            type: 'info',
            title: 'Friend Removed',
            message: `${target.name} was removed from the circle.`,
            duration: 2200,
          });
        }
        return prev.filter((p) => p.id !== id);
      });
    },
    [notify]
  );

  const runGeneration = useCallback(
    async ({ privacyMode, customOrganizerPin }) => {
      if (participants.length < 2) return;
      setIsGenerating(true);

      try {
        const assignments = generateChristmasFriends(participants);
        const codesById = privacyMode ? generateParticipantCodes(participants) : {};
        const organizerPin = privacyMode
          ? customOrganizerPin
            ? customOrganizerPin.toUpperCase()
            : generateOrganizerPin()
          : '';

        const encryptedCircle = await createEncryptedCircle({
          participants,
          assignments,
          codesById,
          organizerPin,
          privacyMode,
        });

        saveCircleData(encryptedCircle);
        clearDraftParticipants();
        setCircleData(encryptedCircle);

        // Hold handout only temporarily in memory until dismissed
        if (privacyMode) {
          setPendingHandout({ codesById, organizerPin });
        } else {
          setPendingHandout(null);
        }

        setIsAnimating(true);
      } catch (err) {
        notify({
          type: 'error',
          title: 'Could not generate circle',
          message: err.message || 'Please check your participants and try again.',
        });
      } finally {
        setIsGenerating(false);
      }
    },
    [participants, notify]
  );

  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
    if (pendingHandout) {
      setActiveHandout(pendingHandout);
      setPendingHandout(null);
    }
    notify({
      type: 'magic',
      title: 'Ho Ho Ho! Magic Complete! 🎄',
      message: 'Every friend has been paired with zero self-matches.',
      duration: 4200,
    });
    setTimeout(() => scrollToSection('results'), 120);
  }, [pendingHandout, notify, scrollToSection]);

  const handleMarkRevealed = useCallback((participantId) => {
    setCircleData((prev) => {
      if (!prev) return prev;
      const existing = prev.revealedIds || [];
      if (existing.includes(participantId)) return prev;
      const updated = { ...prev, revealedIds: [...existing, participantId] };
      saveCircleData(updated);
      return updated;
    });
  }, []);

  const handleRequestRegenerate = useCallback(() => {
    setConfirmState({
      title: 'Generate New Assignments?',
      message:
        'This will replace the current Christmas Friend circle with brand-new random pairings and fresh secret codes. Your participant list will be kept.',
      confirmLabel: 'Yes, Regenerate',
      variant: 'default',
      onConfirm: () => {
        setConfirmState(null);
        setActiveHandout(null);
        const keepPrivacy = circleData ? circleData.privacyMode : true;
        runGeneration({ privacyMode: keepPrivacy, customOrganizerPin: '' });
      },
    });
  }, [circleData, runGeneration]);

  const handleRequestReset = useCallback(() => {
    setConfirmState({
      title: 'Reset Your Christmas Circle?',
      message:
        'This will permanently clear all participants, assignments, and secret codes stored in this browser so you can start a completely new circle.',
      confirmLabel: 'Yes, Reset Everything',
      variant: 'danger',
      onConfirm: () => {
        setConfirmState(null);
        clearCircleData();
        clearDraftParticipants();
        setCircleData(null);
        setParticipants([]);
        setActiveHandout(null);
        setPendingHandout(null);
        notify({
          type: 'info',
          title: 'Circle Reset',
          message: 'All participants and assignments have been cleared.',
        });
        setTimeout(() => scrollToSection('generate'), 120);
      },
    });
  }, [notify, scrollToSection]);

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: 'Christmas Friend Generator 🎄',
      text: 'Spread the Christmas cheer! Create your secret Christmas Friend circle and discover your match.',
      url: shareUrl,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        notify({
          type: 'success',
          title: 'Shared Successfully!',
          message: 'Thanks for spreading the Christmas cheer.',
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      notify({
        type: 'success',
        title: 'Link Copied! 🔗',
        message: 'Website link copied to clipboard — share it with your friends!',
      });
    } catch {
      notify({
        type: 'info',
        title: 'Share this link',
        message: shareUrl,
      });
    }
  }, [notify]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8F5EB]">
        <Snowfall intensity={isAnimating ? 'heavy' : 'normal'} />

        <Navbar hasCircle={Boolean(circleData)} onNavigate={scrollToSection} />

        <main>
          <Hero
            hasCircle={Boolean(circleData)}
            onCreateClick={() => scrollToSection('generate')}
            onHowItWorksClick={() => scrollToSection('how-it-works')}
            onViewResultsClick={() => scrollToSection('results')}
          />

          <HowItWorks />

          <ParticipantForm
            participants={participants}
            onAddParticipant={handleAddParticipant}
            onAddBatch={handleAddBatch}
            onRemoveParticipant={handleRemoveParticipant}
            onGenerate={runGeneration}
            hasCircle={Boolean(circleData)}
            onViewResults={() => scrollToSection('results')}
            onRequestRegenerate={handleRequestRegenerate}
            onRequestReset={handleRequestReset}
            isGenerating={isGenerating}
          />

          {circleData && (
            <Results
              key={`${circleData.createdAt}-${circleData.privacyMode}`}
              circleData={circleData}
              onMarkRevealed={handleMarkRevealed}
              onRequestRegenerate={handleRequestRegenerate}
              onRequestReset={handleRequestReset}
              onShare={handleShare}
              onNotify={notify}
              setupHandout={activeHandout}
              onDismissHandout={() => setActiveHandout(null)}
            />
          )}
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
