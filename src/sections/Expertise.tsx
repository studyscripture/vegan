import { useEffect, useRef } from 'react';
import {
  Cpu,
  Users,
  Lightbulb,
  Cloud,
  Network,
  Rocket,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    icon: Cpu,
    title: 'Systems Architecture',
    description:
      'Designing scalable, resilient systems that handle millions of requests with elegance and efficiency.',
  },
  {
    icon: Users,
    title: 'Team Leadership',
    description:
      'Building and mentoring high-performing engineering teams that deliver exceptional results.',
  },
  {
    icon: Lightbulb,
    title: 'Product Strategy',
    description:
      'Translating vision into roadmap, aligning technical capabilities with market opportunities.',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description:
      'Architecting cloud-native solutions across AWS, GCP, and Azure platforms.',
  },
  {
    icon: Network,
    title: 'Distributed Systems',
    description:
      'Building fault-tolerant, highly available systems that scale horizontally.',
  },
  {
    icon: Rocket,
    title: 'Innovation Management',
    description:
      'Fostering cultures of innovation and driving transformative change.',
  },
];

export default function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const grid = gridRef.current;

    if (!section || !label || !headline || !grid) return;

    const cardElements = grid.querySelectorAll('.skill-card-item');

    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Initial states
      gsap.set(label, { x: -30, opacity: 0 });
      gsap.set(headline, { y: 40, opacity: 0 });
      gsap.set(cardElements, { scale: 0.9, opacity: 0 });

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
                cardElements,
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.5,
                  stagger: 0.08,
                  ease: 'power3.out',
                },
                '-=0.3'
              );
          },
        })
      );

      // Floating animation for cards
      cardElements.forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? 8 : -8,
          duration: 4 + index * 0.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="section-padding bg-black min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <span ref={labelRef} className="label-text block mb-4">
            EXPERTISE
          </span>
          <h2 ref={headlineRef} className="heading-section text-white">
            SKILLS FORGED THROUGH EXPERIENCE
          </h2>
        </div>

        {/* Skills Grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="skill-card-item skill-card group"
                style={{ willChange: 'transform' }}
              >
                <div className="mb-6">
                  <Icon
                    size={32}
                    className="text-white/70 group-hover:text-white group-hover:rotate-[10deg] transition-all duration-300"
                  />
                </div>
                <h3 className="heading-subsection text-white mb-4">
                  {skill.title}
                </h3>
                <p className="body-text">{skill.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
