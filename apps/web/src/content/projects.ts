import type { Localized } from "./types";

export type Project = {
  slug: string;
  title: string;
  summary: Localized<string>;
  tech: string[];
  links?: { live?: string; repo?: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "xosting",
    title: "Xosting.net",
    summary: {
      en: "A hosting and domain platform built as a set of backend microservices. It handles accounts, billing, hosting and domain management, with integrations for ISPmanager 6, RDAP and local payment providers.",
      uz: "Backend mikroservislar to‘plami sifatida qurilgan hosting va domen platformasi. Akkauntlar, billing, hosting va domen boshqaruvi bilan shug‘ullanadi; ISPmanager 6, RDAP va mahalliy to‘lov provayderlari bilan integratsiya qilingan.",
    },
    tech: ["Python", "Django", "FastAPI", "Go", "PostgreSQL", "Redis", "Kubernetes"],
    links: { live: "https://xosting.net" },
    featured: true,
  },
  {
    slug: "uniprism",
    title: "UniPrism",
    summary: {
      en: "A Telegram Mini App and bot for university admissions. Students prepare applications, use AI tools for essays and matching, and talk to mentors over video.",
      uz: "Universitetga qabul uchun Telegram Mini App va bot. Talabalar arizalarini tayyorlaydi, esse va moslik uchun AI vositalaridan foydalanadi, mentorlar bilan video orqali gaplashadi.",
    },
    tech: ["FastAPI", "React", "PostgreSQL", "Google Gemini", "LiveKit"],
    featured: true,
  },
  {
    slug: "anvispanel",
    title: "AnvisPanel",
    summary: {
      en: "A free hosting control panel written in Go and Rust, with a React frontend. It uses cgroups v2 for isolation and speaks the ISPmanager 6 protocol.",
      uz: "Go va Rust da yozilgan bepul hosting boshqaruv paneli, frontendi React. Izolyatsiya uchun cgroups v2 dan foydalanadi va ISPmanager 6 protokolini qo‘llab-quvvatlaydi.",
    },
    tech: ["Go", "Rust", "React", "TypeScript", "cgroups v2"],
    featured: true,
  },
  {
    slug: "fitness-mentor",
    title: "Fitness Mentor",
    summary: {
      en: "A Telegram bot and Mini App for fitness programs: four-week plans, meal plans, protected videos, manual card payments and a full admin panel.",
      uz: "Fitnes dasturlari uchun Telegram bot va Mini App: to‘rt haftalik rejalar, ovqatlanish rejalari, himoyalangan videolar, qo‘lda karta to‘lovlari va to‘liq admin panel.",
    },
    tech: ["aiogram", "FastAPI", "React", "PostgreSQL"],
  },
  {
    slug: "pro-service",
    title: "Pro Service",
    summary: {
      en: "A shop for digital subscriptions inside Telegram — Canva, ChatGPT, Figma and others. Bot and Mini App share one service layer; payments are manual card transfers.",
      uz: "Telegram ichida raqamli obunalar do‘koni — Canva, ChatGPT, Figma va boshqalar. Bot va Mini App bitta servis qatlamidan foydalanadi; to‘lovlar karta orqali qo‘lda qabul qilinadi.",
    },
    tech: ["aiogram", "FastAPI", "React"],
  },
  {
    slug: "vkm-bot",
    title: "VKM Bot",
    summary: {
      en: "A media downloader bot for YouTube, Instagram and TikTok, with song recognition, playlists and admin tools.",
      uz: "YouTube, Instagram va TikTok uchun media yuklab oluvchi bot; qo‘shiqni aniqlash, pleylistlar va admin vositalari bilan.",
    },
    tech: ["aiogram", "PostgreSQL", "Redis", "yt-dlp", "ffmpeg", "ShazamIO", "faster-whisper"],
  },
  {
    slug: "hosfer",
    title: "Hosfer",
    summary: {
      en: "A web hosting and cloud infrastructure platform — Python, PHP, React, MySQL, Linux and Docker.",
      uz: "Veb-hosting va cloud infratuzilma platformasi — Python, PHP, React, MySQL, Linux va Docker.",
    },
    tech: ["Python", "PHP", "React", "MySQL", "Linux", "Docker"],
  },
  {
    slug: "stars-bot",
    title: "Stars Bot",
    summary: {
      en: "A Telegram bot for working with Telegram Stars and the Fragment API.",
      uz: "Telegram Stars va Fragment API bilan ishlash uchun Telegram bot.",
    },
    tech: ["Python", "aiogram", "Fragment API"],
  },
];
