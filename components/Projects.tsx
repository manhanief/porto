"use client";

import FadeIn from "@/components/FadeIn";
import { projects, type Project } from "@/data/portfolio";

// ── Sub-components ─────────────────────────────────────────────────────────

function TagPill({ label }: { label: string }) {
  return (
    <span className="text-xs font-medium bg-[#3B82F6]/10 text-[#60A5FA] border border-[#3B82F6]/20 rounded-full px-2.5 py-1">
      {label}
    </span>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-3.5 h-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-3.5 h-3.5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <FadeIn delay={0.1 * index}>
      <article className="bg-[#1E293B] border border-[#1E293B] hover:border-[#3B82F6]/30 rounded-xl p-6 flex flex-col gap-4 h-full transition-colors duration-300 group">
        {/* Stack label */}
        <p className="text-xs font-medium text-slate-500 font-mono">
          {project.stack}
        </p>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white group-hover:text-[#60A5FA] transition-colors duration-200">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-400 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TagPill key={tag} label={tag} />
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 pt-1">
          {project.githubUrl && (
            <a
              href={project.githubUrl} // TODO: Replace with real GitHub URL
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white border border-[#2D3F55] hover:border-slate-500 rounded-md px-3 py-1.5 transition-all duration-200"
            >
              <GitHubIcon />
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl} // TODO: Replace with real demo URL
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B82F6] hover:text-white border border-[#3B82F6]/30 hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 rounded-md px-3 py-1.5 transition-all duration-200"
            >
              <ExternalLinkIcon />
              Live Demo
            </a>
          )}
        </div>
      </article>
    </FadeIn>
  );
}

function OtherProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/30 rounded-lg p-5 flex flex-col gap-2 transition-colors duration-300 group">
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-sm font-semibold text-white group-hover:text-[#60A5FA] transition-colors duration-200">
          {project.title}
        </h4>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        </svg>
      </div>
      <p className="text-xs font-mono text-slate-500">{project.stack}</p>
      <div className="flex flex-wrap gap-1.5 mt-1">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs text-slate-500 border border-[#1E293B] rounded px-2 py-0.5"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1E293B]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest text-[#3B82F6] uppercase mb-3">
            Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-400 mb-16 max-w-xl">
            A selection of systems built for real-world deployment, including
            production tools used daily inside KPJ Rawang Specialist Hospital.
          </p>
        </FadeIn>

        {/* Featured project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Other projects */}
        <FadeIn>
          <h3 className="text-sm font-semibold tracking-widest text-slate-500 uppercase mb-6">
            Other Projects
          </h3>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-4">
          {otherProjects.map((project, i) => (
            <FadeIn key={project.title} delay={0.07 * i}>
              <OtherProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
