// =====================================================================
// STORIES.JS: builds short stories from the words you have learned
// =====================================================================
// Each sentence pattern says which words it needs. A pattern is only used
// when you have studied those words (answered correctly at least once; the
// green dots don't need to be full), so a story only contains words you know
// (plus a few small glue words like "het", "een" and "uur").
// A story needs at least STORY_MIN different sentence types.
// The Turkish and English translations are written by hand for every word,
// so the Turkish endings (süpermarkete, Annem, saat sekizde...) are correct.

const STORY_MIN = 3;

const storySlots = {
  fruit: [
    { k: "appel", tr: "elma", en: "apple" }, { k: "banaan", tr: "muz", en: "banana" },
    { k: "peer", tr: "armut", en: "pear" }, { k: "sinaasappel", tr: "portakal", en: "orange" },
    { k: "aardbei", tr: "çilek", en: "strawberry" }, { k: "perzik", tr: "şeftali", en: "peach" },
    { k: "kiwi", tr: "kivi", en: "kiwi" }, { k: "mango", tr: "mango", en: "mango" },
    { k: "mandarijn", tr: "mandalina", en: "mandarin" }, { k: "avocado", tr: "avokado", en: "avocado" }
  ],
  vegetable: [
    { k: "tomaat", tr: "domates", en: "tomato" }, { k: "ui", tr: "soğan", en: "onion" },
    { k: "komkommer", tr: "salatalık", en: "cucumber" }, { k: "paprika", tr: "biber", en: "pepper" },
    { k: "aardappel", tr: "patates", en: "potato" }, { k: "aubergine", tr: "patlıcan", en: "aubergine" },
    { k: "courgette", tr: "kabak", en: "courgette" }, { k: "pompoen", tr: "balkabağı", en: "pumpkin" }
  ],
  drink: [
    { k: "water", tr: "su", en: "water" }, { k: "koffie", tr: "kahve", en: "coffee" },
    { k: "thee", tr: "çay", en: "tea" }, { k: "melk", tr: "süt", en: "milk" }
  ],
  food: [
    { k: "brood", tr: "ekmek", en: "bread" }, { k: "kaas", tr: "peynir", en: "cheese" }, { k: "vlees", tr: "et", en: "meat" }
  ],
  animal: [
    { k: "kat", art: "de", tr: "kedi", en: "cat" }, { k: "hond", art: "de", tr: "köpek", en: "dog" },
    { k: "paard", art: "het", tr: "at", en: "horse" }, { k: "vogel", art: "de", tr: "kuş", en: "bird" },
    { k: "konijn", art: "het", tr: "tavşan", en: "rabbit" }, { k: "muis", art: "de", tr: "fare", en: "mouse" },
    { k: "koe", art: "de", tr: "inek", en: "cow" }, { k: "schaap", art: "het", tr: "koyun", en: "sheep" }
  ],
  pet: [
    { k: "kat", art: "de", tr: "kedi", en: "cat" }, { k: "hond", art: "de", tr: "köpek", en: "dog" },
    { k: "muis", art: "de", tr: "fare", en: "mouse" }, { k: "konijn", art: "het", tr: "tavşan", en: "rabbit" }
  ],
  furniture: [
    { k: "stoel", art: "de", tr: "sandalyenin", en: "chair" }, { k: "bed", art: "het", tr: "yatağın", en: "bed" },
    { k: "deur", art: "de", tr: "kapının", en: "door" }, { k: "raam", art: "het", tr: "pencerenin", en: "window" }
  ],
  // where something is: only combinations that make sense
  spatial: [
    { k: "op", tr: "üstünde", en: "on", with: ["stoel", "bed"] },
    { k: "onder", tr: "altında", en: "under", with: ["stoel", "bed"] },
    { k: "naast", tr: "yanında", en: "next to", with: ["stoel", "bed", "deur", "raam"] },
    { k: "achter", tr: "arkasında", en: "behind", with: ["deur", "stoel"] },
    { k: "voor", tr: "önünde", en: "in front of", with: ["deur", "raam"] }
  ],
  place: [
    { k: "supermarkt", art: "de", tr: "süpermarkete", en: "the supermarket" },
    { k: "park", art: "het", tr: "parka", en: "the park" },
    { k: "station", art: "het", tr: "istasyona", en: "the station" },
    { k: "winkel", art: "de", tr: "dükkâna", en: "the shop" },
    { k: "strand", art: "het", tr: "plaja", en: "the beach" },
    { k: "bibliotheek", art: "de", tr: "kütüphaneye", en: "the library" },
    { k: "school", art: "", tr: "okula", en: "school" },
    { k: "hotel", art: "het", tr: "otele", en: "the hotel" },
    { k: "vliegveld", art: "het", tr: "havalimanına", en: "the airport" },
    { k: "ziekenhuis", art: "het", tr: "hastaneye", en: "the hospital" },
    { k: "apotheek", art: "de", tr: "eczaneye", en: "the pharmacy" },
    { k: "gemeente", art: "de", tr: "belediyeye", en: "the town hall" }
  ],
  transport: [
    { k: "fiets", tr: "bisikletle", en: "by bike" }, { k: "auto", tr: "arabayla", en: "by car" },
    { k: "bus", tr: "otobüsle", en: "by bus" }, { k: "trein", tr: "trenle", en: "by train" }
  ],
  family: [
    { k: "moeder", tr: "Annem", trAcc: "Annemi", en: "mother" },
    { k: "vader", tr: "Babam", trAcc: "Babamı", en: "father" },
    { k: "broer", tr: "Erkek kardeşim", trAcc: "Erkek kardeşimi", en: "brother" },
    { k: "zus", tr: "Kız kardeşim", trAcc: "Kız kardeşimi", en: "sister" },
    { k: "oma", tr: "Büyükannem", trAcc: "Büyükannemi", en: "grandmother" },
    { k: "opa", tr: "Dedem", trAcc: "Dedemi", en: "grandfather" },
    { k: "vriend", tr: "Arkadaşım", trAcc: "Arkadaşımı", en: "friend" }
  ],
  workplace: [
    { k: "ziekenhuis", pre: "in een", tr: "bir hastanede", en: "a hospital" },
    { k: "winkel", pre: "in een", tr: "bir dükkânda", en: "a shop" },
    { k: "school", pre: "op een", tr: "bir okulda", en: "a school" },
    { k: "hotel", pre: "in een", tr: "bir otelde", en: "a hotel" },
    { k: "kantoor", pre: "op een", tr: "bir ofiste", en: "an office" },
    { k: "supermarkt", pre: "in een", tr: "bir süpermarkette", en: "a supermarket" },
    { k: "apotheek", pre: "in een", tr: "bir eczanede", en: "a pharmacy" }
  ],
  colourThing: [
    { k: "jas", tr: "mont", en: "coat" }, { k: "jurk", tr: "elbise", en: "dress" }, { k: "hoed", tr: "şapka", en: "hat" },
    { k: "tas", tr: "çanta", en: "bag" }, { k: "fiets", tr: "bisiklet", en: "bike" }, { k: "auto", tr: "araba", en: "car" },
    { k: "deur", tr: "kapı", en: "door" }, { k: "lamp", tr: "lamba", en: "lamp" }, { k: "stoel", tr: "sandalye", en: "chair" }
  ],
  colour: [
    { k: "rood", tr: "kırmızı", en: "red" }, { k: "blauw", tr: "mavi", en: "blue" }, { k: "geel", tr: "sarı", en: "yellow" },
    { k: "groen", tr: "yeşil", en: "green" }, { k: "zwart", tr: "siyah", en: "black" }, { k: "wit", tr: "beyaz", en: "white" },
    { k: "oranje", tr: "turuncu", en: "orange" }, { k: "paars", tr: "mor", en: "purple" }, { k: "bruin", tr: "kahverengi", en: "brown" }
  ],
  day: [
    { k: "maandag", tr: "pazartesi", en: "Monday" }, { k: "dinsdag", tr: "salı", en: "Tuesday" },
    { k: "woensdag", tr: "çarşamba", en: "Wednesday" }, { k: "donderdag", tr: "perşembe", en: "Thursday" },
    { k: "vrijdag", tr: "cuma", en: "Friday" }, { k: "zaterdag", tr: "cumartesi", en: "Saturday" },
    { k: "zondag", tr: "pazar", en: "Sunday" }
  ],
  // tr = "at ... o'clock" in Turkish
  number: [
    { k: "één", tr: "birde", en: "one" }, { k: "twee", tr: "ikide", en: "two" }, { k: "drie", tr: "üçte", en: "three" },
    { k: "vier", tr: "dörtte", en: "four" }, { k: "vijf", tr: "beşte", en: "five" }, { k: "zes", tr: "altıda", en: "six" },
    { k: "zeven", tr: "yedide", en: "seven" }, { k: "acht", tr: "sekizde", en: "eight" }, { k: "negen", tr: "dokuzda", en: "nine" }
  ],
  // tr = "I am ..." in Turkish
  feeling: [
    { k: "blij", tr: "Mutluyum", en: "happy" }, { k: "moe", tr: "Yorgunum", en: "tired" },
    { k: "verdrietig", tr: "Üzgünüm", en: "sad" }, { k: "boos", tr: "Kızgınım", en: "angry" },
    { k: "nerveus", tr: "Gerginim", en: "nervous" }, { k: "rustig", tr: "Sakinim", en: "calm" },
    { k: "trots", tr: "Gururluyum", en: "proud" }
  ],
  readThing: [
    { k: "boek", art: "een", tr: "Bir kitap", en: "a book" }, { k: "krant", art: "de", tr: "Gazete", en: "the newspaper" },
    { k: "tijdschrift", art: "een", tr: "Bir dergi", en: "a magazine" }, { k: "brief", art: "een", tr: "Bir mektup", en: "a letter" }
  ],
  // tr = "my ..." as an object in Turkish
  lostThing: [
    { k: "sleutel", tr: "Anahtarımı", en: "key" }, { k: "paspoort", tr: "Pasaportumu", en: "passport" },
    { k: "bril", tr: "Gözlüğümü", en: "glasses" }, { k: "tas", tr: "Çantamı", en: "bag" },
    { k: "schoen", tr: "Ayakkabımı", en: "shoe" }, { k: "jas", tr: "Montumu", en: "coat" },
    { k: "handschoen", tr: "Eldivenimi", en: "glove" }
  ],
  season: [
    { k: "lente", tr: "ilkbahar", en: "spring" }, { k: "zomer", tr: "yaz", en: "summer" },
    { k: "herfst", tr: "sonbahar", en: "autumn" }, { k: "winter", tr: "kış", en: "winter" }
  ],
  hotDrink: [
    { k: "koffie", tr: "kahve", en: "coffee" }, { k: "thee", tr: "çay", en: "tea" }
  ],
  weather: [
    { k: "warm", tr: "sıcak", en: "warm" }, { k: "koud", tr: "soğuk", en: "cold" }
  ],
  size: [
    { k: "groot", tr: "büyük", en: "big" }, { k: "klein", tr: "küçük", en: "small" }
  ],
  // not words to learn, just names: tr = "in ..." in Turkish
  city: [
    { nl: "Rotterdam", tr: "Rotterdam'da", en: "Rotterdam" }, { nl: "Amsterdam", tr: "Amsterdam'da", en: "Amsterdam" },
    { nl: "Utrecht", tr: "Utrecht'te", en: "Utrecht" }, { nl: "Den Haag", tr: "Lahey'de", en: "The Hague" }
  ]
};

// ----- small helpers -----
function sLearned(list) { return list.filter(x => isLearned(x.k)); }
function sPick(list) { const ok = sLearned(list); return ok.length ? ok[Math.floor(Math.random() * ok.length)] : null; }
function sNeeds(...keys) { return keys.every(k => isLearned(k)); }
function trCap(text) { return text.charAt(0).toLocaleUpperCase("tr-TR") + text.slice(1); }
function enCap(text) { return text.charAt(0).toUpperCase() + text.slice(1); }
function aAn(word) { return (/^[aeiou]/i.test(word) ? "an " : "a ") + word; }

// Parts of a sentence: plain text, or a learned word you can tap (and practise)
function T(text) { return { t: text }; }
function S(item, list, cap = false) {             // a word from a slot list
  return { t: item.k, k: item.k, cap: cap, alts: sLearned(list).filter(x => x.k !== item.k).map(x => x.k) };
}
// For verbs, the practice options are OTHER verbs in the same form (eet / drinkt / koopt...),
// verbs you have studied first. So practice is about meaning, not grammar.
function V(verbKey, person, cap = false) {         // a conjugated verb: person 0 ik, 1 jij, 2 hij/zij, 3 wij
  const w = wordByKey[verbKey];
  const form = w.present[person];
  const alts = verbDistractors(w, ["ik", "jij", "hij", "wij"][person], 5, v => isLearned(key(v)));
  return { t: form, k: verbKey, verb: true, cap: cap, alts: alts };
}
function VP(verbKey) {                             // a past participle, e.g. "gekocht"
  const w = wordByKey[verbKey];
  const form = participle(w);
  return { t: form, k: verbKey, verb: true, alts: verbDistractors(w, "part", 5, v => isLearned(key(v))) };
}
function W(key, cap = false) {                     // any other learned word, e.g. a preposition
  return { t: key, k: key, cap: cap, alts: [] };
}
function art(a, cap = false) { return a ? T((cap ? enCap(a) : a) + " ") : T(""); }

// ----- sentence patterns -----
// order: 0 = start of the story, 1 = morning, 2 = day, 3 = evening
const storyPatterns = [
  { id: "greet", order: 0, build() {
    if (!sNeeds("goedemorgen")) return null;
    return { parts: [W("goedemorgen", true), T("!")], tr: "Günaydın!", en: "Good morning!" };
  }},
  { id: "weather", order: 0, build() {
    const x = sPick(storySlots.weather); if (!x) return null;
    return { parts: [T("Het is "), S(x, storySlots.weather), T(".")], tr: `Hava ${x.tr}.`, en: `It is ${x.en}.` };
  }},
  { id: "day", group: "when", order: 0, build() {
    const d = sPick(storySlots.day); if (!d) return null;
    return { parts: [T("Het is "), S(d, storySlots.day), T(".")], tr: `Bugün ${d.tr}.`, en: `It is ${d.en}.` };
  }},
  { id: "season", group: "when", order: 0, build() {
    const s = sPick(storySlots.season); if (!s) return null;
    return { parts: [T("Het is "), S(s, storySlots.season), T(".")], tr: `Şimdi ${s.tr}.`, en: `It is ${s.en}.` };
  }},
  { id: "drinkTime", group: "drink", order: 1, build() {
    if (!sNeeds("drinken", "om")) return null;
    const n = sPick(storySlots.number), d = sPick(storySlots.drink); if (!n || !d) return null;
    return { parts: [W("om", true), T(" "), S(n, storySlots.number), T(" uur "), V("drinken", 0), T(" ik "), S(d, storySlots.drink), T(".")],
             tr: `Saat ${n.tr} ${d.tr} içerim.`, en: `At ${n.en} o'clock I drink ${d.en}.` };
  }},
  { id: "eatFruit", group: "eat", order: 1, build() {
    if (!sNeeds("eten")) return null;
    const f = sPick(storySlots.fruit); if (!f) return null;
    return { parts: [T("Ik "), V("eten", 0), T(" een "), S(f, storySlots.fruit), T(".")],
             tr: `Bir ${f.tr} yiyorum.`, en: `I am eating ${aAn(f.en)}.` };
  }},
  { id: "eatFood", group: "eat", order: 1, build() {
    if (!sNeeds("eten")) return null;
    const f = sPick(storySlots.food); if (!f) return null;
    return { parts: [T("Ik "), V("eten", 0), T(" "), S(f, storySlots.food), T(".")],
             tr: `${trCap(f.tr)} yiyorum.`, en: `I eat ${f.en}.` };
  }},
  { id: "makeDrink", order: 1, build() {
    if (!sNeeds("maken")) return null;
    const d = sPick(storySlots.hotDrink); if (!d) return null;
    return { parts: [T("Ik "), V("maken", 0), T(" "), S(d, storySlots.hotDrink), T(".")],
             tr: `${trCap(d.tr)} yapıyorum.`, en: `I am making ${d.en}.` };
  }},
  { id: "drink", group: "drink", order: 1, build() {
    if (!sNeeds("drinken")) return null;
    const d = sPick(storySlots.drink); if (!d) return null;
    return { parts: [T("Ik "), V("drinken", 0), T(" "), S(d, storySlots.drink), T(".")],
             tr: `${trCap(d.tr)} içiyorum.`, en: `I am drinking ${d.en}.` };
  }},
  { id: "familyDrink", group: "drink", order: 1, build() {
    if (!sNeeds("drinken")) return null;
    const p = sPick(storySlots.family), d = sPick(storySlots.drink); if (!p || !d) return null;
    return { parts: [T("Mijn "), S(p, storySlots.family), T(" "), V("drinken", 2), T(" "), S(d, storySlots.drink), T(".")],
             tr: `${p.tr} ${d.tr} içiyor.`, en: `My ${p.en} is drinking ${d.en}.` };
  }},
  { id: "goTransport", group: "go", order: 2, build() {
    if (!sNeeds("gaan", "met", "naar")) return null;
    const v = sPick(storySlots.transport), pl = sPick(storySlots.place); if (!v || !pl) return null;
    return { parts: [T("Ik "), V("gaan", 0), T(" "), W("met"), T(" de "), S(v, storySlots.transport), T(" "), W("naar"), T(" "), art(pl.art), S(pl, storySlots.place), T(".")],
             tr: `${trCap(v.tr)} ${pl.tr} gidiyorum.`, en: `I am going to ${pl.en} ${v.en}.` };
  }},
  { id: "goWe", group: "go", order: 2, build() {
    if (!sNeeds("gaan", "naar")) return null;
    const pl = sPick(storySlots.place); if (!pl) return null;
    return { parts: [T("Wij "), V("gaan", 3), T(" "), W("naar"), T(" "), art(pl.art), S(pl, storySlots.place), T(".")],
             tr: `${trCap(pl.tr)} gidiyoruz.`, en: `We are going to ${pl.en}.` };
  }},
  { id: "buy", group: "buy", order: 2, build() {
    if (!sNeeds("kopen")) return null;
    const list = storySlots.fruit.concat(storySlots.vegetable);
    const it = sPick(list); if (!it) return null;
    return { parts: [T("Ik "), V("kopen", 0), T(" een "), S(it, list), T(".")],
             tr: `Bir ${it.tr} alıyorum.`, en: `I am buying ${aAn(it.en)}.` };
  }},
  { id: "boughtYesterday", group: "buy", order: 2, build() {
    if (!sNeeds("kopen", "hebben")) return null;
    const list = storySlots.fruit.concat(storySlots.vegetable);
    const it = sPick(list); if (!it) return null;
    return { parts: [T("Gisteren "), V("hebben", 0), T(" ik een "), S(it, list), T(" "), VP("kopen"), T(".")],
             tr: `Dün bir ${it.tr} aldım.`, en: `Yesterday I bought ${aAn(it.en)}.` };
  }},
  { id: "seeAnimal", order: 2, build() {
    if (!sNeeds("zien", "in")) return null;
    const a = sPick(storySlots.animal); if (!a) return null;
    return { parts: [W("in", true), T(" het park "), V("zien", 0), T(" ik een "), S(a, storySlots.animal), T(".")],
             tr: `Parkta bir ${a.tr} görüyorum.`, en: `In the park I see ${aAn(a.en)}.` };
  }},
  { id: "animalPosition", order: 2, build() {
    const a = sPick(storySlots.pet); if (!a) return null;
    const options = [];
    sLearned(storySlots.spatial).forEach(p => {
      sLearned(storySlots.furniture).filter(f => p.with.includes(f.k)).forEach(f => options.push({ p, f }));
    });
    if (!options.length) return null;
    const { p, f } = options[Math.floor(Math.random() * options.length)];
    const prepPart = W(p.k);
    prepPart.alts = sLearned(storySlots.spatial).filter(x => x.k !== p.k).map(x => x.k);
    return { parts: [art(a.art, true), S(a, storySlots.pet), T(" zit "), prepPart, T(" "), art(f.art), S(f, storySlots.furniture), T(".")],
             tr: `${trCap(a.tr)} ${f.tr} ${p.tr} oturuyor.`, en: `The ${a.en} is sitting ${p.en} the ${f.en}.` };
  }},
  { id: "colour", order: 2, build() {
    const th = sPick(storySlots.colourThing), c = sPick(storySlots.colour); if (!th || !c) return null;
    return { parts: [T("De "), S(th, storySlots.colourThing), T(" is "), S(c, storySlots.colour), T(".")],
             tr: `${trCap(th.tr)} ${c.tr}.`, en: `The ${th.en} is ${c.en}.` };
  }},
  { id: "familyLive", order: 2, build() {
    if (!sNeeds("wonen")) return null;
    const p = sPick(storySlots.family); if (!p) return null;
    const c = storySlots.city[Math.floor(Math.random() * storySlots.city.length)];
    return { parts: [T("Mijn "), S(p, storySlots.family), T(" "), V("wonen", 2), T(" in " + c.nl + ".")],
             tr: `${p.tr} ${c.tr} yaşıyor.`, en: `My ${p.en} lives in ${c.en}.` };
  }},
  { id: "house", order: 2, build() {
    if (!sNeeds("huis")) return null;
    const x = sPick(storySlots.size); if (!x) return null;
    return { parts: [T("Mijn "), W("huis"), T(" is "), S(x, storySlots.size), T(".")],
             tr: `Evim ${x.tr}.`, en: `My house is ${x.en}.` };
  }},
  { id: "familyWork", order: 2, build() {
    if (!sNeeds("werken")) return null;
    const p = sPick(storySlots.family), wp = sPick(storySlots.workplace); if (!p || !wp) return null;
    return { parts: [T("Mijn "), S(p, storySlots.family), T(" "), V("werken", 2), T(` ${wp.pre} `), S(wp, storySlots.workplace), T(".")],
             tr: `${p.tr} ${wp.tr} çalışıyor.`, en: `My ${p.en} works in ${wp.en}.` };
  }},
  { id: "dayWork", order: 2, build() {
    if (!sNeeds("werken")) return null;
    const d = sPick(storySlots.day); if (!d) return null;
    return { parts: [T("Op "), S(d, storySlots.day), T(" "), V("werken", 0), T(" ik.")],
             tr: `${trCap(d.tr)} günü çalışırım.`, en: `On ${d.en} I work.` };
  }},
  { id: "search", order: 2, build() {
    if (!sNeeds("zoeken")) return null;
    const it = sPick(storySlots.lostThing); if (!it) return null;
    return { parts: [T("Ik "), V("zoeken", 0), T(" mijn "), S(it, storySlots.lostThing), T(".")],
             tr: `${it.tr} arıyorum.`, en: `I am looking for my ${it.en}.` };
  }},
  { id: "speak", order: 2, build() {
    if (!sNeeds("spreken")) return null;
    return { parts: [T("Ik "), V("spreken", 0), T(" een beetje Nederlands.")],
             tr: "Biraz Felemenkçe konuşuyorum.", en: "I speak a little Dutch." };
  }},
  { id: "familyPet", order: 2, build() {
    if (!sNeeds("hebben")) return null;
    const p = sPick(storySlots.family), a = sPick(storySlots.animal); if (!p || !a) return null;
    return { parts: [T("Mijn "), S(p, storySlots.family), T(" "), V("hebben", 2), T(" een "), S(a, storySlots.animal), T(".")],
             tr: `${p.tr} bir ${a.tr} besliyor.`, en: `My ${p.en} has ${aAn(a.en)}.` };
  }},
  { id: "read", order: 3, build() {
    if (!sNeeds("lezen")) return null;
    const r = sPick(storySlots.readThing); if (!r) return null;
    return { parts: [T("Ik "), V("lezen", 0), T(" "), art(r.art), S(r, storySlots.readThing), T(".")],
             tr: `${r.tr} okuyorum.`, en: `I am reading ${r.en}.` };
  }},
  { id: "callFamily", order: 3, build() {
    if (!sNeeds("bellen")) return null;
    const p = sPick(storySlots.family); if (!p) return null;
    return { parts: [T("Ik "), V("bellen", 0), T(" mijn "), S(p, storySlots.family), T(".")],
             tr: `${p.trAcc} arıyorum.`, en: `I am calling my ${p.en}.` };
  }},
  { id: "feeling", order: 3, build() {
    if (!sNeeds("zijn")) return null;
    const f = sPick(storySlots.feeling); if (!f) return null;
    return { parts: [T("Ik "), V("zijn", 0), T(" "), S(f, storySlots.feeling), T(".")],
             tr: `${f.tr}.`, en: `I am ${f.en}.` };
  }},
  { id: "sleep", order: 3, build() {
    if (!sNeeds("slapen", "om")) return null;
    const n = sPick(storySlots.number); if (!n) return null;
    return { parts: [W("om", true), T(" "), S(n, storySlots.number), T(" uur "), V("slapen", 0), T(" ik.")],
             tr: `Saat ${n.tr} uyurum.`, en: `At ${n.en} o'clock I go to sleep.` };
  }}
];

// The patterns that can be used right now
function availableStoryPatterns() {
  return storyPatterns.filter(p => p.build() !== null);
}

// How many different sentence types are ready (patterns in the same group count once)
function storyTypesReady() {
  return new Set(availableStoryPatterns().map(p => p.group || p.id)).size;
}

// Build a story of up to 6 sentences, in a natural order (morning to evening)
function makeStory() {
  const usable = availableStoryPatterns();
  if (new Set(usable.map(p => p.group || p.id)).size < STORY_MIN) return null;
  // pick up to 6 patterns, at most one from each group (so not three sentences about drinks)
  const chosen = [];
  const usedGroups = [];
  usable.sort(() => Math.random() - 0.5).forEach(p => {
    if (chosen.length >= 6 || (p.group && usedGroups.includes(p.group))) return;
    chosen.push(p);
    if (p.group) usedGroups.push(p.group);
  });
  chosen.sort((a, b) => a.order - b.order);
  const sentences = chosen.map(p => p.build()).filter(Boolean);
  const daySentence = sentences.find(s => s.parts.some(part => storySlots.day.some(d => d.k === part.k)) && s.parts[0].t === "Het is ");
  const title = daySentence ? "Mijn " + daySentence.parts[1].t : ["Een gewone dag", "Mijn dag", "Vandaag"][Math.floor(Math.random() * 3)];
  return { title, sentences };
}
