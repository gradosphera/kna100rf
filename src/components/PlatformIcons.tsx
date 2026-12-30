import { Mountain, Building2, Users, Megaphone } from 'lucide-react';

export const platformIcons = {
  nature: {
    icon: Mountain,
    color: 'forest',
    bg: 'bg-forest-100 dark:bg-forest-900/30',
    text: 'text-forest-700 dark:text-forest-300',
    border: 'border-forest-200 dark:border-forest-800',
    gradient: 'from-forest-500 to-forest-600',
  },
  city: {
    icon: Building2,
    color: 'brand',
    bg: 'bg-brand-100 dark:bg-brand-900/30',
    text: 'text-brand-700 dark:text-brand-300',
    border: 'border-brand-200 dark:border-brand-800',
    gradient: 'from-brand-500 to-brand-600',
  },
  community: {
    icon: Users,
    color: 'ember',
    bg: 'bg-ember-100 dark:bg-ember-900/30',
    text: 'text-ember-700 dark:text-ember-300',
    border: 'border-ember-200 dark:border-ember-800',
    gradient: 'from-ember-500 to-ember-600',
  },
  ideas: {
    icon: Megaphone,
    color: 'violet',
    bg: 'bg-violet-100 dark:bg-violet-900/30',
    text: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-800',
    gradient: 'from-violet-500 to-violet-600',
  },
} as const;

export type PlatformKey = keyof typeof platformIcons;
