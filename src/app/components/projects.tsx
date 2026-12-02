import { ExternalLinkIcon, LockIcon } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import type { UiStrings } from "@/data/ui-strings";
import { withEmphasis } from "@/lib/emphasis";
import type { ResumeData } from "@/lib/types";

type Project = ResumeData["projects"][number];
type ProjectTags = readonly string[];

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
}

interface ProjectLinkProps {
  title: string;
  link?: string;
  /** On-site project page; opens in the same tab */
  page?: string;
}

/** Props that open external links in a new tab and on-site pages in place */
function linkTarget(internal: boolean) {
  return internal ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

/**
 * Renders project title with optional link and status indicator
 */
function ProjectLink({ title, link, page }: ProjectLinkProps) {
  if (!link && !page) {
    return <span>{title}</span>;
  }

  return (
    <>
      <a
        href={page ?? link}
        {...linkTarget(Boolean(page))}
        className={
          page
            ? "inline-flex items-center gap-1 hover:underline after:absolute after:inset-0 after:content-['']"
            : "inline-flex items-center gap-1 hover:underline"
        }
        aria-label={page ? title : `${title} project (opens in new tab)`}
      >
        {title}
        <span
          className="size-1 rounded-full bg-green-500"
          title="Active project indicator"
          aria-hidden="true"
        />
      </a>
      <div
        className="hidden break-all font-mono text-xs underline print:block print:text-[9px]"
        aria-hidden="true"
      >
        {link && displayUrl(link)}
      </div>
    </>
  );
}

interface ProjectMetaProps {
  project: Project;
  labels: Pick<UiStrings, "sourceCode" | "liveDemo" | "privateSource">;
}

/**
 * Renders source / demo links and the private-source marker
 */
function ProjectMeta({ project, labels }: ProjectMetaProps) {
  const { link, demo, privateSource } = project;
  if (!link && !demo && !privateSource) return null;

  return (
    <ul className="flex list-none flex-wrap items-center gap-x-3 gap-y-1 p-0 font-mono text-[11px] text-foreground/70 print:hidden">
      {link && (
        <li>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1 hover:text-foreground hover:underline"
          >
            <GitHubIcon className="size-3" aria-hidden="true" />
            {labels.sourceCode}
          </a>
        </li>
      )}
      {demo && (
        <li>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1 hover:text-foreground hover:underline"
          >
            <ExternalLinkIcon className="size-3" aria-hidden="true" />
            {labels.liveDemo}
          </a>
        </li>
      )}
      {privateSource && (
        <li className="inline-flex items-center gap-1">
          <LockIcon className="size-3" aria-hidden="true" />
          {labels.privateSource}
        </li>
      )}
    </ul>
  );
}

interface ProjectTagsProps {
  tags: ProjectTags;
}

/**
 * Renders a list of technology tags used in the project
 */
function ProjectTags({ tags }: ProjectTagsProps) {
  if (tags.length === 0) return null;

  return (
    <ul
      className="mt-2 flex list-none flex-wrap gap-1 p-0"
      aria-label="Technologies used"
    >
      {tags.map((tag) => (
        <li key={tag}>
          <Badge
            className="px-1 py-0 text-[10px] print:px-1 print:py-0.5 print:text-[8px] print:leading-tight"
            variant="secondary"
          >
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

interface ProjectCardProps {
  project: Project;
  labels: ProjectMetaProps["labels"];
}

/**
 * Card component displaying project information
 */
function ProjectCard({ project, labels }: ProjectCardProps) {
  const { title, description, techStack, link, demo, image, outcome, slug } =
    project;
  const page = slug ? `/projeler/${slug}/` : undefined;

  return (
    <Card
      className={`relative flex h-full flex-col overflow-hidden border p-3${page ? " cursor-pointer hover:border-foreground/30" : ""}`}
    >
      {image && (
        <a
          href={page ?? link?.href ?? demo}
          {...linkTarget(Boolean(page))}
          className="-mx-3 -mt-3 mb-3 block border-b print:hidden"
          tabIndex={-1}
        >
          {/* biome-ignore lint/performance/noImgElement: static export, images are remote screenshots */}
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="aspect-video w-full object-cover object-top"
          />
        </a>
      )}
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="text-base">
            <ProjectLink title={title} link={link?.href ?? demo} page={page} />
          </CardTitle>
          {outcome && (
            <p className="font-mono text-xs font-semibold text-foreground print:text-[10px]">
              {outcome}
            </p>
          )}
          <CardDescription
            className="text-pretty font-mono text-xs print:text-[10px]"
            aria-label="Project description"
          >
            {withEmphasis(description)}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col gap-2 pt-2">
        <ProjectMeta project={project} labels={labels} />
        <ProjectTags tags={techStack} />
      </CardContent>
    </Card>
  );
}

interface ProjectsProps {
  title: string;
  labels: ProjectMetaProps["labels"] &
    Pick<UiStrings, "featuredProjects" | "otherProjects">;
  projects: ResumeData["projects"];
}

interface ProjectGridProps {
  id: string;
  projects: ResumeData["projects"];
  labels: ProjectMetaProps["labels"];
}

function ProjectGrid({ id, projects, labels }: ProjectGridProps) {
  return (
    <div
      className="-mx-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-2 print:gap-2"
      role="feed"
      aria-labelledby={id}
    >
      {projects.map((project) => (
        <article
          key={project.title}
          className="h-full break-inside-avoid transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm print:hover:translate-y-0 print:hover:shadow-none"
        >
          <ProjectCard project={project} labels={labels} />
        </article>
      ))}
    </div>
  );
}

/**
 * Section component displaying featured projects first, then the rest
 */
export function Projects({ title, labels, projects }: ProjectsProps) {
  if (projects.length === 0) return null;

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  // No featured projects (tailored CV variants): keep the original flat grid
  if (featured.length === 0) {
    return (
      <Section className="scroll-mb-16 print:space-y-4">
        <h2 className="text-xl font-bold" id="side-projects">
          {title}
        </h2>
        <ProjectGrid id="side-projects" projects={others} labels={labels} />
      </Section>
    );
  }

  return (
    <>
      <Section className="scroll-mb-16 print:space-y-4">
        <h2 className="text-xl font-bold" id="featured-projects">
          {labels.featuredProjects}
        </h2>
        <ProjectGrid
          id="featured-projects"
          projects={featured}
          labels={labels}
        />
      </Section>
      {others.length > 0 && (
        <Section className="scroll-mb-16 print:space-y-4">
          <h2 className="text-xl font-bold" id="side-projects">
            {labels.otherProjects}
          </h2>
          <ProjectGrid id="side-projects" projects={others} labels={labels} />
        </Section>
      )}
    </>
  );
}
