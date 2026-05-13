import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../contexts/LanguageContext';

export function MarqueeSection() {
  const { t } = useLanguage();
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const marqueeContent = marqueeRef.current;
    const marqueeWidth = marqueeContent.scrollWidth / 2;

    // Infinite horizontal scroll
    gsap.to(marqueeContent, {
      x: -marqueeWidth,
      duration: 30,
      ease: 'none',
      repeat: -1,
    });
  }, [t]);

  return (
    <section className="relative bg-[#0F0F0F] py-20 overflow-hidden border-y border-neutral-800">
      {/* Gradient overlays for fade effect */}
      <div className="absolute ltr:left-0 rtl:right-0 top-0 bottom-0 w-32 ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-[#0F0F0F] to-transparent z-10" />
      <div className="absolute ltr:right-0 rtl:left-0 top-0 bottom-0 w-32 ltr:bg-gradient-to-l rtl:bg-gradient-to-r from-[#0F0F0F] to-transparent z-10" />

      {/* Marquee Container */}
      <div ref={marqueeRef} className="flex whitespace-nowrap">
        {/* Double the content for seamless loop */}
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex">
            {t.marquee.phrases.map((phrase, index) => (
              <div
                key={`${setIndex}-${index}`}
                className="inline-flex items-center px-8"
              >
                <span className="text-[clamp(3rem,8vw,6rem)] tracking-tighter" style={{ fontWeight: 700 }}>
                  {phrase}
                </span>
                <span className="mx-8 text-amber-600 text-6xl">•</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
