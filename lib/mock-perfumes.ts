import type { Perfume } from "@/types/perfume";
import type { NoteCategory } from "@/types/note";

/**
 * Mock perfume data for development and testing
 * Includes olfactory notes for each perfume
 */
export const mockPerfumes: Perfume[] = [
  {
    id: "1",
    name: "1 Million",
    brand: "Paco Rabanne",
    imageUrl: null,
    imageBackground: "#f2c230",
    releaseYear: 2008,
    perfumer: "Christophe Raynaud, Olivier Pescheux, Michel Girard",
    description: "Uma fragrância amadeirada e picante para o homem que vive a vida com intensidade. Notas de topo de toranja, menta e tangerina vermelha. Coração de rosa, canela e notas picantes. Base de âmbar, couro, notas amadeiradas e patchouli indonésio.",
    ratingAverage: 4.3,
    ratingCount: 2847,
    liquidCategory: "Âmbar",
    liquidColor: "#e08a1e",
    notes: {
      top: ["Cítrico", "Aromático"],
      heart: ["Floral", "Especiado"],
      base: ["Âmbar", "Amadeirado", "Fumado"],
    },
  },
  {
    id: "2",
    name: "Sauvage",
    brand: "Dior",
    imageUrl: null,
    imageBackground: "#3fa7c9",
    releaseYear: 2015,
    perfumer: "François Demachy",
    description: "Uma fragrância radicalmente fresca, bruta e nobre. Notas de topo de bergamota da Calábria. Coração de pimenta de Sichuan, lavanda, pimenta rosa, vetiver, patchouli, gerânio, elemi. Base de ambroxan, cedro, labdanum.",
    ratingAverage: 4.5,
    ratingCount: 5231,
    liquidCategory: "Aquático",
    liquidColor: "#3fa7c9",
    notes: {
      top: ["Cítrico"],
      heart: ["Especiado", "Aromático", "Floral"],
      base: ["Amadeirado", "Âmbar"],
    },
  },
  {
    id: "3",
    name: "Bleu de Chanel",
    brand: "Chanel",
    imageUrl: null,
    imageBackground: "#3fa7c9",
    releaseYear: 2010,
    perfumer: "Jacques Polge",
    description: "Uma fragrância amadeirada aromática. Notas de topo de limão, hortelã, pimenta rosa, toranja. Coração de gengibre, noz-moscada, jasmim, melão. Base de incenso, vetiver, cedro, sândalo, patchouli, labdanum, almíscar branco.",
    ratingAverage: 4.4,
    ratingCount: 4156,
    liquidCategory: "Aromático",
    liquidColor: "#6f8f72",
    notes: {
      top: ["Cítrico", "Aromático", "Especiado"],
      heart: ["Especiado", "Floral", "Frutado"],
      base: ["Amadeirado", "Âmbar", "Fumado"],
    },
  },
  {
    id: "4",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    imageUrl: null,
    imageBackground: "#e36a8d",
    releaseYear: 2012,
    perfumer: "Olivier Polge, Dominique Ropion, Anne Flipo",
    description: "Uma fragrância floral gourmand. Notas de topo de groselha preta, pera. Coração de íris, jasmim, flor de laranjeira. Base de praliné, baunilha, patchouli, fava tonka.",
    ratingAverage: 4.6,
    ratingCount: 3892,
    liquidCategory: "Floral",
    liquidColor: "#e36a8d",
    notes: {
      top: ["Frutado"],
      heart: ["Floral"],
      base: ["Doce", "Amadeirado", "Âmbar"],
    },
  },
  {
    id: "5",
    name: "Aventus",
    brand: "Creed",
    imageUrl: null,
    imageBackground: "#f2c230",
    releaseYear: 2010,
    perfumer: "Olivier Creed, Erwin Creed",
    description: "Uma fragrância frutada amadeirada. Notas de topo de abacaxi, groselha preta, bergamota, maçã. Coração de bétula, patchouli, jasmim marroquino, rosa. Base de musgo de carvalho, âmbar cinzento, baunilha, almíscar.",
    ratingAverage: 4.7,
    ratingCount: 2134,
    liquidCategory: "Cítrico",
    liquidColor: "#f2c230",
    notes: {
      top: ["Frutado", "Cítrico"],
      heart: ["Amadeirado", "Floral"],
      base: ["Amadeirado", "Âmbar", "Doce"],
    },
  },
  {
    id: "6",
    name: "Light Blue",
    brand: "Dolce & Gabbana",
    imageUrl: null,
    imageBackground: "#3fa7c9",
    releaseYear: 2001,
    perfumer: "Olivier Cresp",
    description: "Uma fragrância floral frutada fresca. Notas de topo de maçã siciliana, mirtilo, limão siciliano, campânula. Coração de jasmim, rosa branca, bambu. Base de cedro, âmbar, almíscar.",
    ratingAverage: 4.2,
    ratingCount: 3421,
    liquidCategory: "Floral",
    liquidColor: "#e36a8d",
    notes: {
      top: ["Frutado", "Cítrico"],
      heart: ["Floral", "Verde"],
      base: ["Amadeirado", "Âmbar"],
    },
  },
  {
    id: "7",
    name: "Terre d'Hermès",
    brand: "Hermès",
    imageUrl: null,
    imageBackground: "#8c5a3c",
    releaseYear: 2006,
    perfumer: "Jean-Claude Ellena",
    description: "Uma fragrância amadeirada mineral. Notas de topo de laranja, toranja. Coração de pimenta, sílex. Base de vetiver, cedro, benjoim.",
    ratingAverage: 4.5,
    ratingCount: 2987,
    liquidCategory: "Amadeirado",
    liquidColor: "#8c5a3c",
    notes: {
      top: ["Cítrico"],
      heart: ["Especiado", "Fumado"],
      base: ["Amadeirado", "Âmbar"],
    },
  },
  {
    id: "8",
    name: "Black Opium",
    brand: "Yves Saint Laurent",
    imageUrl: null,
    imageBackground: "#c98a5a",
    releaseYear: 2014,
    perfumer: "Nathalie Lorson, Marie Salamagne, Olivier Cresp, Honorine Blanc",
    description: "Uma fragrância oriental baunilha. Notas de topo de café, flor de laranjeira, pêra. Coração de jasmim, café. Base de baunilha, patchouli, cedro, fava tonka.",
    ratingAverage: 4.4,
    ratingCount: 3654,
    liquidCategory: "Doce",
    liquidColor: "#c98a5a",
    notes: {
      top: ["Doce", "Floral", "Frutado"],
      heart: ["Floral", "Doce"],
      base: ["Doce", "Amadeirado", "Âmbar"],
    },
  },
  {
    id: "9",
    name: "Acqua di Giò",
    brand: "Giorgio Armani",
    imageUrl: null,
    imageBackground: "#3fa7c9",
    releaseYear: 1996,
    perfumer: "Alberto Morillas, Annick Menardo, Christian Dussoulier",
    description: "Uma fragrância aquática aromática. Notas de topo de limão, lima, bergamota, jasmim, tangerina, neroli. Coração de ciclamem, jasmim aquático, alecrim, caqui, lírio do vale. Base de almíscar, cedro, patchouli, âmbar, musgo de carvalho.",
    ratingAverage: 4.3,
    ratingCount: 4876,
    liquidCategory: "Aquático",
    liquidColor: "#3fa7c9",
    notes: {
      top: ["Cítrico", "Floral", "Aromático"],
      heart: ["Floral", "Verde", "Aquático"],
      base: ["Amadeirado", "Âmbar", "Fumado"],
    },
  },
  {
    id: "10",
    name: "Le Male",
    brand: "Jean Paul Gaultier",
    imageUrl: null,
    imageBackground: "#e08a1e",
    releaseYear: 1995,
    perfumer: "Francis Kurkdjian",
    description: "Uma fragrância âmbar fougère. Notas de topo de hortelã, lavanda, bergamota. Coração de canela, cominho, flor de laranjeira. Base de baunilha, fava tonka, âmbar, sândalo, cedro.",
    ratingAverage: 4.3,
    ratingCount: 3124,
    liquidCategory: "Âmbar",
    liquidColor: "#e08a1e",
    notes: {
      top: ["Aromático", "Floral", "Cítrico"],
      heart: ["Especiado", "Floral"],
      base: ["Doce", "Âmbar", "Amadeirado"],
    },
  },
  {
    id: "11",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    imageUrl: null,
    imageBackground: "#e08a1e",
    releaseYear: 2015,
    perfumer: "Francis Kurkdjian",
    description: "Uma fragrância âmbar floral. Notas de topo de açafrão, jasmim. Coração de madeira de âmbar, âmbar cinzento. Base de resina de abeto, cedro.",
    ratingAverage: 4.8,
    ratingCount: 1876,
    liquidCategory: "Âmbar",
    liquidColor: "#e08a1e",
    notes: {
      top: ["Especiado", "Floral"],
      heart: ["Âmbar", "Amadeirado"],
      base: ["Amadeirado", "Verde"],
    },
  },
  {
    id: "12",
    name: "J'adore",
    brand: "Dior",
    imageUrl: null,
    imageBackground: "#e36a8d",
    releaseYear: 1999,
    perfumer: "Calice Becker",
    description: "Uma fragrância floral frutada. Notas de topo de pera, melão, magnólia, pêssego, tangerina, bergamota. Coração de jasmim, lírio do vale, tubérosa, frésia, rosa, orquídea, ameixa, violeta. Base de almíscar, baunilha, cedro, amora.",
    ratingAverage: 4.5,
    ratingCount: 4231,
    liquidCategory: "Floral",
    liquidColor: "#e36a8d",
    notes: {
      top: ["Frutado", "Floral", "Cítrico"],
      heart: ["Floral"],
      base: ["Âmbar", "Doce", "Amadeirado", "Frutado"],
    },
  },
];

/**
 * Mock olfactory notes for each perfume
 * Structure: perfumeId -> { top: NoteCategory[], heart: NoteCategory[], base: NoteCategory[] }
 */
export const mockPerfumeNotes: Record<string, Record<"top" | "heart" | "base", NoteCategory[]>> = {
  "1": {
    top: ["Cítrico", "Aromático"],
    heart: ["Floral", "Especiado"],
    base: ["Âmbar", "Amadeirado", "Fumado"],
  },
  "2": {
    top: ["Cítrico"],
    heart: ["Especiado", "Aromático", "Floral"],
    base: ["Amadeirado", "Âmbar"],
  },
  "3": {
    top: ["Cítrico", "Aromático", "Especiado"],
    heart: ["Especiado", "Floral", "Frutado"],
    base: ["Amadeirado", "Âmbar", "Fumado"],
  },
  "4": {
    top: ["Frutado"],
    heart: ["Floral"],
    base: ["Doce", "Amadeirado", "Âmbar"],
  },
  "5": {
    top: ["Frutado", "Cítrico"],
    heart: ["Amadeirado", "Floral"],
    base: ["Amadeirado", "Âmbar", "Doce"],
  },
  "6": {
    top: ["Frutado", "Cítrico"],
    heart: ["Floral", "Verde"],
    base: ["Amadeirado", "Âmbar"],
  },
  "7": {
    top: ["Cítrico"],
    heart: ["Especiado", "Fumado"],
    base: ["Amadeirado", "Âmbar"],
  },
  "8": {
    top: ["Doce", "Floral", "Frutado"],
    heart: ["Floral", "Doce"],
    base: ["Doce", "Amadeirado", "Âmbar"],
  },
  "9": {
    top: ["Cítrico", "Floral", "Aromático"],
    heart: ["Floral", "Verde", "Aquático"],
    base: ["Amadeirado", "Âmbar", "Fumado"],
  },
  "10": {
    top: ["Aromático", "Floral", "Cítrico"],
    heart: ["Especiado", "Floral"],
    base: ["Doce", "Âmbar", "Amadeirado"],
  },
  "11": {
    top: ["Especiado", "Floral"],
    heart: ["Âmbar", "Amadeirado"],
    base: ["Amadeirado", "Verde"],
  },
  "12": {
    top: ["Frutado", "Floral", "Cítrico"],
    heart: ["Floral"],
    base: ["Âmbar", "Doce", "Amadeirado", "Frutado"],
  },
};

import type { Note } from "@/types/note";

/**
 * Get mock notes for a perfume
 */
export function getMockPerfumeNotes(perfumeId: string) {
  return mockPerfumeNotes[perfumeId] ?? { top: [], heart: [], base: [] };
}

/**
 * Convert mock perfume notes (categories) to full Note objects for PerfumeNotes component
 */
export function getMockPerfumeNotesFull(perfumeId: string): { top: Note[]; heart: Note[]; base: Note[] } {
  const mockNotes = getMockPerfumeNotes(perfumeId);

  const convertToNotes = (categories: NoteCategory[], tier: "top" | "heart" | "base"): Note[] => {
    return categories.map((category, index) => ({
      id: `${perfumeId}-${tier}-${index}`,
      name: category,
      category,
      imageUrl: null,
    }));
  };

  return {
    top: convertToNotes(mockNotes.top, "top"),
    heart: convertToNotes(mockNotes.heart, "heart"),
    base: convertToNotes(mockNotes.base, "base"),
  };
}