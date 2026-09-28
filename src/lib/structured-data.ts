import type { ResumeData } from "@/lib/types";

export function generatePersonStructuredData(data: ResumeData) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.name,
    alternateName: data.initials,
    description: data.about,
    url: data.personalWebsiteUrl,
    image: data.avatarUrl,
    sameAs: data.contact.social.map((social) => social.url),
    address: {
      "@type": "Place",
      name: data.location,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: data.contact.email,
      telephone: data.contact.tel,
      contactType: "personal",
    },
    jobTitle: data.jobTitle,
    alumniOf: data.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.school,
    })),
    hasOccupation: data.work.map((job) => ({
      "@type": "Occupation",
      name: job.title,
      occupationLocation: {
        "@type": "Place",
        name: data.location,
      },
      occupationalCategory: "Software Engineering",
    })),
    knowsAbout: data.skills.flatMap((group) => group.items),
  };
}

export function generateWebPageStructuredData(
  data: ResumeData,
  inLanguage: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${data.name} - Resume`,
    description: data.about,
    url: data.personalWebsiteUrl,
    inLanguage,
    isPartOf: {
      "@type": "WebSite",
      name: `${data.name}'s Professional Resume`,
      url: data.personalWebsiteUrl,
    },
    about: {
      "@type": "Person",
      name: data.name,
    },
    mainEntity: generatePersonStructuredData(data),
  };
}

export function generateResumeStructuredData(data: ResumeData, url: string) {
  const person = generatePersonStructuredData(data);

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: new Date().toISOString(),
    dateModified: new Date().toISOString(),
    mainEntity: person,
    about: person,
    name: `${data.name} - Professional Resume`,
    description: `Professional resume and portfolio of ${data.name}, ${data.about}`,
    url,
  };
}
