import type { ProjectStatus } from '../data/activity';

/** The activity glyph for each status. */
export const STATUS_ICON: Record<ProjectStatus, string> = {
  active: '♼',
  idle: '◐',
  stale: '☠',
};

/** Full label for assistive tech. */
export const STATUS_LABEL: Record<ProjectStatus, string> = {
  active: 'Actively worked on',
  idle: 'Resting',
  stale: 'Stale',
};

/** Visible legend entries, in reading order. */
export const STATUS_LEGEND: { status: ProjectStatus; label: string }[] = [
  { status: 'active', label: 'worked on' },
  { status: 'idle', label: 'resting' },
  { status: 'stale', label: 'stale' },
];
