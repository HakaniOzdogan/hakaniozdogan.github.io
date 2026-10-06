import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Hakan İslam Özdoğan",
  initials: "HIO",
  location: "Isparta, Türkiye",
  locationLink: "https://www.google.com/maps/place/Isparta",
  about:
    "Bilgisayar Mühendisliği Öğrencisi | Full-Stack Geliştirici | Görüntü İşleme (YOLO) | Go · .NET · Python · TypeScript",
  jobTitle: "Full-Stack Geliştirici",
  summary:
    "Bilgisayar Mühendisliği öğrencisiyim. Freelance olarak gerçek müşteriler için canlıda çalışan full-stack platformlar geliştiriyorum; telefon kamerasıyla uçak, helikopter, İHA ve füze tespit eden Gözcü projesinde 88.000+ görüntülük veri hattı kurup YOLO modelleri eğitiyorum. Go ile ağ güvenliği araçları ve saldırı tespit sistemleri yazıyor, LLM, konuşma tanıma ve bilgisayarlı görü modellerini uygulamalara entegre ediyorum. Next.js, NestJS, Django, ASP.NET Core ve Vue ile uçtan uca sistemler kurup Docker, GitHub Actions ve Azure ile yayına alıyorum. Karar süreçlerini netleştiren ve iş yükünü azaltan pratik yazılımlar üretmeye odaklanıyorum.",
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
  languages: ["İngilizce (B2)"],
  interests: [
    "AI destekli sistemler",
    "Bilgisayarlı görü / computer vision",
    "Ağ güvenliği / saldırı tespiti",
    "Backend mimarisi",
  ],
  activities: [
    {
      organization: "Siber Güvenlik ve Yapay Zeka Topluluğu",
      role: "Yönetim Ekibi — stand haftası için gerçek zamanlı AI kamera filtresi uygulaması geliştirdim",
    },
    {
      organization: "Teknofest - Çelikkubbe",
      role: "Yazılım Ekibi — YOLOv8 + OpenCV tespit hattı için simülasyon ve performans loglama modülü",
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
  work: [
    {
      company: "KongreHub — Akademik Kongre Platformu",
      badges: ["Freelance", "4 kişilik ekip"],
      title: "Full-Stack Geliştirici",
      start: "Eyl 2026",
      end: null,
      description:
        "Ulusal bir tıp kongresinin kayıt, konaklama, bildiri ve ödeme süreçlerini uçtan uca yöneten platform. Frontend commit'lerinin %60'ını, backend commit'lerinin %44'ünü üstlendim.",
      highlights: [
        "Next.js + Django REST Framework mimarisi; PostgreSQL, Redis/Celery ve S3 uyumlu dosya depolama",
        "Katılımcı kaydı ve oda tipine göre dinamik fiyatlandırma; iyzico ödeme akışı ve yasal sözleşme sayfaları",
        "Bildiri özeti gönderimi, bilimsel komite değerlendirme paneli, sponsorluk sayfaları ve yönetici paneli",
        "GitHub Actions → GHCR → Azure VM CI/CD hattı, Caddy reverse proxy; PDF/Excel raporlama",
      ],
    },
    {
      company: "EmlakVitrin — Emlak İlan Platformu",
      badges: ["Freelance"],
      title: "Full-Stack Geliştirici",
      start: "Ağu 2026",
      end: "Eyl 2026",
      description:
        "Emlak ofisleri ve bireysel kullanıcılar için ilan yayınlama, gelişmiş arama ve moderasyon platformu. Backend ve frontend'i tek başıma geliştirip yayına aldım.",
      highlights: [
        "NestJS + Prisma + PostgreSQL REST API; JWT + refresh token, izin bazlı yönetici paneli, rate limiting",
        "Gelişmiş ilan filtreleri (oda sayısı, cephe vb.), Leaflet ile harita tabanlı arama, favoriler ve yakındaki ilanlar",
        "Socket.io ile gerçek zamanlı bildirimler; S3 presigned URL ile fotoğraf, video ve belge yükleme",
        "Emlakçı başvuru/doğrulama ve ilan moderasyonu akışları; Next.js + React Query + Zustand arayüz, Vercel + Azure deploy",
      ],
    },
    {
      company: "Arjeta",
      badges: ["Staj"],
      title: "Stajyer Yazılım Geliştirici (Go)",
      start: "01.07.2026",
      end: "30.07.2026",
      description:
        "25 iş günü süren stajda Go ve Vue 3 ile ağ araçları, veritabanı denetimi ve makine öğrenmesi projeleri geliştirdim.",
      highlights: [
        "Subnet Workbench: subnet hesaplama, port tarama, paket yakalama ve canlı saldırı tespiti içeren web aracı; SMTP, WHOIS ve DNS protokollerini hazır kütüphane kullanmadan net/bufio ile yazdım",
        "Çok dilli (TR/EN) domain sınıflandırıcı: XLM-RoBERTa ile 64 kategori, phishing tespiti, aktif öğrenme ve etiket temizleme",
        "DNS Checker: kayıt sorgulama ve farklı resolver'lar üzerinden DNS yayılım kontrolü",
        "PostgreSQL SQL Runner + audit log paneli (JWT, whitelist/blacklist kontrolleri) ve katmanlı mimaride apartman yönetim sistemi",
      ],
    },
  ],
  skills: [
    {
      category: "Diller",
      items: ["Go", "C#", "TypeScript", "JavaScript", "Python", "SQL"],
    },
    {
      category: "Backend",
      items: [
        "ASP.NET Core",
        "NestJS",
        "Django REST Framework",
        "FastAPI",
        "REST API",
        "WebSocket / Socket.io",
        "JWT / RBAC",
      ],
    },
    {
      category: "Frontend",
      items: [
        "React",
        "Next.js",
        "Vue 3",
        "Vite",
        "Tailwind CSS",
        ".NET MAUI",
        "ASP.NET MVC / Razor",
      ],
    },
    {
      category: "Veri",
      items: [
        "PostgreSQL",
        "MSSQL",
        "Redis",
        "Prisma",
        "Entity Framework Core",
        "SQLAlchemy",
      ],
    },
    {
      category: "AI / ML",
      items: [
        "YOLO (Ultralytics YOLO11 / YOLOv8)",
        "PyTorch",
        "OpenCV",
        "Grounding DINO",
        "Claude API",
        "LLM entegrasyonu",
        "Ollama",
        "faster-whisper",
        "MediaPipe",
        "XLM-RoBERTa / Transformers",
        "scikit-learn",
      ],
    },
    {
      category: "DevOps",
      items: [
        "Docker / Compose",
        "GitHub Actions",
        "Azure",
        "Vercel",
        "Nginx / Caddy",
        "Celery",
        "Git",
      ],
    },
    {
      category: "Ağ & Güvenlik",
      items: [
        "TCP/IP & subnetting",
        "gopacket / Npcap",
        "Saldırı tespiti (IDS)",
        "DNS / WHOIS / SMTP",
        "SSH",
      ],
    },
  ],
  projects: [
    {
      title: "Gözcü — Hava Hedefi Tespit Sistemi",
      techStack: [
        "Python",
        "YOLO11",
        "PyTorch",
        "Grounding DINO",
        "OpenCV",
        "Google Colab (L4)",
      ],
      description:
        "Telefon kamerasıyla uçak, helikopter, İHA ve füze tespit eden sistem. v1 (YOLO11n): mAP50 0,775. v2: DVIDS, Wikimedia Commons, Roboflow ve Kaggle'dan 88.000+ görüntülük havuz; pHash/dHash ile yakın kopya ayıklama, Grounding DINO kutu önerisi, iki aşamalı görsel denetim ve sınıf başına eşit kutu sayısıyla dengelenmiş veri seti. YOLO11l, 960 px, Colab Pro L4'te eğitiliyor.",
      privateSource: true,
    },
    {
      title: "Subnet Workbench",
      techStack: ["Go", "Vue 3", "TypeScript", "gopacket", "Npcap", "SSH"],
      description:
        "Subnet hesaplama, port/ağ tarama, Wireshark benzeri paket yakalama, SMTP alıcısı ve canlı IDS monitörünü tek arayüzde toplayan ağ aracı. Protokoller hazır kütüphane olmadan yazıldı.",
      demo: "https://frontend-theta-five-15.vercel.app",
      privateSource: true,
    },
    {
      title: "Go IDS — Saldırı Tespit Sistemi",
      techStack: ["Go", "Vue", "Prometheus", "Npcap"],
      description:
        "Ağ (NIDS) ve host (HIDS) tabanlı saldırı tespit sistemi: imza + anomali tespiti, korelasyon/skorlama motoru, bildirim katmanı ve canlı izleme paneli.",
      privateSource: true,
    },
    {
      title: "AI Video Editor",
      techStack: [
        "Python",
        "Electron",
        "FFmpeg",
        "Claude Vision",
        "Remotion",
        "DaVinci Resolve",
      ],
      description:
        "Ham video, fotoğraf ve müzikten beat-sync kurgu, renk düzeltme ve motion grafik içeren videolar üreten AI asistanı; 3 katmanlı otomatik kalite denetimi içerir.",
      link: {
        label: "github.com/HakaniOzdogan/AI-Video-Editor",
        href: "https://github.com/HakaniOzdogan/AI-Video-Editor",
      },
    },
    {
      title: "AI Mülakat Hazırlık Platformu",
      techStack: [
        ".NET 8",
        "React",
        "TypeScript",
        "PostgreSQL",
        "faster-whisper",
        "MediaPipe",
        "Ollama",
        "Docker",
      ],
      description:
        "Webcam ve ekran kaydıyla gerçekçi mülakat simülasyonu; konuşma transkripsiyonu, yüz/duruş analizi (göz teması, stres sinyalleri) ve yerel LLM ile koçluk raporu.",
      link: {
        label: "github.com/HakaniOzdogan/AI-Interview-Coach",
        href: "https://github.com/HakaniOzdogan/AI-Interview-Coach",
      },
    },
    {
      title: "AI Destekli İK Otomasyonu",
      techStack: [
        ".NET 8 Web API",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Nginx",
        "Docker Compose",
        "JWT",
        "RBAC",
      ],
      description:
        "Auth/RBAC, ATS, CV ayrıştırma, aday eşleştirme, mülakat, scorecard ve AI değerlendirme akışlarını birleştiren full-stack İK otomasyonu (v1.0.0).",
      link: {
        label: "github.com/HakaniOzdogan/AI-Recruitment-Platform",
        href: "https://github.com/HakaniOzdogan/AI-Recruitment-Platform",
      },
    },
    {
      title: "Çok Dilli Domain Sınıflandırıcı",
      techStack: ["Python", "XLM-RoBERTa", "PyTorch", "scikit-learn"],
      description:
        "Web alan adlarını TR/EN içerikten 64 kategoriye ayıran model; phishing tespiti, aktif öğrenme ve otomatik etiket temizleme süreçleriyle.",
      privateSource: true,
    },
    {
      title: "Site Yönetim Asistanı",
      techStack: ["FastAPI", "Claude API", "Twilio", "PostgreSQL", "Docker"],
      description:
        "Sakinlerin WhatsApp mesajlarını Claude ile arıza/aidat/şikayet olarak sınıflandırıp yanıtlayan, yönetici paneli ve toplu duyuru içeren site yönetim sistemi.",
      link: {
        label: "github.com/HakaniOzdogan/Site_Asistan",
        href: "https://github.com/HakaniOzdogan/Site_Asistan",
      },
    },
    {
      title: "Aksesuar E-Ticaret Sitesi",
      techStack: ["ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      description:
        "Admin paneli, sepet, favoriler, kupon sistemi, sipariş yönetimi ve Google OAuth girişi içeren B2C e-ticaret uygulaması.",
      link: {
        label: "github.com/HakaniOzdogan/AksesuarSatisSitesi",
        href: "https://github.com/HakaniOzdogan/AksesuarSatisSitesi",
      },
    },
    {
      title: "Film & Dizi Takip Uygulaması",
      techStack: [".NET MAUI", "C#", "REST API", "SQL Server"],
      description:
        "Kullanıcı/yönetici panelli film ve dizi takip uygulaması: arama-filtreleme, yorum-puanlama, sezon/bölüm ilerlemesi ve izleme geçmişi.",
      link: {
        label: "github.com/HakaniOzdogan/FilmDiziTakip",
        href: "https://github.com/HakaniOzdogan/FilmDiziTakip",
      },
    },
    {
      title: "İstanbul Rota Optimizasyonu",
      techStack: ["Python", "Streamlit", "Google Maps API", "Folium"],
      description:
        "Tarihi Yarımada'daki 15 lokasyon için Karınca Kolonisi Algoritması (ACO) ile en kısa tur rotası; interaktif harita ve yakınsama grafikleri.",
      link: {
        label: "github.com/HakaniOzdogan/Istanbul_Tur",
        href: "https://github.com/HakaniOzdogan/Istanbul_Tur",
      },
    },
    {
      title: "Staj Defteri Skill'i",
      techStack: ["Python", "Claude Code", "PowerShell"],
      description:
        "Günlük konuşma geçmişini ve git log'u okuyup kod kartı görselleriyle desteklenmiş staj günlüğünü Word belgesi olarak üreten Claude Code skill'i.",
      privateSource: true,
    },
    {
      title: "AI Kamera Filtresi",
      techStack: ["Python", "Streamlit", "OpenCV", "ONNX Runtime"],
      description:
        "Topluluk stand haftası için kameradan alınan görüntüyü animasyon stiline çevirip kulüp logolu çerçeveyle gösteren gerçek zamanlı uygulama.",
      privateSource: true,
    },
  ],
};
