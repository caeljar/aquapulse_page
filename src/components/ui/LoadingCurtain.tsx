import { useEffect, useRef, useState } from 'react';
import { useContent, useContentStatus } from '@/context/ContentContext';

const SESSION_KEY = 'azulejo_seen';
const STATIC_LOGO = '/logo-club-azulejo.webp';
const MIN_DURATION_MS = 700;
const HARD_TIMEOUT_MS = 4000;
const LIFT_DURATION_MS = 700;
const REDUCED_FADE_MS = 250;

interface LoadingCurtainProps {
  onVisibilityChange: (visible: boolean) => void;
}

export default function LoadingCurtain({ onVisibilityChange }: LoadingCurtainProps) {
  const { site } = useContent();
  const { isReady, isSynced } = useContentStatus();

  const [phase, setPhase] = useState<'active' | 'lifting' | 'done'>('active');
  const [minElapsed, setMinElapsed] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [logoSrc, setLogoSrc] = useState(STATIC_LOGO);
  const [shouldShow, setShouldShow] = useState(true);

  const liftedRef = useRef(false);

  // Sync with synchronous <head> splash-active decision on client mount
  useEffect(() => {
    const active = document.documentElement.classList.contains('splash-active');
    if (!active) {
      setShouldShow(false);
      setPhase('done');
      onVisibilityChange(false);
      return;
    }

    onVisibilityChange(true);

    const minTimer = window.setTimeout(() => setMinElapsed(true), MIN_DURATION_MS);
    const hardTimer = window.setTimeout(() => setTimedOut(true), HARD_TIMEOUT_MS);

    if ('fonts' in document && document.fonts?.ready) {
      document.fonts.ready.then(() => setFontsReady(true)).catch(() => setFontsReady(true));
    } else {
      setFontsReady(true);
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(hardTimer);
    };
  }, [onVisibilityChange]);

  // Optionally swap static logo with Sanity logo only after load
  useEffect(() => {
    if (!isSynced || !site.logoUrl) return;
    const probe = new Image();
    probe.onload = () => setLogoSrc(site.logoUrl!);
    probe.src = site.logoUrl;
  }, [isSynced, site.logoUrl]);

  // Lift curtain once data + fonts + min 700ms are ready (or hard 4s timeout hits)
  useEffect(() => {
    if (!shouldShow || liftedRef.current) return;
    const dataComplete = isReady && isSynced;
    if (!timedOut && !(minElapsed && fontsReady && dataComplete)) return;

    liftedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    setPhase('lifting');

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waitMs = reducedMotion ? REDUCED_FADE_MS : LIFT_DURATION_MS;

    const finishTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('splash-active');
      setPhase('done');
      onVisibilityChange(false);
      const main = document.getElementById('main');
      if (main) {
        main.focus({ preventScroll: true });
      }
    }, waitMs);

    return () => window.clearTimeout(finishTimer);
  }, [fontsReady, isReady, isSynced, minElapsed, onVisibilityChange, shouldShow, timedOut]);

  if (phase === 'done') return null;

  return (
    <div
      className={`curtain${phase === 'lifting' ? ' curtain--lifting' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="curtain-inner">
        <img
          src={logoSrc}
          alt=""
          width={112}
          height={112}
          className="curtain-logo"
          decoding="sync"
          fetchPriority="high"
          aria-hidden="true"
        />
        <span className="sr-only">{site.loadingLabel}</span>
      </div>
      <div className="curtain-wave" aria-hidden="true" />
    </div>
  );
}
