import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GitHubIcon } from "@/components/icons";
import { ReadmeContent } from "@/components/readme-content";
import { Badge } from "@/components/ui/badge";
import { RESUME_DATA } from "@/data/resume-data";
import { fetchReadme, repoOf } from "@/lib/readme";

export const dynamicParams = false;

const pageProjects = RESUME_DATA.projects.filter((p) => p.slug && repoOf(p));

export function generateStaticParams() {
  return pageProjects.map((p) => ({ slug: p.slug as string }));
}

function findProject(slug: string) {
  return pageProjects.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.outcome ?? project.description,
    alternates: {
      canonical: `${RESUME_DATA.personalWebsiteUrl}/projeler/${project.slug}/`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const repo = repoOf(project) as string;
  const markdown = await fetchReadme(repo);

  return (
    <main className="container relative mx-auto max-w-4xl p-4 md:p-16">
      <nav className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm">
        <a
          href="/"
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {RESUME_DATA.name}
        </a>
        <div className="flex flex-wrap gap-2">
          <a
            href={project.link?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 hover:bg-muted"
          >
            <GitHubIcon className="size-4" aria-hidden="true" />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 hover:bg-muted"
            >
              <ExternalLinkIcon className="size-4" aria-hidden="true" />
              Demo
            </a>
          )}
        </div>
      </nav>

      {(project.outcome || project.techStack.length > 0) && (
        <header className="mb-8 space-y-3 border-b pb-6">
          {project.outcome && (
            <p className="font-mono text-sm font-semibold">{project.outcome}</p>
          )}
          <ul
            className="flex list-none flex-wrap gap-1 p-0"
            aria-label="Technologies used"
          >
            {project.techStack.map((tag) => (
              <li key={tag}>
                <Badge variant="secondary" className="px-1.5 py-0 text-[11px]">
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>
        </header>
      )}

      <ReadmeContent markdown={markdown} repo={repo} />
    </main>
  );
}
