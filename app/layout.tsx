import type { Metadata } from "next";
import "./globals.css";

// NOTE: next/font/google requires network access during build.
// For local/CI environments without Google Fonts access, we fall back to the
// system Inter / sans-serif stack via Tailwind. Re-enable next/font once deployed.
// TODO: Uncomment below if deploying to Vercel or a build env with internet access:
// import { Inter } from "next/font/google";
// const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const inter = { variable: "" };

export const metadata: Metadata = {
  title: "Manhanief — System Developer & IT Support Specialist",
  description:
    "Portfolio of Manhanief, a System Developer and IT Support professional with 2 years of experience at KPJ Rawang Specialist Hospital, Malaysia. Specialising in Laravel, Flutter, Firebase, and Microsoft 365 enterprise tools.",
  keywords: [
    "system developer",
    "IT support",
    "Laravel",
    "Flutter",
    "healthcare IT",
    "Malaysia",
    "KPJ",
  ],
  authors: [{ name: "Manhanief" }],
  // TODO: Update with real domain once deployed
  openGraph: {
    title: "Manhanief — System Developer & IT Support Specialist",
    description:
      "Building internal systems for healthcare environments. 2 years experience at KPJ Rawang Specialist Hospital.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#0F172A] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
