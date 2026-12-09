import StackToml from '@/components/StackToml';
import { projects } from '@/data/projects';

export default function StackPage() {
  return (
    <div className="flex min-h-full flex-col lg:flex-row">
      <section className="min-w-0 flex-1 bg-panel px-6 py-6 sm:px-8">
        <h1 className="pb-3 text-xs font-normal text-dim">$ cat stack.toml</h1>
        <StackToml />
      </section>
      <aside className="shrink-0 border-t border-line px-6 py-6 lg:w-[420px] lg:border-l lg:border-t-0">
        <h2 className="pb-3 text-xs font-normal text-dim">$ ls side_projects/</h2>
        <ul className="flex flex-col">
          {projects.map((p, i) => (
            <li key={p.id} className="rise border-t border-line py-4 last:border-b" style={{ '--i': i } as React.CSSProperties}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-sans text-[15px] font-semibold">
                  {p.title}
                  {p.status && <span className="pl-2 font-mono text-[11px] font-normal text-dim">{p.status}</span>}
                </h3>
                {p.links.github && (
                  <a
                    href={p.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-[11px] text-dim underline underline-offset-2 hover:text-ink"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
              <p className="pt-1 font-sans text-[13px] leading-relaxed text-body">{p.description}</p>
              <p className="pt-2 text-[11px] text-dim">{p.technologies.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
