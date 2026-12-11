import { useEffect, useRef, useState } from 'react';

export default function ChallengeBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative bg-white py-16 sm:py-24 flex items-center justify-center overflow-hidden"
    >
      {/* Водяной знак «100» */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] sm:text-[320px] font-extrabold text-slate-100 pointer-events-none select-none leading-none">
        100
      </div>

      <div
        className={`relative z-10 flex justify-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <img
          src="/assets/challenge-banner.png"
          alt="Слёт городских сообществ. Вызов 100-летия. Комсомольск-на-Амуре · 2032"
          className="w-full max-w-4xl h-auto object-contain"
        />
      </div>
    </div>
  );
}
