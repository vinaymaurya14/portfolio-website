"use client";

import { FiMail, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import FadeIn from "@/components/motion/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

const socials = [
  {
    icon: FiGithub,
    href: "https://github.com/vinay-maurya",
    label: "GitHub",
  },
  {
    icon: FiLinkedin,
    href: "https://linkedin.com/in/vinay-maurya",
    label: "LinkedIn",
  },
  {
    icon: FiTwitter,
    href: "https://twitter.com/vinay_maurya",
    label: "Twitter",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind? Let's talk."
        />
        <FadeIn>
          <a
            href="mailto:vinay@example.com"
            className="inline-block text-2xl font-semibold text-foreground transition-colors hover:text-accent sm:text-3xl"
          >
            <FiMail className="mr-3 inline-block" />
            vinay@example.com
          </a>
          <div className="mt-8 flex justify-center gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="rounded-lg border border-border p-3 text-muted transition-all hover:border-accent hover:text-accent"
              >
                <s.icon size={22} />
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
