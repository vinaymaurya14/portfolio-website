"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { staggerItem } from "@/components/motion/StaggerChildren";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.15)]"
    >
      <div className="mb-4 flex items-start justify-between">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <div className="flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label={`GitHub repo for ${project.title}`}
            >
              <FiGithub size={18} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label={`Demo for ${project.title}`}
            >
              <FiExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
      <p className="mb-4 flex-1 text-sm text-muted leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent-light"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
