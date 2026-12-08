'use client';
/* eslint-disable @next/next/no-img-element */

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import WorldMap from '@/components/WorldMap';
import { isTyping, useListKeys } from '@/lib/useListKeys';
import { useMusic } from '@/lib/music';
import { PLACES_ARE_SAMPLE, places, placeStats, kmFromHome, formatWhen, formatCoords, type Place } from '@/data/places';

const K = ({ children }: { children: string }) => <span className="text-key">&quot;{children}&quot;</span>;
const S = ({ children }: { children: string }) => <span className="text-accent">&quot;{children}&quot;</span>;
const N = ({ children }: { children: React.ReactNode }) => <span className="text-num">{children}</span>;

function expanded(p: Place): React.ReactNode[] {
  const rows: React.ReactNode[] = [
    <>{'  {'}</>,
    <>    <K>city</K>: <S>{p.city}</S>,</>,
    <>    <K>country</K>: <S>{p.country}</S>,</>,
    <>    <K>coordinates</K>: [<N>{p.coordinates[0]}</N>, <N>{p.coordinates[1]}</N>],</>,
    <>    <K>when</K>: <S>{p.when}</S>,</>,
    <>    <K>photos</K>: <N>{p.photoCount}</N>,</>,
  ];
  if (!p.home) rows.push(<>    <K>km_from_home</K>: <N>{kmFromHome(p)}</N>,</>);
  if (p.onRepeat) rows.push(<>    <K>on_repeat</K>: <S>{p.onRepeat}</S>,</>);
  rows.push(<>    <K>note</K>: <S>{p.note}</S></>, <>{'  },'}</>);
  return rows;
}

function collapsed(p: Place): string {
  const extra = p.home ? '"home": true' : p.why ? `"why": "${p.why}"` : `"when": "${p.when}"`;
  return `  { "city": "${p.city}", ${extra} },`;
}

function Places() {
  const params = useSearchParams();
  const fromQuery = places.findIndex((p) => p.id === params.get('p'));
  const [index, setIndex] = useState(fromQuery >= 0 ? fromQuery : places.length - 1);
  const [photo, setPhoto] = useState<number | null>(null);
  const { top } = useMusic();
  useListKeys(places.length, index, setIndex);

  useEffect(() => {
    if (fromQuery >= 0) setIndex(fromQuery);
  }, [fromQuery]);

  const p = places[index];
  const select = useCallback((id: string) => setIndex(places.findIndex((x) => x.id === id)), []);
  const song = top.short.find((t) => t.title === p.onRepeat) ?? top.short.find(() => !!p.onRepeat);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e) || e.metaKey || e.ctrlKey) return;
      if (photo === null) {
        if (e.key === ' ') {
          e.preventDefault();
          setPhoto(0);
        }
        return;
      }
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        setPhoto(null);
      } else if (e.key === 'ArrowRight') setPhoto((photo + 1) % p.photos.length);
      else if (e.key === 'ArrowLeft') setPhoto((photo - 1 + p.photos.length) % p.photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, p.photos.length]);

  let n = 1;
  const line = (content: React.ReactNode, key: string, opts: { hl?: boolean; onClick?: () => void } = {}) => {
    const number = n++;
    const cls = `grid w-full grid-cols-[26px_1fr] gap-3 px-[18px] text-left ${opts.hl ? 'bg-accent-soft' : ''} ${
      opts.onClick ? 'cursor-pointer hover:bg-sunken/70' : ''
    }`;
    const inner = (
      <>
        <span className={`select-none text-right ${opts.hl ? 'text-accent' : 'text-faint'}`}>{number}</span>
        <span className="whitespace-pre-wrap break-words">{content}</span>
      </>
    );
    return opts.onClick ? (
      <button key={key} type="button" onClick={opts.onClick} className={cls}>
        {inner}
      </button>
    ) : (
      <div key={key} className={cls}>
        {inner}
      </div>
    );
  };

  const rest = p.photoCount - Math.min(2, p.photos.length);
  const prev = places[(index - 1 + places.length) % places.length];
  const next = places[(index + 1) % places.length];

  return (
    <div className="flex min-h-full flex-col-reverse lg:flex-row">
      <section
        aria-label="places.geojson source"
        className="shrink-0 border-t border-line py-4 text-[12.5px] leading-[1.72] lg:w-[430px] lg:border-r lg:border-t-0"
      >
        <h1 className="px-[18px] pb-2.5 font-normal text-dim">
          {PLACES_ARE_SAMPLE
            ? '// every place I’ve been. pick a line to fly there.'
            : '// where I’ve lived and worked. pick a line to fly there.'}
        </h1>
        {line(
          <>
            {'{ '}
            <K>type</K>: <S>FeatureCollection</S>, <K>features</K>: [
          </>,
          'open',
        )}
        {places.map((x, i) =>
          i === index
            ? expanded(x).map((row, r) =>
                line(
                  r === expanded(x).length - 1 ? (
                    <>
                      {row}
                      <span className="caret ml-1" aria-hidden="true" />
                    </>
                  ) : (
                    row
                  ),
                  `${x.id}-${r}`,
                  { hl: true },
                ),
              )
            : line(<span className="text-dim">{collapsed(x)}</span>, x.id, { onClick: () => setIndex(i) }),
        )}
        {line('] }', 'close')}
        <p className="px-[18px] pt-5 text-[11px] leading-[1.9] text-dim">
          <span className="kbd">j</span> <span className="kbd">k</span> step through places ·{' '}
          <span className="kbd">space</span> opens the photo
          <br />
          {placeStats.cities} features · {placeStats.photos} illustrations
        </p>
      </section>

      <section className="flex min-w-0 flex-1 flex-col gap-3 bg-panel px-5 py-5 font-sans sm:px-6">
        <div className="relative mx-auto w-full max-w-[560px]">
          <WorldMap places={places} selectedId={p.id} onSelect={select} arc />
          {!p.home && (
            <span className="absolute bottom-0 left-0 font-mono text-[11px] text-dim">
              LAX → {p.city} · {kmFromHome(p).toLocaleString('en-US')} km
            </span>
          )}
        </div>

        <div key={p.id} className={`rise grid gap-2 ${p.photos.length > 1 ? 'grid-cols-[1.9fr_1fr]' : ''}`}>
          <button type="button" onClick={() => setPhoto(0)} className="group relative overflow-hidden rounded-md">
            <img
              src={p.photos[0].src}
              alt={p.photos[0].alt}
              className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[268px]"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded bg-black/75 px-2 py-1 font-mono text-[11px] text-white">
              1 / {p.photoCount}
            </span>
          </button>
          {p.photos.length > 1 && (
          <div className="grid grid-rows-2 gap-2">
            {[1, 2].map((slot) => {
              const ph = p.photos[slot] ?? p.photos[slot % p.photos.length];
              const more = slot === 2 && rest > 0;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setPhoto(slot % p.photos.length)}
                  className="relative overflow-hidden rounded-md"
                >
                  <img src={ph.src} alt={ph.alt} className="h-full max-h-[130px] w-full object-cover" />
                  {more && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[15px] font-semibold text-white">
                      +{rest}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          )}
        </div>

        <div key={`${p.id}-text`} className="rise">
          <h2 className="text-xl font-semibold tracking-[-0.01em]">
            {p.city}, {p.country}
          </h2>
          <p className="max-w-[520px] pt-1 text-sm leading-normal text-body">{p.note}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 font-mono text-[11px] text-dim">
            <span>
              {formatWhen(p.when)} · {formatCoords(p.coordinates)}
            </span>
            {p.onRepeat && (
              <Link href="/music" className="inline-flex items-center gap-1.5 hover:text-ink">
                {song && <img src={song.cover} alt="" className="h-4 w-4 rounded-sm object-cover" />}
                {p.onRepeat} on repeat
              </Link>
            )}
            <span className="ml-auto">
              <button type="button" onClick={() => select(prev.id)} className="hover:text-ink">
                ← {prev.city}
              </button>{' '}
              ·{' '}
              <button type="button" onClick={() => select(next.id)} className="hover:text-ink">
                {next.city} →
              </button>
            </span>
          </div>
        </div>
      </section>

      {photo !== null && (
        <div
          data-overlay
          role="dialog"
          aria-modal="true"
          aria-label={`${p.city} photo`}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-black/85 p-6"
          onClick={() => setPhoto(null)}
        >
          <img
            src={p.photos[photo].src}
            alt={p.photos[photo].alt}
            className="pop max-h-[80vh] max-w-full rounded-md object-contain"
          />
          <p className="font-mono text-xs text-white/80">
            {p.city} · {photo + 1} / {p.photos.length} shown · ← → to move · esc to close
          </p>
        </div>
      )}
    </div>
  );
}

export default function PlacesPage() {
  return (
    <Suspense>
      <Places />
    </Suspense>
  );
}
