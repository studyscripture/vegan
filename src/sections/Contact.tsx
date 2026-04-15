import { useEffect, useRef, useState } from 'react';
import { Send, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const directEmailRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const description = descriptionRef.current;
    const form = formRef.current;
    const directEmail = directEmailRef.current;

    if (!section || !label || !headline || !description || !form || !directEmail)
      return;

    const formFields = form.querySelectorAll('.form-field');
    const submitBtn = form.querySelector('.submit-btn');

    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Initial states
      gsap.set(label, { x: -30, opacity: 0 });
      gsap.set(headline, { y: 40, opacity: 0 });
      gsap.set(description, { y: 30, opacity: 0 });
      gsap.set(formFields, { y: 20, opacity: 0 });
      gsap.set(submitBtn, { y: 20, opacity: 0 });
      gsap.set(directEmail, { opacity: 0 });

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
                description,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: 'power3.out',
                },
                '-=0.4'
              )
              .to(
                formFields,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  stagger: 0.08,
                  ease: 'power3.out',
                },
                '-=0.3'
              )
              .to(
                submitBtn,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power3.out',
                },
                '-=0.2'
              )
              .to(
                directEmail,
                {
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power3.out',
                },
                '-=0.2'
              );
          },
        })
      );

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset submitted state after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-black min-h-[80vh]"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-2xl mx-auto text-center">
        {/* Header */}
        <span ref={labelRef} className="label-text block mb-4">
          CONTACT
        </span>
        <h2 ref={headlineRef} className="heading-section text-white mb-6">
          LET'S BUILD THE FUTURE TOGETHER
        </h2>
        <p ref={descriptionRef} className="body-text mb-12 max-w-xl mx-auto">
          Have a project in mind or want to discuss opportunities? I'd love to
          hear from you. Reach out and let's start a conversation.
        </p>

        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
          <div className="form-field">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="form-input text-center"
            />
          </div>

          <div className="form-field">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="form-input text-center"
            />
          </div>

          <div className="form-field">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              rows={4}
              className="form-input text-center resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || submitted}
            className="submit-btn btn-primary mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? (
              <span>MESSAGE SENT!</span>
            ) : isSubmitting ? (
              <span>SENDING...</span>
            ) : (
              <>
                <span>SEND MESSAGE</span>
                <Send size={18} className="btn-arrow" />
              </>
            )}
          </button>
        </form>

        {/* Direct Email */}
        <div
          ref={directEmailRef}
          className="mt-12 flex items-center justify-center gap-3 text-white/50"
        >
          <Mail size={18} />
          <span>Or email directly at:</span>
          <a
            href="mailto:hello@johncarter.com"
            className="text-white hover:text-white/80 transition-colors underline underline-offset-4"
          >
            hello@johncarter.com
          </a>
        </div>
      </div>
    </section>
  );
}
