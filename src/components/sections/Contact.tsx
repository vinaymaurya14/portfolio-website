"use client";

import { FiMail, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import FadeIn from "@/components/motion/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

const socials = [
  {
    icon: FiGithub,
    href: "https://github.com/vinaymaurya14",
    label: "GitHub",
  },
  {
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/vinay-maurya-2a3995112/",
    label: "LinkedIn",
  },
  {
    icon: FiTwitter,
    href: "https://twitter.com/vinaymaurya14",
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
            href="mailto:vinay34978@gmail.com"
            className="inline-block text-2xl font-semibold text-foreground transition-colors hover:text-accent sm:text-3xl"
          >
            <FiMail className="mr-3 inline-block" />
            vinay34978@gmail.com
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
