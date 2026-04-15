import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const description = descriptionRef.current;
    const cta = ctaRef.current;

    if (!section || !bg || !headline || !subheadline || !description || !cta) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(bg, { scale: 1.1, opacity: 0 });
      gsap.set(headline, { y: 100, opacity: 0 });
      gsap.set(subheadline, { y: 40, opacity: 0 });
      gsap.set(description, { y: 30, opacity: 0 });
      gsap.set(cta, { y: 20, opacity: 0 });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(bg, {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
      })
        .to(
          headline,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .to(
          subheadline,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.4'
        )
        .to(
          description,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .to(
          cta,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          '-=0.2'
        );

      // Scroll parallax effect
      const scrollTriggers: ScrollTrigger[] = [];

      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            gsap.set(bg, {
              y: progress * -100,
              scale: 1 + progress * 0.1,
            });
            gsap.set(headline, {
              y: progress * -50,
              opacity: 1 - progress * 1.5,
            });
          },
        })
      );

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform, opacity' }}
      >
        <img
          src="/hero-bg.jpg"
          alt="Mars from space"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-[15vh] px-[5%]">
        <div className="max-w-4xl">
          <h1
            ref={headlineRef}
            className="heading-hero text-white mb-6"
            style={{ willChange: 'transform, opacity' }}
          >
            JOHN CARTER
          </h1>

          <p
            ref={subheadlineRef}
            className="text-xl md:text-2xl font-medium text-white/90 mb-4 tracking-wide"
            style={{ willChange: 'transform, opacity' }}
          >
            Pioneering the Future of Technology & Innovation
          </p>

          <p
            ref={descriptionRef}
            className="body-text max-w-xl mb-8"
            style={{ willChange: 'transform, opacity' }}
          >
            Visionary engineer and entrepreneur dedicated to pushing the boundaries
            of what's possible. Building tomorrow's solutions today.
          </p>

          <a
            ref={ctaRef}
            href="#about"
            onClick={handleCtaClick}
            className="btn-primary"
            style={{ willChange: 'transform, opacity' }}
          >
            <span>EXPLORE MY JOURNEY</span>
            <ArrowRight size={18} className="btn-arrow" />
          </a>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/50 to-white" />
      </div>
    </section>
  );
}
