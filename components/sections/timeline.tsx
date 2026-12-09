"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { timelineScrollReveal } from "@/lib/gsap/animations";
import Card, {
  CardHeader,
  CardTitle,
  CardBadge,
  CardDescription,
  CardTechStack,
} from "@/components/ui/card";
import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/sections/_components";
import { TIMELINE_DATA, type TimelineEntry } from "@/components/sections/timeline/data";

export default function Timeline() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (containerRef.current) {
        timelineScrollReveal(containerRef.current);
      }
    },
    { scope: containerRef }
  );

  // Split data by type for section labels
  const workEntries = TIMELINE_DATA.filter((e) => e.type === "work");
  const educationEntries = TIMELINE_DATA.filter((e) => e.type === "education");

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative bg-surface-950 py-24 px-6 md:px-12 lg:px-24"
    >
      {/* Section header */}
      <SectionHeader
        label="Architecture History"
        title="Experience & Education"
        subTitle="A timeline of roles and milestones where I focused on clean architecture, performance optimization and engineering."
      />

      {/* Timeline */}
      <div className="relative mx-auto max-w-3xl">
        {/* Vertical line */}
        <div
          data-timeline="line"
          className="timeline-line absolute left-[24px] top-0 bottom-0 w-px origin-top md:left-1/2 md:-translate-x-1/2"
        />

        {/* ── Work Experience ── */}
        <TimelineSegmentLabel icon={Briefcase} label="Work Experience" />

        <div className="space-y-12 md:space-y-16">
          {workEntries.map((entry, index) => (
            <TimelineItem
              key={`${entry.subtitle}-${entry.year}`}
              entry={entry}
              index={index}
            />
          ))}
        </div>

        {/* ── Education ── */}
        <div id="education" className="scroll-mt-24">
          <TimelineSegmentLabel icon={GraduationCap} label="Education" className="mt-20" />

          <div className="space-y-12 md:space-y-16">
            {educationEntries.map((entry, index) => (
              <TimelineItem
                key={entry.title}
                entry={entry}
                index={index + workEntries.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Timeline Item ─── */

function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex items-start gap-6 md:gap-0">
      {/* Node dot */}
      <div
        data-timeline="node"
        className={`
          timeline-node relative z-10 mt-1.5 flex h-12 w-12 shrink-0 items-center justify-center
          rounded-full border-2 bg-surface-950
          md:absolute md:left-1/2 md:-ml-6
          ${entry.type === "education" ? "border-accent-300" : "border-accent-500"}
        `}
      >
        <span
          className={`text-xs font-bold ${
            entry.type === "education" ? "text-accent-300" : "text-accent-400"
          }`}
        >
          {entry.year}
        </span>
      </div>

      {/* Card — alternating sides on desktop */}
      <div
        data-timeline="card"
        className={`
          flex-1 min-w-0 opacity-0
          md:flex-none md:w-[calc(50%-40px)]
          ${isEven ? "md:mr-auto md:pr-4" : "md:ml-auto md:pl-4"}
        `}
      >
        <Card>
          <CardHeader>
            <div className="min-w-0">
              <CardTitle className="wrap-break-word">{entry.title}</CardTitle>
              <p className="mt-1 text-sm text-surface-500 whitespace-pre-wrap wrap-break-word">{entry.subtitle}</p>
            </div>
            <CardBadge className="shrink-0">{entry.year}</CardBadge>
          </CardHeader>
          <CardDescription className="wrap-break-word">{entry.description}</CardDescription>
          {entry.technologies.length > 0 && (
            <CardTechStack technologies={entry.technologies} />
          )}
        </Card>
      </div>
    </div>
  );
}

/* ─── Segment Label ─── */

function TimelineSegmentLabel({
  icon: Icon,
  label,
  className,
}: {
  icon: typeof Briefcase;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative z-10 mb-12 flex justify-center ${className ?? ""}`}
    >
      <div className="flex items-center gap-3 bg-surface-950 px-4 py-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/10 border border-accent-500/20">
          <Icon className="h-4 w-4 text-accent-400" />
        </span>
        <span className="text-sm font-semibold uppercase tracking-widest text-surface-400">
          {label}
        </span>
      </div>
    </div>
  );
}
