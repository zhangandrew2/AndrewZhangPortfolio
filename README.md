# andrew-zhang portfolio

A personal site styled as a code editor. Each "file" in the sidebar is a page:

| File | Route | What it shows |
| --- | --- | --- |
| `README.md` | `/` | Intro, work list, mini map, on-repeat list |
| `work.log` | `/work` | Experience as a commit log |
| `places.geojson` | `/places` | World map, photos and notes per place |
| `on-repeat.m3u` | `/music` | Top tracks, now playing, songs by place |
| `stack.toml` | `/stack` | Skills, education and side projects |

Keyboard: `⌘K` opens the command palette, `j`/`k` step through lists,
`g` then `h`/`w`/`p`/`m`/`s` jumps between files, `t` switches theme.

## Run

```bash
npm install
npm run dev
```

## Content

Everything lives in `src/data`.

- `experience.ts`, `education.ts`, `skills.ts`, `projects.ts`, `contact.ts` are real.
- `places.ts`: Los Angeles and Rockford are real. Entries marked `sample: true`
  are placeholders and stay hidden. Add real trips without that flag. Pictures
  in `public/mock` are illustrations; point `photos[].src` at real images.
- `music.ts`: `snapshotMusic` is a one-time copy of the real top tracks, top
  artists and minutes listened (as of 8 Dec 2026) and is what the site shows. Connecting Spotify
  replaces it with live data, cover art and now playing. The invented sample
  tracks only appear in the preview mode below.

To preview the full design with the sample trips and songs:

```bash
NEXT_PUBLIC_SHOW_SAMPLE=1 npm run dev
```

## Spotify

`/api/spotify` returns live data when these environment variables are set:

```
SPOTIFY_CLIENT_ID
SPOTIFY_CLIENT_SECRET
SPOTIFY_REFRESH_TOKEN
```

The refresh token needs the scopes `user-read-currently-playing`,
`user-read-recently-played` and `user-top-read`.
