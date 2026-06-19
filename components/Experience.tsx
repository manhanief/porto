"use client";

import FadeIn from "@/components/FadeIn";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest text-[#3B82F6] uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-16">
            Work History
          </h2>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#3B82F6]/60 via-[#3B82F6]/20 to-transparent"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {experience.map((entry, i) => (
              <FadeIn key={`${entry.company}-${i}`} delay={0.1 * i}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-[11px] sm:left-[19px] top-1 w-3 h-3 rounded-full bg-[#3B82F6] border-2 border-[#0F172A] ring-2 ring-[#3B82F6]/30"
                    aria-hidden="true"
                  />

                  {/* Entry card */}
                  <div className="bg-[#1E293B] border border-[#1E293B] hover:border-[#3B82F6]/30 rounded-xl p-6 transition-colors duration-300">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {entry.role}
                        </h3>
                        <p className="text-[#3B82F6] font-medium text-sm mt-0.5">
                          {entry.company}
                        </p>
                      </div>
                      {/* Period badge */}
                      <span className="inline-flex items-center text-xs font-medium bg-[#0F172A] text-slate-400 border border-[#2D3F55] rounded-md px-3 py-1.5 whitespace-nowrap self-start">
                        {entry.period}
                      </span>
                    </div>

                    {/* Bullet points */}
                    <ul className="space-y-2.5">
                      {entry.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 text-sm text-slate-400"
                        >
                          {/* Bullet marker */}
                          <span
                            className="mt-2 w-1 h-1 rounded-full bg-[#3B82F6] flex-shrink-0"
                            aria-hidden="true"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
