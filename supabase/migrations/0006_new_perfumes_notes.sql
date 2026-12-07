-- =====================================================
-- ScentHub: Pirâmides olfativas para os 50 novos perfumes
-- Usa IDs de notas consistentes com migrações existentes
-- =====================================================

-- 1. NOTAS NOVAS (apenas as que não existem ainda)
-- Categorias válidas: Cítrico, Frutado, Floral, Amadeirado, Âmbar, Aromático, Especiado, Aquático, Verde, Fumado, Doce
insert into public.notes (id, name, category) values
  -- Cítrico
  ('bergamota-calabria', 'Bergamota da Calábria', 'Cítrico'),
  ('tangerina-sanguinea', 'Tangerina Sanguínea', 'Cítrico'),
  ('grapefruit', 'Grapefruit', 'Cítrico'),
  ('lima', 'Lima', 'Cítrico'),
  ('mandarina', 'Mandarina', 'Cítrico'),
  ('laranja-sanguinea', 'Laranja Sanguínea', 'Cítrico'),
  ('limao-siciliano', 'Limão Siciliano', 'Cítrico'),
  ('yuzu', 'Yuzu', 'Cítrico'),
  ('pomerania', 'Pomerânia', 'Cítrico'),
  ('cidra', 'Cidra', 'Cítrico'),

  -- Frutado (notas que não existem: abacaxi, groselha-negra, pera já existem em 0004)
  ('maca', 'Maçã', 'Frutado'),
  ('maca-verde', 'Maçã Verde', 'Frutado'),
  ('persimmon', 'Persimmon', 'Frutado'),
  ('framboesa', 'Framboesa', 'Frutado'),
  ('amora', 'Amora', 'Frutado'),
  ('cassis', 'Cassis', 'Frutado'),
  ('pessego', 'Pêssego', 'Frutado'),
  ('ameixa', 'Ameixa', 'Frutado'),
  ('figo', 'Figo', 'Frutado'),
  ('coco', 'Coco', 'Frutado'),

  -- Floral (jasmim, rosa, flor-de-laranjeira, geranio, peonia, sandalo já existem)
  ('jasmim-marrokino', 'Jasmim Marroquino', 'Floral'),
  ('gardenia', 'Gardênia', 'Floral'),
  ('ylang-ylang', 'Ylang-Ylang', 'Floral'),
  ('iris', 'Íris', 'Floral'),  -- existe como 'iris' em 0004
  ('frezzia', 'Frézia', 'Floral'),
  ('orquidea', 'Orquídea', 'Floral'),
  ('orquidea-negra', 'Orquídea Negra', 'Floral'),
  ('ciclamen', 'Ciclamen', 'Floral'),
  ('rosa-branca', 'Rosa Branca', 'Floral'),
  ('bambu', 'Bambu', 'Floral'),
  ('violeta', 'Violeta', 'Floral'),  -- existe em 0004
  ('heliotropo', 'Heliotropo', 'Floral'),
  ('madressilva', 'Madressilva', 'Floral'),
  ('neroli', 'Neroli', 'Floral'),

  -- Amadeirado (cedro, vetiver, sandalo, patchouli, musgo, betula, guaiaco já existem)
  ('musgo-carvalho', 'Musgo de Carvalho', 'Amadeirado'),
  ('resina-abeto', 'Resina de Abeto', 'Amadeirado'),
  ('cashmere', 'Cashmere', 'Amadeirado'),
  ('palo-santo', 'Palo Santo', 'Amadeirado'),
  ('olibano', 'Olíbano', 'Amadeirado'),

  -- Âmbar (ambroxan, ambar, fava-tonka, benjoim já existem)
  ('amberwood', 'Amberwood', 'Âmbar'),
  ('ambergris', 'Ambergris', 'Âmbar'),
  ('praline', 'Praline', 'Âmbar'),
  ('labdanum', 'Labdanum', 'Âmbar'),
  ('caramelo', 'Caramelo', 'Âmbar'),  -- existe como 'caramelo' em seed mas categoria Doce
  ('mel', 'Mel', 'Âmbar'),

  -- Aromático (lavanda, salva, geranio já existem)
  ('hortela', 'Hortelã', 'Aromático'),  -- existe como 'menta' em 0004
  ('alecrim', 'Alecrim', 'Aromático'),  -- existe em 0004
  ('alcaravia', 'Alcaravia', 'Aromático'),
  ('cominho', 'Cominho', 'Aromático'),
  ('tomilho', 'Tomilho', 'Aromático'),
  ('manjericao', 'Manjericão', 'Aromático'),
  ('verbena', 'Verbena', 'Aromático'),

  -- Especiado (pimenta, cardamomo, canela, noz-moscada, gengibre, anis-estrelado, coentro já existem)
  ('pimenta-sichuan', 'Pimenta de Sichuan', 'Especiado'),
  ('pimenta-rosa', 'Pimenta Rosa', 'Especiado'),
  ('acafrao', 'Açafrão', 'Especiado'),
  ('especiarias', 'Especiarias', 'Especiado'),
  ('pimenta-preta', 'Pimenta Preta', 'Especiado'),
  ('cravo', 'Cravo', 'Especiado'),
  ('pimenta-branca', 'Pimenta Branca', 'Especiado'),

  -- Aquático (notas-marinhas, sal-marinho, algas já existem)
  ('campanula', 'Campanula', 'Aquático'),
  ('ozono', 'Ozono', 'Aquático'),

  -- Verde (cha-verde, folha-verde, musgo já existem)
  ('galbano', 'Galbano', 'Verde'),
  ('hiedra', 'Hiedra', 'Verde'),
  ('hera', 'Hera', 'Verde'),

  -- Fumado (incenso, couro, tabaco, betula já existem)
  ('silex', 'Sílex', 'Fumado'),
  ('cade', 'Cade', 'Fumado'),
  ('opoponax', 'Opoponax', 'Fumado'),

  -- Doce (baunilha, caramelo, almiscar, cacau já existem)
  ('chocolate', 'Chocolate', 'Doce'),
  ('almiscar-branco', 'Almíscar Branco', 'Doce'),
  ('trufa-negra', 'Trufa Negra', 'Doce'),
  ('tonka', 'Tonka', 'Doce'),  -- fava-tonka existe
  ('marshmallow', 'Marshmallow', 'Doce'),
  ('acucar-queimado', 'Açúcar Queimado', 'Doce'),
  ('creme-brulee', 'Crème Brûlée', 'Doce'),

  -- Notas especiais
  ('kulfi', 'Kulfi', 'Doce'),
  ('ferro', 'Ferro', 'Amadeirado'),
  ('artemisia', 'Artemisia', 'Aromático'),
  ('narciso', 'Narciso', 'Floral'),
  ('vetyver', 'Vetyver', 'Amadeirado'),
  ('whisky', 'Whisky', 'Doce'),
  ('castanha', 'Castanha', 'Frutado'),
  ('carrot', 'Cenoura', 'Verde'),
  ('manga', 'Manga', 'Frutado'),
  ('toranja', 'Toranja', 'Cítrico'),  -- existe em 0004
  ('folha-figo', 'Folha de Figo', 'Verde'),
  ('papiro', 'Papiro', 'Amadeirado'),
  ('cipreste', 'Cipreste', 'Amadeirado'),
  ('oud', 'Oud', 'Amadeirado'),
  ('amendoa', 'Amêndoa', 'Frutado'),
  ('sal', 'Sal', 'Aquático'),
  ('mirto', 'Mirto', 'Aromático'),
  ('cafe', 'Café', 'Aromático'),
  ('aipim', 'Aipim', 'Frutado'),
  ('cha-preto', 'Chá Preto', 'Verde'),
  ('sicamoro', 'Sicômoro', 'Amadeirado'),
  ('lotus', 'Lótus', 'Aquático'),
  ('cenoura', 'Cenoura', 'Verde'),
  ('junipero', 'Junipero', 'Aromático'),
  ('salsa', 'Salsa', 'Aromático'),
  ('coumarin', 'Cumarina', 'Doce'),

  -- Notas genéricas usadas nas pirâmides
  ('frutas', 'Frutas', 'Frutado'),
  ('madeiras', 'Madeiras', 'Amadeirado'),
  ('especiarias', 'Especiarias', 'Especiado')

on conflict (id) do nothing;

-- 2. PIRÂMIDES OLFATIVAS PARA OS 50 PERFUMES
-- Usando IDs de notas consistentes com o banco existente
insert into public.perfume_notes (perfume_id, note_id, type) values

-- Tom Ford
-- Tobacco Vanille
('tobacco-vanille', 'tabaco', 'top'),
('tobacco-vanille', 'especiarias', 'top'),
('tobacco-vanille', 'cacau', 'heart'),
('tobacco-vanille', 'fava-tonka', 'heart'),
('tobacco-vanille', 'baunilha', 'heart'),
('tobacco-vanille', 'frutas', 'heart'),
('tobacco-vanille', 'madeiras', 'base'),
('tobacco-vanille', 'amberwood', 'base'),
('tobacco-vanille', 'benjoim', 'base'),

-- Oud Wood
('oud-wood', 'pimenta-rosa', 'top'),
('oud-wood', 'cardamomo', 'top'),
('oud-wood', 'oud', 'heart'),
('oud-wood', 'sandalo', 'heart'),
('oud-wood', 'vetiver', 'heart'),
('oud-wood', 'amberwood', 'base'),
('oud-wood', 'fava-tonka', 'base'),
('oud-wood', 'baunilha', 'base'),

-- Ombre Leather
('ombre-leather', 'cardamomo', 'top'),
('ombre-leather', 'couro', 'heart'),
('ombre-leather', 'jasmim', 'heart'),
('ombre-leather', 'flor-de-laranjeira', 'heart'),
('ombre-leather', 'ambroxan', 'base'),
('ombre-leather', 'patchouli', 'base'),
('ombre-leather', 'musgo', 'base'),

-- Noir Extreme
('noir-extreme', 'mandarina', 'top'),
('noir-extreme', 'neroli', 'top'),
('noir-extreme', 'cardamomo', 'top'),
('noir-extreme', 'kulfi', 'heart'),
('noir-extreme', 'rosa', 'heart'),
('noir-extreme', 'jasmim', 'heart'),
('noir-extreme', 'baunilha', 'base'),
('noir-extreme', 'amberwood', 'base'),
('noir-extreme', 'madeiras', 'base'),

-- Black Orchid
('black-orchid', 'trufa-negra', 'top'),
('black-orchid', 'gardenia', 'top'),
('black-orchid', 'bergamota', 'top'),
('black-orchid', 'ylang-ylang', 'top'),
('black-orchid', 'orquidea-negra', 'heart'),
('black-orchid', 'flor-de-laranjeira', 'heart'),
('black-orchid', 'jasmim', 'heart'),
('black-orchid', 'frutas', 'heart'),
('black-orchid', 'patchouli', 'base'),
('black-orchid', 'baunilha', 'base'),
('black-orchid', 'vetiver', 'base'),
('black-orchid', 'sandalo', 'base'),
('black-orchid', 'incenso', 'base'),
('black-orchid', 'ambroxan', 'base'),
('black-orchid', 'chocolate', 'base'),

-- Yves Saint Laurent
-- Y Eau de Parfum
('ysl-y', 'bergamota', 'top'),
('ysl-y', 'maca', 'top'),
('ysl-y', 'gengibre', 'top'),
('ysl-y', 'salva', 'heart'),
('ysl-y', 'geranio', 'heart'),
('ysl-y', 'jasmim', 'heart'),
('ysl-y', 'amberwood', 'base'),
('ysl-y', 'cedro', 'base'),
('ysl-y', 'fava-tonka', 'base'),
('ysl-y', 'olibano', 'base'),

-- La Nuit de L'Homme
('la-nuit-de-lhomme', 'cardamomo', 'top'),
('la-nuit-de-lhomme', 'bergamota', 'top'),
('la-nuit-de-lhomme', 'lavanda', 'top'),
('la-nuit-de-lhomme', 'cominho', 'heart'),
('la-nuit-de-lhomme', 'cedro', 'heart'),
('la-nuit-de-lhomme', 'vetiver', 'base'),
('la-nuit-de-lhomme', 'coumarin', 'base'),

-- L'Homme
('l-homme', 'gengibre', 'top'),
('l-homme', 'bergamota', 'top'),
('l-homme', 'limao', 'top'),
('l-homme', 'pimenta-branca', 'heart'),
('l-homme', 'violeta', 'heart'),
('l-homme', 'manjericao', 'heart'),
('l-homme', 'cedro', 'base'),
('l-homme', 'vetiver', 'base'),
('l-homme', 'fava-tonka', 'base'),

-- MYSLF
('myslf', 'bergamota-calabria', 'top'),
('myslf', 'bergamota', 'top'),
('myslf', 'flor-de-laranjeira', 'heart'),
('myslf', 'ambroxan', 'base'),
('myslf', 'madeiras', 'base'),
('myslf', 'patchouli', 'base'),

-- Kouros
('kouros', 'bergamota', 'top'),
('kouros', 'alcaravia', 'top'),
('kouros', 'salsa', 'top'),
('kouros', 'geranio', 'heart'),
('kouros', 'jasmim', 'heart'),
('kouros', 'cravo', 'heart'),
('kouros', 'canela', 'heart'),
('kouros', 'patchouli', 'base'),
('kouros', 'musgo', 'base'),
('kouros', 'ambroxan', 'base'),
('kouros', 'almiscar', 'base'),
('kouros', 'couro', 'base'),
('kouros', 'baunilha', 'base'),

-- Prada
-- Luna Rossa Carbon
('luna-rossa-carbon', 'bergamota', 'top'),
('luna-rossa-carbon', 'pimenta', 'top'),
('luna-rossa-carbon', 'lavanda', 'heart'),
('luna-rossa-carbon', 'ferro', 'heart'),
('luna-rossa-carbon', 'ambroxan', 'base'),
('luna-rossa-carbon', 'patchouli', 'base'),

-- Luna Rossa Ocean
('luna-rossa-ocean', 'bergamota', 'top'),
('luna-rossa-ocean', 'pimenta-rosa', 'top'),
('luna-rossa-ocean', 'artemisia', 'heart'),
('luna-rossa-ocean', 'salva', 'heart'),
('luna-rossa-ocean', 'ambroxan', 'base'),
('luna-rossa-ocean', 'patchouli', 'base'),
('luna-rossa-ocean', 'madeiras', 'base'),

-- Luna Rossa Sport
('luna-rossa-sport', 'gengibre', 'top'),
('luna-rossa-sport', 'junipero', 'top'),
('luna-rossa-sport', 'lavanda', 'heart'),
('luna-rossa-sport', 'fava-tonka', 'base'),
('luna-rossa-sport', 'ambroxan', 'base'),
('luna-rossa-sport', 'madeiras', 'base'),

-- Prada L'Homme
('prada-lhomme', 'neroli', 'top'),
('prada-lhomme', 'pimenta-preta', 'top'),
('prada-lhomme', 'carrot', 'top'),
('prada-lhomme', 'iris', 'heart'),
('prada-lhomme', 'geranio', 'heart'),
('prada-lhomme', 'ambroxan', 'base'),
('prada-lhomme', 'cedro', 'base'),
('prada-lhomme', 'patchouli', 'base'),

-- Paradigme
('paradigme', 'bergamota', 'top'),
('paradigme', 'mandarina', 'top'),
('paradigme', 'vetiver', 'heart'),
('paradigme', 'geranio', 'heart'),
('paradigme', 'ambroxan', 'base'),
('paradigme', 'patchouli', 'base'),
('paradigme', 'musgo', 'base'),

-- Givenchy
-- Gentleman
('gentleman-givenchy', 'pimenta-preta', 'top'),
('gentleman-givenchy', 'lavanda', 'top'),
('gentleman-givenchy', 'bergamota', 'top'),
('gentleman-givenchy', 'iris', 'heart'),
('gentleman-givenchy', 'patchouli', 'heart'),
('gentleman-givenchy', 'cedro', 'base'),
('gentleman-givenchy', 'patchouli', 'base'),
('gentleman-givenchy', 'baunilha', 'base'),
('gentleman-givenchy', 'fava-tonka', 'base'),

-- Gentleman Réserve Privée
('gentleman-reserve-privee', 'whisky', 'top'),
('gentleman-reserve-privee', 'bergamota', 'top'),
('gentleman-reserve-privee', 'castanha', 'heart'),
('gentleman-reserve-privee', 'iris', 'heart'),
('gentleman-reserve-privee', 'cedro', 'base'),
('gentleman-reserve-privee', 'baunilha', 'base'),
('gentleman-reserve-privee', 'ambroxan', 'base'),

-- Gentleman Society
('gentleman-society', 'salva', 'top'),
('gentleman-society', 'cardamomo', 'top'),
('gentleman-society', 'narciso', 'heart'),
('gentleman-society', 'vetyver', 'heart'),
('gentleman-society', 'cedro', 'base'),
('gentleman-society', 'baunilha', 'base'),
('gentleman-society', 'ambroxan', 'base'),

-- Pi
('pi', 'mandarina', 'top'),
('pi', 'manjericao', 'top'),
('pi', 'neroli', 'top'),
('pi', 'guaiaco', 'heart'),
('pi', 'benjoim', 'heart'),
('pi', 'fava-tonka', 'base'),
('pi', 'baunilha', 'base'),
('pi', 'cedro', 'base'),

-- Gentleman Boisée
('gentleman-boisee', 'pimenta-preta', 'top'),
('gentleman-boisee', 'bergamota', 'top'),
('gentleman-boisee', 'geranio', 'top'),
('gentleman-boisee', 'iris', 'heart'),
('gentleman-boisee', 'cacau', 'heart'),
('gentleman-boisee', 'sandalo', 'base'),
('gentleman-boisee', 'cedro', 'base'),
('gentleman-boisee', 'patchouli', 'base'),

-- Valentino
-- Born in Roma Uomo
('born-in-roma-uomo', 'salva', 'top'),
('born-in-roma-uomo', 'sal', 'top'),
('born-in-roma-uomo', 'vetiver', 'heart'),
('born-in-roma-uomo', 'madeiras', 'base'),
('born-in-roma-uomo', 'ambroxan', 'base'),

-- Born in Roma Intense
('born-in-roma-intense', 'bergamota', 'top'),
('born-in-roma-intense', 'salva', 'top'),
('born-in-roma-intense', 'baunilha', 'heart'),
('born-in-roma-intense', 'lavanda', 'heart'),
('born-in-roma-intense', 'vetiver', 'base'),
('born-in-roma-intense', 'ambroxan', 'base'),
('born-in-roma-intense', 'baunilha', 'base'),

-- Valentino Uomo
('valentino-uomo', 'bergamota', 'top'),
('valentino-uomo', 'mirto', 'top'),
('valentino-uomo', 'cafe', 'top'),
('valentino-uomo', 'couro', 'heart'),
('valentino-uomo', 'aipim', 'heart'),
('valentino-uomo', 'baunilha', 'base'),
('valentino-uomo', 'cedro', 'base'),

-- Valentino Uomo Noir Absolu
('valentino-uomo-noir', 'pimenta-preta', 'top'),
('valentino-uomo-noir', 'cardamomo', 'top'),
('valentino-uomo-noir', 'baunilha', 'heart'),
('valentino-uomo-noir', 'couro', 'heart'),
('valentino-uomo-noir', 'patchouli', 'base'),
('valentino-uomo-noir', 'ambroxan', 'base'),
('valentino-uomo-noir', 'baunilha', 'base'),

-- Gucci
-- Guilty Pour Homme
('gucci-guilty', 'lavanda', 'top'),
('gucci-guilty', 'limao', 'top'),
('gucci-guilty', 'rosa', 'heart'),
('gucci-guilty', 'flor-de-laranjeira', 'heart'),
('gucci-guilty', 'patchouli', 'base'),
('gucci-guilty', 'cedro', 'base'),
('gucci-guilty', 'ambroxan', 'base'),

-- Guilty Elixir de Parfum
('gucci-guilty-elixir', 'lavanda', 'top'),
('gucci-guilty-elixir', 'pimenta-preta', 'top'),
('gucci-guilty-elixir', 'noz-moscada', 'top'),
('gucci-guilty-elixir', 'flor-de-laranjeira', 'heart'),
('gucci-guilty-elixir', 'patchouli', 'base'),
('gucci-guilty-elixir', 'baunilha', 'base'),
('gucci-guilty-elixir', 'ambroxan', 'base'),

-- Intense Oud
('gucci-intense-oud', 'pimenta-rosa', 'top'),
('gucci-intense-oud', 'oud', 'heart'),
('gucci-intense-oud', 'incenso', 'heart'),
('gucci-intense-oud', 'ambar', 'base'),
('gucci-intense-oud', 'madeiras', 'base'),
('gucci-intense-oud', 'couro', 'base'),

-- Guilty Black
('gucci-guilty-black', 'coentro', 'top'),
('gucci-guilty-black', 'lavanda', 'top'),
('gucci-guilty-black', 'pimenta-rosa', 'top'),
('gucci-guilty-black', 'flor-de-laranjeira', 'heart'),
('gucci-guilty-black', 'patchouli', 'base'),
('gucci-guilty-black', 'cedro', 'base'),
('gucci-guilty-black', 'ambroxan', 'base'),

-- Gucci by Gucci Pour Homme
('gucci-by-gucci', 'bergamota', 'top'),
('gucci-by-gucci', 'cipreste', 'top'),
('gucci-by-gucci', 'tabaco', 'heart'),
('gucci-by-gucci', 'jasmim', 'heart'),
('gucci-by-gucci', 'patchouli', 'base'),
('gucci-by-gucci', 'ambroxan', 'base'),
('gucci-by-gucci', 'couro', 'base'),

-- Versace
-- Dylan Blue
('dylan-blue', 'bergamota', 'top'),
('dylan-blue', 'pimenta-preta', 'top'),
('dylan-blue', 'folha-figo', 'top'),
('dylan-blue', 'papiro', 'heart'),
('dylan-blue', 'patchouli', 'heart'),
('dylan-blue', 'ambroxan', 'base'),
('dylan-blue', 'incenso', 'base'),
('dylan-blue', 'fava-tonka', 'base'),
('dylan-blue', 'acafrao', 'base'),

-- Versace Pour Homme
('pour-homme-versace', 'bergamota', 'top'),
('pour-homme-versace', 'neroli', 'top'),
('pour-homme-versace', 'limao', 'top'),
('pour-homme-versace', 'rosa', 'heart'),
('pour-homme-versace', 'geranio', 'heart'),
('pour-homme-versace', 'cedro', 'base'),
('pour-homme-versace', 'ambroxan', 'base'),
('pour-homme-versace', 'almiscar', 'base'),

-- Oud Noir
('oud-noir', 'pimenta-preta', 'top'),
('oud-noir', 'cardamomo', 'top'),
('oud-noir', 'oud', 'heart'),
('oud-noir', 'rosa', 'heart'),
('oud-noir', 'patchouli', 'base'),
('oud-noir', 'ambroxan', 'base'),
('oud-noir', 'couro', 'base'),

-- The Dreamer
('dreamer', 'lavanda', 'top'),
('dreamer', 'mandarina', 'top'),
('dreamer', 'tabaco', 'heart'),
('dreamer', 'flor-de-laranjeira', 'heart'),
('dreamer', 'fava-tonka', 'base'),
('dreamer', 'ambroxan', 'base'),
('dreamer', 'cedro', 'base'),

-- Man Eau Fraîche
('eau-fraiche', 'bergamota', 'top'),
('eau-fraiche', 'limao', 'top'),
('eau-fraiche', 'rosa', 'top'),
('eau-fraiche', 'cipreste', 'heart'),
('eau-fraiche', 'geranio', 'heart'),
('eau-fraiche', 'ambroxan', 'base'),
('eau-fraiche', 'almiscar', 'base'),
('eau-fraiche', 'cedro', 'base'),

-- Viktor & Rolf
-- Spicebomb
('spicebomb', 'pimenta-rosa', 'top'),
('spicebomb', 'bergamota', 'top'),
('spicebomb', 'canela', 'top'),
('spicebomb', 'pimenta-preta', 'heart'),
('spicebomb', 'tabaco', 'heart'),
('spicebomb', 'couro', 'base'),
('spicebomb', 'baunilha', 'base'),
('spicebomb', 'ambroxan', 'base'),

-- Spicebomb Extreme
('spicebomb-extreme', 'pimenta-preta', 'top'),
('spicebomb-extreme', 'pimenta-rosa', 'top'),
('spicebomb-extreme', 'gengibre', 'top'),
('spicebomb-extreme', 'lavanda', 'heart'),
('spicebomb-extreme', 'tabaco', 'heart'),
('spicebomb-extreme', 'baunilha', 'base'),
('spicebomb-extreme', 'ambroxan', 'base'),
('spicebomb-extreme', 'couro', 'base'),

-- Spicebomb Night Vision
('nightvision', 'pimenta-preta', 'top'),
('nightvision', 'pimenta-rosa', 'top'),
('nightvision', 'gengibre', 'top'),
('nightvision', 'lavanda', 'heart'),
('nightvision', 'incenso', 'heart'),
('nightvision', 'tabaco', 'base'),
('nightvision', 'couro', 'base'),
('nightvision', 'baunilha', 'base'),

-- Creed
-- Green Irish Tweed
('green-irish-tweed', 'limao', 'top'),
('green-irish-tweed', 'verbena', 'top'),
('green-irish-tweed', 'iris', 'heart'),
('green-irish-tweed', 'violeta', 'heart'),
('green-irish-tweed', 'sandalo', 'base'),
('green-irish-tweed', 'ambroxan', 'base'),

-- Silver Mountain Water
('silver-mountain-water', 'bergamota', 'top'),
('silver-mountain-water', 'mandarina', 'top'),
('silver-mountain-water', 'cha-verde', 'top'),
('silver-mountain-water', 'cha-preto', 'heart'),
('silver-mountain-water', 'musgo', 'base'),
('silver-mountain-water', 'ambroxan', 'base'),
('silver-mountain-water', 'almiscar', 'base'),

-- Parfums de Marly
-- Greenley
('greenley', 'maca-verde', 'top'),
('greenley', 'bergamota', 'top'),
('greenley', 'mandarina', 'top'),
('greenley', 'cedro', 'heart'),
('greenley', 'patchouli', 'heart'),
('greenley', 'ambroxan', 'base'),
('greenley', 'musgo', 'base'),
('greenley', 'almiscar', 'base'),

-- Layton
('layton', 'bergamota', 'top'),
('layton', 'lavanda', 'top'),
('layton', 'maca', 'top'),
('layton', 'geranio', 'heart'),
('layton', 'violeta', 'heart'),
('layton', 'jasmim', 'heart'),
('layton', 'baunilha', 'base'),
('layton', 'ambroxan', 'base'),
('layton', 'couro', 'base'),
('layton', 'patchouli', 'base'),
('layton', 'fava-tonka', 'base'),

-- Pegasus
('pegasus', 'bergamota', 'top'),
('pegasus', 'heliotropo', 'top'),
('pegasus', 'cominho', 'top'),
('pegasus', 'amendoa', 'heart'),
('pegasus', 'jasmim', 'heart'),
('pegasus', 'baunilha', 'base'),
('pegasus', 'ambroxan', 'base'),
('pegasus', 'sandalo', 'base'),
('pegasus', 'ambroxan', 'base'),

-- Herod
('herod', 'canela', 'top'),
('herod', 'pimenta-preta', 'top'),
('herod', 'incenso', 'heart'),
('herod', 'tabaco', 'heart'),
('herod', 'baunilha', 'base'),
('herod', 'patchouli', 'base'),
('herod', 'ambroxan', 'base'),

-- Percival
('percival', 'bergamota', 'top'),
('percival', 'mandarina', 'top'),
('percival', 'lavanda', 'top'),
('percival', 'geranio', 'heart'),
('percival', 'jasmim', 'heart'),
('percival', 'ambroxan', 'base'),
('percival', 'cedro', 'base'),
('percival', 'musgo', 'base'),

-- Hermès
-- H24
('h24', 'salva', 'top'),
('h24', 'narciso', 'top'),
('h24', 'rosa', 'heart'),
('h24', 'madeiras', 'base'),
('h24', 'ambroxan', 'base'),
('h24', 'patchouli', 'base'),

-- Voyage d'Hermès
('voyage-dhermes', 'limao', 'top'),
('voyage-dhermes', 'cardamomo', 'top'),
('voyage-dhermes', 'gengibre', 'top'),
('voyage-dhermes', 'flor-de-laranjeira', 'heart'),
('voyage-dhermes', 'especiarias', 'heart'),
('voyage-dhermes', 'madeiras', 'base'),
('voyage-dhermes', 'ambroxan', 'base'),
('voyage-dhermes', 'almiscar', 'base'),

-- Un Jardin sur le Nil
('un-jardin-sur-le-nil', 'manga', 'top'),
('un-jardin-sur-le-nil', 'toranja', 'top'),
('un-jardin-sur-le-nil', 'cenoura', 'top'),
('un-jardin-sur-le-nil', 'lotus', 'heart'),
('un-jardin-sur-le-nil', 'incenso', 'heart'),
('un-jardin-sur-le-nil', 'sicamoro', 'base'),
('un-jardin-sur-le-nil', 'almiscar', 'base'),

-- Acqua di Parma
-- Colonia
('colonia', 'limao', 'top'),
('colonia', 'bergamota', 'top'),
('colonia', 'laranja', 'top'),
('colonia', 'lavanda', 'heart'),
('colonia', 'rosa', 'heart'),
('colonia', 'verbena', 'heart'),
('colonia', 'cedro', 'base'),
('colonia', 'sandalo', 'base'),
('colonia', 'ambroxan', 'base'),
('colonia', 'musgo', 'base'),

-- Tom Ford (adicional)
-- Oud Wood Intense
('oud-wood-intense', 'pimenta-rosa', 'top'),
('oud-wood-intense', 'cardamomo', 'top'),
('oud-wood-intense', 'oud', 'heart'),
('oud-wood-intense', 'sandalo', 'heart'),
('oud-wood-intense', 'vetiver', 'heart'),
('oud-wood-intense', 'ambroxan', 'base'),
('oud-wood-intense', 'fava-tonka', 'base'),
('oud-wood-intense', 'baunilha', 'base'),

-- Dior
-- Fahrenheit Le Parfum
('fahrenheit-le-parfum', 'mandarina', 'top'),
('fahrenheit-le-parfum', 'pimenta-preta', 'top'),
('fahrenheit-le-parfum', 'violeta', 'heart'),
('fahrenheit-le-parfum', 'couro', 'heart'),
('fahrenheit-le-parfum', 'baunilha', 'base'),
('fahrenheit-le-parfum', 'ambroxan', 'base'),
('fahrenheit-le-parfum', 'madeiras', 'base')

on conflict (perfume_id, note_id, type) do nothing;