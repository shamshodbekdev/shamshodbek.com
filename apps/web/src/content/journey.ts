import type { Localized } from "./types";

export type JourneyEntry = {
  period: Localized<string>;
  title: Localized<string>;
  description: Localized<string>;
  tags?: string[];
};

export const journeyEntries: JourneyEntry[] = [
  {
    period: { en: "Age 11–12", uz: "11–12 yosh" },
    title: { en: "First lines of code", uz: "Ilk kod satrlari" },
    description: {
      en: "Started with PHP and built my first Telegram bots. I didn't understand much, but I was curious about everything.",
      uz: "PHP bilan boshladim va ilk Telegram botlarimni yasadim. Ko‘p narsani tushunmasdim, lekin hamma narsaga qiziqardim.",
    },
    tags: ["PHP", "Telegram Bot API"],
  },
  {
    period: { en: "Early years", uz: "Ilk yillar" },
    title: { en: "Bots on real servers", uz: "Haqiqiy serverlardagi botlar" },
    description: {
      en: "Learned to put bots on hosting servers and keep them running on my own. Mostly by trying, breaking, and searching for answers.",
      uz: "Botlarni hosting serverlariga joylashtirish va ularni mustaqil ishga tushirishni o‘rgandim. Asosan sinab ko‘rish, buzish va javob izlash orqali.",
    },
    tags: ["Linux", "Hosting", "PHP"],
  },
  {
    period: { en: "Growing up", uz: "O‘sish" },
    title: { en: "From scripts to systems", uz: "Skriptlardan tizimlarga" },
    description: {
      en: "Moved beyond small scripts. Started working with Python, Go, Rust, C and C#, and building backends and tools that other people use.",
      uz: "Kichik skriptlardan tashqariga chiqdim. Python, Go, Rust, C va C# bilan ishlashni, boshqa odamlar foydalanadigan backend va vositalarni qurishni boshladim.",
    },
    tags: ["Python", "Go", "Rust", "C", "C#"],
  },
  {
    period: { en: "Now", uz: "Hozir" },
    title: {
      en: "Backend & infrastructure engineering",
      uz: "Backend va infratuzilma muhandisligi",
    },
    description: {
      en: "Working on hosting infrastructure, control panels, Telegram Mini Apps, and backend services. Still learning, still writing things down.",
      uz: "Hosting infratuzilmasi, boshqaruv panellari, Telegram Mini App'lar va backend xizmatlari ustida ishlayapman. Hali ham o‘rganyapman va yozib boraman.",
    },
    tags: ["Python", "Go", "Django", "FastAPI", "Kubernetes"],
  },
];
