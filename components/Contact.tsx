"use client";

import FadeIn from "@/components/FadeIn";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1E293B]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <p className="text-xs font-semibold tracking-widest text-[#3B82F6] uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Let&apos;s Connect
          </h2>
          <p className="text-slate-400 mb-16 max-w-xl">
            Open to new opportunities in system development and cloud-enabled
            roles. I&apos;d love to hear from you.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact method cards */}
          <div className="flex flex-col gap-4">
            {/* Email */}
            <FadeIn delay={0.1}>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/40 rounded-xl p-5 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-[#3B82F6]"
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
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-0.5">
                    Email
                  </p>
                  {/* TODO: Replace with real email */}
                  <p className="text-sm font-medium text-white group-hover:text-[#60A5FA] transition-colors duration-200">
                    {personalInfo.email}
                  </p>
                </div>
              </a>
            </FadeIn>

            {/* LinkedIn */}
            <FadeIn delay={0.15}>
              <a
                href={personalInfo.linkedin} // TODO: Replace with real LinkedIn URL
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/40 rounded-xl p-5 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-[#3B82F6]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-0.5">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-[#60A5FA] transition-colors duration-200">
                    linkedin.com/in/placeholder
                  </p>
                </div>
              </a>
            </FadeIn>

            {/* GitHub */}
            <FadeIn delay={0.2}>
              <a
                href={personalInfo.github} // TODO: Replace with real GitHub URL
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/40 rounded-xl p-5 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-[#3B82F6]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-0.5">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-[#60A5FA] transition-colors duration-200">
                    github.com/placeholder
                  </p>
                </div>
              </a>
            </FadeIn>
          </div>

          {/* Contact form — uses mailto: so no backend needed */}
          <FadeIn delay={0.15}>
            <div className="bg-[#0F172A] border border-[#1E293B] rounded-xl p-6">
              <h3 className="text-base font-semibold text-white mb-5">
                Send a Message
              </h3>

              {/*
               * Form uses mailto: action — clicking Send opens the user's
               * default email client with pre-filled fields.
               * TODO: Optionally replace with a real form service (Formspree, etc.)
               */}
              <form
                action={`mailto:${personalInfo.email}`}
                method="get"
                encType="text/plain"
                className="flex flex-col gap-4"
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-400 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="subject"
                    type="text"
                    placeholder="Your name"
                    required
                    className="w-full bg-[#1E293B] border border-[#2D3F55] text-white placeholder-slate-600 text-sm rounded-lg px-4 py-2.5 focus:border-[#3B82F6] focus:ring-0 outline-none transition-colors duration-200"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-400 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="w-full bg-[#1E293B] border border-[#2D3F55] text-white placeholder-slate-600 text-sm rounded-lg px-4 py-2.5 focus:border-[#3B82F6] focus:ring-0 outline-none transition-colors duration-200"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="body"
                    rows={4}
                    placeholder="What would you like to discuss?"
                    required
                    className="w-full bg-[#1E293B] border border-[#2D3F55] text-white placeholder-slate-600 text-sm rounded-lg px-4 py-2.5 focus:border-[#3B82F6] focus:ring-0 outline-none transition-colors duration-200 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-sm py-3 rounded-lg transition-colors duration-200 mt-1"
                >
                  Send Message
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
