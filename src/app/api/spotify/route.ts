import { NextResponse } from 'next/server';
import { fallbackMusic, type Artist, type MusicData, type Range, type Track } from '@/data/music';

// Set these three in the deployment environment to turn on live Spotify data.
// Without them the music sections stay hidden. The refresh token needs the scopes
// user-read-currently-playing, user-read-recently-played and user-top-read.
const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;

export const revalidate = 0;

interface SpotifyTrack {
  id: string;
  name: string;
  duration_ms: number;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[] };
  external_urls: { spotify: string };
}

const toTrack = (t: SpotifyTrack): Track => ({
  id: t.id,
  title: t.name,
  artist: t.artists.map((a) => a.name).join(', '),
  album: t.album.name,
  cover: t.album.images[1]?.url ?? t.album.images[0]?.url ?? '/mock/cover-1.svg',
  duration: Math.round(t.duration_ms / 1000),
  url: t.external_urls.spotify,
});

async function accessToken(): Promise<string> {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: SPOTIFY_REFRESH_TOKEN! }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Spotify token request failed: ${res.status}`);
  return (await res.json()).access_token;
}

/**
 * Looks up album art through Spotify's public oEmbed endpoint, which needs no
 * credentials. Any track whose lookup fails keeps the cover it already has.
 */
async function withCovers(data: MusicData): Promise<MusicData> {
  const all = [...data.top.short, ...data.top.medium, ...data.top.long];
  const ids = [...new Set(all.filter((t) => t.url && t.cover.startsWith('/')).map((t) => t.id))];
  const found = new Map<string, string>();
  await Promise.all(
    ids.map(async (id) => {
      try {
        const res = await fetch(`https://open.spotify.com/oembed?url=spotify:track:${id}`, {
          next: { revalidate: 86400 },
        });
        if (!res.ok) return;
        const url = (await res.json()).thumbnail_url;
        if (typeof url === 'string' && url.startsWith('https://')) found.set(id, url);
      } catch {
        // leave the placeholder
      }
    }),
  );
  if (found.size === 0) return data;
  const fix = (t: Track): Track => (found.has(t.id) ? { ...t, cover: found.get(t.id)! } : t);
  return {
    ...data,
    nowPlaying: data.nowPlaying && { ...data.nowPlaying, track: fix(data.nowPlaying.track) },
    top: { short: data.top.short.map(fix), medium: data.top.medium.map(fix), long: data.top.long.map(fix) },
  };
}

export async function GET() {
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
    return NextResponse.json(fallbackMusic.source === 'snapshot' ? await withCovers(fallbackMusic) : fallbackMusic);
  }

  try {
    const token = await accessToken();
    const api = (path: string, seconds: number) =>
      fetch(`https://api.spotify.com/v1${path}`, {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: seconds },
      });

    const ranges: [Range, string][] = [
      ['short', 'short_term'],
      ['medium', 'medium_term'],
      ['long', 'long_term'],
    ];

    const [current, recent, artists, ...tops] = await Promise.all([
      api('/me/player/currently-playing', 0),
      api('/me/player/recently-played?limit=1', 60),
      api('/me/top/artists?time_range=short_term&limit=5', 3600),
      ...ranges.map(([, r]) => api(`/me/top/tracks?time_range=${r}&limit=8`, 3600)),
    ]);

    const top = { short: [], medium: [], long: [] } as Record<Range, Track[]>;
    for (let i = 0; i < ranges.length; i++) {
      if (!tops[i].ok) throw new Error(`Spotify top tracks failed: ${tops[i].status}`);
      top[ranges[i][0]] = ((await tops[i].json()).items as SpotifyTrack[]).map(toTrack);
    }

    let nowPlaying: MusicData['nowPlaying'] = null;
    if (current.status === 200) {
      const body = await current.json();
      if (body?.item && body.currently_playing_type === 'track') {
        nowPlaying = {
          track: toTrack(body.item),
          isPlaying: Boolean(body.is_playing),
          progress: Math.round((body.progress_ms ?? 0) / 1000),
        };
      }
    }
    if (!nowPlaying && recent.ok) {
      const last = (await recent.json()).items?.[0]?.track as SpotifyTrack | undefined;
      if (last) nowPlaying = { track: toTrack(last), isPlaying: false, progress: 0 };
    }

    const artistList: Artist[] = artists.ok
      ? ((await artists.json()).items as { name: string; genres: string[]; external_urls: { spotify: string } }[]).map(
          (a) => ({ name: a.name, genre: a.genres[0], url: a.external_urls.spotify }),
        )
      : [];

    const data: MusicData = { source: 'spotify', nowPlaying, top, artists: artistList };
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(fallbackMusic);
  }
}
