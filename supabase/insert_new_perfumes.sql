-- =====================================================
-- ScentHub: Insert 20 New Perfumes (Arabic + Niche Brands)
-- Run this in Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. INSERT BRANDS
-- =====================================================
INSERT INTO public.brands (id, name) VALUES
('maison-francis-kurkdjian', 'Maison Francis Kurkdjian'),
('kilian', 'Kilian'),
('initio', 'Initio Parfums Privés'),
('al-haramain', 'Al Haramain'),
('ajmal', 'Ajmal'),
('abdul-samad-al-qurashi', 'Abdul Samad Al Qurashi'),
('montale', 'Montale'),
('lattafa', 'Lattafa'),
('afnan', 'Afnan'),
('paris-corner', 'Paris Corner'),
('alhambra', 'Alhambra')
ON CONFLICT (id) DO NOTHING;

-- =====================================================
-- 2. INSERT PERFUMES (matching existing schema)
-- =====================================================
INSERT INTO public.perfumes (id, name, brand_id, description, release_year, perfumer, image_bg) VALUES
-- Arabic/Oriental (10)
('oud-satin-mood', 'Oud Satin Mood', 'maison-francis-kurkdjian', 'Luxuoso e aveludado. Abre com rosa da Bulgária e violeta, coração de oud do Laos e benjoim, fundo de baunilha e âmbar. Um dos oud mais elegantes.', 2015, 'Francis Kurkdjian', '#2d1a0a'),
('rose-oud', 'Rose Oud', 'kilian', 'Rosa e oud em perfeita harmonia. Abre com rosa da Turquia e açafrão, coração de oud e patchouli, fundo de âmbar e musgo. Romântico e profundo.', 2013, 'Calice Becker', '#3d1a1a'),
('oud-for-greatness', 'Oud for Greatness', 'initio', 'Poderoso e majestoso. Abre com açafrão e noz-moscada, coração de oud puro e lavanda, fundo de patchouli e almíscar. Para ocasiões especiais.', 2018, 'Maurice Roucel', '#1a0a0a'),
('amber-oud', 'Amber Oud', 'al-haramain', 'Clássico oriental. Âmbar dourado, oud suave, baunilha e almíscar. Doce, quente e duradouro. Ótimo custo-benefício.', 2018, 'Al Haramain', '#c5a03a'),
('layla', 'Layla', 'ajmal', 'Floral oriental feminino/unissex. Abre com bergamota e lichia, coração de rosa, jasmim e íris, fundo de âmbar, baunilha e musk. Doce e sedutor.', 2020, 'Ajmal', '#e36a8d'),
('musk-al-mahal', 'Musk Al Mahal', 'abdul-samad-al-qurashi', 'Almíscar puro e refinado. Notas de almíscar branco, âmbar, sândalo e um toque de rosa. Limpo, sensual e extremamente duradouro.', 2010, 'Abdul Samad Al Qurashi', '#f2c230'),
('safran-oud', 'Safran Oud', 'maison-francis-kurkdjian', 'Açafrão dourado e oud. Abre com açafrão e bergamota, coração de oud e rosa, fundo de âmbar, baunilha e madeiras. Luminoso e especiado.', 2022, 'Francis Kurkdjian', '#c5a03a'),
('oud-ispahan', 'Oud Ispahan', 'dior', 'Rosa persa e oud. Abre com rosa de Ispahan e açafrão, coração de oud e patchouli, fundo de âmbar, sândalo e couro. Opulento.', 2012, 'François Demachy', '#3d1a1a'),
('black-oud', 'Black Oud', 'montale', 'Escuro e misterioso. Abre com incenso e especiarias, coração de oud negro, patchouli e rosa, fundo de âmbar, almíscar e couro. Intenso e gótico.', 2011, 'Pierre Montale', '#0a0a0a'),

-- Lattafa (2)
('lattafa-asad', 'Asad', 'lattafa', 'Best-seller da Lattafa. Abre com pimenta preta, tabaco e abacaxi, coração de café, patchouli e íris, fundo de âmbar, baunilha e benjoim. Intenso, duradouro e acessível.', 2021, 'Lattafa', '#2d1a0a'),
('lattafa-khamrah', 'Khamrah', 'lattafa', 'Gourmand especiado. Abre com canela, noz-moscada e bergamota, coração de tâmaras, pralinê e tuberosa, fundo de baunilha, fava tonka, benjoim e âmbar. Doce, quente e viciante.', 2022, 'Lattafa', '#3d1a1a'),

-- Afnan (2)
('afnan-9pm', '9pm', 'afnan', 'Inspirado no Ultra Male. Abre com bergamota, maçã e canela, coração de lavanda, gerânio e cardamomo, fundo de baunilha, fava tonka, âmbar e cedro. Doce, fresco e sedutor.', 2020, 'Afnan', '#1a3a5c'),
('afnan-supremacy-silver', 'Supremacy Silver', 'afnan', 'Fresco e elegante. Abre com bergamota, maçã verde e limão, coração de lavanda, gerânio e vetiver, fundo de âmbar, musgo de carvalho e almíscar. Versátil e elegante.', 2022, 'Afnan', '#1a3a5c'),

-- Paris Corner (2)
('paris-corner-north-stag', 'North Stag', 'paris-corner', 'Amadeirado âmbar. Abre com bergamota, pimenta rosa e elemi, coração de oud, rosa e patchouli, fundo de âmbar, baunilha, almíscar e cedro. Rico e sofisticado.', 2022, 'Paris Corner', '#1a0a0a'),
('paris-corner-emir', 'Emir', 'paris-corner', 'Especiado amadeirado. Abre com açafrão, noz-moscada e cardamomo, coração de rosa, oud e gerânio, fundo de âmbar, patchouli, almíscar e couro. Poderoso e real.', 2021, 'Paris Corner', '#3d1a1a'),

-- Alhambra (2)
('alhambra-the-myth', 'The Myth', 'alhambra', 'Âmbar amadeirado. Abre com bergamota, limão e pimenta rosa, coração de rosa, jasmim e patchouli, fundo de âmbar, baunilha, almíscar e musgo. Elegante e duradouro.', 2022, 'Alhambra', '#2d1a0a'),
('alhambra-philos', 'Philos', 'alhambra', 'Amadeirado floral. Abre com bergamota, pêra e pimenta rosa, coração de rosa, íris e jasmim, fundo de cedro, sândalo, âmbar e almíscar. Refinado e moderno.', 2023, 'Alhambra', '#1a3a5c'),

-- Ajmal (2)
('ajmal-aristocrat', 'Aristocrat', 'ajmal', 'Clássico amadeirado especiado. Abre com bergamota, limão e lavanda, coração de cravo, canela, gerânio e rosa, fundo de sândalo, patchouli, âmbar e musk. Masculino e elegante.', 2018, 'Ajmal', '#2d1a0a'),
('ajmal-dahn-al-oudh-moattaq', 'Dahn Al Oudh Moattaq', 'ajmal', 'Óleo de oud puro envelhecido. Notas profundas de oud envelhecido, madeira de agar, couro, tabaco, âmbar e musk. Autêntico, intenso e extremamente duradouro.', 2015, 'Ajmal', '#0a0a0a')

ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  brand_id = EXCLUDED.brand_id,
  description = EXCLUDED.description,
  release_year = EXCLUDED.release_year,
  perfumer = EXCLUDED.perfumer,
  image_bg = EXCLUDED.image_bg;

-- =====================================================
-- 3. INSERT NOTES (only 21 NEW notes not already in DB)
-- =====================================================
INSERT INTO public.notes (id, name, category) VALUES
  -- 21 truly new notes (not in database)
  ('labdano', 'Labdano', 'Âmbar'),
  ('estoraque', 'Estoraque', 'Âmbar'),
  ('cistus', 'Cistus', 'Âmbar'),
  ('folha-violeta', 'Folha de Violeta', 'Verde'),
  ('galbano', 'Galbano', 'Verde'),
  ('hiedra', 'Hiedra', 'Verde'),
  ('grama', 'Grama', 'Verde'),
  ('tomate', 'Tomate', 'Verde'),
  ('cenoura', 'Cenoura', 'Verde'),
  ('manga', 'Manga', 'Frutado'),
  ('framboesa', 'Framboesa', 'Frutado'),
  ('amora', 'Amora', 'Frutado'),
  ('pessego', 'Pêssego', 'Frutado'),
  ('ameixa', 'Ameixa', 'Frutado'),
  ('figo', 'Figo', 'Frutado'),
  ('manga-verde', 'Manga Verde', 'Frutado'),
  ('groselha', 'Groselha', 'Frutado'),
  ('kiwi', 'Kiwi', 'Frutado'),
  ('melancia', 'Melancia', 'Frutado'),
  ('rum', 'Rum', 'Frutado'),
  ('osmanthus', 'Osmanthus', 'Floral')
ON CONFLICT (name) DO NOTHING;