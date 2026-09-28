import type { Metadata } from "next";
import { buildResumeMetadata, ResumePage } from "@/components/resume-page";
import { RESUME_DATA } from "@/data/resume-data";

export const metadata: Metadata = buildResumeMetadata(RESUME_DATA, "tr");

export default function Page() {
  return <ResumePage data={RESUME_DATA} locale="tr" />;
}
