'use client';
/* eslint-disable @next/next/no-img-element */

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import StackToml from '@/components/StackToml';
import { useListKeys } from '@/lib/useListKeys';
import { commits } from '@/data/work';
import { resumePath } from '@/data/contact';

function Work() {
  const params = useSearchParams();
  const initial = Math.min(commits.length - 1, Math.max(0, Number(params.get('c')) || 0));
  const [index, setIndex] = useState(initial);
  useListKeys(commits.length, index, setIndex);
  const c = commits[index];

  return (
    <div className="flex min-h-full flex-col lg:flex-row">
      <nav
        aria-label="Commits"
        className="flex shrink-0 flex-col gap-0.5 border-b border-line px-2.5 py-4 lg:w-[270px] lg:border-b-0 lg:border-r"
      >
        <div className="px-3 pb-2 text-xs text-dim">$ git log --graph</div>
        {commits.map((k, i) => (
          <button
            key={k.hash}
            type="button"
            onClick={() => setIndex(i)}
            aria-current={i === index}
            className={`flex gap-2.5 rounded-[5px] px-3 py-2 text-left text-[12.5px] leading-[1.45] transition-colors ${
              i === index ? 'bg-sunken' : 'hover:bg-sunken/60'
            }`}
          >
            <span className="relative font-bold text-accent" aria-hidden="true">
              {k.kind === 'init' ? '○' : '●'}
              {i < commits.length - 1 && (
                <span className="absolute left-1/2 top-[1.5em] h-[calc(100%+0.4em)] w-px -translate-x-1/2 bg-accent/40" />
              )}
            </span>
            <span>
              <span className={i === index ? 'font-bold' : ''}>
                {k.kind}: {k.subject}
              </span>
              <span className="block text-dim">
                {k.hash} · {k.date.replace(' - Present', ' → now')}
                {k.aside && (
                  <>
                    <br />
                    {k.aside}
                  </>
                )}
              </span>
            </span>
          </button>
        ))}
        {c.image && (
          <div key={c.hash} className="rise mx-3 mt-6 hidden border-t border-line pt-3 lg:block">
            <div className="pb-2 text-[11px] tracking-widest text-dim">WHERE IT HAPPENED</div>
            <img src={c.image.src} alt={c.image.alt} className="h-[120px] w-full rounded-[5px] object-cover" />
            <div className="pt-1.5 text-[11px] text-dim">{c.location}</div>
          </div>
        )}
      </nav>

      <article key={c.hash} className="flex min-w-0 flex-1 flex-col gap-1.5 bg-panel py-5">
        <div className="px-5 pb-2.5 text-[12.5px] leading-[1.7]">
          <span className="text-num">commit {c.hash}</span>{' '}
          {c.current && (
            <span className="rounded bg-accent-chip px-1.5 py-px text-[11px] text-accent">HEAD → main</span>
          )}
          <br />
          <span className="text-dim">Date:</span> {c.date.replace(' - Present', ' → present')} · {c.location}
        </div>
        <h1 className="rise px-5 font-sans text-2xl font-semibold tracking-[-0.02em]">{c.title}</h1>
        {c.summary && <p className="rise px-5 pb-2 font-sans text-sm leading-relaxed text-body">{c.summary}</p>}
        {c.lines.map((line, i) => (
          <p
            key={i}
            className="rise border-l-[3px] border-accent bg-accent-soft py-2 pl-4 pr-5 font-sans text-[13.5px] leading-[1.55]"
            style={{ '--i': i + 2 } as React.CSSProperties}
          >
            <span className="pr-2 font-mono font-bold text-accent" aria-hidden="true">
              +
            </span>
            {line}
          </p>
        ))}
        {c.stats.length > 0 && (
          <dl className="grid grid-cols-3 gap-3 px-5 pt-4 font-sans">
            {c.stats.map((s, i) => (
              <div key={s.label} className="rise" style={{ '--i': i + 5 } as React.CSSProperties}>
                <dd className="text-[22px] font-semibold tracking-[-0.02em]">{s.value}</dd>
                <dt className="font-mono text-[11px] text-dim">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        {c.tools.length > 0 && (
          <p className="px-5 pt-4 text-xs text-dim">
            {c.tools.length} tools changed: <span className="text-ink">{c.tools.join(' · ')}</span>
          </p>
        )}
        <p className="mt-auto px-5 pt-8 text-[11px] leading-[1.9] text-dim">
          <span className="kbd">j</span> <span className="kbd">k</span> walk the log ·{' '}
          <a href={resumePath} download className="underline underline-offset-2 hover:text-ink">
            resume.pdf ↓
          </a>{' '}
          has all of it on one page
        </p>
      </article>

      <aside className="shrink-0 border-t border-line px-5 py-5 lg:w-[310px] lg:border-l lg:border-t-0">
        <div className="pb-2 text-xs text-dim">$ cat stack.toml</div>
        <StackToml compact />
      </aside>
    </div>
  );
}

export default function WorkPage() {
  return (
    <Suspense>
      <Work />
    </Suspense>
  );
}
