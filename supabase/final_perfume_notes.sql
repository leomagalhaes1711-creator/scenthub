-- =====================================================
-- ScentHub: Pirâmides olfativas completas para 50 perfumes
-- Assume que as notas já existem na tabela 'notes'
-- Executa em uma única vez
-- =====================================================

-- TOM FORD
INSERT INTO public.perfume_notes (perfume_id, note_id, type) VALUES
  -- Tobacco Vanille (2007)
  ('tobacco-vanille', 'tabaco', 'top'),
  ('tobacco-vanille', 'notas-especiadas', 'top'),
  ('tobacco-vanille', 'baunilha', 'heart'),
  ('tobacco-vanille', 'cacau', 'heart'),
  ('tobacco-vanille', 'fava-tonka', 'heart'),
  ('tobacco-vanille', 'frutas-secas', 'heart'),
  ('tobacco-vanille', 'madeiras', 'base'),
  ('tobacco-vanille', 'ambar', 'base'),

  -- Oud Wood (2007)
  ('oud-wood', 'cardamomo', 'top'),
  ('oud-wood', 'madeira-agar', 'heart'),
  ('oud-wood', 'sandalo', 'heart'),
  ('oud-wood', 'vetiver', 'base'),
  ('oud-wood', 'ambar', 'base'),
  ('oud-wood', 'fava-tonka', 'base'),

  -- Ombre Leather (2018)
  ('ombre-leather', 'cardamomo', 'top'),
  ('ombre-leather', 'couro', 'heart'),
  ('ombre-leather', 'jasmim-sambac', 'heart'),
  ('ombre-leather', 'flores-brancas', 'heart'),
  ('ombre-leather', 'ambar', 'base'),
  ('ombre-leather', 'musgo', 'base'),
  ('ombre-leather', 'patchouli', 'base'),

  -- Noir Extreme (2015)
  ('noir-extreme', 'mandarina', 'top'),
  ('noir-extreme', 'acafrao', 'top'),
  ('noir-extreme', 'kulfi', 'heart'),
  ('noir-extreme', 'rosa', 'heart'),
  ('noir-extreme', 'baunilha', 'base'),
  ('noir-extreme', 'madeiras', 'base'),
  ('noir-extreme', 'ambar', 'base'),

  -- Black Orchid (2006)
  ('black-orchid', 'trufa-negra', 'top'),
  ('black-orchid', 'ylang-ylang', 'top'),
  ('black-orchid', 'bergamota', 'top'),
  ('black-orchid', 'orquidea-negra', 'heart'),
  ('black-orchid', 'especiarias', 'heart'),
  ('black-orchid', 'patchouli', 'base'),
  ('black-orchid', 'incenso', 'base'),
  ('black-orchid', 'baunilha', 'base'),
  ('black-orchid', 'vetiver', 'base'),

  -- Oud Wood Intense (2021)
  ('oud-wood-intense', 'cardamomo', 'top'),
  ('oud-wood-intense', 'pimenta-preta', 'top'),
  ('oud-wood-intense', 'madeira-agar', 'heart'),
  ('oud-wood-intense', 'sandalo', 'heart'),
  ('oud-wood-intense', 'vetiver', 'heart'),
  ('oud-wood-intense', 'ambar', 'base'),
  ('oud-wood-intense', 'baunilha', 'base'),
  ('oud-wood-intense', 'couro', 'base'),

-- YVES SAINT LAURENT
  -- Y Eau de Parfum (2017)
  ('ysl-y', 'maca-verde', 'top'),
  ('ysl-y', 'gengibre', 'top'),
  ('ysl-y', 'bergamota', 'top'),
  ('ysl-y', 'salva', 'heart'),
  ('ysl-y', 'geranio', 'heart'),
  ('ysl-y', 'ambar', 'base'),
  ('ysl-y', 'madeira-ambar', 'base'),
  ('ysl-y', 'musgo', 'base'),

  -- La Nuit de L'Homme (2009)
  ('la-nuit-de-lhomme', 'cardamomo', 'top'),
  ('la-nuit-de-lhomme', 'bergamota', 'top'),
  ('la-nuit-de-lhomme', 'lavanda', 'top'),
  ('la-nuit-de-lhomme', 'cominho', 'heart'),
  ('la-nuit-de-lhomme', 'cedro', 'heart'),
  ('la-nuit-de-lhomme', 'vetiver', 'base'),
  ('la-nuit-de-lhomme', 'cumarina', 'base'),

  -- L'Homme (2006)
  ('l-homme', 'gengibre', 'top'),
  ('l-homme', 'bergamota', 'top'),
  ('l-homme', 'limao', 'top'),
  ('l-homme', 'pimenta-branca', 'heart'),
  ('l-homme', 'manjericao', 'heart'),
  ('l-homme', 'violeta', 'heart'),
  ('l-homme', 'cedro', 'base'),
  ('l-homme', 'vetiver', 'base'),
  ('l-homme', 'fava-tonka', 'base'),

  -- MYSLF (2022)
  ('myslf', 'bergamota', 'top'),
  ('myslf', 'limao', 'top'),
  ('myslf', 'flor-laranjeira', 'heart'),
  ('myslf', 'ambar', 'base'),
  ('myslf', 'musgo', 'base'),
  ('myslf', 'patchouli', 'base'),

  -- Kouros (1981)
  ('kouros', 'coentro', 'top'),
  ('kouros', 'artemisia', 'top'),
  ('kouros', 'bergamota', 'top'),
  ('kouros', 'jasmim', 'heart'),
  ('kouros', 'canela', 'heart'),
  ('kouros', 'cravo', 'heart'),
  ('kouros', 'ambar', 'base'),
  ('kouros', 'musgo-carvalho', 'base'),
  ('kouros', 'couro', 'base'),
  ('kouros', 'civeta', 'base'),

-- PRADA
  -- Luna Rossa Carbon (2017)
  ('luna-rossa-carbon', 'bergamota', 'top'),
  ('luna-rossa-carbon', 'pimenta-rosa', 'top'),
  ('luna-rossa-carbon', 'lavanda', 'heart'),
  ('luna-rossa-carbon', 'notas-metalicas', 'heart'),
  ('luna-rossa-carbon', 'notas-aquaticas', 'heart'),
  ('luna-rossa-carbon', 'ambroxan', 'base'),
  ('luna-rossa-carbon', 'patchouli', 'base'),

  -- Luna Rossa Ocean (2019)
  ('luna-rossa-ocean', 'bergamota', 'top'),
  ('luna-rossa-ocean', 'pimenta-rosa', 'top'),
  ('luna-rossa-ocean', 'notas-aquaticas', 'top'),
  ('luna-rossa-ocean', 'iris', 'heart'),
  ('luna-rossa-ocean', 'salva', 'heart'),
  ('luna-rossa-ocean', 'incenso', 'heart'),
  ('luna-rossa-ocean', 'vetiver', 'base'),
  ('luna-rossa-ocean', 'patchouli', 'base'),
  ('luna-rossa-ocean', 'almiscar', 'base'),

  -- Luna Rossa Sport (2015)
  ('luna-rossa-sport', 'gengibre', 'top'),
  ('luna-rossa-sport', 'zimbro', 'top'),
  ('luna-rossa-sport', 'lavanda', 'heart'),
  ('luna-rossa-sport', 'fava-tonka', 'heart'),
  ('luna-rossa-sport', 'baunilha', 'base'),
  ('luna-rossa-sport', 'madeiras', 'base'),

  -- Prada L'Homme (2016)
  ('prada-lhomme', 'neroli', 'top'),
  ('prada-lhomme', 'pimenta-preta', 'top'),
  ('prada-lhomme', 'cardamomo', 'top'),
  ('prada-lhomme', 'iris', 'heart'),
  ('prada-lhomme', 'geranio', 'heart'),
  ('prada-lhomme', 'ambar', 'base'),
  ('prada-lhomme', 'cedro', 'base'),
  ('prada-lhomme', 'patchouli', 'base'),

  -- Paradigme (2020)
  ('paradigme', 'bergamota', 'top'),
  ('paradigme', 'pimenta-rosa', 'top'),
  ('paradigme', 'salva', 'heart'),
  ('paradigme', 'geranio', 'heart'),
  ('paradigme', 'vetiver', 'base'),
  ('paradigme', 'patchouli', 'base'),
  ('paradigme', 'ambar', 'base'),

-- GIVENCHY
  -- Gentleman (2017)
  ('gentleman-givenchy', 'pera', 'top'),
  ('gentleman-givenchy', 'cardamomo', 'top'),
  ('gentleman-givenchy', 'abacaxi', 'top'),
  ('gentleman-givenchy', 'iris', 'heart'),
  ('gentleman-givenchy', 'jasmim', 'heart'),
  ('gentleman-givenchy', 'geranio', 'heart'),
  ('gentleman-givenchy', 'couro', 'base'),
  ('gentleman-givenchy', 'patchouli', 'base'),
  ('gentleman-givenchy', 'baunilha', 'base'),

  -- Gentleman Réserve Privée (2022)
  ('gentleman-reserve-privee', 'whisky', 'top'),
  ('gentleman-reserve-privee', 'bergamota', 'top'),
  ('gentleman-reserve-privee', 'castanha', 'top'),
  ('gentleman-reserve-privee', 'iris', 'heart'),
  ('gentleman-reserve-privee', 'castanha', 'heart'),
  ('gentleman-reserve-privee', 'baunilha', 'base'),
  ('gentleman-reserve-privee', 'castanheiro', 'base'),
  ('gentleman-reserve-privee', 'madeiras', 'base'),

  -- Gentleman Society (2021)
  ('gentleman-society', 'salva', 'top'),
  ('gentleman-society', 'cardamomo', 'top'),
  ('gentleman-society', 'bergamota', 'top'),
  ('gentleman-society', 'narciso', 'heart'),
  ('gentleman-society', 'flor-laranjeira', 'heart'),
  ('gentleman-society', 'vetiver', 'base'),
  ('gentleman-society', 'cedro', 'base'),
  ('gentleman-society', 'fava-tonka', 'base'),

  -- Pi (1998)
  ('pi', 'mandarina', 'top'),
  ('pi', 'alecrim', 'top'),
  ('pi', 'manjericao', 'top'),
  ('pi', 'neroli', 'heart'),
  ('pi', 'jasmim', 'heart'),
  ('pi', 'guaiaco', 'heart'),
  ('pi', 'baunilha', 'base'),
  ('pi', 'fava-tonka', 'base'),
  ('pi', 'benjoim', 'base'),
  ('pi', 'madeira-ferro', 'base'),

  -- Gentleman Boisée (2020)
  ('gentleman-boisee', 'pimenta-preta', 'top'),
  ('gentleman-boisee', 'noz-moscada', 'top'),
  ('gentleman-boisee', 'bergamota', 'top'),
  ('gentleman-boisee', 'iris', 'heart'),
  ('gentleman-boisee', 'cedro', 'heart'),
  ('gentleman-boisee', 'sandalo', 'base'),
  ('gentleman-boisee', 'patchouli', 'base'),
  ('gentleman-boisee', 'ambar', 'base'),

-- VALENTINO
  -- Born in Roma Uomo (2019)
  ('born-in-roma-uomo', 'sal', 'top'),
  ('born-in-roma-uomo', 'gengibre', 'top'),
  ('born-in-roma-uomo', 'zimbro', 'top'),
  ('born-in-roma-uomo', 'salva', 'heart'),
  ('born-in-roma-uomo', 'lavanda', 'heart'),
  ('born-in-roma-uomo', 'couro', 'base'),
  ('born-in-roma-uomo', 'vetiver', 'base'),
  ('born-in-roma-uomo', 'fava-tonka', 'base'),

  -- Born in Roma Intense (2021)
  ('born-in-roma-intense', 'baunilha', 'top'),
  ('born-in-roma-intense', 'gengibre', 'top'),
  ('born-in-roma-intense', 'sal', 'top'),
  ('born-in-roma-intense', 'salva', 'heart'),
  ('born-in-roma-intense', 'lavanda', 'heart'),
  ('born-in-roma-intense', 'couro', 'base'),
  ('born-in-roma-intense', 'benjoim', 'base'),
  ('born-in-roma-intense', 'fava-tonka', 'base'),

  -- Valentino Uomo (2014)
  ('valentino-uomo', 'bergamota', 'top'),
  ('valentino-uomo', 'mirra', 'top'),
  ('valentino-uomo', 'cafe', 'heart'),
  ('valentino-uomo', 'couro', 'heart'),
  ('valentino-uomo', 'avelã', 'heart'),
  ('valentino-uomo', 'couro', 'base'),
  ('valentino-uomo', 'cedro', 'base'),
  ('valentino-uomo', 'baunilha', 'base'),

  -- Valentino Uomo Noir Absolu (2022)
  ('valentino-uomo-noir', 'couro', 'top'),
  ('valentino-uomo-noir', 'baunilha', 'top'),
  ('valentino-uomo-noir', 'especiarias', 'top'),
  ('valentino-uomo-noir', 'couro', 'heart'),
  ('valentino-uomo-noir', 'iris', 'heart'),
  ('valentino-uomo-noir', 'ambar', 'base'),
  ('valentino-uomo-noir', 'madeiras', 'base'),
  ('valentino-uomo-noir', 'patchouli', 'base'),

-- GUCCI
  -- Guilty Pour Homme (2015)
  ('gucci-guilty', 'lavanda', 'top'),
  ('gucci-guilty', 'limao', 'top'),
  ('gucci-guilty', 'flor-laranjeira', 'heart'),
  ('gucci-guilty', 'neroli', 'heart'),
  ('gucci-guilty', 'patchouli', 'base'),
  ('gucci-guilty', 'cedro', 'base'),
  ('gucci-guilty', 'baunilha', 'base'),

  -- Guilty Elixir de Parfum (2023)
  ('gucci-guilty-elixir', 'cardamomo', 'top'),
  ('gucci-guilty-elixir', 'noz-moscada', 'top'),
  ('gucci-guilty-elixir', 'lavanda', 'heart'),
  ('gucci-guilty-elixir', 'couro', 'heart'),
  ('gucci-guilty-elixir', 'patchouli', 'base'),
  ('gucci-guilty-elixir', 'ambar', 'base'),
  ('gucci-guilty-elixir', 'baunilha', 'base'),

  -- Intense Oud (2016)
  ('gucci-intense-oud', 'incenso', 'top'),
  ('gucci-intense-oud', 'couro', 'top'),
  ('gucci-intense-oud', 'rosa', 'heart'),
  ('gucci-intense-oud', 'madeira-agar', 'heart'),
  ('gucci-intense-oud', 'ambar', 'base'),
  ('gucci-intense-oud', 'madeira-agar', 'base'),
  ('gucci-intense-oud', 'patchouli', 'base'),

  -- Guilty Black (2017)
  ('gucci-guilty-black', 'lavanda', 'top'),
  ('gucci-guilty-black', 'pimenta-rosa', 'top'),
  ('gucci-guilty-black', 'flor-laranjeira', 'heart'),
  ('gucci-guilty-black', 'neroli', 'heart'),
  ('gucci-guilty-black', 'patchouli', 'base'),
  ('gucci-guilty-black', 'cedro', 'base'),
  ('gucci-guilty-black', 'musgo', 'base'),

  -- Gucci by Gucci Pour Homme (2017)
  ('gucci-by-gucci', 'bergamota', 'top'),
  ('gucci-by-gucci', 'cipreste', 'top'),
  ('gucci-by-gucci', 'lavanda', 'top'),
  ('gucci-by-gucci', 'jasmim', 'heart'),
  ('gucci-by-gucci', 'tabaco', 'heart'),
  ('gucci-by-gucci', 'patchouli', 'base'),
  ('gucci-by-gucci', 'ambar', 'base'),
  ('gucci-by-gucci', 'elemi', 'base'),

-- VERSACE
  -- Dylan Blue (2018)
  ('dylan-blue', 'bergamota', 'top'),
  ('dylan-blue', 'figo', 'top'),
  ('dylan-blue', 'folhas-violeta', 'top'),
  ('dylan-blue', 'pimenta-preta', 'heart'),
  ('dylan-blue', 'papiro', 'heart'),
  ('dylan-blue', 'patchouli', 'heart'),
  ('dylan-blue', 'incenso', 'base'),
  ('dylan-blue', 'fava-tonka', 'base'),
  ('dylan-blue', 'almiscar', 'base'),

  -- Pour Homme (2008)
  ('pour-homme-versace', 'limao', 'top'),
  ('pour-homme-versace', 'bergamota', 'top'),
  ('pour-homme-versace', 'neroli', 'top'),
  ('pour-homme-versace', 'jacinto', 'heart'),
  ('pour-homme-versace', 'salva', 'heart'),
  ('pour-homme-versace', 'geranio', 'heart'),
  ('pour-homme-versace', 'ambar', 'base'),
  ('pour-homme-versace', 'musgo', 'base'),
  ('pour-homme-versace', 'cedro', 'base'),

  -- Oud Noir (2013)
  ('oud-noir', 'pimenta-preta', 'top'),
  ('oud-noir', 'cardamomo', 'top'),
  ('oud-noir', 'couro', 'top'),
  ('oud-noir', 'madeira-agar', 'heart'),
  ('oud-noir', 'rosa', 'heart'),
  ('oud-noir', 'patchouli', 'heart'),
  ('oud-noir', 'ambar', 'base'),
  ('oud-noir', 'baunilha', 'base'),
  ('oud-noir', 'musgo', 'base'),

  -- The Dreamer (1996)
  ('dreamer', 'junípero', 'top'),
  ('dreamer', 'artemisia', 'top'),
  ('dreamer', 'mandarina', 'top'),
  ('dreamer', 'iris', 'heart'),
  ('dreamer', 'linho', 'heart'),
  ('dreamer', 'geranio', 'heart'),
  ('dreamer', 'tabaco', 'base'),
  ('dreamer', 'fava-tonka', 'base'),
  ('dreamer', 'cedro', 'base'),

  -- Man Eau Fraîche (2006)
  ('eau-fraiche', 'limao', 'top'),
  ('eau-fraiche', 'bergamota', 'top'),
  ('eau-fraiche', 'carambola', 'top'),
  ('eau-fraiche', 'salva', 'heart'),
  ('eau-fraiche', 'cedro', 'heart'),
  ('eau-fraiche', 'tarragon', 'heart'),
  ('eau-fraiche', 'almiscar', 'base'),
  ('eau-fraiche', 'sandalo', 'base'),
  ('eau-fraiche', 'almiscar-branco', 'base'),

-- VIKTOR & ROLF
  -- Spicebomb (2012)
  ('spicebomb', 'bergamota', 'top'),
  ('spicebomb', 'pimenta-rosa', 'top'),
  ('spicebomb', 'elemi', 'top'),
  ('spicebomb', 'canela', 'heart'),
  ('spicebomb', 'pimenta', 'heart'),
  ('spicebomb', 'papiro', 'heart'),
  ('spicebomb', 'tabaco', 'base'),
  ('spicebomb', 'couro', 'base'),
  ('spicebomb', 'baunilha', 'base'),

  -- Spicebomb Extreme (2015)
  ('spicebomb-extreme', 'pimenta-preta', 'top'),
  ('spicebomb-extreme', 'grapefruit', 'top'),
  ('spicebomb-extreme', 'canela', 'heart'),
  ('spicebomb-extreme', 'lavanda', 'heart'),
  ('spicebomb-extreme', 'cominho', 'heart'),
  ('spicebomb-extreme', 'tabaco', 'base'),
  ('spicebomb-extreme', 'baunilha', 'base'),
  ('spicebomb-extreme', 'ambar-negro', 'base'),

  -- Night Vision (2019)
  ('nightvision', 'cardamomo', 'top'),
  ('nightvision', 'gengibre', 'top'),
  ('nightvision', 'geranio', 'heart'),
  ('nightvision', 'salva', 'heart'),
  ('nightvision', 'couro', 'base'),
  ('nightvision', 'vetiver', 'base'),
  ('nightvision', 'patchouli', 'base'),

-- CREED
  -- Green Irish Tweed (1985)
  ('green-irish-tweed', 'limao', 'top'),
  ('green-irish-tweed', 'verbena', 'top'),
  ('green-irish-tweed', 'iris', 'top'),
  ('green-irish-tweed', 'violeta', 'heart'),
  ('green-irish-tweed', 'folhas-violeta', 'heart'),
  ('green-irish-tweed', 'ambar', 'base'),
  ('green-irish-tweed', 'sandalo', 'base'),
  ('green-irish-tweed', 'musgo', 'base'),

  -- Silver Mountain Water (1995)
  ('silver-mountain-water', 'bergamota', 'top'),
  ('silver-mountain-water', 'mandarina', 'top'),
  ('silver-mountain-water', 'cha-verde', 'top'),
  ('silver-mountain-water', 'petitgrain', 'heart'),
  ('silver-mountain-water', 'groselha-negra', 'heart'),
  ('silver-mountain-water', 'almiscar', 'base'),
  ('silver-mountain-water', 'sandalo', 'base'),
  ('silver-mountain-water', 'cha', 'base'),

-- PARFUMS DE MARLY
  -- Greenley (2020)
  ('greenley', 'maca-verde', 'top'),
  ('greenley', 'bergamota', 'top'),
  ('greenley', 'mandarina', 'top'),
  ('greenley', 'petitgrain', 'heart'),
  ('greenley', 'cedro', 'heart'),
  ('greenley', 'violeta', 'heart'),
  ('greenley', 'ambar', 'base'),
  ('greenley', 'musgo', 'base'),
  ('greenley', 'almiscar', 'base'),

  -- Layton (2016)
  ('layton', 'bergamota', 'top'),
  ('layton', 'lavanda', 'top'),
  ('layton', 'maca', 'top'),
  ('layton', 'geranio', 'heart'),
  ('layton', 'violeta', 'heart'),
  ('layton', 'jasmim', 'heart'),
  ('layton', 'baunilha', 'base'),
  ('layton', 'cardamomo', 'base'),
  ('layton', 'guaiaco', 'base'),
  ('layton', 'patchouli', 'base'),

  -- Pegasus (2011)
  ('pegasus', 'bergamota', 'top'),
  ('pegasus', 'cominho', 'top'),
  ('pegasus', 'cardamomo', 'top'),
  ('pegasus', 'amendoa', 'heart'),
  ('pegasus', 'jasmim', 'heart'),
  ('pegasus', 'heliotropio', 'heart'),
  ('pegasus', 'baunilha', 'base'),
  ('pegasus', 'ambar', 'base'),
  ('pegasus', 'sandalo', 'base'),

  -- Herod (2012)
  ('herod', 'canela', 'top'),
  ('herod', 'pimenta', 'top'),
  ('herod', 'tabaco', 'heart'),
  ('herod', 'incenso', 'heart'),
  ('herod', 'osmanthus', 'heart'),
  ('herod', 'baunilha', 'base'),
  ('herod', 'cedro', 'base'),
  ('herod', 'patchouli', 'base'),

  -- Percival (2018)
  ('percival', 'bergamota', 'top'),
  ('percival', 'lavanda', 'top'),
  ('percival', 'tangerina', 'top'),
  ('percival', 'geranio', 'heart'),
  ('percival', 'hedione', 'heart'),
  ('percival', 'notas-aromaticas', 'heart'),
  ('percival', 'almiscar', 'base'),
  ('percival', 'ambar', 'base'),
  ('percival', 'madeiras', 'base'),

-- HERMÈS
  -- H24 (2021)
  ('h24', 'clary-salvia', 'top'),
  ('h24', 'narciso-absoluto', 'top'),
  ('h24', 'madeira-rosa', 'heart'),
  ('h24', 'notas-metalicas', 'heart'),
  ('h24', 'vetiver', 'base'),
  ('h24', 'musgo', 'base'),
  ('h24', 'sandalo', 'base'),

  -- Voyage d'Hermès (2010)
  ('voyage-dhermes', 'limao', 'top'),
  ('voyage-dhermes', 'cardamomo', 'top'),
  ('voyage-dhermes', 'especiarias', 'top'),
  ('voyage-dhermes', 'flor-gengibre', 'heart'),
  ('voyage-dhermes', 'hedione', 'heart'),
  ('voyage-dhermes', 'madeiras', 'base'),
  ('voyage-dhermes', 'almiscar', 'base'),
  ('voyage-dhermes', 'musgo', 'base'),

  -- Un Jardin sur le Nil (2005)
  ('un-jardin-sur-le-nil', 'manga-verde', 'top'),
  ('un-jardin-sur-le-nil', 'tomate', 'top'),
  ('un-jardin-sur-le-nil', 'cenoura', 'top'),
  ('un-jardin-sur-le-nil', 'lote', 'heart'),
  ('un-jardin-sur-le-nil', 'jacinto', 'heart'),
  ('un-jardin-sur-le-nil', 'iris', 'heart'),
  ('un-jardin-sur-le-nil', 'incenso', 'base'),
  ('un-jardin-sur-le-nil', 'musgo', 'base'),
  ('un-jardin-sur-le-nil', 'madeira-sicomoro', 'base'),

-- ACQUA DI PARMA
  -- Colonia (1916)
  ('colonia', 'limao', 'top'),
  ('colonia', 'bergamota', 'top'),
  ('colonia', 'laranja', 'top'),
  ('colonia', 'lavanda', 'heart'),
  ('colonia', 'rosa', 'heart'),
  ('colonia', 'verbena', 'heart'),
  ('colonia', 'vetiver', 'base'),
  ('colonia', 'sandalo', 'base'),
  ('colonia', 'ambar', 'base'),

-- DIOR
  -- Fahrenheit Le Parfum (2024)
  ('fahrenheit-le-parfum', 'mandarina', 'top'),
  ('fahrenheit-le-parfum', 'bergamota', 'top'),
  ('fahrenheit-le-parfum', 'couro', 'heart'),
  ('fahrenheit-le-parfum', 'violeta', 'heart'),
  ('fahrenheit-le-parfum', 'benjoim', 'base'),
  ('fahrenheit-le-parfum', 'ambar', 'base'),
  ('fahrenheit-le-parfum', 'baunilha', 'base')

ON CONFLICT (perfume_id, note_id, type) DO NOTHING;

-- =====================================================
-- VERIFICAR
-- =====================================================
SELECT p.id, p.name,
       COUNT(CASE WHEN pn.type = 'top' THEN 1 END) as topo,
       COUNT(CASE WHEN pn.type = 'heart' THEN 1 END) as coracao,
       COUNT(CASE WHEN pn.type = 'base' THEN 1 END) as base,
       COUNT(*) as total_notas
FROM public.perfumes p
LEFT JOIN public.perfume_notes pn ON p.id = pn.perfume_id
WHERE p.id IN (
  'tobacco-vanille','oud-wood','ombre-leather','noir-extreme','black-orchid',
  'oud-wood-intense',
  'ysl-y','la-nuit-de-lhomme','l-homme','myslf','kouros',
  'luna-rossa-carbon','luna-rossa-ocean','luna-rossa-sport','prada-lhomme','paradigme',
  'gentleman-givenchy','gentleman-reserve-privee','gentleman-society','pi','gentleman-boisee',
  'born-in-roma-uomo','born-in-roma-intense','valentino-uomo','valentino-uomo-noir',
  'gucci-guilty','gucci-guilty-elixir','gucci-intense-oud','gucci-guilty-black','gucci-by-gucci',
  'dylan-blue','pour-homme-versace','oud-noir','dreamer','eau-fraiche',
  'spicebomb','spicebomb-extreme','nightvision',
  'green-irish-tweed','silver-mountain-water',
  'greenley','layton','pegasus','herod','percival',
  'h24','voyage-dhermes','un-jardin-sur-le-nil',
  'colonia',
  'fahrenheit-le-parfum'
)
GROUP BY p.id, p.name
ORDER BY p.name;