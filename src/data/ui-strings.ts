import type { Locale } from "@/lib/types";

export interface UiStrings {
  htmlLang: string;
  ogLocale: string;
  path: string;
  alternate: { locale: Locale; label: string; path: string };
  resumeTitle: string;
  sections: {
    summary: string;
    coreSkills: string;
    work: string;
    education: string;
    skills: string;
    projects: string;
    additionalInfo: string;
    languages: string;
    interests: string;
    activities: string;
  };
  present: string;
  sourceCode: string;
  liveDemo: string;
  privateSource: string;
  featuredProjects: string;
  otherProjects: string;
  personalSite: string;
  pdfResume: string;
  command: {
    hintBefore: string;
    hintAfter: string;
    placeholder: string;
    empty: string;
    actions: string;
    print: string;
    links: string;
  };
}

export const UI_STRINGS: Record<Locale, UiStrings> = {
  tr: {
    htmlLang: "tr",
    ogLocale: "tr_TR",
    path: "/",
    alternate: { locale: "en", label: "EN", path: "/en/" },
    resumeTitle: "Özgeçmiş",
    sections: {
      summary: "Profil Özeti",
      coreSkills: "Temel Yetkinlikler",
      work: "Deneyim",
      education: "Eğitim",
      skills: "Teknik Yetenekler",
      projects: "Projeler",
      additionalInfo: "Ek Bilgiler",
      languages: "Yabancı Dil",
      interests: "İlgi Alanları",
      activities: "Topluluk / Sosyal Aktivite",
    },
    present: "Günümüz",
    sourceCode: "Kaynak kod",
    liveDemo: "Canlı demo",
    privateSource: "Kaynak kod gizli",
    featuredProjects: "Öne Çıkan Projeler",
    otherProjects: "Diğer Projeler",
    personalSite: "Kişisel Site",
    pdfResume: "PDF CV",
    command: {
      hintBefore: "Açmak için",
      hintAfter: "kullan",
      placeholder: "Komut veya bağlantı ara...",
      empty: "Sonuç bulunamadı.",
      actions: "İşlemler",
      print: "Yazdır",
      links: "Bağlantılar",
    },
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    path: "/en/",
    alternate: { locale: "tr", label: "TR", path: "/" },
    resumeTitle: "Resume",
    sections: {
      summary: "Summary",
      coreSkills: "Core Skills",
      work: "Experience",
      education: "Education",
      skills: "Technical Skills",
      projects: "Projects",
      additionalInfo: "Additional Information",
      languages: "Languages",
      interests: "Interests",
      activities: "Communities & Activities",
    },
    present: "Present",
    sourceCode: "Source",
    liveDemo: "Live demo",
    privateSource: "Private source",
    featuredProjects: "Featured Projects",
    otherProjects: "More Projects",
    personalSite: "Personal Website",
    pdfResume: "PDF Resume",
    command: {
      hintBefore: "Press",
      hintAfter: "to open the command menu",
      placeholder: "Type a command or search...",
      empty: "No results found.",
      actions: "Actions",
      print: "Print",
      links: "Links",
    },
  },
};
