import type { Metadata } from "next";
import { buildResumeMetadata, ResumePage } from "@/components/resume-page";
import { RESUME_DATA_EN } from "@/data/resume-data.en";

export const metadata: Metadata = buildResumeMetadata(RESUME_DATA_EN, "en");

export default function Page() {
  return <ResumePage data={RESUME_DATA_EN} locale="en" />;
}
