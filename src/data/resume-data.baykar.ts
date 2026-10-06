import type { ResumeData } from "@/lib/types";
import { RESUME_DATA } from "./resume-data";
import { RESUME_DATA_LOGO } from "./resume-data.logo";

/**
 * Full-stack variant tailored for the Baykar "Full Stack Software Engineer"
 * posting (map-based web apps, React + Django + PostgreSQL + Docker).
 * Rendered at /baykar/ (noindex) and exported as PDF.
 *
 * Only skills backed by real work or repos are listed; React Native, GraphQL,
 * Cypress, GeoTIFF/Shapefile and AWS EC2/RDS are intentionally left out.
 */
export const RESUME_DATA_BAYKAR: ResumeData = {
  ...RESUME_DATA,
  location: "İstanbul'da yerinde çalışmaya hazır (şu an Isparta)",
  about:
    "Full Stack Yazılım Mühendisi Adayı | React · TypeScript · Django · PostgreSQL / PostGIS · Görüntü İşleme (YOLO) | Teknofest Çelikkubbe",
  jobTitle: "Full Stack Yazılım Mühendisi Adayı",
  // 6-second skim: line 1 = what I ship, line 2 = proof in numbers.
  summary:
    "**React + Django REST + PostgreSQL ile 2 platformu canlıya teslim ettim; biri PostGIS + Leaflet ile harita tabanlı arama yapıyor.** Telefon kamerasıyla uçak, helikopter, İHA ve füze tespit eden Gözcü sistemini geliştiriyorum: v1 modeli mAP50 0,775'e ulaştı; v2 için 88.000+ görüntülük, yakın kopyaları ayıklanmış ve gözle doğrulanmış veri hattı kurdum. 64 otomatik test (unit, integration, E2E), Docker + GitHub Actions CI/CD ve TEKNOFEST Çelikkubbe hava savunma yazılım ekibi deneyimi.",
  // Ordered like the posting's "Aranan Nitelikler" list for ATS matching.
  coreSkills: [
    "React",
    "TypeScript",
    "JavaScript",
    "Django REST Framework",
    "State yönetimi",
    "Docker",
    "PostgreSQL",
    "Vite",
    "RESTful API",
    "Git",
    "Unit / E2E Test",
    "Leaflet",
    "PostGIS",
    "CI/CD",
    "YOLO / PyTorch",
    "OpenCV",
  ],
  avatarUrl: "/avatar.jpg",
  resumePdfUrl: "/Hakan_Islam_Ozdogan_CV_Baykar.pdf",
  education: [
    {
      school: "Isparta Uygulamalı Bilimler Üniversitesi (ISUBÜ)",
      degree: "Bilgisayar Mühendisliği (Lisans) — 4. sınıf, mezuniyet 06/2027",
      start: "2023",
      end: "2027",
    },
  ],
  languages: ["İngilizce (B2)", "Türkçe (Ana dil)"],
  interests: [],
  // Çelikkubbe moved up into `work` so it lands on page 1.
  activities: [
    {
      organization: "Siber Güvenlik ve Yapay Zeka Topluluğu",
      role: "Yönetim Ekibi",
    },
  ],
  // XYZ format: **X achieved (measured by Y)**; by doing Z.
  // Skim rule: the bold part alone must carry the keyword + the number,
  // because a 200-CV reader only reads bold; each bullet stays ≤ 2 lines.
  // The two freelance clients are merged into one continuous entry so the
  // timeline reads 02/2026 → today instead of three 1–2 month stints.
  work: [
    {
      company: "Serbest Çalışma — KongreHub & EmlakVitrin",
      badges: ["Freelance", "2 canlı platform"],
      title:
        "Full Stack Geliştirici — React / Next.js, Django REST, NestJS, PostgreSQL / PostGIS",
      start: "08/2026",
      end: null,
      description:
        "Harita tabanlı emlak platformu (tek geliştirici) ve tıp kongresi kayıt/ödeme sistemi (4 kişilik ekipte en çok kod katkısı).",
      highlights: [
        "**PostGIS + Leaflet ile harita üzerinde yarıçap aramasını canlıya aldım** (km mesafeye göre sıralı sonuç); konumları geography(Point, 4326) vektör verisi olarak saklayıp ST_DWithin sorgusuyla.",
        "**14 modüllü RESTful API + 32 sayfalık React arayüzünü 6 haftada tek başıma teslim ettim**; NestJS, Prisma, PostgreSQL ve Zustand / React Query state yönetimiyle.",
        "**Django REST fiyat servisiyle oda paylaşımındaki eksik tahsilatı sıfırladım**; oda tipi, süre, kişi payı ve KDV'yi tek serviste hesaplayarak.",
        "**Docker + GitHub Actions CI/CD ile her merge'ü otomatik canlıya aldım ve 2 kritik production hatasını çözdüm**; PostgreSQL sorgu çakışmasını ve S3 depolama ayarını kök nedeninden düzelterek.",
        "**AWS SDK ile dosyaları sunucudan geçirmeden S3 uyumlu depolamaya yükledim** (public / private 2 bucket); presigned URL, JWT ve rate limiting uygulayarak.",
      ],
    },
    {
      company: "TEKNOFEST 2026 — Çelikkubbe Hava Savunma Sistemleri",
      badges: ["Takım", "Savunma"],
      title: "Yazılım Ekibi — Python, YOLOv8, OpenCV",
      start: "03/2026",
      end: "04/2026",
      description:
        "Kamera ile hedef tespit edip dost/düşman ayrımı yapan hava savunma sisteminin yazılımı.",
      highlights: [
        "**Ekibin simülasyon ve performans loglama modülünü geliştirdim**; YOLOv8 + OpenCV tespit hattının çıktısını ölçülebilir hale getirerek.",
      ],
    },
    {
      ...RESUME_DATA_LOGO.work[2],
      title: "Stajyer Yazılım Geliştirici — Go, Vue 3 + TypeScript, PostgreSQL",
      description: "",
      highlights: [
        "**PostgreSQL erişimlerini audit log paneliyle tek ekrandan denetlenebilir yaptım** (kim, hangi tablo, ne zaman); Go RESTful API + Vue 3 arayüzle.",
        "**4 saldırı türünü canlı tespit eden web izleme paneli geliştirdim**; Go backend ve Vue 3 + TypeScript ile.",
      ],
    },
    {
      company: "Gözcü — Telefon Kamerasıyla Hava Hedefi Tespit Sistemi",
      badges: ["Kişisel proje", "Görüntü işleme"],
      title:
        "Python, YOLO11 (Ultralytics), PyTorch, Grounding DINO, OpenCV, Google Colab (L4 GPU)",
      start: "10/2026",
      end: null,
      description: "",
      highlights: [
        "**v1: YOLO11n modelini 5 sınıfta eğittim ve 757 görüntülük doğrulama setinde mAP50 0,775 / mAP50-95 0,608 / kesinlik 0,83 elde ettim**; 6.910 eğitim görüntüsü, 640 px, görüntü başına 3,8 ms çıkarım (RTX 3050 Ti).",
        "**v1 hata analiziyle zayıf halkayı veride buldum** (füze sınıfında yalnızca 366 örnek) ve v2'yi veri miktarı ile etiket kalitesi üzerine yeniden kurguladım.",
        "**v2: DVIDS, Wikimedia Commons, Roboflow ve Kaggle'dan 88.000+ görüntülük havuz topladım ve yakın kopyaları pHash/dHash + union-find ile ayıkladım**; kaldığı yerden devam eden indiriciler ve augment kopyalarını orijinaline eşleyerek.",
        "**Grounding DINO ile sıfır-atış kutu önerisi ürettim ve iki aşamalı görsel denetim hattı kurdum** (ilk inceleme + ikinci göz doğrulaması); eğitim setini sınıf başına eşit kutu sayısıyla dengeledim. Hedef model: YOLO11l, 960 px, Colab Pro L4.",
      ],
    },
    {
      company: "Açık Kaynak — AI Interview Coach (github.com/HakaniOzdogan)",
      badges: ["Kişisel"],
      title:
        "Full Stack Geliştirici — React + TypeScript (Vite), .NET 8, Python, Docker",
      start: "02/2026",
      end: "06/2026",
      description: "",
      highlights: [
        "**64 otomatik test yazdım (unit, integration, E2E) ve CI'da her push'ta çalıştırdım**; xUnit, pytest ve Playwright ile GitHub Actions üzerinde.",
        "**5 servisli mimariyi Docker Compose ile tek komutla ayağa kaldırdım**; React, .NET 8 API, Python, Ollama ve PostgreSQL'i birleştirerek.",
      ],
    },
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "State yönetimi (Zustand, React Query)",
        "Vite",
        "Tailwind CSS",
        "Vue 3",
        "Leaflet (harita)",
      ],
    },
    {
      category: "Backend",
      items: [
        "Django REST Framework",
        "NestJS",
        "ASP.NET Core",
        "RESTful API",
        "WebSocket / Socket.io",
        "JWT / RBAC",
        "PostgreSQL / PostGIS",
        "Prisma",
        "Redis / Celery",
      ],
    },
    {
      category: "Bulut & DevOps",
      items: [
        "Docker / Compose",
        "S3 API (AWS SDK, presigned URL)",
        "Azure VM",
        "GitHub Actions",
        "Nginx / Caddy",
        "Git",
      ],
    },
    {
      category: "Yapay Zekâ ve Görüntü İşleme",
      items: [
        "YOLO (Ultralytics YOLOv8 / YOLO11)",
        "PyTorch",
        "Grounding DINO",
        "OpenCV",
        "NumPy",
        "imagehash (pHash / dHash)",
      ],
    },
    {
      category: "Test",
      items: [
        "Unit / Integration / E2E",
        "Playwright",
        "Jest",
        "pytest",
        "xUnit",
      ],
    },
  ],
  // Interview Coach and Video Editor are covered under the open-source work entry
  projects: [],
};
