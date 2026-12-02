import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Mermaid } from "@/components/mermaid";
import { resolveReadmeUrl } from "@/lib/readme";

// GitHub-like allow-list; keep language-* classes so mermaid blocks are detectable
const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [
      ...(defaultSchema.attributes?.code ?? []),
      ["className", /^language-/],
    ],
  },
};

export function ReadmeContent({
  markdown,
  repo,
}: {
  markdown: string;
  repo: string;
}) {
  return (
    <article className="prose prose-neutral max-w-none prose-headings:scroll-mt-8 prose-img:rounded-md prose-img:border prose-pre:bg-muted prose-pre:text-foreground prose-table:text-sm">
      <Markdown
        remarkPlugins={[remarkGfm]}
        // sanitize before slug so heading ids stay GitHub-compatible (no user-content- prefix)
        rehypePlugins={[rehypeRaw, [rehypeSanitize, schema], rehypeSlug]}
        urlTransform={(url, key, node) =>
          resolveReadmeUrl(url, repo, node.tagName === "img" && key === "src")
        }
        components={{
          pre({ children, ...props }) {
            const child = Array.isArray(children) ? children[0] : children;
            const className: string = child?.props?.className ?? "";
            if (className.includes("language-mermaid")) {
              return <Mermaid code={String(child.props.children).trimEnd()} />;
            }
            return <pre {...props}>{children}</pre>;
          },
          a({ href, children, ...props }) {
            const external = href?.startsWith("http");
            return (
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {markdown}
      </Markdown>
    </article>
  );
}
