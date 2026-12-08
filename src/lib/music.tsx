'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { fallbackMusic, type MusicData } from '@/data/music';

const MusicContext = createContext<MusicData>(fallbackMusic);

/** Starts from the fallback, then swaps in Spotify data when the API has it. */
export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<MusicData>(fallbackMusic);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/spotify');
        if (!res.ok) return;
        const json = (await res.json()) as MusicData;
        if (cancelled) return;
        if (json.source === 'spotify' || json.source === 'snapshot') setData(json);
        // Only a live connection changes between polls.
        if (json.source !== 'spotify') clearInterval(id);
      } catch {
        // keep whatever we have
      }
    };
    const id = setInterval(load, 30_000);
    load();
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return <MusicContext.Provider value={data}>{children}</MusicContext.Provider>;
}

export const useMusic = () => useContext(MusicContext);
