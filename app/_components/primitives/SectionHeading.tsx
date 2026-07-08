import { cn } from "@/app/lib/utils";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  paragraph?: string;
  className?: string;
  headingAs?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  label,
  heading,
  paragraph,
  className,
  headingAs: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col items-start gap-6", className)}>
      {label && (
        <span className="text-eyebrow font-[500] text-graphite uppercase tracking-[0.1em]">
          {label}
        </span>
      )}
      <Tag className="text-heading-lg font-[500] text-off-black-ink leading-[1] -tracking-[1.8px] max-w-3xl">
        {heading}
      </Tag>
      {paragraph && (
        <p className="text-subheading font-[400] text-graphite leading-[1.18] max-w-2xl">
          {paragraph}
        </p>
      )}
    </div>
  );
}
