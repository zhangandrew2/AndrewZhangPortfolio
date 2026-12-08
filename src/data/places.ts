// Only Los Angeles and Rockford are real. Entries marked `sample: true` are
// placeholders that are hidden unless NEXT_PUBLIC_SHOW_SAMPLE=1 (used to
// preview the full design). Pictures in /public/mock are illustrations.
// Add real trips here, without `sample`, and they appear on the site.
export const SHOW_SAMPLE = process.env.NEXT_PUBLIC_SHOW_SAMPLE === '1';
export const PLACES_ARE_SAMPLE = SHOW_SAMPLE;

export interface Photo {
  src: string;
  alt: string;
}

export interface Place {
  id: string;
  city: string;
  country: string;
  /** [longitude, latitude] — GeoJSON order */
  coordinates: [number, number];
  /** YYYY-MM, or "home" */
  when: string;
  photoCount: number;
  photos: Photo[];
  note: string;
  onRepeat?: string;
  home?: boolean;
  why?: string;
  sample?: boolean;
}

const allPlaces: Place[] = [
  {
    id: 'los-angeles',
    city: 'Los Angeles',
    country: 'United States',
    coordinates: [-118.24, 34.05],
    when: 'home',
    photoCount: 4,
    home: true,
    photos: [
      { src: '/mock/la-palms.svg', alt: 'Palm trees at sunset in Los Angeles' },
      { src: '/mock/la-observatory.svg', alt: 'Observatory above the city at dusk' },
      { src: '/mock/la-pier.svg', alt: 'Ferris wheel on the pier' },
      { src: '/mock/ucla.svg', alt: 'Brick hall on the UCLA campus' },
    ],
    note: 'Home base. UCLA, 2021 to 2025.',
  },
  {
    id: 'rockford',
    city: 'Rockford',
    country: 'United States',
    coordinates: [-89.09, 42.27],
    when: '2025-07',
    photoCount: 1,
    why: 'Hemut',
    photos: [{ src: '/mock/rockford-truck.svg', alt: 'A truck on a Midwest interstate' }],
    note: 'Where Hemut started: the team lived and worked out of one house.',
  },
  {
    id: 'sacramento',
    city: 'Sacramento',
    country: 'United States',
    coordinates: [-121.49, 38.58],
    when: '2026-10',
    photoCount: 1,
    why: 'field sales',
    photos: [{ src: '/mock/rockford-truck.svg', alt: 'A truck on an interstate' }],
    note: 'Field sales routes through Livermore, Stockton, Lodi, Sacramento and Yuba City: 12 to 13 carrier yards a day.',
  },
  {
    id: 'seoul',
    sample: true,
    city: 'Seoul',
    country: 'South Korea',
    coordinates: [126.98, 37.57],
    when: '2023-07',
    photoCount: 22,
    photos: [
      { src: '/mock/seoul-palace.svg', alt: 'Palace gate beneath the mountains' },
      { src: '/mock/seoul-night.svg', alt: 'Tower over the city at night' },
    ],
    note: 'Palaces by day, convenience-store dinners by night.',
  },
  {
    id: 'mexico-city',
    sample: true,
    city: 'Mexico City',
    country: 'Mexico',
    coordinates: [-99.13, 19.43],
    when: '2023-12',
    photoCount: 19,
    photos: [{ src: '/mock/cdmx-palace.svg', alt: 'Domed palace framed by jacaranda trees' }],
    note: 'Came for the tacos, stayed for the tacos.',
    onRepeat: 'Jacaranda Season',
  },
  {
    id: 'reykjavik',
    sample: true,
    city: 'Reykjavík',
    country: 'Iceland',
    coordinates: [-21.94, 64.15],
    when: '2024-01',
    photoCount: 16,
    photos: [
      { src: '/mock/reykjavik-aurora.svg', alt: 'Northern lights over snowy mountains' },
      { src: '/mock/reykjavik-church.svg', alt: 'Stepped church above colourful houses' },
    ],
    note: 'Three nights of cloud, then the sky finally did the thing.',
    onRepeat: 'Aurora, Slowly',
  },
  {
    id: 'lisbon',
    sample: true,
    city: 'Lisbon',
    country: 'Portugal',
    coordinates: [-9.14, 38.72],
    when: '2024-08',
    photoCount: 21,
    photos: [
      { src: '/mock/lisbon-tram.svg', alt: 'Yellow tram on a hill street' },
      { src: '/mock/lisbon-bridge.svg', alt: 'Red suspension bridge at sunset' },
    ],
    note: 'Every street is uphill both ways. Worth it.',
    onRepeat: 'Tram 28',
  },
  {
    id: 'kyoto',
    sample: true,
    city: 'Kyoto',
    country: 'Japan',
    coordinates: [135.77, 35.01],
    when: '2025-04',
    photoCount: 18,
    photos: [
      { src: '/mock/kyoto-torii.svg', alt: 'A path through vermilion torii gates' },
      { src: '/mock/kyoto-pagoda.svg', alt: 'Pagoda among cherry blossoms' },
    ],
    note: 'Up before sunrise to have the gates to myself.',
  },
  {
    id: 'tokyo',
    sample: true,
    city: 'Tokyo',
    country: 'Japan',
    coordinates: [139.69, 35.68],
    when: '2025-04',
    photoCount: 24,
    photos: [
      { src: '/mock/tokyo-crossing.svg', alt: 'A figure at a neon-lit crossing' },
      { src: '/mock/tokyo-tower.svg', alt: 'Tokyo skyline at night with a red tower' },
    ],
    note: 'Got lost on purpose. Ten days, mostly on foot, mostly at night.',
    onRepeat: 'Night Bus to Shibuya',
  },
];

export const places: Place[] = allPlaces.filter((p) => SHOW_SAMPLE || !p.sample);

export const home = places.find((p) => p.home)!;

export const placeStats = {
  countries: new Set(places.map((p) => p.country)).size,
  cities: places.length,
  photos: places.reduce((n, p) => n + p.photoCount, 0),
};

export function kmFromHome(p: Place): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const [lon1, lat1] = home.coordinates;
  const [lon2, lat2] = p.coordinates;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(6371 * 2 * Math.asin(Math.sqrt(a)));
}

export function formatWhen(when: string): string {
  if (when === 'home') return 'home';
  const [y, m] = when.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatCoords([lon, lat]: [number, number]): string {
  const f = (v: number, pos: string, neg: string) =>
    `${Math.abs(v).toFixed(2)}°${v >= 0 ? pos : neg}`;
  return `${f(lat, 'N', 'S')} ${f(lon, 'E', 'W')}`;
}
