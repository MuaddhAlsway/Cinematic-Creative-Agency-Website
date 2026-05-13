import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger card animations
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 100,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen bg-[#0A0A0A] py-32">
      <div className="max-w-7xl mx-auto px-8">
        {/* Section Header */}
        <div className="mb-24">
          <div className="text-amber-600 tracking-[0.3em] text-sm mb-6">
            {t.services.label}
          </div>
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] tracking-tight max-w-4xl">
            {t.services.title}
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((service, index) => (
            <div
              key={service.number}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group relative bg-[#0F0F0F] border border-neutral-800 p-10 hover:border-amber-600/50 transition-all duration-500 hover:scale-[1.02]"
            >
              {/* Number */}
              <div className="text-6xl text-neutral-800 group-hover:text-amber-600/30 transition-colors duration-500 mb-8" style={{ fontWeight: 700 }}>
                {service.number}
              </div>

              {/* Title */}
              <h3 className="text-2xl mb-4 group-hover:text-amber-600 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-neutral-400 leading-relaxed" style={{ fontWeight: 300 }}>
                {service.description}
              </p>

              {/* Hover accent */}
              <div className="absolute bottom-0 ltr:left-0 rtl:right-0 w-full h-1 bg-gradient-to-r ltr:from-amber-600 rtl:to-amber-600 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ltr:origin-left rtl:origin-right" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
