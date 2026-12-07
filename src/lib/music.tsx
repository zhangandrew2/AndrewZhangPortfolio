'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { sampleMusic, type MusicData } from '@/data/music';

const MusicContext = createContext<MusicData>(sampleMusic);

/** Serves sample data instantly, then swaps in Spotify data when the API has it. */
export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<MusicData>(sampleMusic);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/spotify');
        if (!res.ok) return;
        const json = (await res.json()) as MusicData;
        if (!cancelled && json.source === 'spotify') setData(json);
      } catch {
        // keep whatever we have
      }
    };
    load();
    const id = setInterval(load, 30_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return <MusicContext.Provider value={data}>{children}</MusicContext.Provider>;
}

export const useMusic = () => useContext(MusicContext);
