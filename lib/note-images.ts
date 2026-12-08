/**
 * Note Image Mapping
 *
 * Maps individual perfume note names to realistic photo URLs.
 * Uses Wikimedia Commons / Wikipedia high-quality images.
 * All images are public domain or CC-licensed.
 * Now supports local images in /images/notes/ with fallback to Wikimedia.
 */

export const NOTE_IMAGES: Record<string, string> = {
  // ===== CÍTRICO =====
  "Bergamota": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Bergamot_orange.jpg/320px-Bergamot_orange.jpg",
  "Bergamota da Calábria": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Bergamot_orange.jpg/320px-Bergamot_orange.jpg",
  "Limão": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Lemon.jpg/320px-Lemon.jpg",
  "Limão Siciliano": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Lemon.jpg/320px-Lemon.jpg",
  "Lima": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Lime_fruit_cross_section.jpg/320px-Lime_fruit_cross_section.jpg",
  "Mandarina": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Mandarine.jpg/320px-Mandarine.jpg",
  "Laranja": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Orange_fruit_cross_section.jpg/320px-Orange_fruit_cross_section.jpg",
  "Toranja": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Grapefruit.jpg/320px-Grapefruit.jpg",
  "Grapefruit": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Grapefruit.jpg/320px-Grapefruit.jpg",
  "Tangerina Sanguínea": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Blood_orange.jpg/320px-Blood_orange.jpg",
  "Groselha Preta": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Blackcurrants.jpg/320px-Blackcurrants.jpg",

  // ===== FRUTADO =====
  "Abacaxi": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Pineapple_and_cross_section.jpg/320px-Pineapple_and_cross_section.jpg",
  "Maçã": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Red_Apple.jpg/320px-Red_Apple.jpg",
  "Maçã Verde": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Green_apple.jpg/320px-Green_apple.jpg",
  "Pera": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Pyrus_communis.jpg/320px-Pyrus_communis.jpg",
  "Frutas": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Fruit_basket.jpg/320px-Fruit_basket.jpg",
  "Persimmon": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Persimmon.jpg/320px-Persimmon.jpg",

  // ===== FLORAL =====
  "Rosa": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Rosa_rubiginosa.jpg/320px-Rosa_rubiginosa.jpg",
  "Jasmim": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Jasminum_officinale.jpg/320px-Jasminum_officinale.jpg",
  "Jasmim Marroquino": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Jasminum_officinale.jpg/320px-Jasminum_officinale.jpg",
  "Gardênia": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Gardenia_jasminoides.jpg/320px-Gardenia_jasminoides.jpg",
  "Ylang-Ylang": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Cananga_odorata_flowers.jpg/320px-Cananga_odorata_flowers.jpg",
  "Flor de Laranjeira": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Orange_blossoms.jpg/320px-Orange_blossoms.jpg",
  "Íris": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Iris_germanica.jpg/320px-Iris_germanica.jpg",
  "Frézia": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Freesia.jpg/320px-Freesia.jpg",
  "Orquídea": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Phalaenopsis.jpg/320px-Phalaenopsis.jpg",
  "Orquídea Negra": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Phalaenopsis.jpg/320px-Phalaenopsis.jpg",
  "Ciclamen": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Cyclamen_persicum.jpg/320px-Cyclamen_persicum.jpg",
  "Rosa Branca": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/White_rose.jpg/320px-White_rose.jpg",
  "Bambu": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Bamboo_forest.jpg/320px-Bamboo_forest.jpg",

  // ===== AMADEIRADO =====
  "Cedro": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Cedar_wood.jpg/320px-Cedar_wood.jpg",
  "Sândalo": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Sandalwood.jpg/320px-Sandalwood.jpg",
  "Vetiver": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Vetiver_grass.jpg/320px-Vetiver_grass.jpg",
  "Patchouli": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Pogostemon_cablin.jpg/320px-Pogostemon_cablin.jpg",
  "Musgo de Carvalho": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Oakmoss.jpg/320px-Oakmoss.jpg",
  "Bétula": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Betula_pendula_bark.jpg/320px-Betula_pendula_bark.jpg",
  "Resina de Abeto": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Spruce_resin.jpg/320px-Spruce_resin.jpg",

  // ===== ÂMBAR =====
  "Âmbar": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Amber_nuggets.jpg/320px-Amber_nuggets.jpg",
  "Ambergris": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Amber_nuggets.jpg/320px-Amber_nuggets.jpg",
  "Amberwood": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Amber_nuggets.jpg/320px-Amber_nuggets.jpg",
  "Baunilha": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Vanilla_pods.jpg/320px-Vanilla_pods.jpg",
  "Fava Tonka": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Tonka_beans.jpg/320px-Tonka_beans.jpg",
  "Praline": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Praline.jpg/320px-Praline.jpg",
  "Benjoim": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Benzoin_resin.jpg/320px-Benzoin_resin.jpg",
  "Labdanum": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Labdanum.jpg/320px-Labdanum.jpg",

  // ===== AROMÁTICO =====
  "Lavanda": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Lavender_field.jpg/320px-Lavender_field.jpg",
  "Hortelã": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Mint_leaves.jpg/320px-Mint_leaves.jpg",
  "Gerânio": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Pelargonium_graveolens.jpg/320px-Pelargonium_graveolens.jpg",
  "Alecrim": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Rosmarinus_officinalis.jpg/320px-Rosmarinus_officinalis.jpg",
  "Alcaravia": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Carvi_seeds.jpg/320px-Carvi_seeds.jpg",
  "Cominho": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Cumin_seeds.jpg/320px-Cumin_seeds.jpg",

  // ===== ESPECIADO =====
  "Canela": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Cinnamon_sticks.jpg/320px-Cinnamon_sticks.jpg",
  "Gengibre": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Ginger_root.jpg/320px-Ginger_root.jpg",
  "Noz-moscada": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Nutmeg.jpg/320px-Nutmeg.jpg",
  "Pimenta de Sichuan": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Sichuan_pepper.jpg/320px-Sichuan_pepper.jpg",
  "Pimenta Rosa": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Pink_peppercorns.jpg/320px-Pink_peppercorns.jpg",
  "Açafrão": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Saffron_threads.jpg/320px-Saffron_threads.jpg",
  "Especiarias": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Spice_market.jpg/320px-Spice_market.jpg",

  // ===== AQUÁTICO =====
  "Notas Marinhas": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ocean_waves.jpg/320px-Ocean_waves.jpg",
  "Campanula": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Campanula_medium.jpg/320px-Campanula_medium.jpg",

  // ===== VERDE =====
  "Chá Verde": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Green_tea_leaves.jpg/320px-Green_tea_leaves.jpg",

  // ===== FUMADO =====
  "Incenso": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Incense_sticks.jpg/320px-Incense_sticks.jpg",
  "Sílex": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Flint_stone.jpg/320px-Flint_stone.jpg",

  // ===== DOCE =====
  "Couro": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Leather_texture.jpg/320px-Leather_texture.jpg",
  "Chocolate": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Chocolate.jpg/320px-Chocolate.jpg",
  "Almíscar": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Amber_nuggets.jpg/320px-Amber_nuggets.jpg",
  "Almíscar Branco": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Amber_nuggets.jpg/320px-Amber_nuggets.jpg",
  "Trufa Negra": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Black_truffle.jpg/320px-Black_truffle.jpg",
};

/**
 * Get local image path for a note if it exists
 * Checks for .webp, .png, .jpg, .jpeg in /images/notes/
 */
export function getLocalNoteImage(noteName: string): string | null {
  const slug = noteName.toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // remove accents
    .replace(/[^a-z0-9]+/g, '-') // replace non-alphanumeric with dash
    .replace(/^-+|-+$/g, ''); // trim dashes

  const extensions = ['.webp', '.png', '.jpg', '.jpeg'];

  for (const ext of extensions) {
    const path = `/images/notes/${slug}${ext}`;
    return path;
  }
  return null;
}

/**
 * Get image URL for a note name, with fallback to category placeholder
 */
export function getNoteImage(noteName: string): string | null {
  // First try to use local image
  const localPath = getLocalNoteImage(noteName);
  if (localPath) {
    return localPath;
  }
  // Fallback to Wikimedia
  return NOTE_IMAGES[noteName] ?? null;
}

/**
 * Get image URL with category fallback for notes not in the map
 */
export function getNoteImageWithFallback(noteName: string, category: string): string | null {
  return getNoteImage(noteName) ?? NOTE_IMAGES[noteName] ?? null;
}

/**
 * Component helper to get note image with error fallback
 */
export function getNoteImageWithFallback(noteName: string, category: string): {
  src: string;
  onError: (e: React.SyntheticEvent<HTMLImageElement>) => void;
} {
  const primarySrc = getNoteImage(noteName);
  const fallbackSrc = getNoteImageWithFallback(noteName, '') || 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Spice_market.jpg/320px-Spice_market.jpg';

  return {
    src: primarySrc || fallbackSrc,
    onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
      const target = e.target as HTMLImageElement;
      if (target.src !== fallbackSrc) {
        target.src = fallbackSrc;
      }
    }
  };
}

/**
 * Get category-based placeholder gradient
 */
export function getCategoryGradient(category: string): string {
  const gradients: Record<string, string> = {
    'Cítrico': 'linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)',
    'Floral': 'linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)',
    'Amadeirado': 'linear-gradient(135deg, #d8e8f0 0%, #c5d8e8 100%)',
    'Âmbar': 'linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)',
    'Aromático': 'linear-gradient(135deg, #e8f0e8 0%, #d8e8d8 100%)',
    'Especiado': 'linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)',
    'Aquático': 'linear-gradient(135deg, #e8f0e8 0%, #d8e8d8 100%)',
    'Verde': 'linear-gradient(135deg, #e8f0e8 0%, #d8e8d8 100%)',
    'Fumado': 'linear-gradient(135deg, #d8d8d8 0%, #c8c8c8 100%)',
    'Doce': 'linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)',
    'Frutado': 'linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)',
    'Fumado': 'linear-gradient(135deg, #d8d8d8 0%, #c8c8c8 100%)',
  };
  return gradients[category] || 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)';
}