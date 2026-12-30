interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  accentColor?: 'accent' | 'ember' | 'forest' | 'brand' | 'violet';
}

export default function SectionTitle({
  title,
  subtitle,
  align = 'center',
  accentColor = 'accent',
}: SectionTitleProps) {
  const colorMap = {
    accent: 'bg-accent-500',
    ember: 'bg-ember-500',
    forest: 'bg-forest-500',
    brand: 'bg-brand-600',
    violet: 'bg-violet-600',
  };

  const alignment = align === 'center' ? 'items-center' : 'items-start';

  return (
    <div className={`flex flex-col ${alignment} gap-3 mb-10`}>
      <div className="flex items-center gap-3">
        <div className={`h-1 w-10 rounded-full ${colorMap[accentColor]}`} />
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className={`text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl ${align === 'center' ? 'text-center' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
