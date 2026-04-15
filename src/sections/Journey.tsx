import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: '2009',
    title: 'Founded First Startup',
    description:
      'Launched my first technology venture, laying the foundation for future innovations.',
  },
  {
    year: '2012',
    title: 'Engineering Lead at TechCorp',
    description:
      'Led a team of 20+ engineers building scalable cloud infrastructure.',
  },
  {
    year: '2015',
    title: 'Patent Awarded',
    description:
      'Received patent for distributed systems architecture innovation.',
  },
  {
    year: '2018',
    title: 'Series B Funding',
    description:
      'Raised $25M to scale operations and expand into new markets.',
  },
  {
    year: '2021',
    title: 'Industry Recognition',
    description:
      "Named among 'Top 30 Tech Leaders Under 40' by Industry Magazine.",
  },
  {
    year: '2024',
    title: 'Global Expansion',
    description:
      'Launched operations in 12 countries, reaching millions of users.',
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const timeline = timelineRef.current;
    const progress = progressRef.current;

    if (!section || !label || !headline || !timeline || !progress) return;

    const milestoneElements = timeline.querySelectorAll('.milestone-item');
    const lineElement = timeline.querySelector('.timeline-line-bg');

    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Initial states
      gsap.set(label, { x: -30, opacity: 0 });
      gsap.set(headline, { y: 40, opacity: 0 });
      gsap.set(lineElement, { scaleY: 0, transformOrigin: 'top' });
      gsap.set(milestoneElements, { x: -30, opacity: 0 });

      // Entrance animation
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
                  duration: 0.6,
                  ease: 'power3.out',
                },
                '-=0.3'
              )
              .to(
                lineElement,
                {
                  scaleY: 1,
                  duration: 1,
                  ease: 'power3.out',
                },
                '-=0.3'
              )
              .to(
                milestoneElements,
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.6,
                  stagger: 0.15,
                  ease: 'power3.out',
                },
                '-=0.6'
              );
          },
        })
      );

      // Progress line animation on scroll
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: timeline,
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: true,
          onUpdate: (self) => {
            gsap.set(progress, {
              scaleY: self.progress,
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
      id="journey"
      ref={sectionRef}
      className="section-padding bg-black min-h-screen"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <span ref={labelRef} className="label-text block mb-4">
            THE JOURNEY
          </span>
          <h2 ref={headlineRef} className="heading-section text-white">
            MILESTONES THAT SHAPED MY PATH
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div className="timeline-line-bg absolute inset-0 bg-white/10" />
            <div
              ref={progressRef}
              className="absolute inset-0 bg-white origin-top"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {/* Milestones */}
          <div className="space-y-12 md:space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`milestone-item relative md:grid md:grid-cols-2 md:gap-8 ${
                  index % 2 === 0 ? '' : 'md:text-right'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 z-10">
                  <div className="timeline-dot" />
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    index % 2 === 0
                      ? 'md:pr-12 md:text-right'
                      : 'md:col-start-2 md:pl-12'
                  }`}
                >
                  <span className="text-3xl md:text-4xl font-bold text-white/30 block mb-2">
                    {milestone.year}
                  </span>
                  <h3 className="heading-subsection text-white mb-3">
                    {milestone.title}
                  </h3>
                  <p className="body-text">{milestone.description}</p>
                </div>

                {/* Empty space for alternating layout */}
                {index % 2 === 0 && <div className="hidden md:block" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
