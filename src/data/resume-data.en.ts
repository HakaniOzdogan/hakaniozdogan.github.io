import type { ResumeData } from "@/lib/types";
import { RESUME_DATA } from "./resume-data";

export const RESUME_DATA_EN: ResumeData = {
  ...RESUME_DATA,
  location: "Isparta, Türkiye",
  about:
    "Computer Engineering Student | Full-Stack Developer | Computer Vision (YOLO) | Go · .NET · Python · TypeScript",
  jobTitle: "Full-Stack Developer",
  summary:
    "Computer Engineering student building production full-stack platforms for real clients as a freelancer. In my Gözcü project I built an 88,000+ image data pipeline and train YOLO models that detect aircraft, helicopters, UAVs and missiles from a phone camera. I write network security tools and intrusion detection systems in Go, and integrate LLMs, speech recognition and computer vision models into applications. I build end-to-end systems with Next.js, NestJS, Django, ASP.NET Core and Vue, and ship them with Docker, GitHub Actions and Azure. I focus on practical software that clarifies decisions and reduces workload.",
  education: [
    {
      school: "Isparta University of Applied Sciences (ISUBÜ)",
      degree: "B.Sc. Computer Engineering - GPA: 2.73",
      start: "2023",
      end: "2027",
    },
  ],
  languages: ["English (B2)", "Turkish (Native)"],
  interests: [
    "AI-powered systems",
    "Computer vision",
    "Network security / intrusion detection",
    "Backend architecture",
  ],
  activities: [
    {
      organization: "Cyber Security & AI Society",
      role: "Board Member — built an AI photo booth app for the society's booth week",
    },
    {
      organization: "Engineering Thinking Society",
      role: "Member",
    },
    {
      organization: "Paguk",
      role: "Member",
    },
  ],
  work: [
    {
      company: "KongreHub — Academic Congress Platform",
      link: "https://www.cocukhemsireligi2027.com/tr",
      badges: ["Freelance", "Team of 4", "Live"],
      title: "Full-Stack Developer",
      start: "Sep 2026",
      end: null,
      description:
        "End-to-end platform managing registration, accommodation, abstract submission and payments for a national medical congress. Authored 60% of frontend and 44% of backend commits.",
      highlights: [
        "Next.js + Django REST Framework architecture with PostgreSQL, Redis/Celery and S3-compatible storage",
        "Participant registration with room-type based dynamic pricing; Garanti BBVA virtual POS (3D Secure) payment flow and legal agreement pages",
        "Abstract submission, scientific committee review panel, sponsorship pages and admin dashboard",
        "GitHub Actions → GHCR → Azure VM CI/CD pipeline behind a Caddy reverse proxy; PDF/Excel reporting",
      ],
    },
    {
      company: "EmlakVitrin — Real Estate Listing Platform",
      badges: ["Freelance"],
      title: "Full-Stack Developer",
      start: "Aug 2026",
      end: "Sep 2026",
      description:
        "Listing, advanced search and moderation platform for real estate agencies and individual users. Designed, built and deployed both backend and frontend on my own.",
      highlights: [
        "NestJS + Prisma + PostgreSQL REST API; JWT with refresh tokens, permission-based admin panel, rate limiting",
        "Advanced listing filters (room layout, facade, etc.), map-based search with Leaflet, favorites and nearby listings",
        "Real-time notifications with Socket.io; photo, video and document uploads via S3 presigned URLs",
        "Agent onboarding/verification and listing moderation flows; Next.js + React Query + Zustand UI, deployed on Vercel + Azure",
      ],
    },
    {
      company: "Arjeta",
      badges: ["Internship"],
      title: "Software Engineering Intern (Go)",
      start: "Jul 1, 2026",
      end: "Jul 30, 2026",
      description:
        "25-working-day internship building networking tools, database auditing and machine learning projects with Go and Vue 3.",
      highlights: [
        "Subnet Workbench: web tool for subnet calculation, port scanning, packet capture and live intrusion detection; implemented SMTP, WHOIS and DNS from scratch on net/bufio without protocol libraries",
        "Multilingual (TR/EN) domain classifier: 64 categories with XLM-RoBERTa, phishing detection, active learning and label cleaning",
        "DNS Checker: record lookup and DNS propagation checks across multiple resolvers",
        "PostgreSQL SQL Runner with audit log dashboard (JWT, whitelist/blacklist checks) and a layered apartment management system",
      ],
    },
    {
      company: "TEKNOFEST 2026 — Çelikkubbe Air Defense Systems",
      badges: ["Team", "Defense"],
      title: "Software Team (Python, YOLOv8, OpenCV)",
      start: "Mar 2026",
      end: "Apr 2026",
      description:
        "Software for an air-defense system that detects targets by camera and tells friend from foe.",
      highlights: [
        "Built the simulation and performance-logging module for the YOLOv8 + OpenCV detection pipeline, making its output measurable",
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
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
      category: "Data",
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
        "LLM integration",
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
      category: "Networking & Security",
      items: [
        "TCP/IP & subnetting",
        "gopacket / Npcap",
        "Intrusion detection (IDS)",
        "DNS / WHOIS / SMTP",
        "SSH",
      ],
    },
  ],
  projects: [
    {
      title: "Gözcü — Aerial Target Detection",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/Gozcu/main/docs/gorseller/egitim_egrileri_v1_v2.png",
      outcome: "v1 → v2: mAP50 0.775 → 0.913 · recall 0.685 → 0.857",
      techStack: [
        "Python",
        "YOLO11",
        "PyTorch",
        "Grounding DINO",
        "OpenCV",
        "Google Colab (L4)",
      ],
      description:
        "Detects aircraft, helicopters, UAVs and missiles from a phone camera. Error analysis of v1 showed the weak link was data (only 366 missile samples), so I rebuilt v2 around an 88,000+ image pool: pHash/dHash near-duplicate removal, Grounding DINO box proposals, two-stage visual review and equal boxes per class. YOLO11l at 960 px.",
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
      outcome: "Raw footage to beat-synced 4K video; every render graded A–F",
      techStack: [
        "Python",
        "Electron",
        "FFmpeg",
        "Claude Vision",
        "Remotion",
        "DaVinci Resolve",
      ],
      description:
        "Desktop app that turns raw clips, photos and music into color-graded promo videos cut to the beat. Scenes are scored and picked with Claude Vision, every render passes a 3-layer quality review, and edits are requested by chat.",
      slug: "ai-video-editor",
      link: {
        label: "github.com/HakaniOzdogan/AI-Video-Editor",
        href: "https://github.com/HakaniOzdogan/AI-Video-Editor",
      },
    },
    {
      title: "AI Interview Prep Platform",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/AI-Interview-Coach/main/docs/images/03-rapor-ozet.png",
      outcome: "AI runs fully local; no interview data leaves the machine",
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
        "Realistic on-camera interview practice: eye contact, posture and speaking pace are measured in real time, answers are transcribed (Turkish included) and a local LLM backs every piece of feedback with evidence.",
      slug: "ai-interview-coach",
      link: {
        label: "github.com/HakaniOzdogan/AI-Interview-Coach",
        href: "https://github.com/HakaniOzdogan/AI-Interview-Coach",
      },
    },
    {
      title: "AI-Powered HR Automation",
      featured: true,
      image:
        "https://raw.githubusercontent.com/HakaniOzdogan/AI-Recruitment-Platform/main/docs/images/02-ilan-eslesme.png",
      outcome: "0–100 CV match score with reasons; a human has the final say",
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
        "The whole hiring flow from job posting to offer in one panel: automatic CV parsing, candidate–job matching, AI-assisted interviews and structured scorecards. Role-based access and a KVKK audit trail.",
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
      outcome: "SMTP, WHOIS, DNS and port scanning built without libraries",
      techStack: ["Go", "Vue 3", "TypeScript", "gopacket", "Npcap", "SSH"],
      description:
        "Network toolkit combining subnet calculation, port/network scanning, Wireshark-like packet capture, an SMTP receiver and a live IDS monitor in one UI. Protocols hand-written on net/bufio only.",
      slug: "subnet-workbench",
      link: {
        label: "github.com/HakaniOzdogan/Go_Ip_Planner",
        href: "https://github.com/HakaniOzdogan/Go_Ip_Planner",
      },
    },
    {
      title: "LLM-as-a-Judge Model Benchmark",
      featured: true,
      outcome: "6 models · 2,400 judged answers · $0.59 total cost",
      techStack: ["Python", "OpenRouter", "pandas", "Statistics"],
      description:
        "6 Qwen and Mistral models × 100 Turkish questions × 4 temperature/top_p settings, scored by an out-of-family judge. Findings: price tier drives accuracy far more than model family (13.1 vs 3.2 pts); the recommended model ties the best statistically at 1.5–6× lower cost.",
      slug: "llm-judge",
      link: {
        label: "github.com/HakaniOzdogan/LLM-Judge-Odev",
        href: "https://github.com/HakaniOzdogan/LLM-Judge-Odev",
      },
      demo: "https://hakaniozdogan.github.io/LLM-Judge-Odev/rapor/model_karnesi.html",
    },
    {
      title: "Go IDS — Intrusion Detection System",
      techStack: ["Go", "Vue", "Prometheus", "Npcap"],
      description:
        "Network (NIDS) and host (HIDS) based intrusion detection: signature + anomaly detection, correlation/scoring engine, alerting layer and a live monitoring dashboard.",
      slug: "go-ids",
      link: {
        label: "github.com/HakaniOzdogan/IDS---Intrusion-Detection-System--",
        href: "https://github.com/HakaniOzdogan/IDS---Intrusion-Detection-System--",
      },
    },
    {
      title: "Multilingual Domain Classifier",
      techStack: ["Python", "XLM-RoBERTa", "PyTorch", "scikit-learn"],
      description:
        "Model classifying web domains into 64 categories from TR/EN content, with phishing detection, active learning and automated label cleaning.",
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
        "Invitation text generation and order management for print shops: a fully local LLM (Ollama + Qwen 2.5) streams text over SSE, orders go through customer approval, and PDFs are produced by a BullMQ queue.",
      slug: "davetiye-ai",
      link: {
        label: "github.com/HakaniOzdogan/Ai_Davetiye_Sistemi",
        href: "https://github.com/HakaniOzdogan/Ai_Davetiye_Sistemi",
      },
    },
    {
      title: "Residential Site Assistant",
      techStack: ["FastAPI", "Claude API", "Twilio", "PostgreSQL", "Docker"],
      description:
        "Residents' WhatsApp messages are classified by Claude (maintenance / dues / complaint) and answered automatically; includes a manager dashboard and bulk announcements.",
      slug: "site-asistan",
      link: {
        label: "github.com/HakaniOzdogan/Site_Asistan",
        href: "https://github.com/HakaniOzdogan/Site_Asistan",
      },
    },
    {
      title: "Istanbul Route Optimization",
      techStack: ["Python", "Streamlit", "Google Maps API", "Folium"],
      description:
        "Shortest tour across 15 landmarks of Istanbul's Historic Peninsula using Ant Colony Optimization (ACO); interactive map and convergence charts.",
      slug: "istanbul-rota",
      link: {
        label: "github.com/HakaniOzdogan/Istanbul_Tur",
        href: "https://github.com/HakaniOzdogan/Istanbul_Tur",
      },
    },
    {
      title: "Accessories E-Commerce Site",
      techStack: ["ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      description:
        "B2C e-commerce app with admin panel, cart, favorites, coupon system, order management and Google OAuth sign-in.",
      slug: "aksesuar-eticaret",
      link: {
        label: "github.com/HakaniOzdogan/AksesuarSatisSitesi",
        href: "https://github.com/HakaniOzdogan/AksesuarSatisSitesi",
      },
    },
    {
      title: "Movie & Series Tracker",
      techStack: [".NET MAUI", "C#", "REST API", "SQL Server"],
      description:
        "Movie and TV tracker with user/admin panels: search and filtering, reviews and ratings, season/episode progress and watch history.",
      slug: "film-dizi-takip",
      link: {
        label: "github.com/HakaniOzdogan/FilmDiziTakip",
        href: "https://github.com/HakaniOzdogan/FilmDiziTakip",
      },
    },
    {
      title: "Internship Logbook Skill",
      techStack: ["Python", "Claude Code", "PowerShell"],
      description:
        "Claude Code skill that reads the day's conversation history and git log and produces an internship logbook as a Word document with rendered code-card images.",
      slug: "staj-defteri",
      link: {
        label: "github.com/HakaniOzdogan/staj-defteri-skill",
        href: "https://github.com/HakaniOzdogan/staj-defteri-skill",
      },
    },
    {
      title: "AI Photo Booth",
      techStack: ["Python", "Streamlit", "OpenCV", "ONNX Runtime"],
      description:
        "AI photo booth for the society's booth week: turns a captured photo into anime style with AnimeGANv2 (ONNX) inside a branded frame, downloadable via QR code.",
      slug: "ai-fotograf-kabini",
      link: {
        label: "github.com/HakaniOzdogan/Klup_ai_gorunum",
        href: "https://github.com/HakaniOzdogan/Klup_ai_gorunum",
      },
    },
  ],
};
