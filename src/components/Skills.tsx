import HorizontalCarousel from "./HorizontalCarousel";

interface SkillCategory {
  name: string;
  icon: React.ReactNode;
  skills: string[];
}

// Minimal SVG icons per category
const Icons = {
  code: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  layout: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  server: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="8" x="2" y="2" rx="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  database: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  cloud: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  ),
  brain: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
    </svg>
  ),
  chip: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <rect width="10" height="10" x="7" y="7" rx="1" />
      <path d="M7 11H3M17 11h4M11 7V3M11 21v-4" />
    </svg>
  ),
};

const SKILLS: SkillCategory[] = [
  {
    name: "languages",
    icon: Icons.code,
    skills: ["Java", "C++", "C", "C#", "Python", "JavaScript", "TypeScript", "Kotlin"],
  },
  {
    name: "frontend",
    icon: Icons.layout,
    skills: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "backend",
    icon: Icons.server,
    skills: ["Node.js", "Express.js", "Flask"],
  },
  {
    name: "databases",
    icon: Icons.database,
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    name: "devops & infrastructure",
    icon: Icons.cloud,
    skills: ["Git", "Jenkins", "Docker", "Kubernetes", "Helm", "AWS EC2", "Linux"],
  },
  {
    name: "ai & integrations",
    icon: Icons.brain,
    skills: ["Claude API", "Model Context Protocol (MCP)", "AI Agents"],
  },
  {
    name: "embedded systems",
    icon: Icons.chip,
    skills: ["STM32", "Arduino", "C", "C++"],
  },
];

function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <article className="skill-card">
      <div className="skill-card-icon" aria-hidden="true">
        {category.icon}
      </div>
      <h3 className="skill-card-name">{category.name}</h3>
      <div className="skill-card-tags">
        {category.skills.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <HorizontalCarousel
          label="Technical skills"
          sectionLabel="SKILLS"
          heading="what i work with"
        >
          {SKILLS.map((cat) => (
            <SkillCard key={cat.name} category={cat} />
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
