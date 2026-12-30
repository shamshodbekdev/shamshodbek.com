import type { Article } from "./types";

export const myFirstStep: Article = {
  slug: "my-first-step",
  date: "2026-12-30",
  title: {
    en: "My first step into programming at 11",
    uz: "11 yoshimda dasturlashga ilk qadam",
  },
  excerpt: {
    en: "How a curious kid with a slow computer and a lot of questions ended up writing PHP and building Telegram bots — and what that first step taught me.",
    uz: "Sekin kompyuter va ko‘p savollarga ega qiziquvchan bola qanday qilib PHP yozib, Telegram botlar yasashga kirib kelgani — va bu ilk qadam menga nima o‘rgatgani haqida.",
  },
  tags: {
    en: ["Personal", "Career"],
    uz: ["Shaxsiy", "Kasb"],
  },
  body: {
    en: [
      { type: "paragraph", text: "I don't remember the exact day I wrote my first line of code. I remember the feeling instead: I wanted to understand how things worked. Not just use them — understand them." },
      { type: "paragraph", text: "At home we had an old computer. It was slow, and the internet was not always reliable. But for me it was a window. I spent hours watching videos, reading forums, and trying to repeat what other people were doing." },
      { type: "paragraph", text: "The first language I touched was PHP. I didn't choose it because it was the best or the most modern. I chose it because the tutorials I found were in PHP, and because the first thing I wanted to build was a Telegram bot." },
      { type: "heading", level: 2, text: "The first bot" },
      { type: "paragraph", text: "My first bot did almost nothing. It answered a few commands and sent back text. But I remember the moment it worked — I had built something that existed outside my own computer. Someone else could open Telegram, send a message, and get a reply from code I wrote." },
      { type: "paragraph", text: "That feeling is hard to describe. Before that, code was just lines on a screen. After that, it was a tool that could talk to the world." },
      { type: "heading", level: 2, text: "What I didn't know" },
      { type: "paragraph", text: "Back then I didn't know what a server was. I didn't know what HTTP meant, or why a bot needed a token, or what happens when the process crashes at 3 a.m. I just copied code, ran it, and looked at the errors." },
      { type: "paragraph", text: "Looking back, that was probably the best way to start. I wasn't afraid of not knowing. I was only afraid of stopping." },
      { type: "paragraph", text: "Later, when I started putting bots on hosting servers, I learned things the hard way: what happens when a script runs forever, why logs matter, how to keep a process alive, and why a small mistake in a config file can take down everything." },
      { type: "heading", level: 2, text: "What that first step taught me" },
      { type: "paragraph", text: "The most important lesson wasn't technical. It was that I could learn anything if I was willing to be bad at it for a while. Every bug, every broken bot, every night spent searching for an answer — they all added up." },
      { type: "paragraph", text: "I also learned that starting small is fine. My first bot was tiny. My first website was ugly. But they were mine, and they worked." },
      { type: "paragraph", text: "If you are just starting, don't wait for the perfect moment or the perfect setup. Start with something small. Break it. Fix it. Then build something slightly bigger. That's how it works." },
    ],
    uz: [
      { type: "paragraph", text: "Ilk kod satrimni yozgan aniq kunimni eslay olmayman. O‘rniga o‘sha paytdagi hisni eslayman: narsalar qanday ishlashini tushunishni xohlardim. Shunchaki foydalanish emas — tushunish." },
      { type: "paragraph", text: "Uyda eski kompyuterimiz bor edi. Sekin edi, internet ham har doim barqaror emasdi. Lekin men uchun u dunyoga ochilgan deraza edi. Soatlab videolar ko‘rar, forumlarni o‘qir va boshqalar qilayotgan ishni takrorlashga harakat qilardim." },
      { type: "paragraph", text: "Birinchi ko‘rgan tilim PHP edi. Uni eng yaxshi yoki eng zamonaviy til bo‘lgani uchun tanlamadim. Topgan darsliklarim PHP da edi, va birinchi qurmoqchi bo‘lgan narsam Telegram bot edi." },
      { type: "heading", level: 2, text: "Birinchi bot" },
      { type: "paragraph", text: "Birinchi botim deyarli hech narsa qilmasdi. Bir nechta buyruqqa javob berib, matn qaytarardi. Lekin u ishlagan paytni eslayman — o‘z kompyuterimdan tashqarida mavjud bo‘lgan narsa yaratgandim. Boshqa odam Telegramni ochib, xabar yuborishi va men yozgan koddan javob olishi mumkin edi." },
      { type: "paragraph", text: "Bu hisni ta’riflash qiyin. Undan oldin kod shunchaki ekrandagi satrlar edi. Undan keyin u dunyo bilan gaplasha oladigan vositaga aylandi." },
      { type: "heading", level: 2, text: "Nimani bilmasdim" },
      { type: "paragraph", text: "O‘sha paytda server nima ekanini bilmasdim. HTTP nimani anglatishini, botga nega token kerakligini yoki jarayon tunda uchda yiqilsa nima bo‘lishini bilmasdim. Shunchaki kodni nusxalab, ishga tushirar va xatolarga qarardim." },
      { type: "paragraph", text: "Orqaga qaraganda, bu boshlashning eng yaxshi yo‘li bo‘lgan shekilli. Bilmaslikdan qo‘rqmasdim. Faqat to‘xtab qolishdan qo‘rqardim." },
      { type: "paragraph", text: "Keyinchalik botlarni hosting serverlariga joylashtira boshlaganimda, ko‘p narsani qiyinchilik bilan o‘rgandim: skript cheksiz ishlasa nima bo‘ladi, loglar nega muhim, jarayonni qanday tirik saqlash kerak va konfiguratsiya faylidagi bitta kichik xato qanday qilib hammasini yiqitishi mumkin." },
      { type: "heading", level: 2, text: "Bu ilk qadam menga nima o‘rgatdi" },
      { type: "paragraph", text: "Eng muhim saboq texnik emas edi. Saboq shu ediki, agar bir muddat yomon bo‘lishga tayyor bo‘lsam, har qanday narsani o‘rgana olaman. Har bir xato, har bir buzilgan bot, javob izlab o‘tkazilgan har bir tun — hammasi yig‘ilib bordi." },
      { type: "paragraph", text: "Yana shuni o‘rgandim: kichikdan boshlash mumkin. Birinchi botim kichkina edi. Birinchi saytim xunuk edi. Lekin ular meniki edi va ishlardi." },
      { type: "paragraph", text: "Agar endi boshlayotgan bo‘lsangiz, mukammal payt yoki mukammal sharoitni kutmang. Kichik narsadan boshlang. Buzing. Tuzating. Keyin biroz kattaroq narsa quring. Ish shunday yuradi." },
    ],
  },
};
