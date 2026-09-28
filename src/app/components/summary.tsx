import { withEmphasis } from "@/lib/emphasis";
import { Section } from "../../components/ui/section";

interface AboutProps {
  title: string;
  summary: string;
  coreSkills?: readonly string[];
  coreSkillsLabel?: string;
  className?: string;
}

/**
 * Summary section component
 * Displays a summary of professional experience and goals
 */
export function Summary({
  title,
  summary,
  coreSkills,
  coreSkillsLabel,
  className,
}: AboutProps) {
  return (
    <Section className={className}>
      <h2 className="text-xl font-bold" id="about-section">
        {title}
      </h2>
      <div className="text-pretty font-mono text-sm text-foreground/80 print:text-[12px]">
        {withEmphasis(summary)}
      </div>
      {coreSkills && coreSkills.length > 0 && (
        <p className="text-pretty font-mono text-sm print:text-[11px]">
          <span className="font-semibold">{coreSkillsLabel}:</span>{" "}
          {coreSkills.join(" · ")}
        </p>
      )}
    </Section>
  );
}
