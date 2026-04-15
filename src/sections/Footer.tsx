import { useEffect, useRef } from 'react';
import { Linkedin, Twitter, Github, ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const border = borderRef.current;
    const content = contentRef.current;

    if (!footer || !border || !content) return;

    const copyright = content.querySelector('.copyright');
    const socials = content.querySelectorAll('.social-link');
    const backToTop = content.querySelector('.back-to-top');

    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Initial states
      gsap.set(border, { scaleX: 0, transformOrigin: 'left' });
      gsap.set(copyright, { opacity: 0 });
      gsap.set(socials, { y: 10, opacity: 0 });
      gsap.set(backToTop, { scale: 0.8, opacity: 0 });

      // Entrance animation
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: footer,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();

            tl.to(border, {
              scaleX: 1,
              duration: 0.8,
              ease: 'power3.out',
            })
              .to(
                copyright,
                {
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power3.out',
                },
                '-=0.4'
              )
              .to(
                socials,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.4,
                  stagger: 0.08,
                  ease: 'power3.out',
                },
                '-=0.3'
              )
              .to(
                backToTop,
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.4,
                  ease: 'back.out(1.7)',
                },
                '-=0.2'
              );
          },
        })
      );

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, footer);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative bg-black py-12 px-[5%]">
      {/* Top Border */}
      <div
        ref={borderRef}
        className="absolute top-0 left-[5%] right-[5%] h-px bg-white/10"
      />

      <div
        ref={contentRef}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* Copyright */}
        <p className="copyright text-sm text-white/50 tracking-wide">
          © 2024 John Carter. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="social-link text-white/50 hover:text-white hover:scale-110 transition-all duration-200"
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="back-to-top group flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
          aria-label="Back to top"
        >
          <span className="tracking-wide">BACK TO TOP</span>
          <div className="w-8 h-8 border border-white/20 group-hover:border-white/50 group-hover:bg-white/10 flex items-center justify-center transition-all duration-200">
            <ArrowUp
              size={16}
              className="group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </div>
        </button>
      </div>
    </footer>
  );
}
