import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="reveal" ref={ref}>
          <span className="section-label">About</span>
          <p className="about-text">
            I&rsquo;m a <strong>Computer Engineering student at Texas A&amp;M University</strong>, building software across
            the full stack — from web applications and AI-powered tools to embedded systems
            and telemetry dashboards. I care about clean architecture, meaningful products,
            and teams that ship well.
          </p>

          <div className="about-highlights">
            <div className="about-stat">
              <span className="about-stat-value">16K+</span>
              <span className="about-stat-label">Bot users reached</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-value">20</span>
              <span className="about-stat-label">Person team led</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-value">5+</span>
              <span className="about-stat-label">Projects shipped</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
