import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Gauge } from "@/components/Gauge";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import { ResumeViewer } from "@/components/ResumeViewer";
import { SarthiScrollytelling } from "@/components/SarthiScrollytelling";
import { TiltSurface } from "@/components/TiltSurface";

import {
  ACHIEVEMENTS,
  BIO,
  BUSINESS_SOLUTIONS,
  CAPABILITIES,
  CREED,
  EDUCATION,
  HERO_METRICS,
  PHILOSOPHY,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/lib/portfolio-data";

const TITLE =
  "Prakhar Batwal — AI, ML & Full-Stack Solutions for Business Growth";
const DESCRIPTION =
  "Portfolio of Prakhar Batwal: AI systems, machine learning engines, and full-stack software solutions that help businesses automate operations, cut waste, and scale faster.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_SECTIONS = [
  { id: "solutions", label: "Solutions" },
  { id: "about", label: "About" },
  { id: "capabilities", label: "What I Do" },
  { id: "saarthi", label: "Sarthi" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resumes" },
] as const;

type ProjectTrack = "All" | "AI" | "ML" | "Web";

function Index() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [projectTrack, setProjectTrack] = useState<ProjectTrack>("All");

  // Lightweight scroll-spy to highlight the active link in the top-right navbar
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 },
    );

    for (const s of NAV_SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    projectTrack === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.track === projectTrack);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      {/* Sticky Top Navbar: Name on Left, Active Highlight on Top Right */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-6 font-mono text-[10px] tracking-widest uppercase">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-foreground transition-colors hover:text-primary"
          >
            <span className="animate-pulse-dot size-2 rounded-full bg-primary" />
            PRAKHAR BATWAL
          </a>

          <div className="flex items-center gap-4 overflow-x-auto sm:gap-6">
            {NAV_SECTIONS.map((s) => {
              const isActive = activeSection === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative shrink-0 py-1 transition-colors ${
                    isActive
                      ? "font-bold text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.label}
                  {isActive ? (
                    <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-primary" />
                  ) : null}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border px-6 pt-24 pb-16">
        <div className="bg-grid-mesh hero-grid-25d pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 font-mono text-xs tracking-[0.28em] text-primary uppercase">
              {PROFILE.tagline}
            </div>
            <h1 className="animate-rise-in mb-8 text-6xl leading-[0.85] font-extrabold tracking-tighter text-balance md:text-8xl">
              PRAKHAR
              <br />
              BATWAL
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {PROFILE.summary}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="bg-primary px-6 py-3 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-all hover:brightness-110"
              >
                Get in Touch
              </a>
              <a
                href="#solutions"
                className="border border-border px-6 py-3 font-mono text-xs tracking-widest uppercase transition-all hover:bg-secondary"
              >
                Business Solutions
              </a>
              <a
                href="#projects"
                className="border border-border px-6 py-3 font-mono text-xs tracking-widest text-muted-foreground uppercase transition-all hover:border-primary hover:text-primary"
              >
                See My Work
              </a>
            </div>
          </div>

          <div className="border-l border-border pl-8 lg:col-span-4">
            <div className="space-y-8">
              {HERO_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {m.label}
                  </div>
                  <div className="font-mono text-3xl">
                    {m.value}{" "}
                    <span className="text-sm text-muted-foreground">{m.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Business Growth Solutions */}
      <section id="solutions" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 font-mono text-[10px] tracking-widest text-primary uppercase">
                Built for Measurable Impact
              </div>
              <h2 className="text-4xl font-black tracking-tighter uppercase">
                Solutions That Help Businesses Grow
              </h2>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="bg-primary px-5 py-2.5 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-all hover:brightness-110"
            >
              Discuss a Solution
            </a>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
            {BUSINESS_SOLUTIONS.map((sol) => (
              <TiltSurface
                key={sol.id}
                maxTilt={3.5}
                className="flex flex-col justify-between bg-background p-7 transition-colors hover:bg-surface"
              >
                <div className="depth-layer-sm">
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase">
                    <span className="text-primary">
                      [{sol.id}] {sol.area}
                    </span>
                    <span className="text-faint">{sol.proof}</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {sol.description}
                  </p>
                </div>
                <div className="depth-layer-sm mt-6 border-t border-border pt-4 font-mono text-[11px] text-primary">
                  {sol.outcome}
                </div>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-border px-6 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mb-8 text-4xl font-black tracking-tighter uppercase">
              Background
            </h2>
            <div className="max-w-2xl space-y-5 text-base leading-relaxed text-pretty text-muted-foreground">
              {BIO.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-10 border-l-2 border-primary pl-6">
              <p className="max-w-2xl text-sm leading-relaxed text-pretty italic">
                “{CREED}”
              </p>
            </blockquote>
          </div>
          <div className="lg:col-span-5">
            <TiltSurface maxTilt={4} className="border border-border bg-background p-8">
              <div className="depth-layer-sm">
                <div className="mb-6 font-mono text-[10px] tracking-widest text-primary uppercase">
                  Education
                </div>
                <h3 className="text-xl font-bold">{EDUCATION.institution}</h3>
                <p className="mt-1 font-mono text-xs text-primary">{EDUCATION.location}</p>
                <p className="mt-2 text-sm text-muted-foreground">{EDUCATION.degree}</p>
                <p className="mt-4 font-mono text-[10px] leading-relaxed text-faint">
                  {EDUCATION.coursework}
                </p>
                <p className="mt-6 border-t border-border pt-4 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  {EDUCATION.timeline}
                </p>
              </div>
            </TiltSurface>
          </div>
        </div>
      </section>

      {/* Capabilities matrix */}
      <section id="capabilities" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-black tracking-tighter uppercase">
              What I Do
            </h2>
            <div className="font-mono text-[10px] text-muted-foreground">
              8 focus areas
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((c) => (
              <TiltSurface
                key={c.id}
                maxTilt={4}
                className="flex flex-col justify-between space-y-4 bg-background p-6 transition-colors hover:bg-surface"
              >
                <div className="depth-layer-sm space-y-4">
                  <div className="font-mono text-[10px] text-primary">[{c.id}]</div>
                  <h4 className="font-bold">{c.name}</h4>
                  <p className="text-sm text-pretty text-muted-foreground">
                    {c.description}
                  </p>
                  <p className="font-mono text-[10px] tracking-wide text-faint">
                    {c.tech}
                  </p>
                </div>
                <div className="depth-layer-sm flex justify-between border-t border-border pt-4">
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {c.metricLabel}
                  </span>
                  <span className="font-mono text-[10px]">{c.metric}</span>
                </div>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Featured: Sarthi (Interactive 2.5D 7-Layer Pipeline) */}
      <SarthiScrollytelling />

      {/* Skills gauges */}
      <section id="skills" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-black tracking-tighter uppercase">
              Skills &amp; Tools
            </h2>
            <div className="font-mono text-[10px] text-muted-foreground">
              24 technologies
            </div>
          </div>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="space-y-6">
                <h3 className="border-b border-border pb-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {cat.title}
                </h3>
                <div className="space-y-4">
                  {cat.skills.map((s) => (
                    <Gauge key={s.name} {...s} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl font-black tracking-tighter uppercase">
                Projects
              </h2>
              <p className="mt-1 font-mono text-[10px] text-muted-foreground uppercase">
                {filteredProjects.length} selected projects
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
              {(["All", "AI", "ML", "Web"] as ProjectTrack[]).map((track) => {
                const active = projectTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setProjectTrack(track)}
                    className={`border px-3 py-1.5 transition-colors ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {track === "Web" ? "Full-Stack / Backend" : track}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border lg:grid-cols-2">
            {filteredProjects.map((p) => (
              <ProjectCaseStudy key={p.name} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Resume links */}
      <section id="resume" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-black tracking-tighter uppercase">
              Resumes
            </h2>
            <div className="font-mono text-[10px] text-muted-foreground">
              4 tailored versions — preview and download
            </div>
          </div>

          <ResumeViewer />
        </div>
      </section>

      {/* Achievements */}
      <section className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-4xl font-black tracking-tighter uppercase">
            Highlights
          </h2>
          <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12">
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.title}
                className="md:col-span-12 md:grid md:grid-cols-12 md:gap-8 md:border-t md:border-border md:py-6"
              >
                <div className="font-mono text-[10px] tracking-widest text-primary uppercase md:col-span-2">
                  {a.period}
                </div>
                <h3 className="mt-2 text-lg font-bold md:col-span-4 md:mt-0">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm text-pretty text-muted-foreground md:col-span-6 md:mt-0">
                  {a.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-b border-border px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-3xl leading-tight font-black tracking-tighter text-balance uppercase md:text-4xl">
            “{PHILOSOPHY.quote}”
          </p>
          <p className="mt-6 font-mono text-[10px] tracking-[0.3em] text-primary uppercase">
            {PHILOSOPHY.subtext}
          </p>
        </div>
      </section>

      {/* Contact footer */}
      <footer className="px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 font-mono text-xs tracking-widest uppercase md:flex-row">
          <div className="text-muted-foreground">
            Building software solutions that help businesses grow
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a
              href={`tel:${PROFILE.phone}`}
              className="transition-colors hover:text-primary"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              LeetCode
            </a>
            <a href={`mailto:${PROFILE.email}`} className="text-primary">
              {PROFILE.email}
            </a>
          </div>
          <div className="text-muted-foreground">&copy; 2026 Prakhar Batwal</div>
        </div>
      </footer>
    </div>
  );
}
