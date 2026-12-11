import { Mountain, Building2, Users, Megaphone } from 'lucide-react';

export const platformIcons = {
  nature: {
    icon: Mountain,
    color: 'forest',
    bg: 'bg-forest-100',
    text: 'text-forest-700',
    border: 'border-forest-200',
    gradient: 'from-forest-500 to-forest-600',
  },
  city: {
    icon: Building2,
    color: 'brand',
    bg: 'bg-brand-100',
    text: 'text-brand-700',
    border: 'border-brand-200',
    gradient: 'from-brand-500 to-brand-600',
  },
  community: {
    icon: Users,
    color: 'ember',
    bg: 'bg-ember-100',
    text: 'text-ember-700',
    border: 'border-ember-200',
    gradient: 'from-ember-500 to-ember-600',
  },
  ideas: {
    icon: Megaphone,
    color: 'violet',
    bg: 'bg-violet-100',
    text: 'text-violet-700',
    border: 'border-violet-200',
    gradient: 'from-violet-500 to-violet-600',
  },
} as const;

export type PlatformKey = keyof typeof platformIcons;
