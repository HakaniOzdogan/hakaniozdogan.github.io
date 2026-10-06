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
      role: "Board Member — built a real-time AI camera filter app for the society's booth week",
    },
    {
      organization: "Teknofest - Çelikkubbe",
      role: "Software Team — simulation and performance logging module for the YOLOv8 + OpenCV detection pipeline",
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
      badges: ["Freelance", "Team of 4"],
      title: "Full-Stack Developer",
      start: "Sep 2026",
      end: null,
      description:
        "End-to-end platform managing registration, accommodation, abstract submission and payments for a national medical congress. Authored 60% of frontend and 44% of backend commits.",
      highlights: [
        "Next.js + Django REST Framework architecture with PostgreSQL, Redis/Celery and S3-compatible storage",
        "Participant registration with room-type based dynamic pricing; iyzico payment flow and legal agreement pages",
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
      techStack: [
        "Python",
        "YOLO11",
        "PyTorch",
        "Grounding DINO",
        "OpenCV",
        "Google Colab (L4)",
      ],
      description:
        "Detects aircraft, helicopters, UAVs and missiles from a phone camera. v1 (YOLO11n): mAP50 0.775. v2: 88,000+ image pool from DVIDS, Wikimedia Commons, Roboflow and Kaggle; near-duplicate removal with pHash/dHash, Grounding DINO box proposals, two-stage visual review and a dataset balanced to equal box counts per class. YOLO11l at 960 px is training on Colab Pro L4.",
      privateSource: true,
    },
    {
      title: "Subnet Workbench",
      techStack: ["Go", "Vue 3", "TypeScript", "gopacket", "Npcap", "SSH"],
      description:
        "Network toolkit combining subnet calculation, port/network scanning, Wireshark-like packet capture, an SMTP receiver and a live IDS monitor in one UI. Protocols written without third-party libraries.",
      demo: "https://frontend-theta-five-15.vercel.app",
      privateSource: true,
    },
    {
      title: "Go IDS — Intrusion Detection System",
      techStack: ["Go", "Vue", "Prometheus", "Npcap"],
      description:
        "Network (NIDS) and host (HIDS) based intrusion detection: signature + anomaly detection, correlation/scoring engine, alerting layer and a live monitoring dashboard.",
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
        "AI assistant that turns raw footage, photos and music into beat-synced, color-graded videos with motion graphics; includes a 3-layer automated quality review.",
      link: {
        label: "github.com/HakaniOzdogan/AI-Video-Editor",
        href: "https://github.com/HakaniOzdogan/AI-Video-Editor",
      },
    },
    {
      title: "AI Interview Prep Platform",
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
        "Realistic interview simulation with webcam and screen recording; speech transcription, face/pose analysis (eye contact, stress signals) and coaching reports from a local LLM.",
      link: {
        label: "github.com/HakaniOzdogan/AI-Interview-Coach",
        href: "https://github.com/HakaniOzdogan/AI-Interview-Coach",
      },
    },
    {
      title: "AI-Powered HR Automation",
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
        "Full-stack HR automation unifying auth/RBAC, ATS, CV parsing, candidate matching, interviews, scorecards and AI evaluation (v1.0.0).",
      link: {
        label: "github.com/HakaniOzdogan/AI-Recruitment-Platform",
        href: "https://github.com/HakaniOzdogan/AI-Recruitment-Platform",
      },
    },
    {
      title: "Multilingual Domain Classifier",
      techStack: ["Python", "XLM-RoBERTa", "PyTorch", "scikit-learn"],
      description:
        "Model classifying web domains into 64 categories from TR/EN content, with phishing detection, active learning and automated label cleaning.",
      privateSource: true,
    },
    {
      title: "Residential Site Assistant",
      techStack: ["FastAPI", "Claude API", "Twilio", "PostgreSQL", "Docker"],
      description:
        "Residents' WhatsApp messages are classified by Claude (maintenance / dues / complaint) and answered automatically; includes a manager dashboard and bulk announcements.",
      link: {
        label: "github.com/HakaniOzdogan/Site_Asistan",
        href: "https://github.com/HakaniOzdogan/Site_Asistan",
      },
    },
    {
      title: "Accessories E-Commerce Site",
      techStack: ["ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      description:
        "B2C e-commerce app with admin panel, cart, favorites, coupon system, order management and Google OAuth sign-in.",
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
      link: {
        label: "github.com/HakaniOzdogan/FilmDiziTakip",
        href: "https://github.com/HakaniOzdogan/FilmDiziTakip",
      },
    },
    {
      title: "Istanbul Route Optimization",
      techStack: ["Python", "Streamlit", "Google Maps API", "Folium"],
      description:
        "Shortest tour across 15 landmarks of Istanbul's Historic Peninsula using Ant Colony Optimization (ACO); interactive map and convergence charts.",
      link: {
        label: "github.com/HakaniOzdogan/Istanbul_Tur",
        href: "https://github.com/HakaniOzdogan/Istanbul_Tur",
      },
    },
    {
      title: "Internship Logbook Skill",
      techStack: ["Python", "Claude Code", "PowerShell"],
      description:
        "Claude Code skill that reads the day's conversation history and git log and produces an internship logbook as a Word document with rendered code-card images.",
      privateSource: true,
    },
    {
      title: "AI Camera Filter",
      techStack: ["Python", "Streamlit", "OpenCV", "ONNX Runtime"],
      description:
        "Real-time app for the society's booth week that turns camera footage into an animated style inside a branded frame.",
      privateSource: true,
    },
  ],
};
