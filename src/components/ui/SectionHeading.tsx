import FadeIn from "@/components/motion/FadeIn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <FadeIn className="mb-16 text-center">
      <h2 className="text-3xl font-bold sm:text-4xl">
        {title}
        <span className="text-accent">.</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted">{subtitle}</p>
      )}
    </FadeIn>
  );
}
