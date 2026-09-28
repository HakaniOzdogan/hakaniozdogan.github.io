import type { Metadata } from "next";
import { AdditionalInfo } from "@/app/components/additional-info";
import { Education } from "@/app/components/education";
import { Header } from "@/app/components/header";
import { Projects } from "@/app/components/projects";
import { Skills } from "@/app/components/skills";
import { Summary } from "@/app/components/summary";
import { WorkExperience } from "@/app/components/work-experience";
import { CommandMenu } from "@/components/command-menu";
import { UI_STRINGS } from "@/data/ui-strings";
import { generateResumeStructuredData } from "@/lib/structured-data";
import type { Locale, ResumeData } from "@/lib/types";

function pageUrl(data: ResumeData, locale: Locale) {
  return `${data.personalWebsiteUrl}${UI_STRINGS[locale].path}`;
}

/**
 * Builds per-locale page metadata with hreflang alternates
 */
export function buildResumeMetadata(
  data: ResumeData,
  locale: Locale
): Metadata {
  const strings = UI_STRINGS[locale];
  const title = `${data.name} - ${strings.resumeTitle}`;
  const ogImage = `${data.personalWebsiteUrl}/opengraph-image`;

  return {
    title,
    description: data.about,
    alternates: {
      canonical: pageUrl(data, locale),
      languages: {
        tr: pageUrl(data, "tr"),
        en: pageUrl(data, "en"),
        "x-default": pageUrl(data, "tr"),
      },
    },
    openGraph: {
      title,
      description: data.about,
      type: "profile",
      locale: strings.ogLocale,
      url: pageUrl(data, locale),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${data.name}'s profile picture`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: data.about,
      images: [ogImage],
    },
  };
}

/**
 * Transform social links for command menu
 */
function getCommandMenuLinks(data: ResumeData, locale: Locale) {
  const strings = UI_STRINGS[locale];
  const links = [];

  if (data.personalWebsiteUrl) {
    links.push({
      url: pageUrl(data, locale),
      title: strings.personalSite,
    });
  }

  return [
    ...links,
    ...(data.resumePdfUrl
      ? [
          {
            url: data.resumePdfUrl,
            title: strings.pdfResume,
          },
        ]
      : []),
    ...data.contact.social.map((socialMediaLink) => ({
      url: socialMediaLink.url,
      title: socialMediaLink.name,
    })),
  ];
}

interface ResumePageProps {
  data: ResumeData;
  locale: Locale;
}

export function ResumePage({ data, locale }: ResumePageProps) {
  const strings = UI_STRINGS[locale];
  const structuredData = generateResumeStructuredData(
    data,
    pageUrl(data, locale)
  );

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe for JSON-LD structured data
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <main
        className="container relative mx-auto scroll-my-12 overflow-auto p-4 print:p-11 md:p-16"
        id="main-content"
        lang={strings.htmlLang}
      >
        <div className="sr-only">
          <h1>
            {data.name} - {strings.resumeTitle}
          </h1>
        </div>

        <section
          className="mx-auto w-full max-w-2xl space-y-8 bg-white print:space-y-4 dark:bg-background"
          aria-label="Resume Content"
        >
          <div className="animate-fade-in" style={{ animationDelay: "0ms" }}>
            <Header data={data} strings={strings} />
          </div>

          <div className="space-y-8 print:space-y-4">
            <div className="animate-fade-in" style={{ animationDelay: "75ms" }}>
              <Summary
                title={strings.sections.summary}
                summary={data.summary}
                coreSkills={data.coreSkills}
                coreSkillsLabel={strings.sections.coreSkills}
              />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "150ms" }}
            >
              <WorkExperience
                title={strings.sections.work}
                presentLabel={strings.present}
                work={data.work}
              />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "225ms" }}
            >
              <Education
                title={strings.sections.education}
                education={data.education}
              />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "300ms" }}
            >
              <Skills title={strings.sections.skills} skills={data.skills} />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "375ms" }}
            >
              <Projects
                title={strings.sections.projects}
                labels={strings}
                projects={data.projects}
              />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "450ms" }}
            >
              <AdditionalInfo
                labels={strings.sections}
                languages={data.languages}
                interests={data.interests}
                activities={data.activities}
              />
            </div>
          </div>
        </section>

        <nav className="print:hidden" aria-label="Quick navigation">
          <CommandMenu
            links={getCommandMenuLinks(data, locale)}
            labels={strings.command}
          />
        </nav>
      </main>
    </>
  );
}
