'use client';

import { home, type Place } from '@/data/places';

// The dotted map in /public/map-dots.svg is equirectangular, cropped to
// latitudes 84°N..58°S, so a pin is a straight percentage of the box.
const MAX_LAT = 84;
const LAT_SPAN = 142;
const W = 1000;
const H = 394;

export const project = ([lon, lat]: [number, number]) => ({
  x: ((lon + 180) / 360) * 100,
  y: ((MAX_LAT - lat) / LAT_SPAN) * 100,
});

export default function WorldMap({
  places,
  selectedId,
  onSelect,
  arc = false,
  className = '',
}: {
  places: Place[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  arc?: boolean;
  className?: string;
}) {
  const selected = places.find((p) => p.id === selectedId);
  const a = project(home.coordinates);
  const b = selected ? project(selected.coordinates) : null;
  const ax = (a.x / 100) * W;
  const ay = (a.y / 100) * H;
  const bx = b ? (b.x / 100) * W : 0;
  const by = b ? (b.y / 100) * H : 0;
  const lift = Math.min(170, Math.abs(bx - ax) * 0.32 + 30);

  return (
    <div className={`relative aspect-[1000/394] w-full ${className}`}>
      <div className="map-dots absolute inset-0" aria-hidden="true" />
      {arc && selected && !selected.home && (
        <svg
          key={selected.id}
          aria-hidden="true"
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <path
            className="arc"
            d={`M${ax} ${ay} Q ${(ax + bx) / 2} ${Math.min(ay, by) - lift} ${bx} ${by}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
      {places.map((p) => {
        const { x, y } = project(p.coordinates);
        const on = p.id === selectedId;
        const dot = (
          <span
            className={`block transition-all duration-300 ${
              on ? 'ping h-3 w-3 bg-accent' : 'h-1.5 w-1.5 bg-ink group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-accent'
            }`}
          />
        );
        return onSelect ? (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelect(p.id)}
            aria-label={`${p.city}, ${p.country}`}
            aria-pressed={on}
            title={p.city}
            className="group absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            style={{ left: `${x}%`, top: `${y}%`, zIndex: on ? 2 : 1 }}
          >
            {dot}
          </button>
        ) : (
          <span
            key={p.id}
            className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {dot}
          </span>
        );
      })}
    </div>
  );
}
