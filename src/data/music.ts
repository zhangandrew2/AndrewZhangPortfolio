// SAMPLE DATA: invented titles and artists, shown only when
// NEXT_PUBLIC_SHOW_SAMPLE=1. Live data comes from src/app/api/spotify/route.ts.
export type Range = 'short' | 'medium' | 'long';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  cover: string;
  /** seconds */
  duration: number;
  /** Only present in sample data; Spotify does not expose play counts. */
  plays?: number;
  url?: string;
}

export interface Artist {
  name: string;
  genre?: string;
  url?: string;
}

export interface NowPlaying {
  track: Track;
  isPlaying: boolean;
  /** seconds into the track */
  progress: number;
}

export interface MusicData {
  source: 'none' | 'sample' | 'spotify';
  nowPlaying: NowPlaying | null;
  top: Record<Range, Track[]>;
  artists: Artist[];
}

const t = (
  n: number,
  title: string,
  artist: string,
  album: string,
  duration: number,
  plays: number,
): Track => ({ id: `sample-${n}`, title, artist, album, cover: `/mock/cover-${n}.svg`, duration, plays });

const tracks: Track[] = [
  t(1, 'Night Bus to Shibuya', 'Paper Lanterns', 'Last Train Home', 222, 47),
  t(2, 'Soft Reset', 'Halcyon Days', 'Uptime', 245, 41),
  t(3, 'Marine Layer', 'Westwood Tapes', 'June Gloom', 178, 36),
  t(4, 'Null Pointer Love', 'The Stack Traces', 'Segfault Summer', 201, 29),
  t(5, 'Interstate 39', 'Rockford Radio', 'Mile Markers', 190, 24),
  t(6, 'Tram 28', 'Alfama Club', 'Miradouro', 287, 19),
  t(7, 'Aurora, Slowly', 'Nordlys', 'Polar Night', 213, 15),
  t(8, 'Jacaranda Season', 'Lola Verano', 'Roma Norte', 169, 11),
];

const reorder = (order: number[], scale: number): Track[] =>
  order.map((i, rank) => ({
    ...tracks[i],
    plays: Math.round((tracks[rank].plays ?? 10) * scale),
  }));

export const sampleMusic: MusicData = {
  source: 'sample',
  nowPlaying: { track: tracks[0], isPlaying: true, progress: 84 },
  top: {
    short: tracks,
    medium: reorder([2, 0, 3, 1, 5, 4, 7, 6], 4.2),
    long: reorder([3, 2, 5, 0, 6, 1, 4, 7], 11.5),
  },
  artists: [
    { name: 'Paper Lanterns', genre: 'city pop' },
    { name: 'Halcyon Days', genre: 'indie electronic' },
    { name: 'Westwood Tapes', genre: 'bedroom pop' },
  ],
};

/** What visitors see until Spotify is connected: nothing invented. */
export const emptyMusic: MusicData = {
  source: 'none',
  nowPlaying: null,
  top: { short: [], medium: [], long: [] },
  artists: [],
};

export const fallbackMusic: MusicData =
  process.env.NEXT_PUBLIC_SHOW_SAMPLE === '1' ? sampleMusic : emptyMusic;

export const rangeLabels: Record<Range, { flag: string; label: string }> = {
  short: { flag: '4w', label: 'last 4 weeks' },
  medium: { flag: '6m', label: 'last 6 months' },
  long: { flag: 'all', label: 'all time' },
};

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
