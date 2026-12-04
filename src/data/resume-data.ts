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
      role: "Yönetim Ekibi — stand haftası için AI fotoğraf kabini uygulaması geliştirdim",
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
      link: "https://www.cocukhemsireligi2027.com/tr",
      badges: ["Freelance", "4 kişilik ekip", "Canlıda"],
      title: "Full-Stack Geliştirici",
      start: "Eyl 2026",
      end: null,
      description:
        "Ulusal bir tıp kongresinin kayıt, konaklama, bildiri ve ödeme süreçlerini uçtan uca yöneten platform. Frontend commit'lerinin %60'ını, backend commit'lerinin %44'ünü üstlendim.",
      highlights: [
        "Next.js + Django REST Framework mimarisi; PostgreSQL, Redis/Celery ve S3 uyumlu dosya depolama",
        "Katılımcı kaydı ve oda tipine göre dinamik fiyatlandırma; Garanti BBVA sanal POS (3D Secure) ödeme akışı ve yasal sözleşme sayfaları",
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
    {
      company: "TEKNOFEST 2026 — Çelikkubbe Hava Savunma Sistemleri",
      badges: ["Takım", "Savunma"],
      title: "Yazılım Ekibi (Python, YOLOv8, OpenCV)",
      start: "Mar 2026",
      end: "Nis 2026",
      description:
        "Kamera ile hedef tespit edip dost/düşman ayrımı yapan hava savunma sisteminin yazılımı.",
      highlights: [
        "YOLOv8 + OpenCV tespit hattı için simülasyon ve performans loglama modülünü geliştirdim; hattın çıktısını ölçülebilir hale getirdim",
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
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/Gozcu/main/docs/gorseller/egitim_egrileri_v1_v2.png",
      outcome: "v1 → v2: mAP50 0,775 → 0,913 · duyarlılık 0,685 → 0,857",
      techStack: [
        "Python",
        "YOLO11",
        "PyTorch",
        "Grounding DINO",
        "OpenCV",
        "Google Colab (L4)",
      ],
      description:
        "Telefon kamerasıyla uçak, helikopter, İHA ve füze tespiti. v1'in hata analizi zayıf halkanın veri olduğunu gösterdi (füzede yalnızca 366 örnek). v2 için 88.000+ görüntülük havuz kurdum: pHash/dHash ile yakın kopya ayıklama, Grounding DINO kutu önerisi, iki aşamalı görsel denetim ve sınıf başına eşit kutu. YOLO11l, 960 px.",
      slug: "gozcu",
      link: {
        label: "github.com/HakaniOzdogan/Gozcu",
        href: "https://github.com/HakaniOzdogan/Gozcu",
      },
    },
    {
      title: "AI Video Editor",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/AI-Video-Editor/main/docs/images/03-editor.png",
      outcome: "Ham çekimden 4K beat-sync videoya; her render A–F notlu",
      techStack: [
        "Python",
        "Electron",
        "FFmpeg",
        "Claude Vision",
        "Remotion",
        "DaVinci Resolve",
      ],
      description:
        "Ham video, fotoğraf ve müzikten müziğin ritmine göre kesilmiş, renk düzeltmeli reklam videoları üreten masaüstü uygulaması. Sahneler Claude Vision ile puanlanıp seçilir, 3 katmanlı kalite denetimi yapılır, düzeltmeler sohbetle istenir.",
      slug: "ai-video-editor",
      link: {
        label: "github.com/HakaniOzdogan/AI-Video-Editor",
        href: "https://github.com/HakaniOzdogan/AI-Video-Editor",
      },
    },
    {
      title: "AI Mülakat Hazırlık Platformu",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/AI-Interview-Coach/main/docs/images/03-rapor-ozet.png",
      outcome: "Yapay zekâ tamamen yerelde; mülakat verisi dışarı çıkmaz",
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
        "Kamera karşısında gerçekçi mülakat provası: göz teması, duruş ve konuşma hızı gerçek zamanlı ölçülür, cevaplar Türkçe dahil yazıya dökülür ve yerel LLM her geri bildirimi kanıtıyla birlikte verir.",
      slug: "ai-interview-coach",
      link: {
        label: "github.com/HakaniOzdogan/AI-Interview-Coach",
        href: "https://github.com/HakaniOzdogan/AI-Interview-Coach",
      },
    },
    {
      title: "AI Destekli İK Otomasyonu",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/AI-Recruitment-Platform/main/docs/images/02-ilan-eslesme.png",
      outcome: "CV'den 0–100 eşleşme skoru, gerekçesiyle; son söz insanda",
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
        "İlandan teklife tüm işe alım süreci tek panelde: otomatik CV ayrıştırma, aday–ilan eşleştirme, AI destekli mülakat ve yapılandırılmış puan kartı. Rol bazlı yetkilendirme ve KVKK denetim izi.",
      slug: "ai-recruitment-platform",
      link: {
        label: "github.com/HakaniOzdogan/AI-Recruitment-Platform",
        href: "https://github.com/HakaniOzdogan/AI-Recruitment-Platform",
      },
    },
    {
      title: "Subnet Workbench",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/Go_Ip_Planner/main/docs/screenshots/ids-monitor-tab.png",
      outcome: "SMTP, WHOIS, DNS ve port tarama hazır kütüphanesiz yazıldı",
      techStack: ["Go", "Vue 3", "TypeScript", "gopacket", "Npcap", "SSH"],
      description:
        "Subnet hesaplama, port/ağ tarama, Wireshark benzeri paket yakalama, SMTP alıcısı ve canlı IDS monitörünü tek arayüzde toplayan ağ aracı. Protokoller yalnızca net/bufio ile elle yazıldı.",
      slug: "subnet-workbench",
      link: {
        label: "github.com/HakaniOzdogan/Go_Ip_Planner",
        href: "https://github.com/HakaniOzdogan/Go_Ip_Planner",
      },
    },
    {
      title: "LLM-as-a-Judge Model Karşılaştırması",
      featured: true,
      outcome: "6 model · 2.400 hakemli cevap · toplam maliyet $0,59",
      techStack: ["Python", "OpenRouter", "pandas", "İstatistik"],
      description:
        "Qwen ve Mistral ailelerinden 6 model, 100 Türkçe soru ve 4 temperature/top_p ayarında aile dışı bir hakem modelle puanlandı. Bulgular: doğruluğu aileden çok fiyat kademesi belirliyor (13,1 vs 3,2 puan); önerilen model en iyilerle istatistiksel olarak eşit ve 1,5–6 kat ucuz.",
      slug: "llm-judge",
      link: {
        label: "github.com/HakaniOzdogan/LLM-Judge-Odev",
        href: "https://github.com/HakaniOzdogan/LLM-Judge-Odev",
      },
      demo: "https://hakaniozdogan.github.io/LLM-Judge-Odev/rapor/model_karnesi.html",
    },
    {
      title: "Go IDS — Saldırı Tespit Sistemi",
      techStack: ["Go", "Vue", "Prometheus", "Npcap"],
      description:
        "Ağ (NIDS) ve host (HIDS) tabanlı saldırı tespit sistemi: imza + anomali tespiti, korelasyon/skorlama motoru, bildirim katmanı ve canlı izleme paneli.",
      slug: "go-ids",
      link: {
        label: "github.com/HakaniOzdogan/IDS---Intrusion-Detection-System--",
        href: "https://github.com/HakaniOzdogan/IDS---Intrusion-Detection-System--",
      },
    },
    {
      title: "Çok Dilli Domain Sınıflandırıcı",
      techStack: ["Python", "XLM-RoBERTa", "PyTorch", "scikit-learn"],
      description:
        "Web alan adlarını TR/EN içerikten 64 kategoriye ayıran model; phishing tespiti, aktif öğrenme ve otomatik etiket temizleme süreçleriyle.",
      slug: "domain-classifier",
      link: {
        label: "github.com/HakaniOzdogan/go-weborganizer-proje4",
        href: "https://github.com/HakaniOzdogan/go-weborganizer-proje4",
      },
    },
    {
      title: "DavetiyeAI",
      techStack: [
        "TypeScript",
        "pnpm / Turborepo",
        "Ollama",
        "Qwen 2.5",
        "Docker",
      ],
      description:
        "Matbaacılar için davetiye metni üretimi ve sipariş yönetimi: tamamen yerel LLM (Ollama + Qwen 2.5) ile SSE üzerinden canlı akan metin, müşteri onaylı sipariş akışı ve BullMQ kuyruğuyla PDF üretimi.",
      slug: "davetiye-ai",
      link: {
        label: "github.com/HakaniOzdogan/Ai_Davetiye_Sistemi",
        href: "https://github.com/HakaniOzdogan/Ai_Davetiye_Sistemi",
      },
    },
    {
      title: "Site Yönetim Asistanı",
      techStack: ["FastAPI", "Claude API", "Twilio", "PostgreSQL", "Docker"],
      description:
        "Sakinlerin WhatsApp mesajlarını Claude ile arıza/aidat/şikayet olarak sınıflandırıp yanıtlayan, yönetici paneli ve toplu duyuru içeren site yönetim sistemi.",
      slug: "site-asistan",
      link: {
        label: "github.com/HakaniOzdogan/Site_Asistan",
        href: "https://github.com/HakaniOzdogan/Site_Asistan",
      },
    },
    {
      title: "İstanbul Rota Optimizasyonu",
      techStack: ["Python", "Streamlit", "Google Maps API", "Folium"],
      description:
        "Tarihi Yarımada'daki 15 lokasyon için Karınca Kolonisi Algoritması (ACO) ile en kısa tur rotası; interaktif harita ve yakınsama grafikleri.",
      slug: "istanbul-rota",
      link: {
        label: "github.com/HakaniOzdogan/Istanbul_Tur",
        href: "https://github.com/HakaniOzdogan/Istanbul_Tur",
      },
    },
    {
      title: "Aksesuar E-Ticaret Sitesi",
      techStack: ["ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      description:
        "Admin paneli, sepet, favoriler, kupon sistemi, sipariş yönetimi ve Google OAuth girişi içeren B2C e-ticaret uygulaması.",
      slug: "aksesuar-eticaret",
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
      slug: "film-dizi-takip",
      link: {
        label: "github.com/HakaniOzdogan/FilmDiziTakip",
        href: "https://github.com/HakaniOzdogan/FilmDiziTakip",
      },
    },
    {
      title: "Staj Defteri Skill'i",
      techStack: ["Python", "Claude Code", "PowerShell"],
      description:
        "Günlük konuşma geçmişini ve git log'u okuyup kod kartı görselleriyle desteklenmiş staj günlüğünü Word belgesi olarak üreten Claude Code skill'i.",
      slug: "staj-defteri",
      link: {
        label: "github.com/HakaniOzdogan/staj-defteri-skill",
        href: "https://github.com/HakaniOzdogan/staj-defteri-skill",
      },
    },
    {
      title: "AI Fotoğraf Kabini",
      techStack: ["Python", "Streamlit", "OpenCV", "ONNX Runtime"],
      description:
        "Topluluk stand haftası için AI fotoğraf kabini: kameradan çekilen kareyi AnimeGANv2 (ONNX) ile anime stiline çevirip kulüp çerçevesine yerleştirir, QR kodla indirilir.",
      slug: "ai-fotograf-kabini",
      link: {
        label: "github.com/HakaniOzdogan/Klup_ai_gorunum",
        href: "https://github.com/HakaniOzdogan/Klup_ai_gorunum",
      },
    },
  ],
};
