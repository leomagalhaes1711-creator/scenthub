/**
 * Perfume Image Generation Script
 * Uses Gemini API to generate perfume bottle images consistent with existing style
 * Saves as WebP with transparency to public/perfumes/
 * Updates Supabase database with image URLs
 *
 * Run with: node scripts/generate-perfume-images.js
 */

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Initialize clients
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp-image-generation' });

// =====================================================
// PERFUME DATA - 20 new perfumes to add
// =====================================================
const NEW_PERFUMES = [
  // Arabic/Oriental (10)
  {
    id: 'oud-satin-mood',
    name: 'Oud Satin Mood',
    brand_id: 'maison-francis-kurkdjian',
    description: 'Luxuoso e aveludado. Abre com rosa da Bulgária e violeta, coração de oud do Laos e benjoim, fundo de baunilha e âmbar. Um dos oud mais elegantes.',
    category: 'Âmbar Amadeirado',
    year: 2015,
    perfumer: 'Francis Kurkdjian',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Rosa da Bulgária', 'Violeta'],
      heart: ['Oud do Laos', 'Benjoim'],
      base: ['Baunilha', 'Âmbar']
    }
  },
  {
    id: 'rose-oud',
    name: 'Rose Oud',
    brand_id: 'kilian',
    description: 'Rosa e oud em perfeita harmonia. Abre com rosa da Turquia e açafrão, coração de oud e patchouli, fundo de âmbar e musgo. Romântico e profundo.',
    category: 'Floral Amadeirado',
    year: 2013,
    perfumer: 'Calice Becker',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Rosa da Turquia', 'Açafrão'],
      heart: ['Oud', 'Patchouli'],
      base: ['Âmbar', 'Musgo']
    }
  },
  {
    id: 'oud-for-greatness',
    name: 'Oud for Greatness',
    brand_id: 'initio',
    description: 'Poderoso e majestoso. Abre com açafrão e noz-moscada, coração de oud puro e lavanda, fundo de patchouli e almíscar. Para ocasiões especiais.',
    category: 'Âmbar Amadeirado',
    year: 2018,
    perfumer: 'Maurice Roucel',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Açafrão', 'Noz-moscada'],
      heart: ['Oud Puro', 'Lavanda'],
      base: ['Patchouli', 'Almíscar']
    }
  },
  {
    id: 'amber-oud',
    name: 'Amber Oud',
    brand_id: 'al-haramain',
    description: 'Clássico oriental. Âmbar dourado, oud suave, baunilha e almíscar. Doce, quente e duradouro. Ótimo custo-benefício.',
    category: 'Âmbar Amadeirado',
    year: 2018,
    perfumer: 'Al Haramain',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Âmbar', 'Oud'],
      heart: ['Baunilha', 'Almíscar'],
      base: ['Madeiras', 'Especiarias']
    }
  },
  {
    id: 'layla',
    name: 'Layla',
    brand_id: 'ajmal',
    description: 'Floral oriental feminino/unissex. Abre com bergamota e lichia, coração de rosa, jasmim e íris, fundo de âmbar, baunilha e musk. Doce e sedutor.',
    category: 'Floral Oriental',
    year: 2020,
    perfumer: 'Ajmal',
    concentration: 'EDP',
    gender: 'feminino',
    notes: {
      top: ['Bergamota', 'Lichia'],
      heart: ['Rosa', 'Jasmim', 'Íris'],
      base: ['Âmbar', 'Baunilha', 'Musk']
    }
  },
  {
    id: 'musk-al-mahal',
    name: 'Musk Al Mahal',
    brand_id: 'abdul-samad-al-qurashi',
    description: 'Almíscar puro e refinado. Notas de almíscar branco, âmbar, sândalo e um toque de rosa. Limpo, sensual e extremamente duradouro.',
    category: 'Almíscar',
    year: 2010,
    perfumer: 'Abdul Samad Al Qurashi',
    concentration: 'Óleo/Concentrado',
    gender: 'unissex',
    notes: {
      top: ['Almíscar Branco'],
      heart: ['Âmbar', 'Sândalo'],
      base: ['Rosa', 'Madeiras']
    }
  },
  {
    id: 'safran-oud',
    name: 'Safran Oud',
    brand_id: 'maison-francis-kurkdjian',
    description: 'Açafrão dourado e oud. Abre com açafrão e bergamota, coração de oud e rosa, fundo de âmbar, baunilha e madeiras. Luminoso e especiado.',
    category: 'Especiado Amadeirado',
    year: 2022,
    perfumer: 'Francis Kurkdjian',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Açafrão', 'Bergamota'],
      heart: ['Oud', 'Rosa'],
      base: ['Âmbar', 'Baunilha', 'Madeiras']
    }
  },
  {
    id: 'oud-ispahan',
    name: 'Oud Ispahan',
    brand_id: 'dior',
    description: 'Rosa persa e oud. Abre com rosa de Ispahan e açafrão, coração de oud e patchouli, fundo de âmbar, sândalo e couro. Opulento.',
    category: 'Floral Amadeirado',
    year: 2012,
    perfumer: 'François Demachy',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Rosa de Ispahan', 'Açafrão'],
      heart: ['Oud', 'Patchouli'],
      base: ['Âmbar', 'Sândalo', 'Couro']
    }
  },
  {
    id: 'black-oud',
    name: 'Black Oud',
    brand_id: 'montale',
    description: 'Escuro e misterioso. Abre com incenso e especiarias, coração de oud negro, patchouli e rosa, fundo de âmbar, almíscar e couro. Intenso e gótico.',
    category: 'Âmbar Amadeirado',
    year: 2011,
    perfumer: 'Pierre Montale',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Incenso', 'Especiarias'],
      heart: ['Oud Negro', 'Patchouli', 'Rosa'],
      base: ['Âmbar', 'Almíscar', 'Couro']
    }
  },

  // Lattafa (2)
  {
    id: 'lattafa-asad',
    name: 'Asad',
    brand_id: 'lattafa',
    description: 'Best-seller da Lattafa. Abre com pimenta preta, tabaco e abacaxi, coração de café, patchouli e íris, fundo de âmbar, baunilha e benjoim. Intenso, duradouro e acessível.',
    category: 'Âmbar Amadeirado',
    year: 2021,
    perfumer: 'Lattafa',
    concentration: 'EDP',
    gender: 'masculino',
    notes: {
      top: ['Pimenta Preta', 'Tabaco', 'Abacaxi'],
      heart: ['Café', 'Patchouli', 'Íris'],
      base: ['Âmbar', 'Baunilha', 'Benjoim']
    }
  },
  {
    id: 'lattafa-khamrah',
    name: 'Khamrah',
    brand_id: 'lattafa',
    description: 'Gourmand especiado. Abre com canela, noz-moscada e bergamota, coração de tâmaras, pralinê e tuberosa, fundo de baunilha, fava tonka, benjoim e âmbar. Doce, quente e viciante.',
    category: 'Âmbar Especiado (Gourmand)',
    year: 2022,
    perfumer: 'Lattafa',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Canela', 'Noz-moscada', 'Bergamota'],
      heart: ['Tâmaras', 'Pralinê', 'Tuberosa'],
      base: ['Baunilha', 'Fava Tonka', 'Benjoim', 'Âmbar']
    }
  },

  // Afnan (2)
  {
    id: 'afnan-9pm',
    name: '9pm',
    brand_id: 'afnan',
    description: 'Inspirado no Ultra Male. Abre com bergamota, maçã e canela, coração de lavanda, gerânio e cardamomo, fundo de baunilha, fava tonka, âmbar e cedro. Doce, fresco e sedutor.',
    category: 'Âmbar Amadeirado (Doce)',
    year: 2020,
    perfumer: 'Afnan',
    concentration: 'EDP',
    gender: 'masculino',
    notes: {
      top: ['Bergamota', 'Maçã', 'Canela'],
      heart: ['Lavanda', 'Gerânio', 'Cardamomo'],
      base: ['Baunilha', 'Fava Tonka', 'Âmbar', 'Cedro']
    }
  },
  {
    id: 'afnan-supremacy-silver',
    name: 'Supremacy Silver',
    brand_id: 'afnan',
    description: 'Fresco e elegante. Abre com bergamota, maçã verde e limão, coração de lavanda, gerânio e vetiver, fundo de âmbar, musgo de carvalho e almíscar. Versátil e elegante.',
    category: 'Amadeirado Aromático',
    year: 2022,
    perfumer: 'Afnan',
    concentration: 'EDP',
    gender: 'masculino',
    notes: {
      top: ['Bergamota', 'Maçã Verde', 'Limão'],
      heart: ['Lavanda', 'Gerânio', 'Vetiver'],
      base: ['Âmbar', 'Musgo de Carvalho', 'Almíscar']
    }
  },

  // Paris Corner (2)
  {
    id: 'paris-corner-north-stag',
    name: 'North Stag',
    brand_id: 'paris-corner',
    description: 'Amadeirado âmbar. Abre com bergamota, pimenta rosa e elemi, coração de oud, rosa e patchouli, fundo de âmbar, baunilha, almíscar e cedro. Rico e sofisticado.',
    category: 'Âmbar Amadeirado',
    year: 2022,
    perfumer: 'Paris Corner',
    concentration: 'EDP',
    gender: 'masculino',
    notes: {
      top: ['Bergamota', 'Pimenta Rosa', 'Elemi'],
      heart: ['Oud', 'Rosa', 'Patchouli'],
      base: ['Âmbar', 'Baunilha', 'Almíscar', 'Cedro']
    }
  },
  {
    id: 'paris-corner-emir',
    name: 'Emir',
    brand_id: 'paris-corner',
    description: 'Especiado amadeirado. Abre com açafrão, noz-moscada e cardamomo, coração de rosa, oud e gerânio, fundo de âmbar, patchouli, almíscar e couro. Poderoso e real.',
    category: 'Amadeirado Especiado',
    year: 2021,
    perfumer: 'Paris Corner',
    concentration: 'EDP',
    gender: 'masculino',
    notes: {
      top: ['Açafrão', 'Noz-moscada', 'Cardamomo'],
      heart: ['Rosa', 'Oud', 'Gerânio'],
      base: ['Âmbar', 'Patchouli', 'Almíscar', 'Couro']
    }
  },

  // Alhambra (2)
  {
    id: 'alhambra-the-myth',
    name: 'The Myth',
    brand_id: 'alhambra',
    description: 'Âmbar amadeirado. Abre com bergamota, limão e pimenta rosa, coração de rosa, jasmim e patchouli, fundo de âmbar, baunilha, almíscar e musgo. Elegante e duradouro.',
    category: 'Âmbar Amadeirado',
    year: 2022,
    perfumer: 'Alhambra',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Bergamota', 'Limão', 'Pimenta Rosa'],
      heart: ['Rosa', 'Jasmim', 'Patchouli'],
      base: ['Âmbar', 'Baunilha', 'Almíscar', 'Musgo']
    }
  },
  {
    id: 'alhambra-philos',
    name: 'Philos',
    brand_id: 'alhambra',
    description: 'Amadeirado floral. Abre com bergamota, pêra e pimenta rosa, coração de rosa, íris e jasmim, fundo de cedro, sândalo, âmbar e almíscar. Refinado e moderno.',
    category: 'Amadeirado Floral',
    year: 2023,
    perfumer: 'Alhambra',
    concentration: 'EDP',
    gender: 'unissex',
    notes: {
      top: ['Bergamota', 'Pêra', 'Pimenta Rosa'],
      heart: ['Rosa', 'Íris', 'Jasmim'],
      base: ['Cedro', 'Sândalo', 'Âmbar', 'Almíscar']
    }
  },

  // Ajmal (2)
  {
    id: 'ajmal-aristocrat',
    name: 'Aristocrat',
    brand_id: 'ajmal',
    description: 'Clássico amadeirado especiado. Abre com bergamota, limão e lavanda, coração de cravo, canela, gerânio e rosa, fundo de sândalo, patchouli, âmbar e musk. Masculino e elegante.',
    category: 'Amadeirado Especiado',
    year: 2018,
    perfumer: 'Ajmal',
    concentration: 'EDP',
    gender: 'masculino',
    notes: {
      top: ['Bergamota', 'Limão', 'Lavanda'],
      heart: ['Cravo', 'Canela', 'Gerânio', 'Rosa'],
      base: ['Sândalo', 'Patchouli', 'Âmbar', 'Musk']
    }
  },
  {
    id: 'ajmal-dahn-al-oudh-moattaq',
    name: 'Dahn Al Oudh Moattaq',
    brand_id: 'ajmal',
    description: 'Óleo de oud puro envelhecido. Notas profundas de oud envelhecido, madeira de agar, couro, tabaco, âmbar e musk. Autêntico, intenso e extremamente duradouro.',
    category: 'Puro Oud / Amadeirado',
    year: 2015,
    perfumer: 'Ajmal',
    concentration: 'Óleo/Concentrado',
    gender: 'unissex',
    notes: {
      top: ['Oud Envelhecido'],
      heart: ['Madeira de Agar', 'Couro', 'Tabaco'],
      base: ['Âmbar', 'Musk']
    }
  }
];

// =====================================================
// BRANDS TO INSERT
// =====================================================
const NEW_BRANDS = [
  { id: 'maison-francis-kurkdjian', name: 'Maison Francis Kurkdjian' },
  { id: 'kilian', name: 'Kilian' },
  { id: 'initio', name: 'Initio Parfums Privés' },
  { id: 'al-haramain', name: 'Al Haramain' },
  { id: 'ajmal', name: 'Ajmal' },
  { id: 'abdul-samad-al-qurashi', name: 'Abdul Samad Al Qurashi' },
  { id: 'montale', name: 'Montale' },
  { id: 'lattafa', name: 'Lattafa' },
  { id: 'afnan', name: 'Afnan' },
  { id: 'paris-corner', name: 'Paris Corner' },
  { id: 'alhambra', name: 'Alhambra' }
];

// =====================================================
// GEMINI PROMPT TEMPLATE - Based on existing image analysis
// =====================================================
function buildPrompt(perfume) {
  const bottleShapeHints = {
    'tom-ford': 'arquitetônico, retangular, tampa magnética',
    'creed': 'clássico, cilíndrico, tampa dourada',
    'maison-francis-kurkdjian': 'moderno, retangular limpo, tampa metálica',
    'kilian': 'escultura, tampa artística',
    'initio': 'geométrico, tampa pesada',
    'al-haramain': 'tradicional árabe, ornado',
    'ajmal': 'tradicional, elegante',
    'abdul-samad-al-qurashi': 'frasco de óleo, roll-on ou conta-gotas',
    'montale': 'alumínio fosco, minimalista',
    'lattafa': 'moderno, tampa decorativa',
    'afnan': 'luxuoso, tampa ornamentada',
    'paris-corner': 'elegante, tampa dourada',
    'alhambra': 'mármore/pedra, tampa escultural',
    'ajmal': 'tradicional, tampa dourada',
    'dior': 'clássico luxuoso, tampa pesada',
    'creed': 'clássico, cilíndrico, tampa dourada',
    'versace': 'medusa, dourado, opulento',
    'default': 'elegante, proporções clássicas'
  };

  const brandHint = bottleShapeHints[perfume.brand_id] || bottleShapeHints.default;

  return `Professional product photography of a luxury perfume bottle for "${perfume.name}" by ${perfume.brand_id.replace('-', ' ')}.

STYLE REFERENCE (match exactly):
- Professional studio product photography, 8K resolution
- Clean white/light gray gradient background (seamless)
- Soft, even studio lighting with subtle rim light
- Subtle ground shadow for grounding
- Bottle centered, slight 3/4 angle showing front and side
- Sharp focus on bottle details, crisp edges
- No text, logos, or watermarks on bottle
- Photorealistic, commercial quality

BOTTLE SPECIFICS:
- Brand: ${perfume.brand_id.replace('-', ' ')}
- Style: ${brandHint}
- Color/finish: Premium glass with realistic reflections
- Cap: Detailed, proportional to bottle
- Liquid: Subtle tint suggesting ${perfume.category?.toLowerCase() || 'fragrance'}

LIGHTING:
- Key light: Large softbox from top-left (45°)
- Fill light: Large reflector from right
- Rim light: Subtle edge highlight on right side
- Ground plane: Subtle contact shadow

CAMERA:
- 85mm equivalent, f/8, ISO 100
- Slightly elevated angle (15° down)
- Centered composition with breathing room

OUTPUT:
- Transparent background (alpha channel)
- PNG format with alpha
- High resolution (2048x2048 minimum)
- No background, no shadows baked into alpha`;
}

// =====================================================
// MAIN EXECUTION
// =====================================================
async function main() {
  console.log('🚀 Starting Perfume Image Generation Pipeline\n');

  // 1. Insert brands
  console.log('📦 Inserting brands...');
  for (const brand of NEW_BRANDS) {
    const { error } = await supabase
      .from('brands')
      .upsert(brand, { onConflict: 'id' });
    if (error) console.error(`  ❌ ${brand.name}:`, error.message);
    else console.log(`  ✅ ${brand.name}`);
  }

  // 2. Insert perfumes
  console.log('\n📦 Inserting perfumes...');
  for (const perfume of NEW_PERFUMES) {
    const { error } = await supabase
      .from('perfumes')
      .upsert({
        id: perfume.id,
        name: perfume.name,
        brand_id: perfume.brand_id,
        description: perfume.description,
        release_year: perfume.year,
        perfumer: perfume.perfumer,
        concentration: perfume.concentration,
        gender: perfume.gender,
        liquid_category: perfume.category
      }, { onConflict: 'id' });

    if (error) console.error(`  ❌ ${perfume.name}:`, error.message);
    else console.log(`  ✅ ${perfume.name}`);
  }

  // 3. Insert notes
  console.log('\n📝 Inserting perfume notes...');
  for (const perfume of NEW_PERFUMES) {
    // First ensure notes exist
    const allNotes = [
      ...(perfume.notes?.top || []),
      ...(perfume.notes?.heart || []),
      ...(perfume.notes?.base || [])
    ];

    for (const noteName of allNotes) {
      const noteId = noteName.toLowerCase().replace(/[^a-z0-9]/g, '-');
      await supabase.from('notes').upsert({
        id: noteId,
        name: noteName,
        category: 'Outro'
      }, { onConflict: 'id' });
    }

    // Then link perfume_notes
    const noteLinks = [];
    if (perfume.notes?.top) {
      perfume.notes.top.forEach(n => noteLinks.push({
        perfume_id: perfume.id,
        note_id: n.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        type: 'top'
      }));
    }
    if (perfume.notes?.heart) {
      perfume.notes.heart.forEach(n => noteLinks.push({
        perfume_id: perfume.id,
        note_id: n.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        type: 'heart'
      }));
    }
    if (perfume.notes?.base) {
      perfume.notes.base.forEach(n => noteLinks.push({
        perfume_id: perfume.id,
        note_id: n.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        type: 'base'
      }));
    }

    if (noteLinks.length > 0) {
      const { error } = await supabase
        .from('perfume_notes')
        .upsert(noteLinks, { onConflict: 'perfume_id,note_id,type' });
      if (error) console.error(`  ❌ Notes for ${perfume.name}:`, error.message);
      else console.log(`  ✅ Notes for ${perfume.name}`);
    }
  }

  // 4. Generate images
  console.log('\n🎨 Generating images with Gemini...');
  const imageDir = path.join(__dirname, '..', 'public', 'perfumes');
  if (!fs.existsSync(imageDir)) fs.mkdirSync(imageDir, { recursive: true });

  let successCount = 0;
  let failCount = 0;

  for (const perfume of NEW_PERFUMES) {
    const filename = `${perfume.id}.webp`;
    const filepath = path.join(imageDir, `${perfume.id}.webp`);

    // Skip if already exists
    if (fs.existsSync(filepath)) {
      console.log(`  ⏭️  ${perfume.name} - already exists`);
      continue;
    }

    try {
      console.log(`  🎨 Generating: ${perfume.name}...`);

      const prompt = buildPrompt(perfume);

      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ['IMAGE', 'TEXT'],
          temperature: 0.1,
        }
      });

      const response = result.response;

      // Extract image from response
      let imageBuffer = null;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageBuffer = Buffer.from(part.inlineData.data, 'base64');
          break;
        }
      }

      if (!imageBuffer) {
        throw new Error('No image data in response');
      }

      // Process with sharp: resize, optimize, convert to WebP
      await sharp(imageBuffer)
        .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 85, effort: 6, alphaQuality: 100 })
        .toFile(filepath);

      // Update database with image URL
      const imageUrl = `/perfumes/${perfume.id}.webp`;
      const { error } = await supabase
        .from('perfumes')
        .update({ image_url: imageUrl })
        .eq('id', perfume.id);

      if (error) {
        console.error(`  ❌ DB update failed for ${perfume.name}:`, error.message);
      } else {
        console.log(`  ✅ ${perfume.name} - saved as ${filename}`);
        successCount++;
      }

      // Rate limiting - be nice to API
      await new Promise(r => setTimeout(r, 2000));

    } catch (error) {
      console.error(`  ❌ ${perfume.name}:`, error.message);
      failCount++;
    }
  }

  console.log(`\n📊 Results: ${successCount} succeeded, ${failCount} failed`);
  console.log('✅ Pipeline complete!');
}

main().catch(console.error);