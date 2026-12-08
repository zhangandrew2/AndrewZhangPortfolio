'use client';

import { useEffect, useState } from 'react';
import type { NowPlaying } from '@/data/music';

/** Advances the reported playback position locally, once a second. */
export function useProgress(np: NowPlaying | null): number {
  const [seconds, setSeconds] = useState(np?.progress ?? 0);

  useEffect(() => {
    setSeconds(np?.progress ?? 0);
    if (!np?.isPlaying) return;
    const id = setInterval(
      () => setSeconds((s) => (s + 1 >= np.track.duration ? 0 : s + 1)),
      1000,
    );
    return () => clearInterval(id);
  }, [np?.track.id, np?.isPlaying, np?.progress, np?.track.duration]);

  return seconds;
}
