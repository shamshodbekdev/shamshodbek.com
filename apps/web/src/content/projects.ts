import type { Localized } from "./types";

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: Localized<string>;
  summary: Localized<string>;
  details: Localized<string[]>;
  highlights: Localized<string[]>;
  tech: string[];
  links?: { live?: string; repo?: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "xosting",
    title: "Xosting.net",
    year: "2024–2026",
    role: { en: "Founder & Backend Engineer", uz: "Asoschi va Backend muhandisi" },
    summary: {
      en: "A hosting and domain platform built as a set of backend microservices. It handles accounts, billing, hosting and domain management, with integrations for ISPmanager 6, RDAP and local payment providers.",
      uz: "Backend mikroservislar to‘plami sifatida qurilgan hosting va domen platformasi. Akkauntlar, billing, hosting va domen boshqaruvi bilan shug‘ullanadi; ISPmanager 6, RDAP va mahalliy to‘lov provayderlari bilan integratsiya qilingan.",
    },
    details: {
      en: [
        "Xosting.net is designed as independent backend services: Go API gateway and notifier, Django auth and billing, FastAPI hosting, domain, and support services. Each service owns its data, and events move through Redis Streams.",
        "The platform integrates ISPmanager 6, RDAP, and five Uzbek payment providers: Click, Payme, Paynet, Uzum Bank, and CHECKOUT.UZ. It is deployed on Kubernetes with HPA, PodDisruptionBudgets, NetworkPolicies, Prometheus metrics, and OpenTelemetry tracing.",
      ],
      uz: [
        "Xosting.net mustaqil backend servislar sifatida loyihalangan: Go API gateway va notifier, Django auth va billing, FastAPI hosting, domen va support servislari. Har bir servis o‘z ma’lumot bazasiga ega, hodisalar Redis Streams orqali uzatiladi.",
        "Platforma ISPmanager 6, RDAP va beshta o‘zbek to‘lov provayderi — Click, Payme, Paynet, Uzum Bank va CHECKOUT.UZ bilan integratsiya qilingan. Kubernetes’da HPA, PodDisruptionBudgets, NetworkPolicies, Prometheus va OpenTelemetry bilan ishga tushiriladi.",
      ],
    },
    highlights: {
      en: [
        "7 microservices with isolated databases and event-driven communication",
        "ISPmanager 6 and RDAP integrations",
        "5 local payment providers",
        "Kubernetes manifests with autoscaling and network policies",
      ],
      uz: [
        "Alohida ma’lumot bazalari va event-driven aloqa bilan 7 ta mikroservis",
        "ISPmanager 6 va RDAP integratsiyalari",
        "5 ta mahalliy to‘lov provayderi",
        "Autoscaling va network policy’lar bilan Kubernetes manifestlari",
      ],
    },
    tech: ["Python", "Django", "FastAPI", "Go", "PostgreSQL", "Redis", "Kubernetes"],
    links: { live: "https://xosting.net" },
    featured: true,
  },
  {
    slug: "uniprism",
    title: "UniPrism",
    year: "2025–2026",
    role: { en: "Software Engineer", uz: "Dasturiy ta’minot muhandisi" },
    summary: {
      en: "A Telegram Mini App and bot for university admissions. Students prepare applications, use AI tools for essays and matching, and talk to mentors over video.",
      uz: "Universitetga qabul uchun Telegram Mini App va bot. Talabalar arizalarini tayyorlaydi, esse va moslik uchun AI vositalaridan foydalanadi, mentorlar bilan video orqali gaplashadi.",
    },
    details: {
      en: [
        "UniPrism combines a FastAPI backend, a React Mini App, and a Telegram bot for students applying to universities abroad.",
        "It includes AI tools powered by Google Gemini (essay audit, program matching, scholarship matcher, mock interview), LiveKit-based video calls, and professor search using OpenAlex data.",
      ],
      uz: [
        "UniPrism chet eldagi universitetlarga hujjat topshiruvchi talabalar uchun FastAPI backend, React Mini App va Telegram botni birlashtiradi.",
        "Tarkibida Google Gemini asosidagi AI vositalari (esse auditi, dastur mosligi, stipendiya matcher, mock interview), LiveKit orqali video qo‘ng‘iroqlar va OpenAlex ma’lumotlari bilan professor qidiruvi mavjud.",
      ],
    },
    highlights: {
      en: [
        "Telegram Mini App + bot sharing one backend",
        "Gemini-powered essay and matching tools",
        "LiveKit video mentorship",
        "OpenAlex integration for professor discovery",
      ],
      uz: [
        "Bitta backenddan foydalanadigan Telegram Mini App va bot",
        "Gemini asosidagi esse va moslik vositalari",
        "LiveKit orqali video mentorlik",
        "Professor qidiruvi uchun OpenAlex integratsiyasi",
      ],
    },
    tech: ["FastAPI", "React", "PostgreSQL", "Google Gemini", "LiveKit", "aiogram"],
    featured: true,
  },
  {
    slug: "anvispanel",
    title: "AnvisPanel",
    year: "2025",
    role: { en: "Systems Engineer", uz: "Tizim muhandisi" },
    summary: {
      en: "A free hosting control panel written in Go and Rust, with a React frontend. It uses cgroups v2 for isolation and speaks the ISPmanager 6 protocol.",
      uz: "Go va Rust da yozilgan bepul hosting boshqaruv paneli, frontendi React. Izolyatsiya uchun cgroups v2 dan foydalanadi va ISPmanager 6 protokolini qo‘llab-quvvatlaydi.",
    },
    details: {
      en: [
        "AnvisPanel consists of a Go control plane (anvisd), a Rust node agent (anvis-agent), and a React + TypeScript frontend.",
        "Isolation is built on cgroups v2 (AnvisGuard). It supports the ISPmanager 6 protocol, scales from a single server to many nodes, and runs in production on xosting.net.",
      ],
      uz: [
        "AnvisPanel Go control plane (anvisd), Rust node agent (anvis-agent) va React + TypeScript frontenddan iborat.",
        "Izolyatsiya cgroups v2 (AnvisGuard) asosida qurilgan. ISPmanager 6 protokolini qo‘llab-quvvatlaydi, bitta serverdan ko‘p node’gacha masshtablanadi va xosting.net’da productionda ishlaydi.",
      ],
    },
    highlights: {
      en: [
        "Go control plane + Rust agent + React frontend",
        "cgroups v2 isolation (AnvisGuard)",
        "ISPmanager 6 protocol compatibility",
        "Runs in production on xosting.net",
      ],
      uz: [
        "Go control plane + Rust agent + React frontend",
        "cgroups v2 izolyatsiyasi (AnvisGuard)",
        "ISPmanager 6 protokoli bilan moslik",
        "xosting.net’da productionda ishlaydi",
      ],
    },
    tech: ["Go", "Rust", "React", "TypeScript", "cgroups v2", "Linux"],
    featured: true,
  },
  {
    slug: "fitness-mentor",
    title: "Fitness Mentor",
    year: "2025",
    role: { en: "Full-stack Developer", uz: "Full-stack dasturchi" },
    summary: {
      en: "A Telegram bot and Mini App for fitness programs: four-week plans, meal plans, protected videos, manual card payments and a full admin panel.",
      uz: "Fitnes dasturlari uchun Telegram bot va Mini App: to‘rt haftalik rejalar, ovqatlanish rejalari, himoyalangan videolar, qo‘lda karta to‘lovlari va to‘liq admin panel.",
    },
    details: {
      en: [
        "Built with aiogram 3, FastAPI, and React 18. Goal-based four-week video programs, meal plans, HMAC-signed protected video URLs with watermarking, manual card payments, and both in-bot and web admin panels.",
      ],
      uz: [
        "aiogram 3, FastAPI va React 18 asosida qurilgan. Maqsadga asoslangan 4 haftalik video dasturlar, ovqatlanish rejalari, HMAC imzolangan himoyalangan video URL’lar va watermark, qo‘lda karta to‘lovlari, bot ichida va veb admin panellar.",
      ],
    },
    highlights: {
      en: ["aiogram 3 + FastAPI + React 18", "HMAC-signed protected videos", "Full admin panel"],
      uz: ["aiogram 3 + FastAPI + React 18", "HMAC imzolangan himoyalangan videolar", "To‘liq admin panel"],
    },
    tech: ["aiogram", "FastAPI", "React", "PostgreSQL", "ffmpeg"],
  },
  {
    slug: "pro-service",
    title: "Pro Service",
    year: "2025",
    role: { en: "Full-stack Developer", uz: "Full-stack dasturchi" },
    summary: {
      en: "A shop for digital subscriptions inside Telegram — Canva, ChatGPT, Figma and others. Bot and Mini App share one service layer; payments are manual card transfers.",
      uz: "Telegram ichida raqamli obunalar do‘koni — Canva, ChatGPT, Figma va boshqalar. Bot va Mini App bitta servis qatlamidan foydalanadi; to‘lovlar karta orqali qo‘lda qabul qilinadi.",
    },
    details: {
      en: [
        "Pro Service sells digital subscriptions (Canva, ChatGPT, Figma and similar) inside Telegram. The bot and Mini App use the same service layer; payments are accepted via card transfer and managed in the admin panel.",
      ],
      uz: [
        "Pro Service Telegram ichida raqamli obunalar (Canva, ChatGPT, Figma va h.k.) sotadi. Bot va Mini App bitta servis qatlamidan foydalanadi; to‘lovlar karta orqali qabul qilinadi va admin panelda boshqariladi.",
      ],
    },
    highlights: {
      en: ["Shared bot + Mini App service layer", "Manual card payment flow", "Admin panel"],
      uz: ["Umumiy bot + Mini App servis qatlami", "Qo‘lda karta to‘lovi oqimi", "Admin panel"],
    },
    tech: ["aiogram", "FastAPI", "React", "PostgreSQL"],
  },
  {
    slug: "vkm-bot",
    title: "VKM Bot",
    year: "2025",
    role: { en: "Backend Developer", uz: "Backend dasturchi" },
    summary: {
      en: "A media downloader bot for YouTube, Instagram and TikTok, with song recognition, playlists and admin tools.",
      uz: "YouTube, Instagram va TikTok uchun media yuklab oluvchi bot; qo‘shiqni aniqlash, pleylistlar va admin vositalari bilan.",
    },
    details: {
      en: [
        "VKM Bot downloads media from YouTube, Instagram, and TikTok using yt-dlp and ffmpeg. It also identifies songs with ShazamIO and faster-whisper, and supports playlists and admin workflows.",
      ],
      uz: [
        "VKM Bot yt-dlp va ffmpeg yordamida YouTube, Instagram va TikTok’dan media yuklab oladi. ShazamIO va faster-whisper bilan qo‘shiqni aniqlaydi, pleylistlar va admin funksiyalarini qo‘llab-quvvatlaydi.",
      ],
    },
    highlights: {
      en: ["yt-dlp + ffmpeg pipeline", "Song recognition via ShazamIO and faster-whisper", "PostgreSQL + Redis"],
      uz: ["yt-dlp + ffmpeg oqimi", "ShazamIO va faster-whisper orqali qo‘shiqni aniqlash", "PostgreSQL + Redis"],
    },
    tech: ["aiogram", "PostgreSQL", "Redis", "yt-dlp", "ffmpeg", "ShazamIO", "faster-whisper"],
  },
  {
    slug: "hosfer",
    title: "Hosfer",
    year: "2024–2025",
    role: { en: "Founder & Engineer", uz: "Asoschi va muhandis" },
    summary: {
      en: "A web hosting and cloud infrastructure platform — Python, PHP, React, MySQL, Linux and Docker.",
      uz: "Veb-hosting va cloud infratuzilma platformasi — Python, PHP, React, MySQL, Linux va Docker.",
    },
    details: {
      en: [
        "Hosfer is a web hosting and cloud infrastructure platform built with Python, PHP, React, MySQL, Linux, and Docker.",
      ],
      uz: [
        "Hosfer Python, PHP, React, MySQL, Linux va Docker yordamida qurilgan veb-hosting va cloud infratuzilma platformasi.",
      ],
    },
    highlights: {
      en: ["Hosting and cloud infrastructure", "Multi-stack platform"],
      uz: ["Hosting va cloud infratuzilma", "Ko‘p stackli platforma"],
    },
    tech: ["Python", "PHP", "React", "MySQL", "Linux", "Docker"],
  },
  {
    slug: "stars-bot",
    title: "Stars Bot",
    year: "2024",
    role: { en: "Developer", uz: "Dasturchi" },
    summary: {
      en: "A Telegram bot for working with Telegram Stars and the Fragment API.",
      uz: "Telegram Stars va Fragment API bilan ishlash uchun Telegram bot.",
    },
    details: {
      en: [
        "A Telegram bot that works with Telegram Stars and the Fragment API.",
      ],
      uz: [
        "Telegram Stars va Fragment API bilan ishlash uchun Telegram bot.",
      ],
    },
    highlights: {
      en: ["Telegram Stars integration", "Fragment API integration"],
      uz: ["Telegram Stars integratsiyasi", "Fragment API integratsiyasi"],
    },
    tech: ["Python", "aiogram", "Fragment API"],
  },
];
