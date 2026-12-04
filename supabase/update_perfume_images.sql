-- Atualiza URLs das imagens dos perfumes para corresponder aos arquivos em public/perfumes/
-- Todos os arquivos agora são .jpeg

UPDATE perfumes SET image_url = '/perfumes/1-million.jpeg' WHERE id = '1-million';
UPDATE perfumes SET image_url = '/perfumes/aventus.jpeg' WHERE id = 'aventus';
UPDATE perfumes SET image_url = '/perfumes/sauvage.jpeg' WHERE id = 'sauvage';
UPDATE perfumes SET image_url = '/perfumes/a-men.jpeg' WHERE id = 'a-men';
UPDATE perfumes SET image_url = '/perfumes/acqua-di-gio.jpeg' WHERE id = 'acqua-di-gio';
UPDATE perfumes SET image_url = '/perfumes/allure-homme.jpeg' WHERE id = 'allure-homme-sport';
UPDATE perfumes SET image_url = '/perfumes/armani-code.jpeg' WHERE id = 'armani-code';
UPDATE perfumes SET image_url = '/perfumes/boss-bottled.jpeg' WHERE id = 'boss-bottled';
UPDATE perfumes SET image_url = '/perfumes/cool-water.jpeg' WHERE id = 'cool-water';
UPDATE perfumes SET image_url = '/perfumes/bleu-de-chanel.jpeg' WHERE id = 'bleu-de-chanel';
UPDATE perfumes SET image_url = '/perfumes/black-orchid.jpeg' WHERE id = 'black-orchid';
UPDATE perfumes SET image_url = '/perfumes/dior-homme.jpeg' WHERE id = 'dior-homme';
UPDATE perfumes SET image_url = '/perfumes/eau-sauvage.jpeg' WHERE id = 'eau-sauvage';
UPDATE perfumes SET image_url = '/perfumes/fahrenheit.jpeg' WHERE id = 'fahrenheit';
UPDATE perfumes SET image_url = '/perfumes/gentleman-boisee.jpeg' WHERE id = 'gentleman-boisee';
UPDATE perfumes SET image_url = '/perfumes/gentleman-givenchi.jpeg' WHERE id = 'gentleman-givenchi';
UPDATE perfumes SET image_url = '/perfumes/gentleman-reserve-privee.jpeg' WHERE id = 'gentleman-reserve-privee';
UPDATE perfumes SET image_url = '/perfumes/gentleman-society.jpeg' WHERE id = 'gentleman-society';
UPDATE perfumes SET image_url = '/perfumes/habit-rouge.jpeg' WHERE id = 'habit-rouge';
UPDATE perfumes SET image_url = '/perfumes/invictus.jpeg' WHERE id = 'invictus';
UPDATE perfumes SET image_url = '/perfumes/kouros.jpeg' WHERE id = 'kouros';
UPDATE perfumes SET image_url = '/perfumes/l-homme.jpeg' WHERE id = 'l-homme';
UPDATE perfumes SET image_url = '/perfumes/la-nuit-de-lhomme.jpeg' WHERE id = 'la-nuit-de-lhomme';
UPDATE perfumes SET image_url = '/perfumes/le-male.jpeg' WHERE id = 'le-male';
UPDATE perfumes SET image_url = '/perfumes/luna-rossa-carbon.jpeg' WHERE id = 'luna-rossa-carbon';
UPDATE perfumes SET image_url = '/perfumes/luna-rossa-ocean.jpeg' WHERE id = 'luna-rossa-ocean';
UPDATE perfumes SET image_url = '/perfumes/luna-rossa-sport.jpeg' WHERE id = 'luna-rossa-sport';
UPDATE perfumes SET image_url = '/perfumes/myslf.jpeg' WHERE id = 'myslf';
UPDATE perfumes SET image_url = '/perfumes/noir-extreme.jpeg' WHERE id = 'noir-extreme';
UPDATE perfumes SET image_url = '/perfumes/ombre-leather.jpeg' WHERE id = 'ombre-leather';
UPDATE perfumes SET image_url = '/perfumes/oud-wood-intense.jpeg' WHERE id = 'oud-wood-intense';
UPDATE perfumes SET image_url = '/perfumes/oud-wood.jpeg' WHERE id = 'oud-wood';
UPDATE perfumes SET image_url = '/perfumes/paradigme.jpeg' WHERE id = 'paradigme';
UPDATE perfumes SET image_url = '/perfumes/pi.jpeg' WHERE id = 'pi';
UPDATE perfumes SET image_url = '/perfumes/prada-lhomme.jpeg' WHERE id = 'prada-lhomme';
UPDATE perfumes SET image_url = '/perfumes/terre-de-hermes.jpeg' WHERE id = 'terre-de-hermes';
UPDATE perfumes SET image_url = '/perfumes/the-one.jpeg' WHERE id = 'the-one';
UPDATE perfumes SET image_url = '/perfumes/tobacco-vanille.jpeg' WHERE id = 'tobacco-vanille';
UPDATE perfumes SET image_url = '/perfumes/ultra-male.jpeg' WHERE id = 'ultra-male';
UPDATE perfumes SET image_url = '/perfumes/versace-eros.jpeg' WHERE id = 'versace-eros';
UPDATE perfumes SET image_url = '/perfumes/ysl-y.jpeg' WHERE id = 'ysl-y';

-- Verifica se ficou algum perfume sem imagem (join com brands para obter o nome)
SELECT p.id, p.name, b.name as brand, p.image_url
FROM perfumes p
LEFT JOIN brands b ON p.brand_id = b.id
WHERE p.image_url IS NULL OR p.image_url = ''
ORDER BY b.name, p.name;