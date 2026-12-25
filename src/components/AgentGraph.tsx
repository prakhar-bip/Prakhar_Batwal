"use client";

import { useRef, useState, type MouseEvent } from "react";

export type PipelineStage = {
  id: string;
  label: string;
  component: string;
  io: string;
  summary: string;
};

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "01",
    label: "Prompt Intake",
    component: "Next.js UI",
    io: "Prompt → Structured Intent",
    summary:
      "Captures the user's natural-language goal, target stack, and constraints.",
  },
  {
    id: "02",
    label: "Spec Synthesis",
    component: "Gemini LLMs",
    io: "Intent → Technical Spec",
    summary:
      "Turns raw requirements into validated product specs and API contracts.",
  },
  {
    id: "03",
    label: "Architecture Plan",
    component: "LangGraph DAG",
    io: "Spec → Module Blueprint",
    summary:
      "Plans folders, routes, database models, and service boundaries.",
  },
  {
    id: "04",
    label: "File Scaffolding",
    component: "Async FastAPI",
    io: "Blueprint → Runnable Files",
    summary:
      "Generates frontend and backend source files across graph nodes.",
  },
  {
    id: "05",
    label: "Redis Checkpoints",
    component: "Redis State",
    io: "Live State → Saved Snapshot",
    summary:
      "Persists graph state at checkpoints so runs can pause, debug, and resume.",
  },
  {
    id: "06",
    label: "Validation Checks",
    component: "Automated QA",
    io: "Files → Verified Build",
    summary:
      "Checks structure, schemas, and generated outputs before finalizing.",
  },
  {
    id: "07",
    label: "Atlas Versioning",
    component: "MongoDB Atlas + Docker",
    io: "Artifacts → Versioned Bundle",
    summary:
      "Versions generated artifacts in MongoDB Atlas for reproducible Docker runs.",
  },
];

type AgentGraphProps = {
  activeStage?: number;
  onSelectStage?: (index: number) => void;
};

/**
 * 2.5D Isometric 7-Layer LangGraph Pipeline (Sarthi).
 * Each layer is cleanly separated with explicit leader callouts and an active
 * layer telemetry inspector. Pure SVG + CSS 3D using theme semantic tokens only.
 */
export function AgentGraph({
  activeStage: controlledStage,
  onSelectStage,
}: AgentGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [internalStage, setInternalStage] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeStage = controlledStage ?? internalStage;
  const selectStage = (index: number) => {
    setInternalStage(index);
    onSelectStage?.(index);
  };

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-ny * 7 * 100) / 100,
      ry: Math.round(nx * 9 * 100) / 100,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const current = PIPELINE_STAGES[activeStage] ?? PIPELINE_STAGES[0]!;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="scene-25d relative flex h-full w-full flex-col justify-between gap-4"
    >
      {/* Top HUD bar */}
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[10px] tracking-widest uppercase">
        <span className="flex items-center gap-2 text-muted-foreground">
          <span className="animate-pulse-dot size-1.5 rounded-full bg-primary" />
          LAYER {current.id} / 07
        </span>
        <span className="border border-border bg-surface px-2 py-0.5 text-[9px] text-primary">
          {current.component}
        </span>
      </div>

      {/* 2.5D Isometric Stack with clear vertical separation and callouts */}
      <div
        className="plane-25d w-full"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <svg
          viewBox="0 0 460 440"
          role="img"
          aria-label="Sarthi 2.5D isometric 7-layer LangGraph pipeline"
          className="h-auto w-full"
        >
          <defs>
            <radialGradient id="iso-core-glow" cx="38%" cy="50%" r="48%">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="iso-plate-idle" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-elevated)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--color-background)" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="iso-plate-active" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--color-surface)" stopOpacity="0.96" />
            </linearGradient>
          </defs>

          <ellipse cx="160" cy="220" rx="140" ry="150" fill="url(#iso-core-glow)" />

          {/* Vertical telemetry spine through all 7 layers */}
          <line
            x1="150"
            y1="36"
            x2="150"
            y2="404"
            stroke="var(--color-primary)"
            strokeOpacity="0.4"
            strokeWidth="1.25"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />

          {/* Left state rail (Redis <-> Atlas) */}
          <path
            d="M 48 62 L 24 72 L 24 374 L 48 384"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="1"
            strokeDasharray="3 6"
            className="animate-dash-flow"
          />
          <text
            x="14"
            y="224"
            textAnchor="middle"
            transform="rotate(-90 14 224)"
            className="fill-muted-foreground font-mono"
            fontSize="8"
            letterSpacing="2"
          >
            REDIS · ATLAS STATE
          </text>

          {/* 7 separated 2.5D isometric plates (drawn bottom-to-top for clean overlap) */}
          {[...PIPELINE_STAGES].reverse().map((stage, revIdx) => {
            const index = PIPELINE_STAGES.length - 1 - revIdx;
            const cx = 150;
            const cy = 50 + index * 54;
            const rx = 86;
            const ry = 19;
            const depth = 7;
            const isActive = index === activeStage;
            const isPassed = index < activeStage;

            const topPoints = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
            const leftFace = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
            const rightFace = `${cx + rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx + rx},${cy + depth}`;

            const calloutStartX = cx + rx + 4;
            const calloutEndX = 266;

            return (
              <g
                key={stage.id}
                onMouseEnter={() => selectStage(index)}
                onClick={() => selectStage(index)}
                className="cursor-pointer"
                style={{
                  transition: "transform 0.35s var(--ease-out-expo), opacity 0.25s ease",
                  transform: isActive ? "translateY(-4px)" : "translateY(0px)",
                  opacity: isActive ? 1 : isPassed ? 0.82 : 0.62,
                }}
              >
                {/* Left 2.5D extruded thickness */}
                <polygon
                  points={leftFace}
                  fill="var(--color-background)"
                  stroke={isActive ? "var(--color-primary)" : "var(--color-border)"}
                  strokeWidth={isActive ? "1.1" : "0.8"}
                />
                {/* Right 2.5D extruded thickness */}
                <polygon
                  points={rightFace}
                  fill="var(--color-surface)"
                  stroke={isActive ? "var(--color-primary)" : "var(--color-border)"}
                  strokeWidth={isActive ? "1.1" : "0.8"}
                />
                {/* Top isometric surface */}
                <polygon
                  points={topPoints}
                  fill={isActive ? "url(#iso-plate-active)" : "url(#iso-plate-idle)"}
                  stroke={isActive ? "var(--color-primary)" : "var(--color-border)"}
                  strokeWidth={isActive ? "1.4" : "0.95"}
                />

                {/* Stage index printed cleanly inside the plate */}
                <text
                  x={cx}
                  y={cy + 3.5}
                  textAnchor="middle"
                  className={
                    isActive
                      ? "fill-primary font-mono font-bold"
                      : "fill-muted-foreground font-mono"
                  }
                  fontSize="10"
                  letterSpacing="2"
                >
                  STAGE {stage.id}
                </text>

                {/* Crisp horizontal leader line to the right-side callout label */}
                <line
                  x1={calloutStartX}
                  y1={cy}
                  x2={calloutEndX}
                  y2={cy}
                  stroke={isActive ? "var(--color-primary)" : "var(--color-border)"}
                  strokeWidth={isActive ? "1.25" : "0.85"}
                  strokeDasharray={isActive ? "none" : "2 3"}
                />
                <circle
                  cx={calloutEndX}
                  cy={cy}
                  r={isActive ? 3 : 2}
                  fill={isActive ? "var(--color-primary)" : "var(--color-muted-foreground)"}
                />

                {/* Readable right-side layer title + component subtitle */}
                <text
                  x={calloutEndX + 10}
                  y={cy - 1}
                  className={
                    isActive
                      ? "fill-foreground font-mono font-bold"
                      : "fill-foreground/80 font-mono"
                  }
                  fontSize="10.5"
                  letterSpacing="0.8"
                >
                  {stage.label.toUpperCase()}
                </text>
                <text
                  x={calloutEndX + 10}
                  y={cy + 12}
                  className={
                    isActive
                      ? "fill-primary font-mono"
                      : "fill-muted-foreground font-mono"
                  }
                  fontSize="8.5"
                  letterSpacing="0.8"
                >
                  {stage.component}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Active Layer Inspector HUD */}
      <div className="border-t border-border bg-surface/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase">
          <span className="text-primary">
            [{current.id}] {current.label}
          </span>
          <span className="text-muted-foreground">{current.io}</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
          {current.summary}
        </p>
      </div>
    </div>
  );
}
