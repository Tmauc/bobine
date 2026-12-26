/** Licensed stills in public/media/images, with the focal point used when a frame is cropped. */
/** Filmed by the author of the site. */
const vlog = "vlog-";
const table = {
  desert: ["desert-dunes-sunset", 853, "Des dunes au coucher du soleil", "30% 60%"],
  forest: ["misty-dark-forest", 720, "Une forêt sombre prise dans la brume", "70% 60%"],
  cliffs: ["sunset-sea-cliffs", 833, "Des rochers sur une plage au couchant", "80% 50%"],
  wing: [vlog + "wing", 720, "Une aile d’avion au-dessus des nuages", "45% 60%"],
  wingSunset: [vlog + "wing-sunset", 720, "Une aile d’avion au couchant", "50% 50%"],
  pagoda: [vlog + "pagoda", 720, "Une pagode rouge sous un ciel bleu", "55% 45%"],
  pagodaLog: [vlog + "pagoda-log", 720, "La même pagode, en S-Log3", "55% 45%"],
  lantern: [vlog + "lantern", 720, "Une lanterne de pierre allumée, la nuit", "62% 40%"],
  lanternWide: [
    vlog + "lantern-wide",
    720,
    "Une lanterne allumée entre les piliers d’un temple",
    "45% 45%",
  ],
  fawn: [vlog + "fawn", 720, "Un jeune cerf regarde vers nous", "52% 40%"],
  fawnDown: [vlog + "fawn-down", 720, "Le même cerf, la tête dans l’herbe", "55% 55%"],
  koi: [vlog + "koi", 720, "Des carpes vues de haut", "50% 60%"],
  garden: [vlog + "garden", 720, "Un jardin de pierres sous la pluie", "60% 50%"],
  woods: [vlog + "woods", 720, "Le soleil entre des troncs sombres", "45% 50%"],
  train: [vlog + "train", 720, "Une plage vue d’un train", "50% 50%"],
  waterfall: [vlog + "waterfall", 1280, "Une cascade, filmée à la verticale", "50% 60%"],
  sunset: [vlog + "sunset", 720, "Un lac au soleil couchant", "65% 45%"],
  river: [vlog + "river", 720, "Une rivière turquoise, plan large", "45% 60%"],
  rocks: [vlog + "rocks", 720, "Des rochers au bord de la même rivière", "45% 50%"],
  cliff: [vlog + "cliff", 720, "Une falaise au soleil, vue d’une grotte", "45% 50%"],
  lake: [vlog + "lake", 720, "Un lac sous de gros nuages", "50% 45%"],
  dusk: [vlog + "dusk", 720, "Un lac juste après le coucher du soleil", "50% 60%"],
  duskLog: [vlog + "dusk-log", 720, "Le même lac, en S-Log3", "50% 60%"],
  poppies: [vlog + "poppies", 720, "Des coquelicots sur un toit de tuiles", "55% 45%"],
  towers: [vlog + "towers", 720, "Des tours éclairées, la nuit", "50% 45%"],
  nightFlight: [vlog + "night-flight", 720, "Les lumières d’une ville, vues d’avion", "50% 50%"],
} as const;

export type StillId = keyof typeof table;

export function still(id: StillId) {
  const [file, height, alt, focus] = table[id];
  const base = "/media/images/" + file;
  const srcset = (type: string) => `${base}-1280.${type} 1280w, ${base}-1920.${type} 1920w`;
  return { src: base + "-1280.jpg", avif: srcset("avif"), jpg: srcset("jpg"), height, alt, focus };
}
