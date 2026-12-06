-- =====================================================
-- ScentHub: Pirâmides olfativas para os 20 novos perfumes
-- Execute APÓS rodar insert_new_perfumes.sql e insert_new_perfume_notes.sql
-- Apenas insere notas NOVAS (que não existem no banco) + pirâmides dos 20 perfumes
-- =====================================================

-- =====================================================
-- NOTAS NOVAS (21 notas que NÃO existem no banco)
-- =====================================================
INSERT INTO public.notes (id, name, category) VALUES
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

-- =====================================================
-- TOM FORD (novos)
-- =====================================================

-- Oud Satin Mood (2015)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('oud-satin-mood', 'rosa', 'top'),
  ('oud-satin-mood', 'violeta', 'top'),
  ('oud-satin-mood', 'oud', 'heart'),
  ('oud-satin-mood', 'benjoim', 'heart'),
  ('oud-satin-mood', 'baunilha', 'base'),
  ('oud-satin-mood', 'ambar', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Rose Oud (2013)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('rose-oud', 'rosa', 'top'),
  ('rose-oud', 'acafrao', 'top'),
  ('rose-oud', 'oud', 'heart'),
  ('rose-oud', 'patchouli', 'heart'),
  ('rose-oud', 'ambar', 'base'),
  ('rose-oud', 'musgo', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Oud for Greatness (2018)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('oud-for-greatness', 'acafrao', 'top'),
  ('oud-for-greatness', 'noz-moscada', 'top'),
  ('oud-for-greatness', 'oud', 'heart'),
  ('oud-for-greatness', 'lavanda', 'heart'),
  ('oud-for-greatness', 'patchouli', 'base'),
  ('oud-for-greatness', 'almiscar', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Amber Oud (2018)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('amber-oud', 'ambar', 'top'),
  ('amber-oud', 'oud', 'top'),
  ('amber-oud', 'baunilha', 'heart'),
  ('amber-oud', 'almiscar', 'base'),
  ('amber-oud', 'madeiras', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Layla (2020)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('layla', 'bergamota', 'top'),
  ('layla', 'lichia', 'top'),
  ('layla', 'rosa', 'heart'),
  ('layla', 'jasmim', 'heart'),
  ('layla', 'iris', 'heart'),
  ('layla', 'ambar', 'base'),
  ('layla', 'baunilha', 'base'),
  ('layla', 'musk', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Musk Al Mahal (2010)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('musk-al-mahal', 'almiscar-branco', 'top'),
  ('musk-al-mahal', 'ambar', 'heart'),
  ('musk-al-mahal', 'sandalwood', 'heart'),
  ('musk-al-mahal', 'rosa', 'heart'),
  ('musk-al-mahal', 'ambar', 'base'),
  ('musk-al-mahal', 'madeiras', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Safran Oud (2022)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('safran-oud', 'acafrao', 'top'),
  ('safran-oud', 'bergamota', 'top'),
  ('safran-oud', 'oud', 'heart'),
  ('safran-oud', 'rosa', 'heart'),
  ('safran-oud', 'ambar', 'base'),
  ('safran-oud', 'baunilha', 'base'),
  ('safran-oud', 'madeiras', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Oud Ispahan (2012)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('oud-ispahan', 'rosa', 'top'),
  ('oud-ispahan', 'acafrao', 'top'),
  ('oud-ispahan', 'oud', 'heart'),
  ('oud-ispahan', 'patchouli', 'heart'),
  ('oud-ispahan', 'ambar', 'base'),
  ('oud-ispahan', 'sandalwood', 'base'),
  ('oud-ispahan', 'couro', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Black Oud (2011)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('black-oud', 'incenso', 'top'),
  ('black-oud', 'especiarias', 'top'),
  ('black-oud', 'oud', 'heart'),
  ('black-oud', 'patchouli', 'heart'),
  ('black-oud', 'rosa', 'heart'),
  ('black-oud', 'ambar', 'base'),
  ('black-oud', 'almiscar', 'base'),
  ('black-oud', 'couro', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- LATTAFA
-- =====================================================

-- Asad (2021)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('lattafa-asad', 'pimenta-preta', 'top'),
  ('lattafa-asad', 'tabaco', 'top'),
  ('lattafa-asad', 'abacaxi', 'top'),
  ('lattafa-asad', 'cafe', 'heart'),
  ('lattafa-asad', 'patchouli', 'heart'),
  ('lattafa-asad', 'iris', 'heart'),
  ('lattafa-asad', 'ambar', 'base'),
  ('lattafa-asad', 'baunilha', 'base'),
  ('lattafa-asad', 'benjoim', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Khamrah (2022)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('lattafa-khamrah', 'canela', 'top'),
  ('lattafa-khamrah', 'noz-moscada', 'top'),
  ('lattafa-khamrah', 'bergamota', 'top'),
  ('lattafa-khamrah', 'tamaras', 'heart'),
  ('lattafa-khamrah', 'praline', 'heart'),
  ('lattafa-khamrah', 'tuberosa', 'heart'),
  ('lattafa-khamrah', 'baunilha', 'base'),
  ('lattafa-khamrah', 'fava-tonka', 'base'),
  ('lattafa-khamrah', 'benjoim', 'base'),
  ('lattafa-khamrah', 'ambar', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- AFNAN
-- =====================================================

-- 9pm (2020)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('afnan-9pm', 'bergamota', 'top'),
  ('afnan-9pm', 'maca', 'top'),
  ('afnan-9pm', 'canela', 'top'),
  ('afnan-9pm', 'lavanda', 'heart'),
  ('afnan-9pm', 'geranio', 'heart'),
  ('afnan-9pm', 'cardamomo', 'heart'),
  ('afnan-9pm', 'baunilha', 'base'),
  ('afnan-9pm', 'fava-tonka', 'base'),
  ('afnan-9pm', 'ambar', 'base'),
  ('afnan-9pm', 'cedro', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Supremacy Silver (2022)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('afnan-supremacy-silver', 'bergamota', 'top'),
  ('afnan-supremacy-silver', 'maca-verde', 'top'),
  ('afnan-supremacy-silver', 'limao', 'top'),
  ('afnan-supremacy-silver', 'lavanda', 'heart'),
  ('afnan-supremacy-silver', 'geranio', 'heart'),
  ('afnan-supremacy-silver', 'vetiver', 'heart'),
  ('afnan-supremacy-silver', 'ambar', 'base'),
  ('afnan-supremacy-silver', 'musgo-carvalho', 'base'),
  ('afnan-supremacy-silver', 'almiscar', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- PARIS CORNER
-- =====================================================

-- North Stag (2022)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('paris-corner-north-stag', 'bergamota', 'top'),
  ('paris-corner-north-stag', 'pimenta-rosa', 'top'),
  ('paris-corner-north-stag', 'elemi', 'top'),
  ('paris-corner-north-stag', 'oud', 'heart'),
  ('paris-corner-north-stag', 'rosa', 'heart'),
  ('paris-corner-north-stag', 'patchouli', 'heart'),
  ('paris-corner-north-stag', 'incenso', 'base'),
  ('paris-corner-north-stag', 'fava-tonka', 'base'),
  ('paris-corner-north-stag', 'almiscar', 'base'),
  ('paris-corner-north-stag', 'cedro', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Emir (2021)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('paris-corner-emir', 'acafrao', 'top'),
  ('paris-corner-emir', 'noz-moscada', 'top'),
  ('paris-corner-emir', 'cardamomo', 'top'),
  ('paris-corner-emir', 'rosa', 'heart'),
  ('paris-corner-emir', 'oud', 'heart'),
  ('paris-corner-emir', 'geranio', 'heart'),
  ('paris-corner-emir', 'ambar', 'base'),
  ('paris-corner-emir', 'patchouli', 'base'),
  ('paris-corner-emir', 'almiscar', 'base'),
  ('paris-corner-emir', 'couro', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- ALHAMBRA
-- =====================================================

-- The Myth (2022)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('alhambra-the-myth', 'bergamota', 'top'),
  ('alhambra-the-myth', 'limao', 'top'),
  ('alhambra-the-myth', 'pimenta-rosa', 'top'),
  ('alhambra-the-myth', 'rosa', 'heart'),
  ('alhambra-the-myth', 'jasmim', 'heart'),
  ('alhambra-the-myth', 'patchouli', 'heart'),
  ('alhambra-the-myth', 'ambar', 'base'),
  ('alhambra-the-myth', 'baunilha', 'base'),
  ('alhambra-the-myth', 'almiscar', 'base'),
  ('alhambra-the-myth', 'musgo', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Philos (2023)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('alhambra-philos', 'bergamota', 'top'),
  ('alhambra-philos', 'pera', 'top'),
  ('alhambra-philos', 'pimenta-rosa', 'top'),
  ('alhambra-philos', 'rosa', 'heart'),
  ('alhambra-philos', 'iris', 'heart'),
  ('alhambra-philos', 'jasmim', 'heart'),
  ('alhambra-philos', 'cedro', 'base'),
  ('alhambra-philos', 'sandalwood', 'base'),
  ('alhambra-philos', 'ambar', 'base'),
  ('alhambra-philos', 'almiscar', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- AJMAL
-- =====================================================

-- Aristocrat (2018)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('ajmal-aristocrat', 'bergamota', 'top'),
  ('ajmal-aristocrat', 'limao', 'top'),
  ('ajmal-aristocrat', 'lavanda', 'top'),
  ('ajmal-aristocrat', 'cravo', 'heart'),
  ('ajmal-aristocrat', 'canela', 'heart'),
  ('ajmal-aristocrat', 'geranio', 'heart'),
  ('ajmal-aristocrat', 'rosa', 'heart'),
  ('ajmal-aristocrat', 'sandalwood', 'base'),
  ('ajmal-aristocrat', 'patchouli', 'base'),
  ('ajmal-aristocrat', 'ambar', 'base'),
  ('ajmal-aristocrat', 'musk', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- Dahn Al Oudh Moattaq (2015)
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  ('ajmal-dahn-al-oudh-moattaq', 'oud', 'top'),
  ('ajmal-dahn-al-oudh-moattaq', 'madeira-agar', 'heart'),
  ('ajmal-dahn-al-oudh-moattaq', 'couro', 'heart'),
  ('ajmal-dahn-al-oudh-moattaq', 'tabaco', 'heart'),
  ('ajmal-dahn-al-oudh-moattaq', 'ambar', 'base'),
  ('ajmal-dahn-al-oudh-moattaq', 'musk', 'base')
ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- VERIFICAR
-- =====================================================
SELECT p.id, p.name, b.name as brand,
       COUNT(CASE WHEN pn.type = 'top' THEN 1 END) as topo,
       COUNT(CASE WHEN pn.type = 'heart' THEN 1 END) as coracao,
       COUNT(CASE WHEN pn.type = 'base' THEN 1 END) as base,
       COUNT(*) as total_notas
FROM public.perfumes p
JOIN public.brands b ON p.brand_id = b.id
LEFT JOIN public.perfume_notes pn ON p.id = pn.perfume_id
WHERE p.id IN (
  'oud-satin-mood','rose-oud','oud-for-greatness','amber-oud','layla',
  'musk-al-mahal','safran-oud','oud-ispahan','black-oud',
  'lattafa-asad','lattafa-khamrah','afnan-9pm','afnan-supremacy-silver',
  'paris-corner-north-stag','paris-corner-emir',
  'alhambra-the-myth','alhambra-philos',
  'ajmal-aristocrat','ajmal-dahn-al-oudh-moattaq'
)
GROUP BY p.id, p.name, b.name
ORDER BY p.name;