"use client";

import Image from "next/image";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";

interface Skill {
  category: string;
  items: {
    name: string;
    icon: React.ReactNode;
  }[];
}

const SkillIcon = ({ name }: { name: string }) => {
  const icons: Record<string, React.ReactNode> = {
    "React.js": (
      <svg
        className="w-full h-full"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="8" ry="3" />
        <ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(120 12 12)" />
      </svg>
    ),
    "React Native": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3C6.48 3 2 7.48 2 13s4.48 10 10 10 10-4.48 10-10S17.52 3 12 3zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3-8c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z" />
      </svg>
    ),
    TypeScript: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        {/* Background square */}
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="2"
          fill="currentColor"
          opacity="0.2"
        />
        {/* T */}
        <path d="M7 6h10v2H13v8h-2v-8H7V6z" fill="currentColor" />
      </svg>
    ),
    "Next.js": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        {/* N shape */}
        <path
          d="M5 5v14h2V8.5l8 10.5h2.5V5h-2v11.5L7.5 5H5z"
          fill="currentColor"
        />
        {/* Dot accent */}
        <circle cx="20" cy="20" r="1.5" fill="currentColor" opacity="0.6" />
      </svg>
    ),
    "Tailwind CSS": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm4-8c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4 4-1.79 4-4z" />
      </svg>
    ),
    JavaScript: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
          fill="white"
        >
          JS
        </text>
      </svg>
    ),
    Redux: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="12" cy="15" r="3" />
        <line
          x1="9"
          y1="8"
          x2="9"
          y2="13"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="15"
          y1="8"
          x2="15"
          y2="13"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
    "Context API": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="8" cy="12" r="2" />
        <circle cx="12" cy="8" r="2" />
        <circle cx="16" cy="12" r="2" />
        <circle cx="12" cy="16" r="2" />
        <line
          x1="8"
          y1="12"
          x2="12"
          y2="8"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="12"
          y1="8"
          x2="16"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="16"
          y1="12"
          x2="12"
          y2="16"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="12"
          y1="16"
          x2="8"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
    Git: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="18" r="1.5" />
        <circle cx="6" cy="10" r="1.5" />
        <circle cx="18" cy="10" r="1.5" />
        <line
          x1="12"
          y1="18"
          x2="6"
          y2="10"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="12"
          y1="18"
          x2="18"
          y2="10"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="6"
          y1="10"
          x2="18"
          y2="10"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
    "REST APIs": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <rect
          x="4"
          y="2"
          width="16"
          height="20"
          rx="2"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <line
          x1="4"
          y1="6"
          x2="20"
          y2="6"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="7" cy="4" r="0.5" fill="currentColor" />
      </svg>
    ),
    GraphQL: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M12 3l6 3v6l-6 3-6-3V6l6-3z"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="12" cy="9" r="1.5" fill="currentColor" />
      </svg>
    ),
    Webpack: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M12 2L4 6v12l8 4 8-4V6l-8-4z"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <line
          x1="4"
          y1="6"
          x2="12"
          y2="2"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="20"
          y1="6"
          x2="12"
          y2="2"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
    "Responsive Design": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <rect
          x="2"
          y="3"
          width="20"
          height="14"
          rx="1"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <line
          x1="8"
          y1="17"
          x2="16"
          y2="17"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
    "CSS3 Animations": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M3 4h18v12H3z"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <path d="M12 20v-3" stroke="currentColor" strokeWidth="1" />
        <path d="M8 20v-3" stroke="currentColor" strokeWidth="1" />
        <path d="M16 20v-3" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
    "UI/UX Principles": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
    "Component Architecture": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <rect
          x="3"
          y="3"
          width="6"
          height="6"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <rect
          x="15"
          y="3"
          width="6"
          height="6"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <rect
          x="9"
          y="15"
          width="6"
          height="6"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <line
          x1="9"
          y1="9"
          x2="12"
          y2="15"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="15"
          y1="9"
          x2="12"
          y2="15"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
    "Performance Optimization": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 13h4v8H3z" />
        <path d="M10 6h4v15h-4z" />
        <path d="M17 9h4v12h-4z" />
      </svg>
    ),
    "Accessibility (a11y)": (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="6" r="2" />
        <path
          d="M12 9c-3 0-5 2-5 5v5h10v-5c0-3-2-5-5-5z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    ),
  };
  return icons[name] || null;
};

const skillsData: Skill[] = [
  {
    category: "Frontend Technologies",
    items: [
      { name: "React.js", icon: <SkillIcon name="React.js" /> },
      { name: "React Native", icon: <SkillIcon name="React Native" /> },
      { name: "TypeScript", icon: <SkillIcon name="TypeScript" /> },
      { name: "Next.js", icon: <SkillIcon name="Next.js" /> },
      { name: "Tailwind CSS", icon: <SkillIcon name="Tailwind CSS" /> },
      { name: "JavaScript", icon: <SkillIcon name="JavaScript" /> },
    ],
  },
  {
    category: "State Management & Tools",
    items: [
      { name: "Redux", icon: <SkillIcon name="Redux" /> },
      { name: "Context API", icon: <SkillIcon name="Context API" /> },
      { name: "Git", icon: <SkillIcon name="Git" /> },
      { name: "REST APIs", icon: <SkillIcon name="REST APIs" /> },
      { name: "GraphQL", icon: <SkillIcon name="GraphQL" /> },
      { name: "Webpack", icon: <SkillIcon name="Webpack" /> },
    ],
  },
  {
    category: "Design & UI Patterns",
    items: [
      {
        name: "Responsive Design",
        icon: <SkillIcon name="Responsive Design" />,
      },
      { name: "CSS3 Animations", icon: <SkillIcon name="CSS3 Animations" /> },
      { name: "UI/UX Principles", icon: <SkillIcon name="UI/UX Principles" /> },
      {
        name: "Component Architecture",
        icon: <SkillIcon name="Component Architecture" />,
      },
      {
        name: "Performance Optimization",
        icon: <SkillIcon name="Performance Optimization" />,
      },
      {
        name: "Accessibility (a11y)",
        icon: <SkillIcon name="Accessibility (a11y)" />,
      },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 -mt-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShapeGray}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShape}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-gradient-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                My Expertise
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Skills & Proficiencies
            </h2>
            <p className="text-lg text-indigo-200/65">
              A comprehensive overview of my technical expertise across various
              frontend technologies, tools, and methodologies.
            </p>
          </div>

          {/* Skills by Category */}
          <div className="space-y-12">
            {skillsData.map((skillGroup, groupIndex) => (
              <div
                key={groupIndex}
                data-aos="fade-up"
                data-aos-delay={groupIndex * 100}
              >
                {/* Category Title */}
                <h3 className="mb-8 bg-gradient-to-r from-indigo-300 to-indigo-100 bg-clip-text text-xl font-semibold text-transparent">
                  {skillGroup.category}
                </h3>

                {/* Skills Grid */}
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:gap-6 lg:grid-cols-6">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      data-aos="zoom-in"
                      data-aos-delay={skillIndex * 50}
                      className="group relative flex flex-col items-center gap-3 rounded-xl border border-slate-200/10 bg-gradient-to-br from-slate-900/40 to-slate-800/40 p-4 backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/50 hover:from-slate-900/70 hover:to-slate-800/70 hover:shadow-lg hover:shadow-indigo-500/10"
                    >
                      {/* Skill Icon */}
                      <div className="h-12 w-12 flex items-center justify-center text-indigo-400 transition-all duration-300 group-hover:scale-110 group-hover:text-indigo-300 [&_svg]:w-full [&_svg]:h-full">
                        {skill.icon}
                      </div>

                      {/* Skill Name */}
                      <span className="text-center text-xs font-medium text-gray-300 transition-colors group-hover:text-gray-100">
                        {skill.name}
                      </span>

                      {/* Decorative element */}
                      <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 opacity-0 transition-all duration-300 group-hover:from-indigo-500/10 group-hover:via-indigo-500/5 group-hover:to-indigo-500/10 group-hover:opacity-100" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
