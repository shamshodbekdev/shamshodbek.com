import type { Localized } from "./types";

export type ExperienceArea = {
  title: Localized<string>;
  description: Localized<string>;
  tech: string[];
};

export const experienceAreas: ExperienceArea[] = [
  {
    title: { en: "Backend and APIs", uz: "Backend va API'lar" },
    description: {
      en: "Designing and building services with Python (Django, FastAPI) and Go: event-driven flows, billing integrations, authentication, and APIs that stay predictable under load.",
      uz: "Python (Django, FastAPI) va Go bilan xizmatlarni loyihalash va qurish: event-driven oqimlar, billing integratsiyalari, autentifikatsiya va yuklama ostida barqaror ishlaydigan API'lar.",
    },
    tech: ["Python", "Django", "FastAPI", "Go", "PostgreSQL", "Redis"],
  },
  {
    title: { en: "Hosting and infrastructure", uz: "Hosting va infratuzilma" },
    description: {
      en: "Working close to the server: ISPmanager 6 integrations, control panels, Linux services, Docker, Kubernetes, systemd and OpenLiteSpeed.",
      uz: "Serverga yaqin ishlash: ISPmanager 6 integratsiyalari, boshqaruv panellari, Linux xizmatlari, Docker, Kubernetes, systemd va OpenLiteSpeed.",
    },
    tech: ["Linux", "Docker", "Kubernetes", "ISPmanager 6", "OpenLiteSpeed"],
  },
  {
    title: { en: "Telegram platforms", uz: "Telegram platformalari" },
    description: {
      en: "Building bots and Mini Apps that people actually use — payments, media tools, admin panels, and shared service layers between the bot and the web app.",
      uz: "Odamlar haqiqatan foydalanadigan bot va Mini App'larni qurish — to‘lovlar, media vositalari, admin panellar va bot bilan veb ilova o‘rtasidagi umumiy servis qatlamlari.",
    },
    tech: ["aiogram", "Telegram Mini Apps", "React", "FastAPI"],
  },
  {
    title: { en: "AI and media", uz: "AI va media" },
    description: {
      en: "Practical AI and media features: Gemini-based tools, LiveKit video, speech recognition, media downloading and processing.",
      uz: "Amaliy AI va media funksiyalari: Gemini asosidagi vositalar, LiveKit video, nutqni aniqlash, media yuklab olish va qayta ishlash.",
    },
    tech: ["Google Gemini", "LiveKit", "faster-whisper", "yt-dlp", "ffmpeg"],
  },
];
