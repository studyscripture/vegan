import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 12, suffix: '', label: 'Awards Received' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const paragraphs = paragraphsRef.current;
    const image = imageRef.current;
    const statsContainer = statsRef.current;

    if (!section || !label || !headline || !paragraphs || !image || !statsContainer) return;

    const paragraphElements = paragraphs.querySelectorAll('p');
    const statElements = statsContainer.querySelectorAll('.stat-item');
    const statNumbers = statsContainer.querySelectorAll('.stat-number');

    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Initial states
      gsap.set(label, { x: -30, opacity: 0 });
      gsap.set(headline, { y: 60, opacity: 0 });
      gsap.set(paragraphElements, { y: 30, opacity: 0 });
      gsap.set(image, { scale: 0.9, rotate: -5, opacity: 0 });
      gsap.set(statElements, { y: 30, opacity: 0 });

      // Create entrance animation
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();

            tl.to(label, {
              x: 0,
              opacity: 1,
              duration: 0.5,
              ease: 'power3.out',
            })
              .to(
                headline,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  ease: 'power3.out',
                },
                '-=0.3'
              )
              .to(
                paragraphElements,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  stagger: 0.1,
                  ease: 'power3.out',
                },
                '-=0.4'
              )
              .to(
                image,
                {
                  scale: 1,
                  rotate: -2,
                  opacity: 1,
                  duration: 0.8,
                  ease: 'power3.out',
                },
                '-=0.6'
              )
              .to(
                statElements,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  stagger: 0.1,
                  ease: 'power3.out',
                },
                '-=0.4'
              );

            // Animate stat numbers
            statNumbers.forEach((statNum, index) => {
              const targetValue = stats[index].value;
              const counter = { value: 0 };
              gsap.to(counter, {
                value: targetValue,
                duration: 1,
                delay: 0.8 + index * 0.1,
                ease: 'power2.out',
                onUpdate: () => {
                  statNum.textContent = Math.round(counter.value).toString();
                },
              });
            });
          },
        })
      );

      // Parallax for image
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            gsap.set(image, {
              y: (progress - 0.5) * 100,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-black min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span ref={labelRef} className="label-text block mb-4">
              ABOUT
            </span>

            <h2
              ref={headlineRef}
              className="heading-section text-white mb-8"
            >
              DRIVEN BY CURIOSITY, FUELED BY AMBITION
            </h2>

            <div ref={paragraphsRef} className="space-y-6 mb-12">
              <p className="body-text">
                With over 15 years of experience at the intersection of technology
                and innovation, I've dedicated my career to solving complex problems
                and building transformative solutions.
              </p>

              <p className="body-text">
                From leading engineering teams at cutting-edge startups to
                architecting systems that scale, my journey has been defined by a
                relentless pursuit of excellence and a passion for pushing boundaries.
              </p>

              <p className="body-text">
                I believe in the power of technology to shape a better future, and
                I'm committed to being part of that change.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item text-center lg:text-left">
                  <div className="flex items-baseline justify-center lg:justify-start gap-1">
                    <span className="stat-number text-4xl md:text-5xl font-bold text-white">
                      0
                    </span>
                    <span className="text-2xl md:text-3xl font-bold text-white">
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="text-sm text-white/50 mt-2 tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              ref={imageRef}
              className="relative"
              style={{ willChange: 'transform, opacity' }}
            >
              {/* Orbital Ring */}
              <div className="absolute -inset-4 border border-white/10 rounded-full animate-spin-slow" />
              <div
                className="absolute -inset-8 border border-white/5 rounded-full"
                style={{ animation: 'spin 25s linear infinite reverse' }}
              />

              {/* Profile Image */}
              <div className="relative w-72 h-96 md:w-80 md:h-[28rem] overflow-hidden rounded-sm">
                <img
                  src="/profile.jpg"
                  alt="John Carter"
                  className="w-full h-full object-cover"
                />
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
