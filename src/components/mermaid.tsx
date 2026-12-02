"use client";

import { useEffect, useId, useState } from "react";

/** Renders a mermaid diagram client-side; falls back to the source on error */
export function Mermaid({ code }: { code: string }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({ startOnLoad: false, theme: "neutral" });
        const { svg } = await mermaid.render(id, code);
        if (!cancelled) setSvg(svg);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [id, code]);

  if (failed || !svg) {
    return (
      <pre className={failed ? "" : "animate-pulse"}>
        <code>{code}</code>
      </pre>
    );
  }

  return (
    <div
      className="not-prose my-6 flex justify-center overflow-x-auto"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG produced by mermaid (securityLevel strict) from our own README
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
