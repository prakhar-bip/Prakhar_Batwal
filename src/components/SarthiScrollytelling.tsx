"use client";

import { useState } from "react";
import { AgentGraph, PIPELINE_STAGES } from "@/components/AgentGraph";
import { SAARTHI } from "@/lib/portfolio-data";

/**
 * Interactive 7-layer Sarthi showcase.
 * Hover or click any stage on the left or any 2.5D isometric plate on the right
 * to inspect that layer—normal page scroll, no scrollytelling or scroll hijacking.
 */
export function SarthiScrollytelling() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="saarthi"
      className="relative border-b border-border bg-surface/40 px-6 py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Narrative & interactive 7-stage selector */}
        <div className="lg:col-span-6">
          <div className="mb-4 inline-block border border-primary px-3 py-1 font-mono text-[10px] tracking-widest text-primary uppercase">
            Featured Project · 7-Stage Pipeline
          </div>
          <h2 className="mb-2 text-5xl font-black tracking-tighter italic uppercase">
            {SAARTHI.name}
          </h2>
          <p className="mb-5 font-mono text-xs tracking-wider text-primary uppercase">
            {SAARTHI.subtitle}
          </p>
          <p className="mb-8 text-base leading-relaxed text-pretty text-muted-foreground">
            {SAARTHI.description}
          </p>

          {/* 7 interactive stage items */}
          <div className="grid grid-cols-1 gap-2">
            {SAARTHI.steps.map((s, i) => {
              const isActive = i === activeStage;
              const meta = PIPELINE_STAGES[i];

              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStage(i)}
                  onMouseEnter={() => setActiveStage(i)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex w-full items-start justify-between gap-3 border px-4 py-3 text-left transition-all duration-200 ${
                    isActive
                      ? "border-primary bg-background shadow-[inset_3px_0_0_0_var(--color-primary)]"
                      : "border-border bg-background/50 hover:border-muted-foreground/60 hover:bg-background/80"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center border font-mono text-[9px] ${
                        isActive
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {s.id}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-bold tracking-wide uppercase ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {s.name}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {s.description}
                      </p>
                    </div>
                  </div>
                  {meta ? (
                    <span
                      className={`mt-0.5 shrink-0 font-mono text-[9px] tracking-widest uppercase ${
                        isActive ? "text-primary" : "text-faint"
                      }`}
                    >
                      {meta.component}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {SAARTHI.tech.map((t) => (
              <span
                key={t}
                className="border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex gap-6">
            <a
              href={SAARTHI.repo}
              target="_blank"
              rel="noreferrer"
              className="border-b border-primary pb-1 font-mono text-xs text-primary"
            >
              View Code &rarr;
            </a>
            <a
              href={SAARTHI.demo}
              target="_blank"
              rel="noreferrer"
              className="border-b border-muted-foreground pb-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Live Demo
            </a>
          </div>
        </div>

        {/* Right: 2.5D Isometric 7-Layer Stack */}
        <div className="lg:col-span-6">
          <div className="relative border border-border bg-background p-5 sm:p-6">
            <div className="bg-grid-line pointer-events-none absolute inset-0 opacity-10" />
            <div className="relative">
              <AgentGraph
                activeStage={activeStage}
                onSelectStage={setActiveStage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
