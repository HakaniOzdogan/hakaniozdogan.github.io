import type { StaticImageData } from "next/image";

export type ResumeIcon =
  | React.ComponentType<React.SVGProps<SVGSVGElement>>
  | StaticImageData;

export type IconType =
  | "github"
  | "linkedin"
  | "x"
  | "globe"
  | "mail"
  | "phone"
  | "fileText";

export type Locale = "tr" | "en";

export interface ResumeData {
  name: string;
  initials: string;
  location: string;
  locationLink: string;
  about: string;
  jobTitle: string;
  summary: string;
  /** Short keyword line shown under the summary for quick scanning */
  coreSkills?: string[];
  avatarUrl: string;
  personalWebsiteUrl: string;
  resumePdfUrl?: string;
  contact: {
    email: string;
    tel: string;
    social: Array<{
      name: string;
      url: string;
      icon: IconType;
    }>;
  };
  education: Array<{
    school: string;
    degree: string;
    start: string;
    end: string;
  }>;
  languages?: string[];
  interests?: string[];
  activities?: Array<{
    organization: string;
    role: string;
  }>;
  work: Array<{
    company: string;
    link?: string;
    badges: string[];
    title: string;
    start: string;
    end: string | null;
    description: string;
    highlights?: readonly string[];
  }>;
  skills: Array<{
    category: string;
    items: string[];
  }>;
  projects: Array<{
    title: string;
    techStack: string[];
    description: string;
    /** Public source repository */
    link?: {
      label: string;
      href: string;
    };
    /** Live demo URL */
    demo?: string;
    /** Source code lives in a private repository */
    privateSource?: boolean;
    /** Gets an on-site page at /projeler/<slug>/ rendering the repo README */
    slug?: string;
    /** Shown as a large card with screenshot in the featured grid */
    featured?: boolean;
    /** Screenshot URL (hidden in print) */
    image?: string;
    /** One-line measured result, e.g. "mAP50 0.775 → 0.913" */
    outcome?: string;
  }>;
}
