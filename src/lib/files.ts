import { commits } from '@/data/work';
import { places } from '@/data/places';
import { sampleMusic } from '@/data/music';
import { resumePath } from '@/data/contact';

export interface FileEntry {
  name: string;
  href: string;
  /** small count shown at the right of the tree */
  meta?: string;
  /** letter used with the `g` prefix: g then this key */
  key?: string;
  external?: boolean;
  hint: string;
}

export const files: FileEntry[] = [
  { name: 'README.md', href: '/', key: 'h', hint: 'Home' },
  { name: 'work.log', href: '/work', meta: String(commits.length), key: 'w', hint: 'Experience' },
  { name: 'places.geojson', href: '/places', meta: String(places.length), key: 'p', hint: 'The map' },
  { name: 'on-repeat.m3u', href: '/music', meta: String(sampleMusic.top.short.length), key: 'm', hint: 'What I listen to' },
  { name: 'stack.toml', href: '/stack', key: 's', hint: 'Skills and projects' },
  { name: 'resume.pdf', href: resumePath, meta: '↓', external: true, hint: 'Download' },
];

export function fileFor(pathname: string): FileEntry {
  return files.find((f) => f.href === pathname) ?? files[0];
}
