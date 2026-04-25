import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Hakan İslam Özdoğan",
  initials: "HIO",
  location: "Isparta, Türkiye",
  locationLink: "https://www.google.com/maps/place/Isparta",
  about:
    "Bilgisayar Mühendisliği Öğrencisi | C# / .NET | AI Destekli Yazılım Sistemleri",
  summary:
    "Bilgisayar Mühendisliği öğrencisiyim. C# ve .NET ekosisteminde uygulamalı projeler geliştiriyor; backend/full-stack sistemler, API tasarımı ve AI destekli iş akışları üzerine çalışıyorum. Gerçek kullanım senaryolarına yakın yazılımlar geliştirerek karar süreçlerini netleştiren ve iş yükünü azaltan pratik sistemler üretmeye odaklanıyorum.",
  avatarUrl: "https://github.com/HakaniOzdogan.png",
  personalWebsiteUrl: "https://hakaniozdogan.github.io",
  resumePdfUrl: "/Hakan_Islam_Ozdogan_CV.pdf",
  contact: {
    email: "hakanislamozdogan01@gmail.com",
    tel: "+905384120194",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/HakaniOzdogan",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/hakan-islam-ozdogan-35510a2a6/",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "Isparta Uygulamalı Bilimler Üniversitesi (ISUBÜ)",
      degree: "Bilgisayar Mühendisliği - GPA: 2.73",
      start: "2023",
      end: "2027",
    },
  ],
  languages: ["İngilizce: B2 seviye konuşma/yazma"],
  interests: [
    "AI sistemleri",
    "Bilgisayarlı görü / computer vision",
    "C# / .NET geliştirme",
    "Uygulamalı yazılım projeleri",
  ],
  activities: [
    {
      organization: "Siber Güvenlik ve Yapay Zeka Topluluğu",
      role: "Yönetim Ekibi",
    },
    {
      organization: "Teknofest - Çelikkubbe",
      role: "Proje Yapım Ekibi",
    },
    {
      organization: "Mühendis Düşünce Topluluğu",
      role: "Üye",
    },
    {
      organization: "Paguk",
      role: "Üye",
    },
  ],
  work: [],
  skills: [
    "C#",
    ".NET 8",
    "ASP.NET Core Web API",
    "React",
    "TypeScript",
    "JavaScript",
    "SQL",
    "Python",
    "PostgreSQL",
    "MSSQL",
    "Vite",
    "JWT Authentication",
    "RBAC",
    "Docker",
    "Nginx",
    "Git",
    "GitHub",
    "PowerShell / Shell script",
    "REST API",
    "ATS akışları",
    "CV pipeline",
    "Matching / scoring",
    "Audit logging",
  ],
  projects: [
    {
      title: "AI Destekli İK Otomasyonu",
      techStack: [
        ".NET 8 Web API",
        "React",
        "TypeScript",
        "Vite",
        "PostgreSQL",
        "Nginx",
        "Docker Compose",
        "JWT",
        "RBAC",
      ],
      description:
        "Auth/RBAC, ATS, CV pipeline, matching, interview, scorecard ve AI evaluation akışlarını birleştiren full-stack İK otomasyonu demosu.",
      link: {
        label: "github.com/HakaniOzdogan/Insan_kaynaklari_otomasyon",
        href: "https://github.com/HakaniOzdogan/Insan_kaynaklari_otomasyon",
      },
    },
    {
      title: "AI Interview Coach",
      techStack: [
        "C#",
        "TypeScript",
        "HTML",
        "CSS",
        "JavaScript",
        "Docker",
        "PowerShell",
      ],
      description:
        "Gerçek zamanlı koçluk ve çevrimdışı analiz odaklı, backend, frontend ve speech service bileşenlerinden oluşan AI mülakat koçu.",
      link: {
        label: "github.com/HakaniOzdogan/Yapay_Zeka_Mulakat",
        href: "https://github.com/HakaniOzdogan/Yapay_Zeka_Mulakat",
      },
    },
    {
      title: "Hastane Takip Otomasyonu",
      techStack: ["C#", "SQL", ".NET"],
      description: "GitHub üzerinde yer alan uygulamalı otomasyon çalışması.",
    },
    {
      title: "Film Dizi Takip Sistemi",
      techStack: ["C#", "SQL", ".NET"],
      description: "Film ve dizi takibi için geliştirilen uygulama projesi.",
    },
  ],
} as const;
