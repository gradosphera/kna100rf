import {
  Map,
  TreePine,
  CalendarDays,
  Megaphone,
} from 'lucide-react';

export type TrackId = 'routes' | 'landscaping' | 'events' | 'info_policy';

const TRACK_ICONS: Record<TrackId, typeof Map> = {
  routes: Map,
  landscaping: TreePine,
  events: CalendarDays,
  info_policy: Megaphone,
};

const TRACK_LABELS: Record<TrackId, string> = {
  routes: 'Туристические маршруты',
  landscaping: 'Благоустройство',
  events: 'События',
  info_policy: 'Информационная политика',
};

const TRACK_BADGE_COLORS: Record<TrackId, string> = {
  routes: 'bg-blue-100 text-blue-800',
  landscaping: 'bg-green-100 text-green-800',
  events: 'bg-amber-100 text-amber-800',
  info_policy: 'bg-violet-100 text-violet-800',
};

export function getTrackIcon(trackId: TrackId) {
  return TRACK_ICONS[trackId] || Map;
}

export function getTrackLabel(trackId: TrackId) {
  return TRACK_LABELS[trackId] || trackId;
}

export function getTrackBadgeColor(trackId: TrackId) {
  return TRACK_BADGE_COLORS[trackId] || 'bg-slate-100 text-slate-800';
}
