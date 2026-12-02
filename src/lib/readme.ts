import type { ResumeData } from "@/lib/types";

type Project = ResumeData["projects"][number];

/** "https://github.com/Owner/Repo" → "Owner/Repo" */
export function repoOf(project: Project): string | null {
  const match = project.link?.href.match(/github\.com\/([^/#?]+\/[^/#?]+)/);
  return match ? match[1] : null;
}

/**
 * Fetched at build time (static export). Throws so a broken fetch fails the
 * build and the previously deployed site stays live instead of an empty page.
 */
export async function fetchReadme(repo: string): Promise<string> {
  const res = await fetch(
    `https://raw.githubusercontent.com/${repo}/HEAD/README.md`
  );
  if (!res.ok) {
    throw new Error(`README fetch failed for ${repo}: ${res.status}`);
  }
  return res.text();
}

/** Rewrites README-relative URLs so images and links work off GitHub */
export function resolveReadmeUrl(
  url: string,
  repo: string,
  isImage: boolean
): string {
  if (/^([a-z]+:|#|\/\/)/i.test(url)) return url;
  const path = url.replace(/^\.?\//, "");
  return isImage
    ? `https://raw.githubusercontent.com/${repo}/HEAD/${path}`
    : `https://github.com/${repo}/blob/HEAD/${path}`;
}
