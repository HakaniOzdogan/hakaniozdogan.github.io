import type { ResumeData } from "@/lib/types";
import { RESUME_DATA } from "./resume-data";

const projectsByTitle = Object.fromEntries(
  RESUME_DATA.projects.map((project) => [project.title, project])
);

/**
 * .NET-focused variant tailored for Logo Yazılım long-term internship
 * applications. Rendered at /logo/ (noindex) and exported as PDF.
 *
 * Bullets follow Google's XYZ formula with the result (X) first and bolded,
 * so a recruiter skimming 200 CVs sees the outcome in the first few words.
 */
export const RESUME_DATA_LOGO: ResumeData = {
  ...RESUME_DATA,
  about:
    ".NET / C# Backend Geliştirici | Bilgisayar Mühendisliği 4. Sınıf | Uzun Dönem Stajyer Adayı",
  jobTitle: ".NET / C# Backend Geliştirici",
  summary:
    "**Uzun dönem staj** arayan Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. **C# / .NET 8** ile katmanlı Web API'ler geliştiriyor, **xUnit** ile unit ve entegrasyon testleri yazıyorum. Freelance olarak **2 platformu canlıya teslim ettim**: ödeme, REST entegrasyonları ve CI/CD dahil. Kurumsal iş yazılımları ve ERP alanında uzmanlaşmak istiyorum.",
  coreSkills: [
    "C#",
    ".NET 8",
    "ASP.NET Core Web API",
    "Entity Framework Core",
    "SQL Server",
    "PostgreSQL",
    "REST API",
    "xUnit",
    "Git",
    "CI/CD",
  ],
  avatarUrl: "/avatar.jpg",
  resumePdfUrl: "/Hakan_Islam_Ozdogan_CV_Logo.pdf",
  education: [
    {
      school: "Isparta Uygulamalı Bilimler Üniversitesi (ISUBÜ)",
      degree: "Bilgisayar Mühendisliği (Lisans) — 4. sınıf",
      start: "2023",
      end: "2027",
    },
  ],
  languages: ["İngilizce (B2)", "Türkçe (Ana dil)"],
  interests: [],
  activities: [
    {
      organization: "Siber Güvenlik ve Yapay Zeka Topluluğu",
      role: "Yönetim Ekibi",
    },
    {
      organization: "Teknofest - Çelikkubbe",
      role: "Proje Yapım Ekibi",
    },
  ],
  work: [
    {
      company: "KongreHub — Akademik Kongre Platformu",
      badges: ["Freelance", "4 kişilik ekip"],
      title: "Full-Stack Geliştirici (backend ağırlıklı)",
      start: "09/2026",
      end: null,
      description:
        "Ulusal bir tıp kongresi için canlıda çalışan TR/EN platform: kayıt, konaklama, bildiri değerlendirme (audit log) ve ödeme. 13 Django modülü, 33 sayfalık Next.js arayüzü.",
      highlights: [
        "**2–3 kişilik odalardaki eksik tahsilatı giderdim**; oda tipi, konaklama süresi, oda arkadaşı payı ve KDV'yi tek bir teklif (quote) servisinde hesaplayarak.",
        "**Ödeme sürecini uçtan uca izlenebilir yaptım** (bekleyen / onaylanan / reddedilen); havale/EFT dekont onayı, kayıt iptali ve Garanti BBVA sanal POS (3D Secure) kart ödeme katmanını REST API olarak geliştirerek.",
        "**2 production hatasını kök nedeninden çözdüm** (500 veren select_for_update/annotate sorgu çakışması, canlıda görünmeyen görseller); düzeltmeleri GitHub Actions → Azure CI/CD ile yayına alarak.",
        "**Frontend commit'lerinin %60'ını, backend'in %44'ünü üstlendim**; 30+ pull request'i Git branch/PR akışıyla dev ve production ortamlarına taşıyarak.",
      ],
    },
    {
      company: "EmlakVitrin — Emlak İlan Platformu",
      badges: ["Freelance", "Tek geliştirici"],
      title: "Full-Stack Geliştirici",
      start: "08/2026",
      end: "09/2026",
      description:
        "Emlak ofisleri ve bireysel kullanıcılar için ilan, arama ve moderasyon platformu.",
      highlights: [
        "**14 modüllü REST API'yi ve 32 sayfalık arayüzü 6 haftada tek başıma canlıya teslim ettim**; gereksinim analizinden deploy'a (Vercel + Azure) kadar tüm süreci yürüterek.",
        "**Veritabanı şemasını 16 migration ile kontrollü şekilde büyüttüm**; her yeni müşteri gereksinimini (gelişmiş filtreler, video ilanlar) ayrı bir PostgreSQL migration'ı olarak ekleyerek.",
        "**Dosya yüklemelerini sunucudan geçmeden güvenli hale getirdim**; S3 presigned URL, JWT + refresh token, izin bazlı yetkilendirme ve rate limiting uygulayarak.",
      ],
    },
    {
      company: "Arjeta",
      badges: ["Staj", "25 iş günü"],
      title: "Stajyer Yazılım Geliştirici",
      start: "07/2026",
      end: "07/2026",
      description:
        "Go, PostgreSQL ve Python ile veritabanı denetimi, ağ güvenliği ve makine öğrenmesi projeleri.",
      highlights: [
        "**Tablo erişimlerini tek ekrandan denetlenebilir yaptım** (kim, hangi tablo, ne zaman); PostgreSQL üzerinde whitelist/blacklist kontrollü SQL Runner ve audit log paneli kurarak.",
        "**4 saldırı türünü canlı tespit eden bir ağ aracı geliştirdim** (port tarama, SYN/ICMP flood, ARP sahteciliği); SMTP, WHOIS, DNS ve port taramayı hazır kütüphane kullanmadan yazarak.",
        "**Sınıflandırma başarısını macro F1 0,60'tan 0,81'e çıkardım** (64 kategori, TR/EN); ~32 bin etiketli veriyi temizleyip XLM-RoBERTa modelini eğiterek.",
        "**Phishing alan adlarını 0,97 AUC ve 0,95 kesinlikle tespit ettim** (8.342 örneklik test seti); lexical, WHOIS ve SSL özelliklerini bir XGBoost modelinde birleştirerek.",
      ],
    },
  ],
  skills: [
    {
      category: ".NET",
      items: [
        "C#",
        ".NET 8",
        "ASP.NET Core Web API",
        "ASP.NET Core MVC",
        "Entity Framework Core",
        "ASP.NET Core Identity",
        ".NET MAUI",
      ],
    },
    {
      category: "Veritabanı",
      items: [
        "SQL Server / T-SQL",
        "PostgreSQL",
        "EF Core Migrations",
        "Redis",
      ],
    },
    {
      category: "API & Entegrasyon",
      items: [
        "REST API",
        "Swagger / OpenAPI",
        "Ödeme entegrasyonu",
        "OAuth 2.0",
        "Twilio",
        "WebSocket",
      ],
    },
    {
      category: "Kalite & Güvenlik",
      items: [
        "xUnit",
        "Entegrasyon testleri",
        "Clean Architecture",
        "JWT / RBAC",
        "Audit logging",
        "Rate limiting",
      ],
    },
    {
      category: "Araçlar",
      items: ["Git", "GitHub Actions (CI/CD)", "Docker", "Azure", "Nginx"],
    },
    {
      category: "Diğer",
      items: ["TypeScript", "React", "Next.js", "Python", "Go"],
    },
  ],
  projects: [
    {
      ...projectsByTitle["AI Destekli İK Otomasyonu"],
      featured: false,
      image: undefined,
      outcome: undefined,
      techStack: [".NET 8", "EF Core", "PostgreSQL", "xUnit", "GitHub Actions"],
      description:
        "**xUnit unit + entegrasyon testleri ve CI hattıyla** .NET 8 İK sistemi: aday takibi (ATS), CV ayrıştırma, eşleştirme, mülakat ve scorecard; JWT/RBAC, audit log.",
    },
    {
      ...projectsByTitle["AI Mülakat Hazırlık Platformu"],
      featured: false,
      image: undefined,
      outcome: undefined,
      techStack: [".NET 8", "Clean Architecture", "EF Core", "xUnit", "Docker"],
      description:
        "**Clean Architecture ile katmanlı .NET 8 backend** (Api / Application / Domain / Infrastructure) ve ayrı Python konuşma tanıma servisi; xUnit ve performans testleri.",
    },
    {
      ...projectsByTitle["Aksesuar E-Ticaret Sitesi"],
      description:
        "**ASP.NET Core MVC e-ticaret**: ürün, kupon ve sipariş yönetimi, sepet, Identity + Google OAuth 2.0, rol bazlı yetkilendirme, EF Core Code First.",
    },
    {
      ...projectsByTitle["Film & Dizi Takip Uygulaması"],
      description:
        "**.NET MAUI + ASP.NET Core REST API + SQL Server**: kullanıcı/yönetici panelleri, arama-filtreleme, puanlama ve izleme geçmişi.",
    },
  ],
};
