import { useEffect, useRef } from "react";

interface ExperienceEntry {
  org: string;
  role: string;
  dates: string;
  bullets: string[];
  tags: string[];
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    org: "Visa",
    role: "Software Engineering Intern",
    dates: "May 2026 – July 2026",
    bullets: [
      "Built an AI-assisted Jenkins debugging pipeline — root-cause fixes in under two minutes.",
      "Flask dashboard for diagnostic reasoning and evidence; Jira automation for ticket monitoring.",
      "Deployed with Docker and Mirantis Kubernetes.",
    ],
    tags: ["Python", "Flask", "Jenkins", "Docker", "Kubernetes", "AI"],
  },
  {
    org: "Aggie Coding Club",
    role: "Project Manager",
    dates: "September 2025 – Present",
    bullets: [
      "Lead a 20-person team building Aggie Course Explorer.",
      "Coordinate frontend/backend dev, ML/AI integration, architecture, and CI/CD.",
    ],
    tags: ["React", "Express.js", "MongoDB", "PostgreSQL", "Team Leadership"],
  },
  {
    org: "BCS Free Health Clinic",
    role: "Web Developer",
    dates: "August 2025 – March 2026",
    bullets: [
      "React website for 90+ staff; improved content management, usability, and accessibility.",
    ],
    tags: ["React", "HTML", "CSS", "Accessibility"],
  },
  {
    org: "Texas A&M Solar Car",
    role: "Control Systems Engineer",
    dates: "September 2024 – Present",
    bullets: [
      "C++ embedded sensor parsing and control logic.",
      "Kotlin/Jetpack Compose telemetry dashboard; Python solar forecasting with pvlib.",
    ],
    tags: ["C++", "Kotlin", "Jetpack Compose", "Python", "STM32"],
  },
  {
    org: "Texas A&M Engineering",
    role: "ENGR 102 Peer Tutor",
    dates: "Fall 2025",
    bullets: [
      "Supported students in introductory Python — programming fundamentals and problem-solving.",
    ],
    tags: ["Python"],
  },
];

function ExperienceItem({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([obs]) => {
        if (obs.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), index * 60);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div className="experience-item reveal" ref={ref}>
      <div className="experience-meta">
        <div className="experience-org">{entry.org}</div>
        <div className="experience-dates">{entry.dates}</div>
      </div>
      <div className="experience-content">
        <h3 className="experience-role">{entry.role}</h3>
        <ul className="experience-bullets">
          {entry.bullets.map((bullet, i) => (
            <li key={i} className="experience-bullet">
              {bullet}
            </li>
          ))}
        </ul>
        <div className="experience-tags">
          {entry.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <span className="section-label">EXPERIENCE</span>
        <h2 className="section-heading">where i&rsquo;ve worked</h2>

        <div className="experience-list">
          {EXPERIENCE.map((entry, i) => (
            <ExperienceItem key={entry.org + entry.role} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
