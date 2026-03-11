import { ZoneId } from '@/store/useZoneStore';

interface ZoneConfig {
  id: ZoneId;
  label: string;
  order: number;
}

export const zones: ZoneConfig[] = [
  { id: 'hero', label: 'Home', order: 0 },
  { id: 'projects', label: 'Projects', order: 1 },
  { id: 'skills', label: 'Skills', order: 2 },
  { id: 'experience', label: 'Experience', order: 3 },
  { id: 'contact', label: 'Contact', order: 4 },
];

export const getZone = (id: ZoneId): ZoneConfig => {
  const zone = zones.find((z) => z.id === id);
  if (!zone) throw new Error(`Zone "${id}" not found`);
  return zone;
};
