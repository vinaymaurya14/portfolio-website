"use client";

import { motion } from "framer-motion";
import { staggerItem } from "@/components/motion/StaggerChildren";

interface SkillBadgeProps {
  name: string;
}

export default function SkillBadge({ name }: SkillBadgeProps) {
  return (
    <motion.span
      variants={staggerItem}
      className="inline-block rounded-md border border-border bg-card px-3 py-1.5 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {name}
    </motion.span>
  );
}
