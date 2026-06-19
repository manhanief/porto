"use client";

import FadeIn from "@/components/FadeIn";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest text-[#3B82F6] uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tech Stack & Skills
          </h2>
          <p className="text-slate-400 mb-16 max-w-xl">
            Technologies and tools I work with across system development,
            mobile, enterprise automation, and IT infrastructure.
          </p>
        </FadeIn>

        {/* Skill category grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <FadeIn key={cat.category} delay={0.07 * i}>
              <div className="bg-[#1E293B] border border-[#1E293B] hover:border-[#3B82F6]/30 rounded-xl p-6 transition-colors duration-300 h-full">
                {/* Category name */}
                <h3 className="text-xs font-semibold tracking-widest text-[#3B82F6] uppercase mb-4">
                  {cat.category}
                </h3>

                {/* Skill badges */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center text-xs font-medium bg-[#0F172A] text-slate-300 border border-[#2D3F55] rounded-md px-3 py-1.5 hover:border-[#3B82F6]/50 hover:text-white transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
