"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";
import StaggerChildren from "@/components/motion/StaggerChildren";
import FadeIn from "@/components/motion/FadeIn";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Skills"
          subtitle="Technologies I work with"
        />
        <div className="grid gap-8 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <FadeIn key={group.title}>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 font-mono text-sm font-semibold text-accent">
                  {group.title}
                </h3>
                <StaggerChildren className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill} name={skill} />
                  ))}
                </StaggerChildren>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
