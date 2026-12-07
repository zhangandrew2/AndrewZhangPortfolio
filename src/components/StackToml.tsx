import { skills } from '@/data/skills';
import { education } from '@/data/education';
import { projects } from '@/data/projects';

type Row = [string, string[] | string];

const sections: [string, Row[]][] = [
  ...skills.map(
    (s): [string, Row[]] => [
      s.category.toLowerCase().replace(/ systems?/, '').replace(/\s+/g, '_'),
      [['uses', s.technologies]],
    ],
  ),
  [
    'education',
    [
      ['school', 'UCLA'],
      ['degree', education.degree],
      ['years', education.period.replace(/[A-Za-z]+ /g, '').replace(' - ', '–')],
    ],
  ],
  ['side_projects', [['repos', projects.map((p) => p.title.split(' ').slice(0, 2).join(' '))]]],
];

const Str = ({ children }: { children: string }) => <span className="text-accent">&quot;{children}&quot;</span>;

/** skills.ts, education.ts and projects.ts rendered as a TOML file. */
export default function StackToml({ compact = false }: { compact?: boolean }) {
  return (
    <div className="text-[12.5px] leading-[1.75]">
      {sections.map(([name, rows], s) => (
        <div key={name} className={`rise ${s ? 'mt-[1.75em]' : ''}`} style={{ '--i': s } as React.CSSProperties}>
          <div className="text-key">[{name}]</div>
          {rows.map(([key, value]) => (
            <div key={key} className="flex">
              <span className="w-[8ch] shrink-0">{key}</span>
              <span className="pr-[1ch]">=</span>
              {Array.isArray(value) ? (
                <span className={compact ? '' : 'flex-1'}>
                  [
                  {value.map((v, i) => (
                    <span key={v}>
                      <Str>{v}</Str>
                      {i < value.length - 1 && ', '}
                    </span>
                  ))}
                  ]
                </span>
              ) : (
                <Str>{value}</Str>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
