import type { Metadata } from "next";
import { buildResumeMetadata, ResumePage } from "@/components/resume-page";
import { RESUME_DATA_BAYKAR } from "@/data/resume-data.baykar";

// Company-tailored variant: reachable by direct link only, kept out of search
export const metadata: Metadata = {
  ...buildResumeMetadata(RESUME_DATA_BAYKAR, "tr"),
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ResumePage data={RESUME_DATA_BAYKAR} locale="tr" />;
}
