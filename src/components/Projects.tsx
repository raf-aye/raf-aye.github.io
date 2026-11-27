import { useState, useCallback } from "react";

// Project image imports — Vite resolves these at build time
import aggieImg from "../../images/projects/aggie course explorer.png";
import solarVideo from "../../images/projects/solar irradiance.mp4";
import visaImg from "../../images/projects/visa.png";
import discordImg from "../../images/projects/discord party.jpg";
import tf2Img from "../../images/projects/Team_Fortress_2_style_logo.svg";
import wordleImg from "../../images/projects/wordle godot.png";
import maulyImg from "../../images/projects/mauly and molly.png";
import spaceraceImg from "../../images/projects/spacerace.png";

interface Project {
  title: string;
  description: string;
  tags: string[];
  links?: { label: string; url: string }[];
  accentHue: number;
  image?: string;
  video?: string;
}

const PROJECTS: Project[] = [
  {
    title: "Aggie Course Explorer",
    description:
      "Full-stack course exploration and degree planning platform for Texas A&M. Led ML/AI integration across a 20-person team.",
    tags: ["React", "Tailwind CSS", "Express.js", "MongoDB", "PostgreSQL"],
    links: [
      { label: "Live Site", url: "https://aggieclasses.com" },
      {
        label: "GitHub",
        url: "https://github.com/IsaacBurns7/course_explorer",
      },
    ],
    accentHue: 210,
    image: aggieImg,
  },
  {
    title: "IntentIQ – Visa Hackathon",
    description:
      "AI-powered scam detection and intent-based commerce prototype with a Claude-powered chatbot. Presented to Visa stakeholders.",
    tags: ["React", "TypeScript", "Express.js", "Claude API", "Recharts"],
    accentHue: 240,
    image: visaImg,
  },
  {
    title: "Discord Party Games",
    description:
      "Multiplayer party game bot. Reached 16,304 users across 7,269 servers.",
    tags: ["Node.js", "Discord.js", "JavaScript"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/raf-aye/discord-party-archive",
      },
    ],
    accentHue: 260,
    image: discordImg,
  },
  {
    title: "Solar Irradiance Forecasting",
    description:
      "Developed a Python-based solar forecasting tool using GPX route data, weather forecasts, and photovoltaic modeling for Texas A&M Solar Car Racing.",
    tags: ["Python", "pvlib", "Open-Meteo", "Folium", "GPX"],
    accentHue: 35,
    video: solarVideo,
  },
  {
    title: "Wordle – Godot",
    description: "Fully playable Wordle clone built in the Godot game engine.",
    tags: ["Godot", "GDScript"],
    links: [
      { label: "GitHub", url: "https://github.com/raf-aye/wordle-godot" },
      {
        label: "Play",
        url: "https://thatmajesticguy.itch.io/wordle-godot",
      },
    ],
    accentHue: 160,
    image: wordleImg,
  },
  {
    title: "Team Fortress 2 Randomizer",
    description: "Personal randomizer tool for Team Fortress 2.",
    tags: ["JavaScript", "HTML", "CSS"],
    links: [
      { label: "GitHub", url: "https://github.com/raf-aye/tf2-randomizer" },
      { label: "Live Site", url: "https://tf2-randomizer.netlify.app/" },
    ],
    accentHue: 15,
    image: tf2Img,
  },
  {
    title: "Mauly and Molly",
    description: "A roguelike hack-and-slash game made in 2 days for the ScoreSpace Game Jam.",
    tags: ["Unity", "C#"],
    links: [
      {
        label: "Play",
        url: "https://thatmajesticguy.itch.io/mauly-and-molly",
      },
    ],
    accentHue: 300,
    image: maulyImg,
  },
  {
    title: "Space Race",
    description: "A sidescrolling shooter game in Unity made for Adventure GameJam 2023.",
    tags: ["Unity", "C#"],
    links: [
      { label: "GitHub", url: "https://github.com/raf-aye/Space-Race" },
      { label: "Play", url: "https://thatmajesticguy.itch.io/space-race" },
    ],
    accentHue: 200,
    image: spaceraceImg,
  },
];

const ExternalIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const ArrowLeft = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ArrowRight = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

function ProjectImage({ project }: { project: Project }) {
  const seekToStart = (video: HTMLVideoElement) => {
    video.currentTime = video.duration > 2 ? 2 : 0;
  };

  return (
    <div
      className="project-slide-img"
      style={{ "--hue": project.accentHue } as React.CSSProperties}
    >
      {project.video ? (
        <video
          src={project.video}
          autoPlay
          muted
          playsInline
          controls={false}
          preload="metadata"
          aria-label={`${project.title} preview`}
          className="project-slide-video"
          onLoadedMetadata={(event) => seekToStart(event.currentTarget)}
          onEnded={(event) => {
            const video = event.currentTarget;
            seekToStart(video);
            void video.play().catch((error: unknown) => {
              console.error("Unable to restart the project preview video.", error);
            });
          }}
        />
      ) : project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-slide-img-actual"
        />
      ) : (
        <>
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            style={{ opacity: 0.25 }}
          >
            <rect
              x="4"
              y="8"
              width="40"
              height="32"
              rx="4"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="16" cy="20" r="4" stroke="currentColor" strokeWidth="2" />
            <path
              d="M4 32l10-8 8 6 8-10 14 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="project-slide-img-label">Preview</span>
        </>
      )}
    </div>
  );
}

export default function Projects() {
  const [index, setIndex] = useState(0);
  const total = PROJECTS.length;

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  const project = PROJECTS[index];

  return (
    <section id="projects" className="section project-section">
      <div className="section-inner">
        {/* Header */}
        <div className="project-header">
          <div>
            <span className="section-label">PROJECTS</span>
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              things i&rsquo;ve built
            </h2>
          </div>
          <span className="project-counter">
            {index + 1} / {total}
          </span>
        </div>

        {/* Slide */}
        <div className="project-showcase">
          <button
            className="carousel-btn project-arrow"
            onClick={prev}
            aria-label="Previous project"
          >
            <ArrowLeft />
          </button>
          <div className="project-slide" key={index}>
            <ProjectImage project={project} />
            <div className="project-slide-info">
              <div className="project-slide-top">
                <h3 className="project-slide-title">{project.title}</h3>
                <p className="project-slide-desc">{project.description}</p>
              </div>
              <div className="project-slide-bottom">
                <div className="project-slide-tags">
                  {project.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                {project.links?.length ? (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        {link.label}
                        <ExternalIcon />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
          <button
            className="carousel-btn project-arrow"
            onClick={next}
            aria-label="Next project"
          >
            <ArrowRight />
          </button>
        </div>

        {/* Dots */}
        <div
          className="project-dots"
          role="tablist"
          aria-label="Project navigation"
        >
          {PROJECTS.map((p, i) => (
            <button
              key={p.title}
              className={`project-dot${i === index ? " active" : ""}`}
              onClick={() => setIndex(i)}
              role="tab"
              aria-selected={i === index}
              aria-label={`Project ${i + 1}: ${p.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
