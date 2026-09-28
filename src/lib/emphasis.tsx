import type React from "react";

/**
 * Renders `**bold**` segments of a plain string as <strong>, so data files can
 * front-load the key result of a bullet for skimming readers.
 */
export function withEmphasis(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: parts are static and never reordered
      <strong key={index} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
