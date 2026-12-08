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
  /** Overrides the NOW PLAYING / LAST PLAYED heading, e.g. for a snapshot. */
  label?: string;
}

export interface MusicData {
  source: 'none' | 'sample' | 'snapshot' | 'spotify';
  nowPlaying: NowPlaying | null;
  top: Record<Range, Track[]>;
  artists: Artist[];
  /** Minutes of music listened to this calendar year, when known. */
  minutesThisYear?: number;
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

const r = (id: string, title: string, artist: string, album: string, duration: number, plays: number): Track => ({
  id,
  title,
  artist,
  album,
  cover: '/cover-none.svg',
  duration,
  plays,
  url: `https://open.spotify.com/track/${id}`,
});

/**
 * Real listening data, copied once from Spotify on 8 Dec 2026. Shown until the
 * live API route has credentials, which then keeps it current and adds cover
 * art and now playing.
 */
export const snapshotMusic: MusicData = {
  source: 'snapshot',
  nowPlaying: null, // filled in below from the most-played track
  minutesThisYear: 30966,
  top: {
    short: [
      r("7scFxt9VhL4FJwuPSfRlfN", "Choosin' Texas", "Ella Langley", "Dandelion", 232, 9),
      r("13HD3tYTiz8oSRxWzXEq7g", "Be Her", "Ella Langley", "Dandelion", 217, 7),
      r("3iy2QuCtCzpWnR6tia39AB", "hate that i made you love me", "Ariana Grande", "petal", 198, 7),
      r("21B4gaTWnTkuSh77iWEXdS", "Juno", "Sabrina Carpenter", "Short n' Sweet", 223, 6),
      r("31MNHKE86sEXzIglbGQ6mu", "Got Me Started", "Troye Sivan", "Something To Give Each Other", 198, 6),
      r("5TbTOkgK8UAjtjIuIVPAjE", "DON'T BELIEVE IT", "John Summit", "CTRL ESCAPE", 188, 6),
      r("0IEXxwsZk1qf39V1xR4bWE", "Without U", "Silva Bumpa", "Without U", 169, 4),
      r("2sFepQNyl1WjpROruP8bJ0", "Housewife", "Tate McRae", "Housewife", 209, 4),
      r("0LqbLHWFiy0qTfpk1Q1Ggc", "Gameboy", "KATSEYE", "BEAUTIFUL CHAOS", 186, 3),
      r("0PVC2O65Ux1aQ2PyIgeDAP", "I LIKE IT", "BABYMONSTER", "CHOOM", 207, 3),
    ],
    medium: [
      r("3DSN6tmXnHlMAPNYLbKwTl", "I LIKE YOU", "Angrybaby", "I LIKE YOU", 133, 35),
      r("27UQUnxpR2e8zrrMUVcbc9", "iffy iffy", "LE SSERAFIM", "'PUREFLOW', Pt. 1", 129, 35),
      r("6vjt2smGK75oc9r2OGFfgp", "LEMONADE", "aespa", "LEMONADE - The 2nd Album", 187, 34),
      r("3B4cjvGlPvyBLNG3AzEgkZ", "E85", "Don Toliver", "OCTANE", 153, 33),
      r("3fEX9NgOeklq816Fw00uoo", "HYPNOTIZE", "XG", "THE CORE - 核", 171, 32),
      r("2c7z5oRcPBbqRaBY2mLWcf", "NEW DROP", "Don Toliver", "HARDSTONE PSYCHO", 217, 31),
      r("68UrZQUuO3O6eUiD226xHg", "The Chase", "Hearts2Hearts", "The Chase", 179, 29),
      r("2vlDrKpOC0eSTqTDRcbYyw", "This Is What You Came For", "Calvin Harris", "96 Months", 222, 28),
      r("0jnelJPBaLQcN5IearNmdi", "Apple Pie", "Hearts2Hearts", "FOCUS - The 1st Mini Album", 186, 28),
      r("3rBuvPQL8wiW5fBXKflqyN", "KISS N TELL", "aespa", "KISS N TELL", 166, 27),
    ],
    long: [
      r("3r8RuvgbX9s7ammBn07D3W", "Ditto", "NewJeans", "Ditto", 186, 342),
      r("3DarAbFujv6eYNliUTyqtz", "Kiss Me More", "Doja Cat", "Planet Her", 209, 188),
      r("0a4MMyCrzT0En247IhqZbD", "Hype Boy", "NewJeans", "NewJeans 1st EP 'New Jeans'", 179, 177),
      r("5QDLhrAOJJdNAmCTJ8xMyW", "Dynamite", "BTS", "BE", 199, 159),
      r("65FftemJ1DbbZ45DUfHJXE", "OMG", "NewJeans", "NewJeans 'OMG'", 212, 158),
      r("6SG8lh7fWQ2bahP5WBYePn", "We don't talk together (Prod. by SUGA)", "Heize", "We don't talk together", 199, 155),
      r("6wBpO4Xc4YgShnENGSFA1M", "Sour Grapes", "LE SSERAFIM", "FEARLESS", 197, 144),
      r("0bMoNdAnxNR0OuQbGDovrr", "ANTIFRAGILE", "LE SSERAFIM", "UNFORGIVEN", 184, 144),
      r("1LkxTuEZPsNAOhNLaZ2NOw", "EASY", "LE SSERAFIM", "CRAZY", 165, 143),
    ],
  },
  artists: [
    { name: "John Summit", genre: "house", url: "https://open.spotify.com/artist/7kNqXtgeIwFtelmRjWv205" },
    { name: "Calvin Harris", genre: "EDM", url: "https://open.spotify.com/artist/7CajNmpbOovFoOoasH2HaY" },
    { name: "Ella Langley", genre: "country", url: "https://open.spotify.com/artist/6BRxQ8cD3eqnrVj6WKDok8" },
    { name: "Ariana Grande", genre: "pop", url: "https://open.spotify.com/artist/66CXWjxzNUsdJxJ2JdwvnR" },
    { name: "Sabrina Carpenter", genre: "pop", url: "https://open.spotify.com/artist/74KM79TiuVKeVCqs8QtB0B" },
  ],
};

// Without a live connection there is no real "now playing", so the player
// shows the most-played track of the last four weeks and says so.
snapshotMusic.nowPlaying = {
  track: snapshotMusic.top.short[0],
  isPlaying: false,
  progress: 0,
  label: 'ON REPEAT',
};

export const fallbackMusic: MusicData =
  process.env.NEXT_PUBLIC_SHOW_SAMPLE === '1' ? sampleMusic : snapshotMusic;

export const rangeLabels: Record<Range, { flag: string; label: string }> = {
  short: { flag: '4w', label: 'last 4 weeks' },
  medium: { flag: '6m', label: 'last 6 months' },
  long: { flag: 'all', label: 'all time' },
};

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
