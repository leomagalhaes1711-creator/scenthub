/**
 * Mock perfume data for development
 * Used when database is empty or unavailable
 */

import type { Perfume } from "@/types/perfume";
import type { NoteCategory, Note } from "@/types/note";
import { getNoteImage } from "./note-images";

/**
 * Helper to create a Note object with category mapping
 * In production, this comes from the database
 */
function note(name: string, category: NoteCategory, imageUrl?: string | null): Note {
  return { id: name.toLowerCase().replace(/\s+/g, "-"), name, category, imageUrl: imageUrl ?? getNoteImage(name) };
}

// Category mapping for common notes
const noteCategories: Record<string, NoteCategory> = {
  // Cítrico
  "Bergamota": "Cítrico", "Bergamota da Calábria": "Cítrico", "Limão": "Cítrico", "Limão Siciliano": "Cítrico",
  "Lima": "Cítrico", "Mandarina": "Cítrico", "Laranja": "Cítrico", "Toranja": "Cítrico", "Grapefruit": "Cítrico",
  "Tangerina Sanguínea": "Cítrico", "Groselha Preta": "Cítrico",

  // Frutado
  "Abacaxi": "Frutado", "Maçã": "Frutado", "Maçã Verde": "Frutado", "Pera": "Frutado",
  "Frutas": "Frutado", "Persimmon": "Frutado",

  // Floral
  "Rosa": "Floral", "Jasmim": "Floral", "Jasmim Marroquino": "Floral", "Gardênia": "Floral",
  "Ylang-Ylang": "Floral", "Flor de Laranjeira": "Floral", "Íris": "Floral", "Frézia": "Floral",
  "Orquídea": "Floral", "Orquídea Negra": "Floral", "Ciclamen": "Floral", "Rosa Branca": "Floral",
  "Bambu": "Floral",

  // Amadeirado
  "Cedro": "Amadeirado", "Sândalo": "Amadeirado", "Vetiver": "Amadeirado", "Patchouli": "Amadeirado",
  "Musgo de Carvalho": "Amadeirado", "Bétula": "Amadeirado", "Resina de Abeto": "Amadeirado",

  // Âmbar
  "Âmbar": "Âmbar", "Ambergris": "Âmbar", "Amberwood": "Âmbar", "Baunilha": "Âmbar",
  "Fava Tonka": "Âmbar", "Praline": "Âmbar", "Benjoim": "Âmbar", "Labdanum": "Âmbar",

  // Aromático
  "Lavanda": "Aromático", "Hortelã": "Aromático", "Gerânio": "Aromático", "Alecrim": "Aromático",
  "Alcaravia": "Aromático", "Cominho": "Aromático",

  // Especiado
  "Canela": "Especiado", "Gengibre": "Especiado", "Noz-moscada": "Especiado", "Pimenta de Sichuan": "Especiado",
  "Pimenta Preta": "Especiado", "Pimenta Rosa": "Especiado", "Pimenta Branca": "Especiado", "Açafrão": "Especiado",
  "Especiarias": "Especiado",

  // Aquático
  "Notas Marinhas": "Aquático", "Campanula": "Aquático",

  // Verde
  "Chá Verde": "Verde",

  // Fumado
  "Incenso": "Fumado", "Sílex": "Fumado",

  // Doce
  "Couro": "Doce", "Chocolate": "Doce", "Almíscar": "Doce", "Almíscar Branco": "Doce",
  "Trufa Negra": "Doce",
};

export const mockPerfumes: Perfume[] = [
  {
    id: "1",
    name: "1 Million",
    brand: "Paco Rabanne",
    imageUrl: null,
    imageBackground: "#E8C547",
    releaseYear: 2008,
    perfumer: "Christophe Raynaud, Olivier Pescheux",
    description:
      "Uma fragrância amadeirada e picante para o homem que vive a vida ao máximo. Notas de tangerina sanguínea, hortelã e grapefruit na abertura, coração de canela, especiarias e rosa, base de âmbar, couro e patchouli.",
    ratingAverage: 4.3,
    ratingCount: 1247,
    liquidCategory: "Amadeirado",
    liquidColor: "#8B6B3D",
    notes: {
      top: [note("Tangerina Sanguínea", noteCategories["Tangerina Sanguínea"]), note("Hortelã", noteCategories["Hortelã"]), note("Grapefruit", noteCategories["Grapefruit"])],
      heart: [note("Canela", noteCategories["Canela"]), note("Especiarias", noteCategories["Especiarias"]), note("Rosa", noteCategories["Rosa"])],
      base: [note("Âmbar", noteCategories["Âmbar"]), note("Couro", noteCategories["Couro"]), note("Patchouli", noteCategories["Patchouli"])],
    },
  },
  {
    id: "2",
    name: "Sauvage",
    brand: "Dior",
    imageUrl: null,
    imageBackground: "#1A1A2E",
    releaseYear: 2015,
    perfumer: "François Demachy",
    description:
      "Uma composição radicalmente fresca, bruta e nobre ao mesmo tempo. A bergamota da Calábria traz frescor, a pimenta de Sichuan adiciona picância, e o ambroxan na base cria uma assinatura amadeirada ambarada marcante.",
    ratingAverage: 4.5,
    ratingCount: 2156,
    liquidCategory: "Aromático",
    liquidColor: "#2D5A3D",
    notes: {
      top: [note("Bergamota da Calábria", noteCategories["Bergamota da Calábria"]), note("Pimenta de Sichuan", noteCategories["Pimenta de Sichuan"])],
      heart: [note("Gerânio", noteCategories["Gerânio"]), note("Lavanda", noteCategories["Lavanda"]), note("Vetiver", noteCategories["Vetiver"]), note("Patchouli", noteCategories["Patchouli"])],
      base: [note("Ambroxan", noteCategories["Ambroxan"]), note("Cedro", noteCategories["Cedro"]), note("Labdanum", noteCategories["Labdanum"])],
    },
  },
  {
    id: "3",
    name: "Bleu de Chanel",
    brand: "Chanel",
    imageUrl: null,
    imageBackground: "#1E3A5F",
    releaseYear: 2010,
    perfumer: "Jacques Polge",
    description:
      "Uma fragrância amadeirada aromática que revela um espírito de liberdade. Notas cítricas vibrantes, gengibre e noz-moscada no coração, fundo amadeirado de sândalo, cedro e incenso.",
    ratingAverage: 4.4,
    ratingCount: 1892,
    liquidCategory: "Amadeirado",
    liquidColor: "#2C3E50",
    notes: {
      top: [note("Limão", noteCategories["Limão"]), note("Bergamota", noteCategories["Bergamota"]), note("Hortelã", noteCategories["Hortelã"]), note("Gengibre", noteCategories["Gengibre"]), note("Noz-moscada", noteCategories["Noz-moscada"])],
      heart: [note("Jasmim", noteCategories["Jasmim"]), note("Incenso", noteCategories["Incenso"]), note("Cedro", noteCategories["Cedro"]), note("Patchouli", noteCategories["Patchouli"])],
      base: [note("Sândalo", noteCategories["Sândalo"]), note("Âmbar", noteCategories["Âmbar"]), note("Musgo de Carvalho", noteCategories["Musgo de Carvalho"]), note("Vetiver", noteCategories["Vetiver"]), note("Almíscar Branco", noteCategories["Almíscar Branco"])],
    },
  },
  {
    id: "4",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    imageUrl: null,
    imageBackground: "#F4C2C2",
    releaseYear: 2012,
    perfumer: "Olivier Polge, Dominique Ropion, Anne Flipo",
    description:
      "Uma declaração de felicidade em forma de fragrância. Íris nobre e patchouli na base, coração de jasmim e flor de laranjeira, abertura de groselha preta e pera.",
    ratingAverage: 4.6,
    ratingCount: 3421,
    liquidCategory: "Floral",
    liquidColor: "#D47A8A",
    notes: {
      top: [note("Groselha Preta", noteCategories["Groselha Preta"]), note("Pera", noteCategories["Pera"])],
      heart: [note("Íris", noteCategories["Íris"]), note("Jasmim", noteCategories["Jasmim"]), note("Flor de Laranjeira", noteCategories["Flor de Laranjeira"])],
      base: [note("Patchouli", noteCategories["Patchouli"]), note("Baunilha", noteCategories["Baunilha"]), note("Praline", noteCategories["Praline"]), note("Fava Tonka", noteCategories["Fava Tonka"])],
    },
  },
  {
    id: "5",
    name: "Aventus",
    brand: "Creed",
    imageUrl: null,
    imageBackground: "#2D1B1B",
    releaseYear: 2010,
    perfumer: "Olivier Creed, Erwin Creed",
    description:
      "Inspirado na vida dramática de um imperador histórico. Abacaxi e groselha preta na abertura, bétula e patchouli no coração, musgo de carvalho e baunilha na base.",
    ratingAverage: 4.7,
    ratingCount: 987,
    liquidCategory: "Frutado",
    liquidColor: "#8B4513",
    notes: {
      top: [note("Abacaxi", noteCategories["Abacaxi"]), note("Groselha Preta", noteCategories["Groselha Preta"]), note("Bergamota", noteCategories["Bergamota"]), note("Maçã", noteCategories["Maçã"])],
      heart: [note("Bétula", noteCategories["Bétula"]), note("Patchouli", noteCategories["Patchouli"]), note("Jasmim Marroquino", noteCategories["Jasmim Marroquino"]), note("Rosa", noteCategories["Rosa"])],
      base: [note("Musgo de Carvalho", noteCategories["Musgo de Carvalho"]), note("Baunilha", noteCategories["Baunilha"]), note("Ambergris", noteCategories["Ambergris"]), note("Almíscar", noteCategories["Almíscar"])],
    },
  },
  {
    id: "6",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    imageUrl: null,
    imageBackground: "#D4A537",
    releaseYear: 2015,
    perfumer: "Francis Kurkdjian",
    description:
      "Uma fragrância luminosa e sofisticada. Açafrão e jasmim criam um coração floral-especiado, enquanto âmbar cinzento e cedro formam uma base amadeirada ambarada única.",
    ratingAverage: 4.8,
    ratingCount: 1567,
    liquidCategory: "Âmbar",
    liquidColor: "#C9963C",
    notes: {
      top: [note("Açafrão", noteCategories["Açafrão"]), note("Jasmim", noteCategories["Jasmim"])],
      heart: [note("Amberwood", noteCategories["Amberwood"]), note("Ambergris", noteCategories["Ambergris"])],
      base: [note("Resina de Abeto", noteCategories["Resina de Abeto"]), note("Cedro", noteCategories["Cedro"])],
    },
  },
  {
    id: "7",
    name: "Black Orchid",
    brand: "Tom Ford",
    imageUrl: null,
    imageBackground: "#0D0D0D",
    releaseYear: 2006,
    perfumer: "David Apel, Pierre Negrin",
    description:
      "Uma fragrância luxuosa e sensual. Trufa negra e ylang-ylang na abertura, orquídea negra e flor de laranjeira no coração, patchouli, baunilha e vetiver na base.",
    ratingAverage: 4.4,
    ratingCount: 1123,
    liquidCategory: "Floral",
    liquidColor: "#1A1A1A",
    notes: {
      top: [note("Trufa Negra", noteCategories["Trufa Negra"]), note("Ylang-Ylang", noteCategories["Ylang-Ylang"]), note("Bergamota", noteCategories["Bergamota"]), note("Gardênia", noteCategories["Gardênia"])],
      heart: [note("Orquídea Negra", noteCategories["Orquídea Negra"]), note("Flor de Laranjeira", noteCategories["Flor de Laranjeira"]), note("Jasmim", noteCategories["Jasmim"]), note("Frutas", noteCategories["Frutas"])],
      base: [note("Patchouli", noteCategories["Patchouli"]), note("Baunilha", noteCategories["Baunilha"]), note("Vetiver", noteCategories["Vetiver"]), note("Sândalo", noteCategories["Sândalo"]), note("Incenso", noteCategories["Incenso"]), note("Âmbar", noteCategories["Âmbar"]), note("Chocolate", noteCategories["Chocolate"])],
    },
  },
  {
    id: "8",
    name: "Light Blue",
    brand: "Dolce & Gabbana",
    imageUrl: null,
    imageBackground: "#87CEEB",
    releaseYear: 2001,
    perfumer: "Olivier Cresp",
    description:
      "Uma fragrância fresca e frutada que captura a essência do verão siciliano. Maçã verde e limão siciliano na abertura, jasmim e bambu no coração, cedro e almíscar na base.",
    ratingAverage: 4.2,
    ratingCount: 2341,
    liquidCategory: "Aquático",
    liquidColor: "#4A90D9",
    notes: {
      top: [note("Maçã Verde", noteCategories["Maçã Verde"]), note("Limão Siciliano", noteCategories["Limão Siciliano"]), note("Campanula", noteCategories["Campanula"])],
      heart: [note("Jasmim", noteCategories["Jasmim"]), note("Bambu", noteCategories["Bambu"]), note("Rosa Branca", noteCategories["Rosa Branca"])],
      base: [note("Cedro", noteCategories["Cedro"]), note("Almíscar", noteCategories["Almíscar"]), note("Âmbar", noteCategories["Âmbar"])],
    },
  },
  {
    id: "9",
    name: "Terre d'Hermès",
    brand: "Hermès",
    imageUrl: null,
    imageBackground: "#D2691E",
    releaseYear: 2006,
    perfumer: "Jean-Claude Ellena",
    description:
      "Uma narrativa simbólica em torno da matéria e da sua transformação. Laranja e toranja na abertura, sílex e gerânio no coração, cedro, vetiver e benjoim na base.",
    ratingAverage: 4.5,
    ratingCount: 1654,
    liquidCategory: "Amadeirado",
    liquidColor: "#B87333",
    notes: {
      top: [note("Laranja", noteCategories["Laranja"]), note("Toranja", noteCategories["Toranja"])],
      heart: [note("Sílex", noteCategories["Sílex"]), note("Gerânio", noteCategories["Gerânio"]), note("Pimenta Rosa", noteCategories["Pimenta Rosa"])],
      base: [note("Cedro", noteCategories["Cedro"]), note("Vetiver", noteCategories["Vetiver"]), note("Benjoim", noteCategories["Benjoim"]), note("Patchouli", noteCategories["Patchouli"])],
    },
  },
  {
    id: "10",
    name: "Flowerbomb",
    brand: "Viktor & Rolf",
    imageUrl: null,
    imageBackground: "#E8B4B8",
    releaseYear: 2005,
    perfumer: "Olivier Polge, Carlos Benaim, Domitille Berthier",
    description:
      "Uma explosão floral de jasmim, frésia e rosa, enriquecida com patchouli e baunilha. Uma fragrância ultra-feminina e viciante.",
    ratingAverage: 4.4,
    ratingCount: 1876,
    liquidCategory: "Floral",
    liquidColor: "#D8959A",
    notes: {
      top: [note("Bergamota", noteCategories["Bergamota"]), note("Chá Verde", noteCategories["Chá Verde"]), note("Frézia", noteCategories["Frézia"])],
      heart: [note("Jasmim", noteCategories["Jasmim"]), note("Rosa", noteCategories["Rosa"]), note("Orquídea", noteCategories["Orquídea"]), note("Ciclamen", noteCategories["Ciclamen"])],
      base: [note("Patchouli", noteCategories["Patchouli"]), note("Baunilha", noteCategories["Baunilha"]), note("Almíscar", noteCategories["Almíscar"])],
    },
  },
  {
    id: "11",
    name: "Acqua di Giò",
    brand: "Giorgio Armani",
    imageUrl: null,
    imageBackground: "#5DADEC",
    releaseYear: 1996,
    perfumer: "Alberto Morillas",
    description:
      "Uma fragrância aquática marinha icônica. Notas marinhas e bergamota na abertura, jasmim, alecrim e persimmon no coração, patchouli, musgo de carvalho e almíscar na base.",
    ratingAverage: 4.3,
    ratingCount: 2987,
    liquidCategory: "Aquático",
    liquidColor: "#3A8FD9",
    notes: {
      top: [note("Notas Marinhas", noteCategories["Notas Marinhas"]), note("Bergamota", noteCategories["Bergamota"]), note("Limão", noteCategories["Limão"]), note("Lima", noteCategories["Lima"]), note("Mandarina", noteCategories["Mandarina"]), note("Jasmim", noteCategories["Jasmim"])],
      heart: [note("Alecrim", noteCategories["Alecrim"]), note("Persimmon", noteCategories["Persimmon"]), note("Notas Marinhas", noteCategories["Notas Marinhas"]), note("Jasmim", noteCategories["Jasmim"])],
      base: [note("Patchouli", noteCategories["Patchouli"]), note("Musgo de Carvalho", noteCategories["Musgo de Carvalho"]), note("Almíscar", noteCategories["Almíscar"]), note("Cedro", noteCategories["Cedro"]), note("Âmbar", noteCategories["Âmbar"])],
    },
  },
  {
    id: "12",
    name: "Le Male",
    brand: "Jean Paul Gaultier",
    imageUrl: null,
    imageBackground: "#4A4E69",
    releaseYear: 1995,
    perfumer: "Francis Kurkdjian",
    description:
      "Uma fragrância oriental fougère icônica. Hortelã, lavanda e bergamota na abertura, canela, alcaravia e flor de laranjeira no coração, baunilha, fava tonka, âmbar e sândalo na base.",
    ratingAverage: 4.4,
    ratingCount: 2103,
    liquidCategory: "Aromático",
    liquidColor: "#3D405B",
    notes: {
      top: [note("Hortelã", noteCategories["Hortelã"]), note("Lavanda", noteCategories["Lavanda"]), note("Bergamota", noteCategories["Bergamota"]), note("Alcaravia", noteCategories["Alcaravia"])],
      heart: [note("Canela", noteCategories["Canela"]), note("Alcaravia", noteCategories["Alcaravia"]), note("Flor de Laranjeira", noteCategories["Flor de Laranjeira"]), note("Cominho", noteCategories["Cominho"])],
      base: [note("Baunilha", noteCategories["Baunilha"]), note("Fava Tonka", noteCategories["Fava Tonka"]), note("Âmbar", noteCategories["Âmbar"]), note("Sândalo", noteCategories["Sândalo"]), note("Cedro", noteCategories["Cedro"])],
    },
  },
];

/**
<<<<<<< HEAD
 * Get mock perfumes filtered by query
 */
export function getMockPerfumes(query?: string): Perfume[] {
  if (!query) return mockPerfumes;

  const term = query.toLowerCase().trim();
  return mockPerfumes.filter(
    (p) =>
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term),
  );
}

/**
 * Get mock perfume by ID
 */
export function getMockPerfumeById(id: string): Perfume | null {
  return mockPerfumes.find((p) => p.id === id) ?? null;
}

/**
 * Get mock popular perfumes
 */
export function getMockPopularPerfumes(limit = 4): Perfume[] {
  return [...mockPerfumes]
    .sort((a, b) => b.ratingCount - a.ratingCount)
    .slice(0, limit);
}

/**
 * Get mock top rated perfumes
 */
export function getMockTopRatedPerfumes(limit = 4): Perfume[] {
  return [...mockPerfumes]
    .filter((p) => p.ratingCount > 0)
    .sort((a, b) => b.ratingAverage - a.ratingAverage || b.ratingCount - a.ratingCount)
    .slice(0, limit);
}

/**
 * Mock olfactory notes for each perfume (categories only)
 * Structure: perfumeId -> { top: NoteCategory[], heart: NoteCategory[], base: NoteCategory[] }
 */
export const mockPerfumeNotes: Record<string, Record<"top" | "heart" | "base", NoteCategory[]>> = {
  "1": { top: ["Cítrico", "Aromático"], heart: ["Floral", "Especiado"], base: ["Âmbar", "Amadeirado", "Fumado"] },
  "2": { top: ["Cítrico"], heart: ["Especiado", "Aromático", "Floral"], base: ["Amadeirado", "Âmbar"] },
  "3": { top: ["Cítrico", "Aromático", "Especiado"], heart: ["Especiado", "Floral", "Frutado"], base: ["Amadeirado", "Âmbar", "Fumado"] },
  "4": { top: ["Frutado"], heart: ["Floral"], base: ["Doce", "Amadeirado", "Âmbar"] },
  "5": { top: ["Frutado", "Cítrico"], heart: ["Amadeirado", "Floral"], base: ["Amadeirado", "Âmbar", "Doce"] },
  "6": { top: ["Frutado", "Cítrico"], heart: ["Floral", "Verde"], base: ["Amadeirado", "Âmbar"] },
  "7": { top: ["Cítrico"], heart: ["Especiado", "Fumado"], base: ["Amadeirado", "Âmbar"] },
  "8": { top: ["Doce", "Floral", "Frutado"], heart: ["Floral", "Doce"], base: ["Doce", "Amadeirado", "Âmbar"] },
  "9": { top: ["Cítrico", "Floral", "Aromático"], heart: ["Floral", "Verde", "Aquático"], base: ["Amadeirado", "Âmbar", "Fumado"] },
  "10": { top: ["Aromático", "Floral", "Cítrico"], heart: ["Especiado", "Floral"], base: ["Doce", "Âmbar", "Amadeirado"] },
  "11": { top: ["Especiado", "Floral"], heart: ["Âmbar", "Amadeirado"], base: ["Amadeirado", "Verde"] },
  "12": { top: ["Frutado", "Floral", "Cítrico"], heart: ["Floral"], base: ["Âmbar", "Doce", "Amadeirado", "Frutado"] },
};

/**
 * Get mock notes for a perfume (categories only)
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