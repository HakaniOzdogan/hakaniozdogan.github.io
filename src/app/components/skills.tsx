import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import type { ResumeData } from "@/lib/types";
import { cn } from "@/lib/utils";

type SkillGroup = ResumeData["skills"][number];

interface SkillsListProps {
  skills: SkillGroup["items"];
  className?: string;
}

/**
 * Renders a list of skills as badges
 */
function SkillsList({ skills, className }: SkillsListProps) {
  return (
    <ul
      className={cn("flex list-none flex-wrap gap-1 p-0", className)}
      aria-label="List of skills"
    >
      {skills.map((skill) => (
        <li key={skill}>
          <Badge className="print:text-[10px]" aria-label={`Skill: ${skill}`}>
            {skill}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

interface SkillsProps {
  title: string;
  skills: ResumeData["skills"];
  className?: string;
}

/**
 * Skills section component
 * Displays professional skills grouped by category
 */
export function Skills({ title, skills, className }: SkillsProps) {
  return (
    <Section className={cn("break-inside-avoid", className)}>
      <h2 className="text-xl font-bold" id="skills-section">
        {title}
      </h2>
      <dl className="space-y-2 print:space-y-1">
        {skills.map((group) => (
          <div
            key={group.category}
            className="grid break-inside-avoid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-3 print:grid-cols-[7rem_1fr]"
          >
            <dt className="pt-0.5 font-mono text-xs font-semibold text-foreground/80 print:text-[10px]">
              {group.category}
            </dt>
            <dd>
              <SkillsList skills={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
