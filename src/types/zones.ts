export type ZoneId = 'hero' | 'projects' | 'skills' | 'experience' | 'contact';

export interface ZoneConfig {
  id: ZoneId;
  label: string;
  order: number;
}
