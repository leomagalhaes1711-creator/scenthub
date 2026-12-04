/**
 * Perfume Database Insertion Script
 * Inserts 20 new perfumes (Arabic + Lattafa/Afnan/Paris Corner/Alhambra/Ajmal) into Supabase
 * Updates database with image URLs (images to be added manually or via Vertex AI)
 *
 * Run with: node scripts/generate-perfume-images.js
 * Requires: SUPABASE_SERVICE_ROLE_KEY in .env.local for admin operations
 */

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Initialize Supabase with service role for admin operations
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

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
// PERFUME DATA - 20 new perfumes
// Schema matches existing perfumes table: id, name, brand_id, image_url, release_year, perfumer, description, image_bg
// =====================================================
const NEW_PERFUMES = [
  // Arabic/Oriental (10)
  {
    id: 'oud-satin-mood',
    name: 'Oud Satin Mood',
    brand_id: 'maison-francis-kurkdjian',
    description: 'Luxuoso e aveludado. Abre com rosa da Bulgária e violeta, coração de oud do Laos e benjoim, fundo de baunilha e âmbar. Um dos oud mais elegantes.',
    release_year: 2015,
    perfumer: 'Francis Kurkdjian',
    image_bg: '#2d1a0a'
  },
  {
    id: 'rose-oud',
    name: 'Rose Oud',
    brand_id: 'kilian',
    description: 'Rosa e oud em perfeita harmonia. Abre com rosa da Turquia e açafrão, coração de oud e patchouli, fundo de âmbar e musgo. Romântico e profundo.',
    release_year: 2013,
    perfumer: 'Calice Becker',
    image_bg: '#3d1a1a'
  },
  {
    id: 'oud-for-greatness',
    name: 'Oud for Greatness',
    brand_id: 'initio',
    description: 'Poderoso e majestoso. Abre com açafrão e noz-moscada, coração de oud puro e lavanda, fundo de patchouli e almíscar. Para ocasiões especiais.',
    release_year: 2018,
    perfumer: 'Maurice Roucel',
    image_bg: '#1a0a0a'
  },
  {
    id: 'amber-oud',
    name: 'Amber Oud',
    brand_id: 'al-haramain',
    description: 'Clássico oriental. Âmbar dourado, oud suave, baunilha e almíscar. Doce, quente e duradouro. Ótimo custo-benefício.',
    release_year: 2018,
    perfumer: 'Al Haramain',
    image_bg: '#c5a03a'
  },
  {
    id: 'layla',
    name: 'Layla',
    brand_id: 'ajmal',
    description: 'Floral oriental feminino/unissex. Abre com bergamota e lichia, coração de rosa, jasmim e íris, fundo de âmbar, baunilha e musk. Doce e sedutor.',
    release_year: 2020,
    perfumer: 'Ajmal',
    image_bg: '#e36a8d'
  },
  {
    id: 'musk-al-mahal',
    name: 'Musk Al Mahal',
    brand_id: 'abdul-samad-al-qurashi',
    description: 'Almíscar puro e refinado. Notas de almíscar branco, âmbar, sândalo e um toque de rosa. Limpo, sensual e extremamente duradouro.',
    release_year: 2010,
    perfumer: 'Abdul Samad Al Qurashi',
    image_bg: '#f2c230'
  },
  {
    id: 'safran-oud',
    name: 'Safran Oud',
    brand_id: 'maison-francis-kurkdjian',
    description: 'Açafrão dourado e oud. Abre com açafrão e bergamota, coração de oud e rosa, fundo de âmbar, baunilha e madeiras. Luminoso e especiado.',
    release_year: 2022,
    perfumer: 'Francis Kurkdjian',
    image_bg: '#c5a03a'
  },
  {
    id: 'oud-ispahan',
    name: 'Oud Ispahan',
    brand_id: 'dior',
    description: 'Rosa persa e oud. Abre com rosa de Ispahan e açafrão, coração de oud e patchouli, fundo de âmbar, sândalo e couro. Opulento.',
    release_year: 2012,
    perfumer: 'François Demachy',
    image_bg: '#3d1a1a'
  },
  {
    id: 'black-oud',
    name: 'Black Oud',
    brand_id: 'montale',
    description: 'Escuro e misterioso. Abre com incenso e especiarias, coração de oud negro, patchouli e rosa, fundo de âmbar, almíscar e couro. Intenso e gótico.',
    release_year: 2011,
    perfumer: 'Pierre Montale',
    image_bg: '#0a0a0a'
  },

  // Lattafa (2)
  {
    id: 'lattafa-asad',
    name: 'Asad',
    brand_id: 'lattafa',
    description: 'Best-seller da Lattafa. Abre com pimenta preta, tabaco e abacaxi, coração de café, patchouli e íris, fundo de âmbar, baunilha e benjoim. Intenso, duradouro e acessível.',
    release_year: 2021,
    perfumer: 'Lattafa',
    image_bg: '#2d1a0a'
  },
  {
    id: 'lattafa-khamrah',
    name: 'Khamrah',
    brand_id: 'lattafa',
    description: 'Gourmand especiado. Abre com canela, noz-moscada e bergamota, coração de tâmaras, pralinê e tuberosa, fundo de baunilha, fava tonka, benjoim e âmbar. Doce, quente e viciante.',
    release_year: 2022,
    perfumer: 'Lattafa',
    image_bg: '#3d1a1a'
  },

  // Afnan (2)
  {
    id: 'afnan-9pm',
    name: '9pm',
    brand_id: 'afnan',
    description: 'Inspirado no Ultra Male. Abre com bergamota, maçã e canela, coração de lavanda, gerânio e cardamomo, fundo de baunilha, fava tonka, âmbar e cedro. Doce, fresco e sedutor.',
    release_year: 2020,
    perfumer: 'Afnan',
    image_bg: '#1a3a5c'
  },
  {
    id: 'afnan-supremacy-silver',
    name: 'Supremacy Silver',
    brand_id: 'afnan',
    description: 'Fresco e elegante. Abre com bergamota, maçã verde e limão, coração de lavanda, gerânio e vetiver, fundo de âmbar, musgo de carvalho e almíscar. Versátil e elegante.',
    release_year: 2022,
    perfumer: 'Afnan',
    image_bg: '#1a3a5c'
  },

  // Paris Corner (2)
  {
    id: 'paris-corner-north-stag',
    name: 'North Stag',
    brand_id: 'paris-corner',
    description: 'Amadeirado âmbar. Abre com bergamota, pimenta rosa e elemi, coração de oud, rosa e patchouli, fundo de âmbar, baunilha, almíscar e cedro. Rico e sofisticado.',
    release_year: 2022,
    perfumer: 'Paris Corner',
    image_bg: '#1a0a0a'
  },
  {
    id: 'paris-corner-emir',
    name: 'Emir',
    brand_id: 'paris-corner',
    description: 'Especiado amadeirado. Abre com açafrão, noz-moscada e cardamomo, coração de rosa, oud e gerânio, fundo de âmbar, patchouli, almíscar e couro. Poderoso e real.',
    release_year: 2021,
    perfumer: 'Paris Corner',
    image_bg: '#3d1a1a'
  },

  // Alhambra (2)
  {
    id: 'alhambra-the-myth',
    name: 'The Myth',
    brand_id: 'alhambra',
    description: 'Âmbar amadeirado. Abre com bergamota, limão e pimenta rosa, coração de rosa, jasmim e patchouli, fundo de âmbar, baunilha, almíscar e musgo. Elegante e duradouro.',
    release_year: 2022,
    perfumer: 'Alhambra',
    image_bg: '#2d1a0a'
  },
  {
    id: 'alhambra-philos',
    name: 'Philos',
    brand_id: 'alhambra',
    description: 'Amadeirado floral. Abre com bergamota, pêra e pimenta rosa, coração de rosa, íris e jasmim, fundo de cedro, sândalo, âmbar e almíscar. Refinado e moderno.',
    release_year: 2023,
    perfumer: 'Alhambra',
    image_bg: '#1a3a5c'
  },

  // Ajmal (2)
  {
    id: 'ajmal-aristocrat',
    name: 'Aristocrat',
    brand_id: 'ajmal',
    description: 'Clássico amadeirado especiado. Abre com bergamota, limão e lavanda, coração de cravo, canela, gerânio e rosa, fundo de sândalo, patchouli, âmbar e musk. Masculino e elegante.',
    release_year: 2018,
    perfumer: 'Ajmal',
    image_bg: '#2d1a0a'
  },
  {
    id: 'ajmal-dahn-al-oudh-moattaq',
    name: 'Dahn Al Oudh Moattaq',
    brand_id: 'ajmal',
    description: 'Óleo de oud puro envelhecido. Notas profundas de oud envelhecido, madeira de agar, couro, tabaco, âmbar e musk. Autêntico, intenso e extremamente duradouro.',
    release_year: 2015,
    perfumer: 'Ajmal',
    image_bg: '#0a0a0a'
  }
];

// =====================================================
// IMAGE BACKGROUND COLORS (for reference)
// =====================================================
const IMAGE_BG_COLORS = {
  'oud-satin-mood': '#2d1a0a',
  'rose-oud': '#3d1a1a',
  'oud-for-greatness': '#1a0a0a',
  'amber-oud': '#c5a03a',
  'layla': '#e36a8d',
  'musk-al-mahal': '#f2c230',
  'safran-oud': '#c5a03a',
  'oud-ispahan': '#3d1a1a',
  'black-oud': '#0a0a0a',
  'lattafa-asad': '#2d1a0a',
  'lattafa-khamrah': '#3d1a1a',
  'afnan-9pm': '#1a3a5c',
  'afnan-supremacy-silver': '#1a3a5c',
  'paris-corner-north-stag': '#1a0a0a',
  'paris-corner-emir': '#3d1a1a',
  'alhambra-the-myth': '#2d1a0a',
  'alhambra-philos': '#1a3a5c',
  'ajmal-aristocrat': '#2d1a0a',
  'ajmal-dahn-al-oudh-moattaq': '#0a0a0a'
};

// =====================================================
// MAIN EXECUTION
// =====================================================
async function main() {
  console.log('🚀 Starting Perfume Database Insertion Pipeline\n');

  // 1. Insert brands
  console.log('📦 Inserting brands...');
  for (const brand of NEW_BRANDS) {
    const { error } = await supabase
      .from('brands')
      .upsert(brand, { onConflict: 'id' });
    if (error) console.error(`  ❌ ${brand.name}:`, error.message);
    else console.log(`  ✅ ${brand.name}`);
  }

  // 2. Insert perfumes (matching existing schema)
  console.log('\n📦 Inserting perfumes...');
  for (const perfume of NEW_PERFUMES) {
    const { error } = await supabase
      .from('perfumes')
      .upsert({
        id: perfume.id,
        name: perfume.name,
        brand_id: perfume.brand_id,
        description: perfume.description,
        release_year: perfume.release_year,
        perfumer: perfume.perfumer,
        image_bg: perfume.image_bg
        // Note: image_url will be added when images are available
        // concentration, gender, liquid_category not in current schema
      }, { onConflict: 'id' });

    if (error) console.error(`  ❌ ${perfume.name}:`, error.message);
    else console.log(`  ✅ ${perfume.name}`);
  }

  // 3. Insert notes
  console.log('\n📝 Inserting perfume notes...');
  for (const perfume of NEW_PERFUMES) {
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

  console.log('\n✅ Database insertion complete!');
  console.log('\n📝 Next steps:');
  console.log('1. Add SUPABASE_SERVICE_ROLE_KEY to .env.local for RLS bypass');
  console.log('2. Generate images manually or via Vertex AI');
  console.log('3. Save as WebP to public/perfumes/<id>.webp');
  console.log('4. Update image_url in database');
}

main().catch(console.error);