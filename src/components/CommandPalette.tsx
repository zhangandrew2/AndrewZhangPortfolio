'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { places } from '@/data/places';
import { useMusic } from '@/lib/music';
import { contactInfo, socialLinks, resumePath } from '@/data/contact';

interface Command {
  glyph: string;
  label: string;
  hint?: string;
  run: () => void;
}

const email = contactInfo.find((c) => c.label === 'Email')?.value ?? '';

/** Every character of the query must appear in order; earlier, tighter matches rank higher. */
function score(query: string, text: string): number {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (!q) return 1;
  const whole = t.indexOf(q);
  if (whole !== -1) return 100 - Math.min(whole, 50);
  let at = -1;
  let total = 0;
  for (const ch of q) {
    const next = t.indexOf(ch, at + 1);
    if (next === -1) return 0;
    total += next === at + 1 ? 3 : 1;
    if (next === 0) total += 2;
    at = next;
  }
  return total;
}

export default function CommandPalette({
  onClose,
  toggleTheme,
  theme,
}: {
  onClose: () => void;
  toggleTheme: () => void;
  theme: 'paper' | 'ink';
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const hasMusic = useMusic().top.short.length > 0;

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      router.push(href);
      onClose();
    };
    const open = (href: string) => () => {
      window.open(href, '_blank', 'noopener');
      onClose();
    };
    const music: Command[] = hasMusic
      ? [{ glyph: '♪', label: 'Play what Andrew has on repeat', hint: 'g m', run: go('/music') }]
      : [];
    return [
      ...music,
      { glyph: '◍', label: 'Open places.geojson — the map', hint: 'g p', run: go('/places') },
      { glyph: '●', label: 'Open work.log — experience', hint: 'g w', run: go('/work') },
      { glyph: '≡', label: 'Open stack.toml — skills and projects', hint: 'g s', run: go('/stack') },
      { glyph: '⌂', label: 'Open README.md — home', hint: 'g h', run: go('/') },
      { glyph: '↓', label: 'Download résumé.pdf', run: open(resumePath) },
      {
        glyph: '@',
        label: copied ? 'Copied — say hi' : 'Copy email address',
        hint: email,
        run: async () => {
          await navigator.clipboard?.writeText(email);
          setCopied(true);
        },
      },
      {
        glyph: theme === 'paper' ? '◐' : '◑',
        label: `Switch theme to ${theme === 'paper' ? 'ink' : 'paper'}`,
        hint: 't',
        run: toggleTheme,
      },
      {
        glyph: '?',
        label: 'Surprise me — a random place',
        run: go(`/places?p=${places[Math.floor(Math.random() * places.length)].id}`),
      },
      ...socialLinks
        .filter((s) => s.label !== 'Facebook')
        .map((s) => ({ glyph: '↗', label: `Open ${s.label}`, run: open(s.href) })),
      ...places.map((p) => ({
        glyph: '◍',
        label: `Fly to ${p.city}, ${p.country}`,
        run: go(`/places?p=${p.id}`),
      })),
    ];
  }, [router, onClose, toggleTheme, theme, copied, hasMusic]);

  const results = useMemo(
    () =>
      commands
        .map((c, i) => ({ c, s: score(query, c.label), i }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s || a.i - b.i)
        .slice(0, 8)
        .map((r) => r.c),
    [commands, query],
  );

  useEffect(() => input.current?.focus(), []);
  useEffect(() => setIndex(0), [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      results[index]?.run();
    }
  };

  return (
    <div
      data-overlay
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[16vh]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="pop w-full max-w-[560px] rounded-xl border border-line bg-panel p-2 shadow-2xl"
        onKeyDown={onKeyDown}
      >
        <div className="mb-1.5 flex items-center gap-3 border-b border-line px-4 pb-3.5 pt-3">
          <span className="font-bold text-accent" aria-hidden="true">
            ›
          </span>
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, a file or a city…"
            aria-label="Command"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint"
          />
          <span className="kbd text-dim">esc</span>
        </div>
        <ul role="listbox" aria-label="Results">
          {results.map((c, i) => (
            <li key={c.label} role="option" aria-selected={i === index}>
              <button
                type="button"
                onClick={c.run}
                onMouseMove={() => setIndex(i)}
                className={`flex w-full items-center gap-3 rounded-md px-4 py-2.5 text-left text-[13px] ${
                  i === index ? 'bg-accent-soft' : ''
                }`}
              >
                <span className={`w-4 text-center ${i === index ? 'text-accent' : 'text-dim'}`} aria-hidden="true">
                  {c.glyph}
                </span>
                <span className={i === index ? 'font-bold' : ''}>{c.label}</span>
                {c.hint && <span className="ml-auto truncate pl-3 text-[11px] text-dim">{c.hint}</span>}
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="px-4 py-6 text-center text-dim">No matches. Try “map”.</li>}
        </ul>
        <div className="mt-1.5 border-t border-line px-4 pb-1.5 pt-2.5 text-[11px] text-dim">
          <span className="kbd">↑</span> <span className="kbd">↓</span> to move · <span className="kbd">↵</span> to run ·
          fuzzy match
        </div>
      </div>
    </div>
  );
}
