"use client";

import FadeIn from "@/components/motion/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="About Me" subtitle="A bit about who I am" />
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Photo placeholder */}
          <FadeIn direction="left">
            <div className="mx-auto flex aspect-square max-w-sm items-center justify-center rounded-2xl border border-border bg-card">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-accent/20 text-4xl font-bold text-accent">
                  VM
                </div>
                <p className="text-sm text-muted">Photo placeholder</p>
              </div>
            </div>
          </FadeIn>

          {/* Bio */}
          <FadeIn direction="right">
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m an <span className="text-foreground font-medium">AI/ML Engineer</span> passionate about
                building intelligent systems that solve real-world problems. I
                specialize in Large Language Models, fine-tuning, RAG
                architectures, and autonomous AI agents.
              </p>
              <p>
                My work spans the full AI development lifecycle — from dataset
                curation and model training to production deployment. I enjoy
                turning cutting-edge research into practical, scalable
                applications.
              </p>
              <p>
                When I&apos;m not building AI systems, you&apos;ll find me
                exploring new papers on arXiv, contributing to open-source
                projects, or experimenting with the latest LLM frameworks.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
