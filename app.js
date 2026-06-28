/* Russian with Elena — beginner basics
 * Data + colourful card rendering + browser text-to-speech (Web Speech API).
 * Everything is client-side; no build step, no dependencies.
 */

// ---------- Lesson data ----------
// ru  = Russian (Cyrillic)
// rom = romanised pronunciation (so beginners can read it)
// en  = English meaning

// The 33 letters of the Russian (Cyrillic) alphabet, in order.
// ru  = upper + lower case pair (shown big)
// rom = the letter's NAME, romanised (this is what the audio says)
// en  = the SOUND it makes, with an English example
// say = what text-to-speech should pronounce (the letter name)
const ALPHABET = [
  { ru: "А а", rom: "ah",            en: "a — like in 'car'",            say: "а" },
  { ru: "Б б", rom: "beh",           en: "b — like in 'bat'",            say: "б" },
  { ru: "В в", rom: "veh",           en: "v — like in 'van'",            say: "в" },
  { ru: "Г г", rom: "geh",           en: "g — like in 'go'",             say: "г" },
  { ru: "Д д", rom: "deh",           en: "d — like in 'dog'",            say: "д" },
  { ru: "Е е", rom: "yeh",           en: "ye — like in 'yes'",           say: "е" },
  { ru: "Ё ё", rom: "yo",            en: "yo — like in 'your'",          say: "ё" },
  { ru: "Ж ж", rom: "zheh",          en: "zh — like 's' in 'measure'",   say: "ж" },
  { ru: "З з", rom: "zeh",           en: "z — like in 'zoo'",            say: "з" },
  { ru: "И и", rom: "ee",            en: "ee — like in 'see'",           say: "и" },
  { ru: "Й й", rom: "ee KRAT-ka-ye", en: "y — like in 'boy'",            say: "й" },
  { ru: "К к", rom: "kah",           en: "k — like in 'kit'",            say: "к" },
  { ru: "Л л", rom: "el",            en: "l — like in 'lamp'",           say: "л" },
  { ru: "М м", rom: "em",            en: "m — like in 'map'",            say: "м" },
  { ru: "Н н", rom: "en",            en: "n — like in 'note'",           say: "н" },
  { ru: "О о", rom: "oh",            en: "o — like in 'more'",           say: "о" },
  { ru: "П п", rom: "peh",           en: "p — like in 'pet'",            say: "п" },
  { ru: "Р р", rom: "er",            en: "r — rolled, like Spanish 'r'", say: "р" },
  { ru: "С с", rom: "es",            en: "s — like in 'sun'",            say: "с" },
  { ru: "Т т", rom: "teh",           en: "t — like in 'top'",            say: "т" },
  { ru: "У у", rom: "oo",            en: "oo — like in 'boot'",          say: "у" },
  { ru: "Ф ф", rom: "ef",            en: "f — like in 'fish'",           say: "ф" },
  { ru: "Х х", rom: "khah",          en: "kh — like 'ch' in 'loch'",     say: "х" },
  { ru: "Ц ц", rom: "tseh",          en: "ts — like in 'cats'",          say: "ц" },
  { ru: "Ч ч", rom: "cheh",          en: "ch — like in 'chip'",          say: "ч" },
  { ru: "Ш ш", rom: "shah",          en: "sh — like in 'shop'",          say: "ш" },
  { ru: "Щ щ", rom: "shchah",        en: "shch — soft 'sh', 'fresh sheep'", say: "щ" },
  { ru: "Ъ ъ", rom: "tvyor-dy znak", en: "hard sign — no sound of its own", say: "твёрдый знак" },
  { ru: "Ы ы", rom: "y",             en: "y — hard 'i', like in 'ill'",  say: "ы" },
  { ru: "Ь ь", rom: "myah-ky znak",  en: "soft sign — softens the letter before", say: "мягкий знак" },
  { ru: "Э э", rom: "eh",            en: "e — like in 'end'",            say: "э" },
  { ru: "Ю ю", rom: "yoo",           en: "yu — like in 'use'",           say: "ю" },
  { ru: "Я я", rom: "yah",           en: "ya — like in 'yard'",          say: "я" },
];

const DAYS = [
  { ru: "понедельник", rom: "pa-nya-DYEL-nik", en: "Monday" },
  { ru: "вторник",     rom: "VTOR-nik",        en: "Tuesday" },
  { ru: "среда",       rom: "srye-DA",         en: "Wednesday" },
  { ru: "четверг",     rom: "chet-VYERK",      en: "Thursday" },
  { ru: "пятница",     rom: "PYAT-nit-sa",     en: "Friday" },
  { ru: "суббота",     rom: "su-BO-ta",        en: "Saturday" },
  { ru: "воскресенье", rom: "vas-kre-SYEN-ye", en: "Sunday" },
];

const MONTHS = [
  { ru: "январь",   rom: "yan-VAR",   en: "January",   emoji: "❄️" },
  { ru: "февраль",  rom: "fev-RAL",   en: "February",  emoji: "⛄" },
  { ru: "март",     rom: "mart",      en: "March",     emoji: "🌱" },
  { ru: "апрель",   rom: "ap-RYEL",   en: "April",     emoji: "🌷" },
  { ru: "май",      rom: "migh",      en: "May",       emoji: "🌸" },
  { ru: "июнь",     rom: "ee-YUN",    en: "June",      emoji: "☀️" },
  { ru: "июль",     rom: "ee-YUL",    en: "July",      emoji: "🏖️" },
  { ru: "август",   rom: "AV-gust",   en: "August",    emoji: "🌻" },
  { ru: "сентябрь", rom: "sen-TYABR", en: "September", emoji: "🍂" },
  { ru: "октябрь",  rom: "ak-TYABR",  en: "October",   emoji: "🎃" },
  { ru: "ноябрь",   rom: "na-YABR",   en: "November",  emoji: "🌧️" },
  { ru: "декабрь",  rom: "dye-KABR",  en: "December",  emoji: "🎄" },
];

// Very short, high-value everyday phrases (greetings + essentials).
const PHRASES = [
  { ru: "Привет!",        rom: "pree-VYET",           en: "Hi! (informal)",          emoji: "👋" },
  { ru: "Здравствуйте!",  rom: "ZDRAST-vooy-tye",     en: "Hello (formal)",          emoji: "🤝" },
  { ru: "Спасибо!",       rom: "spa-SEE-ba",          en: "Thank you!",              emoji: "🙏" },
  { ru: "Пожалуйста",     rom: "pa-ZHAL-sta",         en: "Please / You're welcome", emoji: "🤲" },
  { ru: "Да",             rom: "da",                  en: "Yes",                     emoji: "✅" },
  { ru: "Нет",            rom: "nyet",                en: "No",                      emoji: "🚫" },
  { ru: "Извините",       rom: "eez-vee-NEE-tye",     en: "Excuse me / Sorry",       emoji: "🙇" },
  { ru: "Как дела?",      rom: "kak dee-LA",          en: "How are you?",            emoji: "🙂" },
  { ru: "Хорошо",         rom: "kha-ra-SHO",          en: "Good / Okay",             emoji: "👍" },
  { ru: "Доброе утро",    rom: "DOB-ra-ye OO-tra",    en: "Good morning",            emoji: "🌅" },
  { ru: "Добрый вечер",   rom: "DOB-ry VYE-cher",     en: "Good evening",            emoji: "🌆" },
  { ru: "Спокойной ночи", rom: "spa-KOY-nuy NO-chee", en: "Good night",              emoji: "🌙" },
  { ru: "До свидания",    rom: "da-svee-DA-nya",      en: "Goodbye",                 emoji: "👋" },
  { ru: "Меня зовут…",    rom: "me-NYA za-VOOT",      en: "My name is…",             emoji: "🪪" },
  { ru: "Я не понимаю",   rom: "ya nye pa-nee-MA-yu", en: "I don't understand",      emoji: "🤷" },
  { ru: "Я тебя люблю",   rom: "ya tee-BYA lyub-LYU", en: "I love you",              emoji: "❤️" },
];

const NUMBERS_BASIC = [
  { n: 0,  ru: "ноль",         rom: "nol" },
  { n: 1,  ru: "один",         rom: "a-DEEN" },
  { n: 2,  ru: "два",          rom: "dva" },
  { n: 3,  ru: "три",          rom: "tree" },
  { n: 4,  ru: "четыре",       rom: "che-TY-rye" },
  { n: 5,  ru: "пять",         rom: "pyat" },
  { n: 6,  ru: "шесть",        rom: "shest" },
  { n: 7,  ru: "семь",         rom: "syem" },
  { n: 8,  ru: "восемь",       rom: "VO-syem" },
  { n: 9,  ru: "девять",       rom: "DYE-vyat" },
  { n: 10, ru: "десять",       rom: "DYE-syat" },
  { n: 11, ru: "одиннадцать",  rom: "a-DEE-nat-sat" },
  { n: 12, ru: "двенадцать",   rom: "dve-NAT-sat" },
  { n: 13, ru: "тринадцать",   rom: "tree-NAT-sat" },
  { n: 14, ru: "четырнадцать", rom: "che-TYR-nat-sat" },
  { n: 15, ru: "пятнадцать",   rom: "pyat-NAT-sat" },
  { n: 16, ru: "шестнадцать",  rom: "shest-NAT-sat" },
  { n: 17, ru: "семнадцать",   rom: "syem-NAT-sat" },
  { n: 18, ru: "восемнадцать", rom: "va-syem-NAT-sat" },
  { n: 19, ru: "девятнадцать", rom: "dye-vyat-NAT-sat" },
  { n: 20, ru: "двадцать",     rom: "DVAT-sat" },
];

// 20 of the most common everyday verbs, in dictionary (infinitive) form.
const VERBS = [
  { ru: "быть",     rom: "byt",        en: "to be",            emoji: "🧍" },
  { ru: "говорить", rom: "ga-va-REET", en: "to speak / say",   emoji: "🗣️" },
  { ru: "знать",    rom: "znat",       en: "to know",          emoji: "💡" },
  { ru: "думать",   rom: "DOO-mat",    en: "to think",         emoji: "🤔" },
  { ru: "хотеть",   rom: "kha-TYET",   en: "to want",          emoji: "🙋" },
  { ru: "мочь",     rom: "moch",       en: "to be able / can", emoji: "💪" },
  { ru: "идти",     rom: "eed-TEE",    en: "to go (on foot)",  emoji: "🚶" },
  { ru: "делать",   rom: "DYE-lat",    en: "to do / make",     emoji: "🛠️" },
  { ru: "видеть",   rom: "VEE-dyet",   en: "to see",           emoji: "👀" },
  { ru: "любить",   rom: "lyu-BEET",   en: "to love / like",   emoji: "❤️" },
  { ru: "жить",     rom: "zhit",       en: "to live",          emoji: "🏠" },
  { ru: "есть",     rom: "yest",       en: "to eat",           emoji: "🍽️" },
  { ru: "пить",     rom: "peet",       en: "to drink",         emoji: "🥤" },
  { ru: "читать",   rom: "chee-TAT",   en: "to read",          emoji: "📖" },
  { ru: "писать",   rom: "pee-SAT",    en: "to write",         emoji: "✍️" },
  { ru: "работать", rom: "ra-BO-tat",  en: "to work",          emoji: "💼" },
  { ru: "понимать", rom: "pa-nee-MAT", en: "to understand",    emoji: "🧠" },
  { ru: "давать",   rom: "da-VAT",     en: "to give",          emoji: "🤲" },
  { ru: "спать",    rom: "spat",       en: "to sleep",         emoji: "😴" },
  { ru: "слушать",  rom: "SLOO-shat",  en: "to listen",        emoji: "👂" },
];

// Parts / times of the day.
const TIMES = [
  { ru: "утро",    rom: "OO-tra",    en: "morning",         emoji: "🌅" },
  { ru: "день",    rom: "dyen",      en: "day / afternoon", emoji: "☀️" },
  { ru: "вечер",   rom: "VYE-cher",  en: "evening",         emoji: "🌆" },
  { ru: "ночь",    rom: "noch",      en: "night",           emoji: "🌙" },
  { ru: "полдень", rom: "POL-dyen",  en: "noon / midday",   emoji: "🕛" },
  { ru: "полночь", rom: "POL-noch",  en: "midnight",        emoji: "🌌" },
  { ru: "рассвет", rom: "ras-SVYET", en: "dawn / sunrise",  emoji: "🌄" },
  { ru: "закат",   rom: "za-KAT",    en: "sunset",          emoji: "🌇" },
];

const NUMBERS_BIG = [
  { n: 30,   ru: "тридцать",   rom: "TREE-tsat" },
  { n: 40,   ru: "сорок",      rom: "SO-rak" },
  { n: 50,   ru: "пятьдесят",  rom: "pyat-dye-SYAT" },
  { n: 60,   ru: "шестьдесят", rom: "shest-dye-SYAT" },
  { n: 70,   ru: "семьдесят",  rom: "SYEM-dye-syat" },
  { n: 80,   ru: "восемьдесят",rom: "VO-syem-dye-syat" },
  { n: 90,   ru: "девяносто",  rom: "dye-vya-NO-sta" },
  { n: 100,  ru: "сто",        rom: "sto" },
  { n: 1000, ru: "тысяча",     rom: "TY-sya-cha" },
];

// ---------- Speech (Web Speech API) ----------
const synth = window.speechSynthesis;
let russianVoice = null;

function pickRussianVoice() {
  if (!synth) return;
  const voices = synth.getVoices();
  // Prefer an explicit ru / ru-RU voice.
  russianVoice =
    voices.find((v) => /^ru(-|_|$)/i.test(v.lang)) ||
    voices.find((v) => /russ/i.test(v.name)) ||
    null;

  const warn = document.getElementById("voice-warning");
  if (warn) warn.hidden = !!russianVoice || voices.length === 0;
}

if (synth) {
  pickRussianVoice();
  // Voices often load asynchronously.
  synth.addEventListener("voiceschanged", pickRussianVoice);
}

function speak(text, cardEl) {
  if (!synth) return;
  synth.cancel(); // stop anything already playing
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ru-RU";
  if (russianVoice) u.voice = russianVoice;
  u.rate = 0.85; // a touch slower for beginners
  u.pitch = 1;

  if (cardEl) {
    cardEl.classList.add("is-speaking");
    const clear = () => cardEl.classList.remove("is-speaking");
    u.addEventListener("end", clear);
    u.addEventListener("error", clear);
  }
  synth.speak(u);
}

// ---------- Rendering ----------
function makeCard({ ru, rom, en, badge, say, emoji }, idx) {
  const btn = document.createElement("button");
  btn.className = `card c${idx % 9}${emoji ? " has-emoji" : ""}`;
  btn.type = "button";
  btn.setAttribute("aria-label", `${en ? en + ", " : ""}${ru}, pronounced ${rom}. Tap to hear.`);

  btn.innerHTML = `
    <span class="card-gloss" aria-hidden="true"></span>
    ${badge !== undefined ? `<span class="card-badge">${badge}</span>` : ""}
    <span class="card-speaker" aria-hidden="true">🔊</span>
    ${emoji ? `<span class="card-emoji" aria-hidden="true">${emoji}</span>` : ""}
    <p class="card-cyrillic">${ru}</p>
    <p class="card-roman">${rom}</p>
    ${en ? `<p class="card-english">${en}</p>` : ""}
  `;

  btn.addEventListener("click", () => speak(say || ru, btn));
  return btn;
}

function fillGrid(id, items, withBadge) {
  const grid = document.getElementById(id);
  if (!grid) return;
  items.forEach((item, i) => {
    const data = withBadge ? { ...item, badge: item.n } : item;
    grid.appendChild(makeCard(data, i));
  });
}

fillGrid("grid-alphabet", ALPHABET, false);
fillGrid("grid-phrases", PHRASES, false);
fillGrid("grid-days", DAYS, false);
fillGrid("grid-months", MONTHS, false);
fillGrid("grid-verbs", VERBS, false);
fillGrid("grid-times", TIMES, false);
fillGrid("grid-numbers-basic", NUMBERS_BASIC, true);
fillGrid("grid-numbers-big", NUMBERS_BIG, true);

// ---------- Tabs ----------
const tabs = document.querySelectorAll(".tab");
const panels = {
  alphabet: document.getElementById("panel-alphabet"),
  phrases: document.getElementById("panel-phrases"),
  numbers: document.getElementById("panel-numbers"),
  days: document.getElementById("panel-days"),
  months: document.getElementById("panel-months"),
  verbs: document.getElementById("panel-verbs"),
  times: document.getElementById("panel-times"),
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    synth && synth.cancel();

    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });

    Object.entries(panels).forEach(([key, panel]) => {
      const show = key === target;
      panel.classList.toggle("is-active", show);
      panel.hidden = !show;
    });
  });
});
