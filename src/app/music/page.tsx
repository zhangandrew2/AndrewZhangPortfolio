'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useMusic } from '@/lib/music';
import { useProgress } from '@/lib/useProgress';
import { isTyping, useListKeys } from '@/lib/useListKeys';
import { formatDuration, rangeLabels, type Range } from '@/data/music';
import { places } from '@/data/places';

const ranges: Range[] = ['short', 'medium', 'long'];
const BAR = 12;

export default function MusicPage() {
  const { top, nowPlaying, artists, source, minutesThisYear } = useMusic();
  const [range, setRange] = useState<Range>('short');
  const [index, setIndex] = useState(0);
  const seconds = useProgress(nowPlaying);
  const tracks = top[range];
  useListKeys(tracks.length, index, setIndex);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e) || e.metaKey || e.ctrlKey || document.querySelector('[data-overlay]')) return;
      if (e.key === 'r')
        setRange((r) => {
          const live = ranges.filter((x) => top[x].length > 0);
          return live[(live.indexOf(r) + 1) % live.length] ?? r;
        });
      else if (e.key === 'Enter') {
        const url = tracks[index]?.url;
        if (url) window.open(url, '_blank', 'noopener');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tracks, index, top]);

  if (tracks.length === 0) {
    return (
      <div className="px-6 py-6 text-[13px] leading-[1.9]">
        <h1 className="font-normal">
          <span className="text-dim">$</span> spotify top-tracks
        </h1>
        <p className="text-dim">not connected yet — check back soon.</p>
        <p>
          <span className="text-dim">$</span> <span className="caret" aria-hidden="true" />
        </p>
      </div>
    );
  }

  const max = Math.max(...tracks.map((t) => t.plays ?? 0));
  const total = tracks.reduce((n, t) => n + t.duration, 0);
  const heardIn = places.filter((p) => p.onRepeat);
  const np = nowPlaying;
  const played = np ? Math.round((seconds / np.track.duration) * 36) : 0;

  return (
    <div className="flex min-h-full flex-col lg:flex-row">
      <section className="flex min-w-0 flex-1 flex-col gap-1 px-3 py-5 sm:px-6">
        <h1 className="flex flex-wrap items-center gap-x-2 px-2.5 pb-2 text-[13px] font-normal">
          <span className="text-dim">$</span> spotify top-tracks
          {ranges.filter((r) => top[r].length > 0).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              aria-pressed={r === range}
              title={rangeLabels[r].label}
              className={`rounded px-1.5 py-0.5 transition-colors ${
                r === range ? 'bg-accent-soft font-bold text-accent' : 'text-dim hover:text-ink'
              }`}
            >
              --{rangeLabels[r].flag}
            </button>
          ))}
        </h1>

        <div className="grid grid-cols-[22px_38px_1fr_44px] items-center gap-3 px-2.5 text-[11px] tracking-widest text-dim sm:grid-cols-[22px_38px_1.5fr_1fr_44px] xl:grid-cols-[22px_38px_1.5fr_1fr_150px_44px]">
          <span>#</span>
          <span />
          <span>TRACK</span>
          <span className="hidden sm:block">ARTIST</span>
          <span className="hidden xl:block">{max ? 'PLAYS' : 'RANK'}</span>
          <span className="text-right">LEN</span>
        </div>

        <ol key={range}>
          {tracks.map((t, i) => {
            const on = i === index;
            const playing = np?.isPlaying && np.track.id === t.id;
            const filled = max
              ? Math.max(1, Math.round(((t.plays ?? 0) / max) * BAR))
              : Math.max(1, BAR - Math.round((i / tracks.length) * BAR));
            const row = (
              <>
                <span className={playing ? 'font-bold text-accent' : 'text-dim'}>
                  {playing ? '▶' : String(i + 1).padStart(2, '0')}
                </span>
                <img src={t.cover} alt="" className="h-[38px] w-[38px] rounded-[3px] object-cover" />
                <span className="min-w-0">
                  <span className="block truncate font-sans text-sm font-semibold">{t.title}</span>
                  <span className="block truncate text-dim sm:hidden">{t.artist}</span>
                </span>
                <span className={`hidden truncate sm:block ${on ? '' : 'text-dim'}`}>{t.artist}</span>
                <span className="hidden items-center gap-2 xl:flex" aria-label={t.plays ? `${t.plays} plays` : `rank ${i + 1}`}>
                  <span className="relative inline-block overflow-hidden whitespace-nowrap text-bar-off" aria-hidden="true">
                    {'█'.repeat(BAR)}
                    <span
                      className={`absolute inset-y-0 left-0 overflow-hidden ${playing ? 'pulse-bar text-accent' : 'grow text-ink'}`}
                      style={{ width: `${(filled / BAR) * 100}%`, '--i': i } as React.CSSProperties}
                    >
                      {'█'.repeat(BAR)}
                    </span>
                  </span>
                  {t.plays !== undefined && <span className="text-dim">{t.plays}</span>}
                </span>
                <span className={`text-right ${on ? '' : 'text-dim'}`}>{formatDuration(t.duration)}</span>
              </>
            );
            const cls = `rise grid w-full grid-cols-[22px_38px_1fr_44px] items-center gap-3 rounded px-2.5 py-1.5 text-left text-[13px] transition-colors sm:grid-cols-[22px_38px_1.5fr_1fr_44px] xl:grid-cols-[22px_38px_1.5fr_1fr_150px_44px] ${
              on ? 'bg-accent-soft' : 'hover:bg-sunken/60'
            }`;
            const style = { '--i': i } as React.CSSProperties;
            return (
              <li key={t.id}>
                {t.url ? (
                  <a href={t.url} target="_blank" rel="noreferrer" onMouseEnter={() => setIndex(i)} className={cls} style={style}>
                    {row}
                  </a>
                ) : (
                  <button type="button" onClick={() => setIndex(i)} onMouseEnter={() => setIndex(i)} className={cls} style={style}>
                    {row}
                  </button>
                )}
              </li>
            );
          })}
        </ol>

        <div className="px-2.5 pt-3 text-[13px]">
          <span className="text-dim">$</span> <span className="caret" aria-hidden="true" />
        </div>
        <p className="mt-auto px-2.5 pt-8 text-[11px] leading-[1.9] text-dim">
          <span className="kbd">j</span> <span className="kbd">k</span> move · <span className="kbd">r</span> cycles the
          range · <span className="kbd">enter</span> opens the track in Spotify
          <br />
          {tracks.length} tracks · {formatDuration(total)} ·{' '}
          {source === 'spotify'
            ? 'live from Spotify'
            : source === 'snapshot'
              ? 'from Spotify, as of 8 Dec 2026'
              : 'sample data'}
        </p>
      </section>

      {(np || artists.length > 0 || heardIn.length > 0 || minutesThisYear) && (
      <aside className="flex shrink-0 flex-col gap-5 border-t border-line bg-panel px-6 py-6 lg:w-[350px] lg:border-l lg:border-t-0">
        {np && (
          <>
            <div className="flex items-end gap-3.5">
              <img
                src={np.track.cover}
                alt={`Cover of ${np.track.album ?? np.track.title}`}
                className="h-[132px] w-[132px] rounded-md object-cover"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] tracking-widest text-accent">
                  {np.label ? `● ${np.label}` : np.isPlaying ? '● NOW PLAYING' : '○ LAST PLAYED'}
                </div>
                <div className="pt-1.5 font-sans text-lg font-semibold leading-tight">{np.track.title}</div>
                <div className="pt-1 text-xs text-dim">
                  {np.track.artist}
                  {np.track.album && (
                    <>
                      <br />
                      {np.track.album}
                    </>
                  )}
                </div>
              </div>
            </div>
            {!np.label && (
            <div>
              <div className="overflow-hidden whitespace-nowrap text-xs" aria-hidden="true">
                <span className="font-bold text-accent">{'━'.repeat(played)}●</span>
                <span className="text-bar-off">{'━'.repeat(Math.max(0, 36 - played))}</span>
              </div>
              <div className="flex justify-between pt-1 text-[11px] text-dim">
                <span>{formatDuration(seconds)}</span>
                {np.isPlaying && (
                  <span className="eq text-accent" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                )}
                <span>{formatDuration(np.track.duration)}</span>
              </div>
            </div>
            )}
          </>
        )}

        {minutesThisYear && (
          <div>
            <h2 className="pb-1.5 text-[11px] font-normal tracking-widest text-dim">THIS YEAR</h2>
            <div className="font-sans text-[34px] font-semibold leading-none tracking-[-0.03em]">
              {minutesThisYear.toLocaleString('en-US')}
            </div>
            <div className="pt-1.5 text-xs text-dim">
              minutes listened · about {Math.round(minutesThisYear / 60 / 24)} days of music
            </div>
          </div>
        )}

        {artists.length > 0 && (
          <div>
            <h2 className="pb-1.5 text-[11px] font-normal tracking-widest text-dim">TOP ARTISTS · 4 WEEKS</h2>
            <ol className="text-[12.5px] leading-[1.9]">
              {artists.map((a, i) => (
                <li key={a.name}>
                  <span className={i === 0 ? 'font-bold text-accent' : 'text-dim'}>{i + 1}</span>{' '}
                  {a.url ? (
                    <a href={a.url} target="_blank" rel="noreferrer" className="hover:underline">
                      {a.name}
                    </a>
                  ) : (
                    a.name
                  )}
                  {a.genre && <span className="text-dim"> · {a.genre}</span>}
                </li>
              ))}
            </ol>
          </div>
        )}

        {heardIn.length > 0 && (
        <div>
          <h2 className="pb-1.5 text-[11px] font-normal tracking-widest text-dim">HEARD IN</h2>
          <ul>
            {heardIn.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/places?p=${p.id}`}
                  className="group flex items-center gap-2.5 border-t border-line py-[7px] text-xs last:border-b"
                >
                  <img src={p.photos[0].src} alt="" className="h-8 w-11 rounded-[3px] object-cover" />
                  <span className="flex-1 group-hover:underline">{p.id}</span>
                  <span className="truncate text-dim">{p.onRepeat}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        )}
      </aside>
      )}
    </div>
  );
}
