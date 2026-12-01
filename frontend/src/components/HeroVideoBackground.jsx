import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../lib/cn';

const PLAYBACK_RATE = 0.5;
const MAX_PLAYBACK_SECONDS = 10;
const MAX_SOURCE_SECONDS = MAX_PLAYBACK_SECONDS * PLAYBACK_RATE; // 5s at 0.5x = 10s real time
const CROSSFADE_MS = 1000;
const CROSSFADE_SOURCE_LEAD = (CROSSFADE_MS / 1000) * PLAYBACK_RATE; // 0.5s source overlap

const HERO_CLIPS = [
  {
    id: 'himalayas',
    src: '/videos/hero-himalayas.mp4',
    fallbackDuration: 4.0,
  },
  {
    id: 'stupa',
    src: '/videos/hero-stupa.mp4',
    fallbackDuration: 5.14,
  },
];

function configureHalfSpeed(video) {
  if (!video) return;
  video.muted = true;
  video.defaultPlaybackRate = PLAYBACK_RATE;
  if (video.playbackRate !== PLAYBACK_RATE) {
    video.playbackRate = PLAYBACK_RATE;
  }
}

/**
 * Seamlessly loops hero MP4 clips at 0.5x speed (capped at 10s per clip) with a 1s crossfade.
 */
export default function HeroVideoBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [fadingFromIndex, setFadingFromIndex] = useState(null);

  const videoRefs = useRef([]);
  const transitioningRef = useRef(false);
  const cleanupTimerRef = useRef(null);

  const advanceFromClip = useCallback((fromIndex) => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;

    const nextIndex = (fromIndex + 1) % HERO_CLIPS.length;
    const prevVideo = videoRefs.current[fromIndex];
    const nextVideo = videoRefs.current[nextIndex];

    if (nextVideo) {
      configureHalfSpeed(nextVideo);
      nextVideo.currentTime = 0;
      nextVideo.play().catch(() => {});
    }

    setFadingFromIndex(fromIndex);
    setActiveIndex(nextIndex);

    if (cleanupTimerRef.current) {
      clearTimeout(cleanupTimerRef.current);
    }

    cleanupTimerRef.current = setTimeout(() => {
      if (prevVideo) {
        prevVideo.pause();
        prevVideo.currentTime = 0;
      }
      setFadingFromIndex(null);
      transitioningRef.current = false;
    }, CROSSFADE_MS + 50);
  }, []);

  useEffect(() => {
    const initialVideo = videoRefs.current[0];
    if (initialVideo) {
      configureHalfSpeed(initialVideo);
      initialVideo.play().catch(() => {});
    }

    return () => {
      if (cleanupTimerRef.current) {
        clearTimeout(cleanupTimerRef.current);
      }
    };
  }, []);

  const handleTimeUpdate = (idx, event) => {
    if (idx !== activeIndex || transitioningRef.current) return;

    const video = event.currentTarget;
    if (video.playbackRate !== PLAYBACK_RATE) {
      configureHalfSpeed(video);
    }

    const clip = HERO_CLIPS[idx];
    const rawDuration =
      Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : clip.fallbackDuration;
    const effectiveEnd = Math.min(rawDuration, MAX_SOURCE_SECONDS);
    const crossfadeAt = Math.max(0.5, effectiveEnd - CROSSFADE_SOURCE_LEAD);

    if (video.currentTime >= crossfadeAt) {
      advanceFromClip(idx);
    }
  };

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden bg-navy"
      aria-hidden="true"
    >
      {/* Instant crisp backdrop before first video frame decodes */}
      <img
        src="/images/hero/hero-video-poster.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />

      {HERO_CLIPS.map((clip, idx) => {
        const isActive = activeIndex === idx;
        const isFadingOut = fadingFromIndex === idx;

        return (
          <video
            key={clip.id}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={clip.src}
            poster={idx === 0 ? '/images/hero/hero-video-poster.jpg' : undefined}
            muted
            playsInline
            autoPlay={idx === 0}
            preload="auto"
            onLoadedMetadata={(e) => configureHalfSpeed(e.currentTarget)}
            onPlay={(e) => configureHalfSpeed(e.currentTarget)}
            onTimeUpdate={(e) => handleTimeUpdate(idx, e)}
            onEnded={() => {
              if (idx === activeIndex) {
                advanceFromClip(idx);
              }
            }}
            className={cn(
              'absolute inset-0 size-full object-cover',
              isActive &&
                (prefersReducedMotion
                  ? 'z-[2] opacity-100 transition-none'
                  : 'z-[2] opacity-100 transition-opacity duration-1000 ease-in-out'),
              isFadingOut && 'z-[1] opacity-100 transition-none',
              !isActive && !isFadingOut && 'z-0 opacity-0 transition-none'
            )}
          />
        );
      })}
    </div>
  );
}
