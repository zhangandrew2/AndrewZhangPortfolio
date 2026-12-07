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
- `places.ts` is **sample data** (only Los Angeles and Rockford are real) and the
  pictures in `public/mock` are illustrations. Replace the entries and point
  `photos[].src` at real images.
- `music.ts` is **sample data** used until Spotify is connected.

## Spotify

`/api/spotify` returns live data when these environment variables are set, and
the sample data otherwise:

```
SPOTIFY_CLIENT_ID
SPOTIFY_CLIENT_SECRET
SPOTIFY_REFRESH_TOKEN
```

The refresh token needs the scopes `user-read-currently-playing`,
`user-read-recently-played` and `user-top-read`.
