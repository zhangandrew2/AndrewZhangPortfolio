'use client';
/* eslint-disable @next/next/no-img-element */

import Link from 'next/link';
import { useState } from 'react';
import WorldMap from '@/components/WorldMap';
import { useMusic } from '@/lib/music';
import { experiences } from '@/data/experience';
import { contactInfo, socialLinks, resumePath } from '@/data/contact';
import { stats } from '@/data/bio';
import { commits } from '@/data/work';
import { places, placeStats, formatWhen } from '@/data/places';

const email = contactInfo.find((c) => c.label === 'Email')!;
const links = socialLinks.filter((s) => s.label !== 'Facebook');
const tools = ['Python', 'TypeScript', 'Next.js', 'PostgreSQL', 'AWS', 'Terraform', 'LLMs'];
const latest = [...places].filter((p) => !p.home && !p.why).sort((a, b) => b.when.localeCompare(a.when))[0];
const trips = places.filter((p) => !p.home && !p.why);
const thumbs = (trips.length >= 3 ? [...trips].reverse() : places)
  .flatMap((p) => (trips.length >= 3 ? p.photos.slice(0, 1) : p.photos).map((photo) => ({ place: p, photo })))
  .slice(0, 4);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const statLine = [
  placeStats.countries > 1 ? plural(placeStats.countries, 'country', 'countries') : '',
  plural(placeStats.cities, 'city', 'cities'),
  plural(placeStats.photos, 'illustration', 'illustrations'),
]
  .filter(Boolean)
  .join(' · ');

const years = (period: string) =>
  period
    .replace(/[A-Za-z]+ /g, '')
    .replace(' - Present', ' — now')
    .replace(/^(\d{4}) - \1$/, '$1')
    .replace(/(\d{4})-(\d{4})/, (_, a, b) => `${a} — ${b.slice(2)}`);

const source = `# Andrew Zhang

Founding engineer at **Hemut (YC X25)**. I build the operating system
trucking companies run on, and I sell it yard by yard. UCLA '25,
B.S. Mathematics of Computation. Based in California.

${stats.map((x) => `- ${x.number} ${x.label}`).join('\n')}

## work
${experiences.map((e) => `- ${years(e.period).padEnd(10)} ${e.company} — ${e.position}`).join('\n')}

## places
${statLine}
see [places.geojson](/places)

## contact
${email.value}
`;

export default function Home() {
  const [view, setView] = useState<'preview' | 'source'>('preview');
  const { nowPlaying, top } = useMusic();

  return (
    <div className="min-h-full bg-panel">
      <div className="flex justify-end gap-0.5 px-4 pt-3 text-[11px]">
        {(['preview', 'source'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            aria-pressed={view === v}
            className={`rounded px-2.5 py-1 capitalize transition-colors ${
              view === v ? 'bg-ink text-bg' : 'text-dim hover:text-ink'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {view === 'source' ? (
        <pre className="rise overflow-x-auto px-6 pb-12 pt-4 text-[12.5px] leading-[1.75] text-body sm:px-10">
          {source.split('\n').map((line, i) => (
            <div key={i} className="grid grid-cols-[28px_1fr] gap-4">
              <span className="select-none text-right text-faint">{i + 1}</span>
              <span className={line.startsWith('#') ? 'font-bold text-accent' : ''}>{line || ' '}</span>
            </div>
          ))}
        </pre>
      ) : (
        <div className="mx-auto grid max-w-[1080px] gap-12 px-6 pb-14 pt-6 font-sans sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-14">
          <div className="flex flex-col gap-7">
            <h1 className="rise text-[22px] font-medium leading-[1.4] tracking-[-0.01em] sm:text-[25px]">
              Andrew Zhang. Founding engineer at Hemut (YC X25). I build the operating system trucking companies run
              on, and I sell it yard by yard.{' '}
              <span className="text-dim">UCLA ’25, B.S. Mathematics of Computation. Based in California.</span>
            </h1>

            {nowPlaying && (
              <Link
                href="/music"
                className="rise group flex items-center gap-2.5 text-[13px] text-dim"
                style={{ '--i': 1 } as React.CSSProperties}
              >
                <span className={`h-[7px] w-[7px] rounded-full bg-accent ${nowPlaying.isPlaying ? 'ping' : ''}`} />
                <span>
                  {nowPlaying.label ? 'On repeat' : nowPlaying.isPlaying ? 'Listening now' : 'Last played'} —{' '}
                  <span className="font-medium text-ink group-hover:underline">{nowPlaying.track.title}</span> ·{' '}
                  {nowPlaying.track.artist}
                </span>
              </Link>
            )}

            <dl className="rise grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4" style={{ '--i': 1 } as React.CSSProperties}>
              {stats.map((x) => (
                <div key={x.label} title={x.desc}>
                  <dd className="text-[22px] font-semibold tracking-[-0.02em]">{x.number}</dd>
                  <dt className="font-mono text-[11px] text-dim">{x.label}</dt>
                </div>
              ))}
            </dl>

            <section className="rise" style={{ '--i': 2 } as React.CSSProperties}>
              <div className="flex justify-between pb-2.5 font-mono text-xs text-dim">
                <h2>## work</h2>
                <Link href="/work" className="text-[11px] underline-offset-2 hover:text-ink hover:underline">
                  open work.log →
                </Link>
              </div>
              {experiences.map((e, i) => (
                <Link
                  key={e.company}
                  href={`/work?c=${commits.findIndex((c) => c.org === e.company)}`}
                  className="group flex items-baseline gap-4 border-t border-hair py-3 text-sm transition-[padding] duration-200 last:border-b hover:pl-1.5"
                >
                  <span className="w-[84px] shrink-0 font-mono text-xs text-dim">{years(e.period)}</span>
                  <span className={`flex-1 ${i === 0 ? 'font-semibold' : 'font-medium'}`}>{e.company}</span>
                  <span className="hidden text-dim sm:inline">{e.position}</span>
                  <span className="text-dim opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </section>

            <p className="rise text-[13px] leading-relaxed text-dim" style={{ '--i': 3 } as React.CSSProperties}>
              {tools.join(' · ')}
            </p>

            <div
              className="rise flex flex-wrap gap-2 text-[13px] font-medium"
              style={{ '--i': 4 } as React.CSSProperties}
            >
              <a href={resumePath} download className="rounded-md bg-ink px-3.5 py-2 text-bg hover:opacity-85">
                Résumé ↓
              </a>
              <a href={email.href!} className="rounded-md border border-line px-3.5 py-2 hover:border-ink">
                Email
              </a>
              {links.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-line px-3.5 py-2 hover:border-ink"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <section className="rise" style={{ '--i': 2 } as React.CSSProperties}>
              <div className="flex justify-between pb-2.5 font-mono text-xs text-dim">
                <h2>## places</h2>
                <span>{statLine}</span>
              </div>
              <Link href="/places" aria-label="Open the map">
                <WorldMap places={places} selectedId="los-angeles" />
              </Link>
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                {thumbs.map(({ place: p, photo }) => (
                  <Link key={photo.src} href={`/places?p=${p.id}`} className="group relative overflow-hidden rounded">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-[70px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/55 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {p.city}
                    </span>
                  </Link>
                ))}
              </div>
              <p className="pt-2 font-mono text-[11px] text-dim">
                {latest ? `latest: ${latest.city}, ${formatWhen(latest.when)} · ` : 'where I’ve lived and worked · '}
                <Link href="/places" className="underline underline-offset-2 hover:text-ink">
                  open places.geojson →
                </Link>
              </p>
            </section>

            {top.short.length > 0 && (
            <section className="rise" style={{ '--i': 3 } as React.CSSProperties}>
              <div className="flex justify-between pb-2.5 font-mono text-xs text-dim">
                <h2>## on repeat</h2>
                <Link href="/music" className="text-[11px] underline-offset-2 hover:text-ink hover:underline">
                  open on-repeat.m3u →
                </Link>
              </div>
              {top.short.slice(0, 3).map((t, i) => (
                <Link
                  key={t.id}
                  href="/music"
                  className="flex items-center gap-3 border-t border-hair py-2 text-sm last:border-b"
                >
                  <span className="w-[18px] font-mono text-xs text-dim">{String(i + 1).padStart(2, '0')}</span>
                  <img src={t.cover} alt="" className="h-8 w-8 rounded-[3px] object-cover" />
                  <span className="min-w-0 flex-1 truncate font-medium">{t.title}</span>
                  <span className="truncate text-dim">{t.artist}</span>
                </Link>
              ))}
            </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
