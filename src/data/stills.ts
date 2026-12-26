/** Licensed stills in public/media/images, with the focal point used when a frame is cropped. */
const film = "tos-";
const clip = "clip-";
const table = {
  desert: ["desert-dunes-sunset", 853, "Des dunes au coucher du soleil", "30% 60%"],
  forest: ["misty-dark-forest", 720, "Une forêt sombre prise dans la brume", "70% 60%"],
  cliffs: ["sunset-sea-cliffs", 833, "Des rochers sur une plage au couchant", "80% 50%"],
  factory: [film + "00-1c-rocket-factory", 533, "Une fusée décolle d’un chantier", "52% 40%"],
  bridge: [film + "01-2a-amsterdam-bridge", 533, "Deux personnes sur un pont", "42% 40%"],
  city: [film + "03-1a-blue-city", 533, "Une ville bleue sous les nuages", "42% 50%"],
  house: [film + "04-2b-ivy-house-graded", 533, "Une maison couverte de lierre", "42% 50%"],
  houseLog: [film + "04-2b-ivy-house-log", 533, "La même maison, en log", "42% 50%"],
  trio: [film + "04-3e-warm-trio", 533, "Trois personnes dans un salon", "38% 40%"],
  scream: [film + "04-5h-magenta-portrait", 533, "Un homme crie, éclairé en rose", "50% 45%"],
  robot: [film + "05-6a-bridge-robot", 533, "Un homme face à un robot géant", "42% 40%"],
  rope: [film + "07-3f-golden-backlight", 533, "Un homme suspendu à une corde", "56% 35%"],
  junkyard: [film + "09-1a-robot-junkyard", 533, "Un homme assis sur des robots", "50% 45%"],
  reverse: [clip + "match-cut-house-reverse", 534, "Un homme de dos face à la rue", "46% 40%"],
  descent: [clip + "match-cut-rope-descent", 534, "Une descente en rappel, de loin", "56% 50%"],
  landing: [clip + "match-cut-rope-landing", 534, "Une corde se pose au sol", "60% 60%"],
  thomClose: [clip + "scene-closeup-bridge", 534, "Un visage en gros plan", "38% 40%"],
  celia: [clip + "shot-reverse-celia", 534, "Une femme regarde quelqu’un", "62% 40%"],
  thom: [clip + "shot-reverse-thom", 534, "Un homme écoute, contrechamp", "32% 40%"],
  walk: [clip + "tracking-bridge-walk", 534, "Une marche sur un pont", "50% 45%"],
} as const;

export type StillId = keyof typeof table;

export function still(id: StillId) {
  const [file, height, alt, focus] = table[id];
  const base = "/media/images/" + file;
  const wide = !file.startsWith(clip);
  const srcset = (type: string) =>
    [`${base}-1280.${type} 1280w`, ...(wide ? [`${base}-1920.${type} 1920w`] : [])].join(", ");
  return { src: base + "-1280.jpg", avif: srcset("avif"), jpg: srcset("jpg"), height, alt, focus };
}

/** Opening picture of each chapter, by guide and order. */
const chapterStills: Record<"editing" | "grading", Record<number, StillId>> = {
  editing: {
    1: "bridge",
    2: "rope",
    3: "robot",
    4: "celia",
    5: "trio",
    6: "junkyard",
    7: "reverse",
    8: "factory",
    9: "descent",
    10: "scream",
    11: "landing",
    12: "walk",
    13: "city",
    14: "forest",
    15: "house",
    16: "junkyard",
    17: "cliffs",
    18: "thomClose",
    19: "thom",
    20: "desert",
  },
  grading: {
    1: "house",
    2: "forest",
    3: "houseLog",
    4: "city",
    5: "rope",
    6: "factory",
    7: "trio",
    8: "thom",
    9: "celia",
    10: "robot",
    11: "junkyard",
    12: "cliffs",
    13: "scream",
    14: "descent",
    15: "reverse",
    16: "walk",
    17: "desert",
    18: "bridge",
    19: "thomClose",
    20: "landing",
  },
};
const pool = Object.keys(table).filter((id): id is StillId => id !== "houseLog");

export function chapterStill(guide: "editing" | "grading", order: number): StillId {
  return chapterStills[guide][order] ?? pool[(order * 7) % pool.length] ?? "house";
}
