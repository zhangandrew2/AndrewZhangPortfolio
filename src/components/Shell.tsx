'use client';
/* eslint-disable @next/next/no-img-element */

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { files, fileFor } from '@/lib/files';
import { MusicProvider, useMusic } from '@/lib/music';
import { useProgress } from '@/lib/useProgress';
import { isTyping } from '@/lib/useListKeys';
import { PLACES_ARE_SAMPLE } from '@/data/places';
import CommandPalette from './CommandPalette';

type Theme = 'paper' | 'ink';

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <MusicProvider>
      <Frame>{children}</Frame>
    </MusicProvider>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [palette, setPalette] = useState(false);
  const [theme, setTheme] = useState<Theme>('paper');
  const gPending = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'ink' || saved === 'paper') setTheme(saved);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('ink');
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'paper' ? 'ink' : 'paper';
      localStorage.setItem('theme', next);
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
        return;
      }
      if (isTyping(e) || e.metaKey || e.ctrlKey || e.altKey || palette) return;
      if (gPending.current) {
        gPending.current = false;
        const target = files.find((f) => f.key === e.key);
        if (target) {
          e.preventDefault();
          router.push(target.href);
        }
        return;
      }
      if (e.key === 'g') gPending.current = true;
      else if (e.key === 't') toggleTheme();
      else if (e.key === '/') {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [palette, router, toggleTheme]);

  const { top } = useMusic();
  const hasMusic = top.short.length > 0;
  const active = fileFor(pathname);
  const tabs = files.filter((f) => !f.external && (hasMusic || f.href !== '/music' || active.href === '/music'));

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <div className="flex min-h-0 flex-1">
        <Sidebar activeHref={active.href} />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-stretch border-b border-line">
            <nav aria-label="Files" className="scroll-thin flex min-w-0 flex-1 overflow-x-auto">
              {tabs.map((f) => {
                const on = f.href === active.href;
                return (
                  <Link
                    key={f.href}
                    href={f.href}
                    aria-current={on ? 'page' : undefined}
                    className={`shrink-0 border-r border-line px-4 py-2.5 text-xs transition-colors ${
                      on
                        ? '-mb-px border-b-2 border-b-accent bg-panel font-medium text-ink'
                        : 'text-dim hover:bg-sunken hover:text-ink'
                    }`}
                  >
                    {f.name}
                  </Link>
                );
              })}
            </nav>
            <div className="flex shrink-0 items-center gap-1 px-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'paper' ? 'ink' : 'paper'} theme`}
                className="rounded px-2 py-1.5 text-[11px] text-dim hover:bg-sunken hover:text-ink"
              >
                {theme === 'paper' ? '◐ ink' : '◑ paper'}
              </button>
              <button
                type="button"
                onClick={() => setPalette(true)}
                className="flex items-center gap-2 rounded px-2 py-1.5 text-[11px] text-dim hover:bg-sunken hover:text-ink"
              >
                <span className="hidden sm:inline">search</span>
                <span className="kbd">⌘K</span>
              </button>
            </div>
          </div>
          <main key={pathname} className="scroll-thin min-h-0 flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
      <StatusBar file={active.name} mode={palette ? 'COMMAND' : 'NORMAL'} />
      {palette && (
        <CommandPalette onClose={() => setPalette(false)} toggleTheme={toggleTheme} theme={theme} />
      )}
    </div>
  );
}

function Sidebar({ activeHref }: { activeHref: string }) {
  const { nowPlaying, top } = useMusic();
  const seconds = useProgress(nowPlaying);
  const hasMusic = top.short.length > 0;

  return (
    <aside className="hidden w-[220px] shrink-0 flex-col gap-0.5 border-r border-line px-3.5 py-6 md:flex">
      <div className="px-2.5 pb-2.5 text-[11px] tracking-widest text-dim">~/ANDREW-ZHANG</div>
      {files.filter((f) => hasMusic || f.href !== '/music').map((f) => {
        const on = f.href === activeHref;
        const cls = `flex justify-between rounded-[5px] px-2.5 py-[5px] transition-colors ${
          on ? 'bg-sunken font-medium' : 'hover:bg-sunken/60'
        }`;
        const inner = (
          <>
            <span>{f.name}</span>
            <span className="text-dim">{f.meta}</span>
          </>
        );
        return f.external ? (
          <a key={f.href} href={f.href} download className={cls}>
            {inner}
          </a>
        ) : (
          <Link key={f.href} href={f.href} aria-current={on ? 'page' : undefined} className={cls}>
            {inner}
          </Link>
        );
      })}

      {nowPlaying && (
        <Link href="/music" className="group mt-6 block px-2.5">
          <div className="flex items-center gap-2 pb-2 text-[11px] tracking-widest text-dim">
            {nowPlaying.label ?? (nowPlaying.isPlaying ? 'NOW PLAYING' : 'LAST PLAYED')}
            {nowPlaying.isPlaying && (
              <span className="eq text-accent" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            )}
          </div>
          <img
            src={nowPlaying.track.cover}
            alt={`Cover of ${nowPlaying.track.album ?? nowPlaying.track.title}`}
            className="aspect-square w-full rounded-md object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="truncate pt-2 text-xs font-bold">{nowPlaying.track.title}</div>
          <div className="truncate text-[11px] text-dim">{nowPlaying.track.artist}</div>
          {!nowPlaying.label && (
          <div className="mt-2 h-0.5 bg-line">
            <div
              className="h-0.5 bg-accent transition-[width] duration-1000 ease-linear"
              style={{ width: `${(seconds / nowPlaying.track.duration) * 100}%` }}
            />
          </div>
          )}
        </Link>
      )}

      <div className="mt-auto px-2.5 text-[11px] leading-[1.9] text-dim">
        <span className="kbd">j</span> <span className="kbd">k</span> to move
        <br />
        <span className="kbd">g</span> <span className="kbd">p</span> jumps to places
        <br />
        <span className="kbd">⌘K</span> for anything
      </div>
    </aside>
  );
}

function StatusBar({ file, mode }: { file: string; mode: string }) {
  const { nowPlaying, source } = useMusic();
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'America/Los_Angeles',
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      className="flex shrink-0 items-center gap-4 px-3 py-1.5 text-xs sm:gap-5 sm:px-4"
      style={{ background: 'var(--status-bg)', color: 'var(--status-ink)' }}
    >
      <span
        className="px-2 font-bold"
        style={{ background: mode === 'NORMAL' ? '#3ddc84' : '#e5b567', color: '#0b2b17' }}
      >
        {mode}
      </span>
      <span className="hidden sm:inline">main</span>
      <span className="truncate">{file}</span>
      {(PLACES_ARE_SAMPLE || source === 'sample') && (
        <span className="hidden opacity-70 lg:inline">sample data</span>
      )}
      {nowPlaying && (
        <Link href="/music" className="ml-auto hidden truncate hover:underline sm:inline">
          ♪ {nowPlaying.track.title} — {nowPlaying.track.artist}
        </Link>
      )}
      <span className={nowPlaying ? 'ml-auto sm:ml-0' : 'ml-auto'}>LA {time}</span>
      <span className="hidden sm:inline">utf-8</span>
    </footer>
  );
}
