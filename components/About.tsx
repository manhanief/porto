"use client";

import FadeIn from "@/components/FadeIn";
import { personalInfo, highlightCards } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1E293B]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest text-[#3B82F6] uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-16">
            Who I Am
          </h2>
        </FadeIn>

        {/* Two-column: bio + photo placeholder */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Bio text */}
          <FadeIn delay={0.1} direction="left">
            <p className="text-slate-300 text-base leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* Contact quick-links */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#3B82F6] transition-colors duration-200"
              >
                {/* Email icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                {personalInfo.email}
              </a>
              {/* TODO: Replace with real LinkedIn URL */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#3B82F6] transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </FadeIn>

          {/* Profile photo placeholder */}
          <FadeIn delay={0.2} direction="right">
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72">
                {/* Decorative border offset */}
                <div className="absolute inset-0 border-2 border-[#3B82F6]/30 rounded-2xl translate-x-3 translate-y-3" />
                {/* Photo area */}
                <div className="relative w-full h-full bg-[#0F172A] border border-[#1E293B] rounded-2xl flex flex-col items-center justify-center gap-3 overflow-hidden">
                  {/* TODO: Replace this placeholder with <Image src="/images/profile.jpg" alt="Manhanief" fill className="object-cover rounded-2xl" /> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-16 h-16 text-slate-700"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="5" />
                    <path d="M20 21a8 8 0 0 0-16 0" />
                  </svg>
                  <p className="text-xs text-slate-600 font-medium">
                    {/* TODO: Add profile photo at /public/images/profile.jpg */}
                    Add profile photo
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Highlight cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          {highlightCards.map((card, i) => (
            <FadeIn key={card.label} delay={0.1 * (i + 1)}>
              <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-6 hover:border-[#3B82F6]/40 transition-colors duration-300">
                <div className="text-2xl mb-3">{card.icon}</div>
                <div className="flex items-baseline gap-1.5 mb-1">
                  <span className="text-2xl font-bold text-white">
                    {card.number}
                  </span>
                  <span className="text-sm font-semibold text-[#3B82F6]">
                    {card.label}
                  </span>
                </div>
                <p className="text-sm text-slate-400">{card.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
