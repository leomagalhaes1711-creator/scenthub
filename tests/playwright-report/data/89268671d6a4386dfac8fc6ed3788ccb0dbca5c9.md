# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: performance\core-web-vitals.spec.ts >> Core Web Vitals - Perfumes Page >> All Core Web Vitals pass @perf
- Location: perfume-wall\performance\core-web-vitals.spec.ts:61:3

# Error details

```
TypeError: (0 , _testHelpers.measureCoreWebVitals) is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - navigation "Navegação principal" [ref=e3]:
      - link "ScentHub - Página inicial" [ref=e4] [cursor=pointer]:
        - /url: /
        - text: ScentHub
      - navigation "Navegação principal" [ref=e5]:
        - button "Abrir menu de perfumes" [ref=e6]:
          - text: Perfumes
          - generic [ref=e7]: ▾
        - link "Favoritos" [ref=e8] [cursor=pointer]:
          - /url: /favorites
        - link "Entrar" [ref=e9] [cursor=pointer]:
          - /url: /login
        - link "Criar conta" [ref=e10] [cursor=pointer]:
          - /url: /register
      - button "Abrir menu" [ref=e11]
  - main [ref=e15]:
    - generic [ref=e16]:
      - complementary [ref=e17]:
        - complementary "Filtros de perfumes" [ref=e18]:
          - complementary "Filtros de perfumes" [ref=e19]:
            - generic [ref=e20]:
              - generic [ref=e21]:
                - generic [ref=e22]: Pesquisar
                - searchbox "Pesquisar" [ref=e23]
              - generic [ref=e24]:
                - generic [ref=e25]:
                  - heading "Categoria" [level=3] [ref=e26]
                  - button "Mostrar mais" [ref=e27]
                - 'group "Categoria: 6 opções" [ref=e28]':
                  - generic [ref=e29] [cursor=pointer]:
                    - checkbox "Cítrico" [ref=e30]
                    - text: Cítrico
                  - generic [ref=e31] [cursor=pointer]:
                    - checkbox "Especiado" [ref=e32]
                    - text: Especiado
                  - generic [ref=e33] [cursor=pointer]:
                    - checkbox "Aromático" [ref=e34]
                    - text: Aromático
                  - generic [ref=e35] [cursor=pointer]:
                    - checkbox "Floral" [ref=e36]
                    - text: Floral
                  - generic [ref=e37] [cursor=pointer]:
                    - checkbox "Amadeirado" [ref=e38]
                    - text: Amadeirado
                  - generic [ref=e39] [cursor=pointer]:
                    - checkbox "Doce" [ref=e40]
                    - text: Doce
              - generic [ref=e41]:
                - generic [ref=e42]:
                  - heading "Marca" [level=3] [ref=e43]
                  - button "Mostrar mais" [ref=e44]
                - 'group "Marca: 6 opções" [ref=e45]':
                  - generic [ref=e46] [cursor=pointer]:
                    - checkbox "Chanel" [ref=e47]
                    - text: Chanel
                  - generic [ref=e48] [cursor=pointer]:
                    - checkbox "Creed" [ref=e49]
                    - text: Creed
                  - generic [ref=e50] [cursor=pointer]:
                    - checkbox "Davidoff" [ref=e51]
                    - text: Davidoff
                  - generic [ref=e52] [cursor=pointer]:
                    - checkbox "Dior" [ref=e53]
                    - text: Dior
                  - generic [ref=e54] [cursor=pointer]:
                    - checkbox "Dolce & Gabbana" [ref=e55]
                    - text: Dolce & Gabbana
                  - generic [ref=e56] [cursor=pointer]:
                    - checkbox "Giorgio Armani" [ref=e57]
                    - text: Giorgio Armani
              - generic [ref=e58]:
                - heading "Avaliação mínima" [level=3] [ref=e59]
                - generic [ref=e60]:
                  - generic [ref=e61] [cursor=pointer]:
                    - radio "★ 3+" [ref=e62]
                    - generic [ref=e63]: ★
                    - text: 3+
                  - generic [ref=e64] [cursor=pointer]:
                    - radio "★ 3.5+" [ref=e65]
                    - generic [ref=e66]: ★
                    - text: 3.5+
                  - generic [ref=e67] [cursor=pointer]:
                    - radio "★ 4+" [ref=e68]
                    - generic [ref=e69]: ★
                    - text: 4+
                  - generic [ref=e70] [cursor=pointer]:
                    - radio "★ 4.5+" [ref=e71]
                    - generic [ref=e72]: ★
                    - text: 4.5+
              - generic [ref=e73]:
                - generic [ref=e74]: Ordenar por
                - combobox "Ordenar por" [ref=e75]:
                  - option "Nome (A-Z)" [selected]
                  - option "Melhor avaliação"
                  - option "Mais popular"
                  - option "Mais recentes"
                  - option "Mais antigos"
              - button "Aplicar" [ref=e77]
      - generic [ref=e78]:
        - generic [ref=e79]:
          - heading "Todos os perfumes" [level=1] [ref=e80]
          - paragraph [ref=e81]: 60 perfumes encontrados
        - region "Parede de perfumes" [ref=e82]:
          - list "Prateleira 1" [ref=e83]:
            - listitem [ref=e84]:
              - img "1 Million" [ref=e85]:
                - img "Frasco do perfume 1 Million" [ref=e87]
              - generic [ref=e88]:
                - heading "1 Million" [level=3] [ref=e89]
                - paragraph [ref=e90]: Paco Rabanne
            - listitem [ref=e91]:
              - img "A*Men" [ref=e92]:
                - img "Frasco do perfume A*Men" [ref=e94]
              - generic [ref=e95]:
                - heading "A*Men" [level=3] [ref=e96]
                - paragraph [ref=e97]: Mugler
            - listitem [ref=e98]:
              - img "Acqua di Giò Pour Homme" [ref=e99]:
                - img "Frasco do perfume Acqua di Giò Pour Homme" [ref=e101]
              - generic [ref=e102]:
                - heading "Acqua di Giò Pour Homme" [level=3] [ref=e103]
                - paragraph [ref=e104]: Giorgio Armani
            - listitem [ref=e105]:
              - img "Allure Homme Sport" [ref=e106]:
                - img "Frasco do perfume Allure Homme Sport" [ref=e108]
              - generic [ref=e109]:
                - heading "Allure Homme Sport" [level=3] [ref=e110]
                - paragraph [ref=e111]: Chanel
            - listitem [ref=e112]:
              - img "Armani Code Pour Homme" [ref=e113]:
                - img "Frasco do perfume Armani Code Pour Homme" [ref=e115]
              - generic [ref=e116]:
                - heading "Armani Code Pour Homme" [level=3] [ref=e117]
                - paragraph [ref=e118]: Giorgio Armani
          - list "Prateleira 2" [ref=e119]:
            - listitem [ref=e120]:
              - img "Aventus" [ref=e121]:
                - img "Frasco do perfume Aventus" [ref=e123]
              - generic [ref=e124]:
                - heading "Aventus" [level=3] [ref=e125]
                - paragraph [ref=e126]: Creed
                - generic [ref=e127]:
                  - generic [ref=e128]: "5.0"
                  - generic [ref=e129]: (1)
            - listitem [ref=e130]:
              - img "Black Orchid" [ref=e131]:
                - img "Frasco do perfume Black Orchid" [ref=e133]
              - generic [ref=e134]:
                - heading "Black Orchid" [level=3] [ref=e135]
                - paragraph [ref=e136]: Tom Ford
            - listitem [ref=e137]:
              - img "Bleu de Chanel" [ref=e138]:
                - img "Frasco do perfume Bleu de Chanel" [ref=e140]
              - generic [ref=e141]:
                - heading "Bleu de Chanel" [level=3] [ref=e142]
                - paragraph [ref=e143]: Chanel
            - listitem [ref=e144]:
              - img "Born in Roma Intense" [ref=e145]:
                - img "Frasco do perfume Born in Roma Intense" [ref=e147]
              - generic [ref=e148]:
                - heading "Born in Roma Intense" [level=3] [ref=e149]
                - paragraph [ref=e150]: Valentino
            - listitem [ref=e151]:
              - img "Born in Roma Uomo" [ref=e152]:
                - img "Frasco do perfume Born in Roma Uomo" [ref=e154]
              - generic [ref=e155]:
                - heading "Born in Roma Uomo" [level=3] [ref=e156]
                - paragraph [ref=e157]: Valentino
          - list "Prateleira 3" [ref=e158]:
            - listitem [ref=e159]:
              - img "Boss Bottled" [ref=e160]:
                - img "Frasco do perfume Boss Bottled" [ref=e162]
              - generic [ref=e163]:
                - heading "Boss Bottled" [level=3] [ref=e164]
                - paragraph [ref=e165]: Hugo Boss
            - listitem [ref=e166]:
              - img "Cool Water" [ref=e167]:
                - img "Frasco do perfume Cool Water" [ref=e169]
              - generic [ref=e170]:
                - heading "Cool Water" [level=3] [ref=e171]
                - paragraph [ref=e172]: Davidoff
            - listitem [ref=e173]:
              - img "Dior Homme" [ref=e174]:
                - img "Frasco do perfume Dior Homme" [ref=e176]
              - generic [ref=e177]:
                - heading "Dior Homme" [level=3] [ref=e178]
                - paragraph [ref=e179]: Dior
            - listitem [ref=e180]:
              - img "Dylan Blue" [ref=e181]:
                - img "Frasco do perfume Dylan Blue" [ref=e183]
              - generic [ref=e184]:
                - heading "Dylan Blue" [level=3] [ref=e185]
                - paragraph [ref=e186]: Versace
            - listitem [ref=e187]:
              - img "Eau Sauvage" [ref=e188]:
                - img "Frasco do perfume Eau Sauvage" [ref=e190]
              - generic [ref=e191]:
                - heading "Eau Sauvage" [level=3] [ref=e192]
                - paragraph [ref=e193]: Dior
          - list "Prateleira 4" [ref=e194]:
            - listitem [ref=e195]:
              - img "Eros" [ref=e196]:
                - img "Frasco do perfume Eros" [ref=e198]
              - generic [ref=e199]:
                - heading "Eros" [level=3] [ref=e200]
                - paragraph [ref=e201]: Versace
            - listitem [ref=e202]:
              - img "Fahrenheit" [ref=e203]:
                - img "Frasco do perfume Fahrenheit" [ref=e205]
              - generic [ref=e206]:
                - heading "Fahrenheit" [level=3] [ref=e207]
                - paragraph [ref=e208]: Dior
            - listitem [ref=e209]:
              - img "Gentleman" [ref=e210]:
                - img "Frasco do perfume Gentleman" [ref=e212]
              - generic [ref=e213]:
                - heading "Gentleman" [level=3] [ref=e214]
                - paragraph [ref=e215]: Givenchy
            - listitem [ref=e216]:
              - img "Gentleman Boisée" [ref=e217]:
                - img "Frasco do perfume Gentleman Boisée" [ref=e219]
              - generic [ref=e220]:
                - heading "Gentleman Boisée" [level=3] [ref=e221]
                - paragraph [ref=e222]: Givenchy
            - listitem [ref=e223]:
              - img "Gentleman Réserve Privée" [ref=e224]:
                - img "Frasco do perfume Gentleman Réserve Privée" [ref=e226]
              - generic [ref=e227]:
                - heading "Gentleman Réserve Privée" [level=3] [ref=e228]
                - paragraph [ref=e229]: Givenchy
          - list "Prateleira 5" [ref=e230]:
            - listitem [ref=e231]:
              - img "Gentleman Society" [ref=e232]:
                - img "Frasco do perfume Gentleman Society" [ref=e234]
              - generic [ref=e235]:
                - heading "Gentleman Society" [level=3] [ref=e236]
                - paragraph [ref=e237]: Givenchy
            - listitem [ref=e238]:
              - img "Green Irish Tweed" [ref=e239]:
                - img "Frasco do perfume Green Irish Tweed" [ref=e241]
              - generic [ref=e242]:
                - heading "Green Irish Tweed" [level=3] [ref=e243]
                - paragraph [ref=e244]: Creed
            - listitem [ref=e245]:
              - img "Greenley" [ref=e246]:
                - img "Frasco do perfume Greenley" [ref=e248]
              - generic [ref=e249]:
                - heading "Greenley" [level=3] [ref=e250]
                - paragraph [ref=e251]: Parfums de Marly
            - listitem [ref=e252]:
              - img "Habit Rouge" [ref=e253]:
                - img "Frasco do perfume Habit Rouge" [ref=e255]
              - generic [ref=e256]:
                - heading "Habit Rouge" [level=3] [ref=e257]
                - paragraph [ref=e258]: Guerlain
            - listitem [ref=e259]:
              - img "Herod" [ref=e260]:
                - img "Frasco do perfume Herod" [ref=e262]
              - generic [ref=e263]:
                - heading "Herod" [level=3] [ref=e264]
                - paragraph [ref=e265]: Parfums de Marly
          - list "Prateleira 6" [ref=e266]:
            - listitem [ref=e267]:
              - img "Invictus" [ref=e268]:
                - img "Frasco do perfume Invictus" [ref=e270]
              - generic [ref=e271]:
                - heading "Invictus" [level=3] [ref=e272]
                - paragraph [ref=e273]: Paco Rabanne
            - listitem [ref=e274]:
              - img "Kouros" [ref=e275]:
                - img "Frasco do perfume Kouros" [ref=e277]
              - generic [ref=e278]:
                - heading "Kouros" [level=3] [ref=e279]
                - paragraph [ref=e280]: Yves Saint Laurent
            - listitem [ref=e281]:
              - img "L'Homme" [ref=e282]:
                - img "Frasco do perfume L'Homme" [ref=e284]
              - generic [ref=e285]:
                - heading "L'Homme" [level=3] [ref=e286]
                - paragraph [ref=e287]: Yves Saint Laurent
            - listitem [ref=e288]:
              - img "La Nuit de L'Homme" [ref=e289]:
                - img "Frasco do perfume La Nuit de L'Homme" [ref=e291]
              - generic [ref=e292]:
                - heading "La Nuit de L'Homme" [level=3] [ref=e293]
                - paragraph [ref=e294]: Yves Saint Laurent
            - listitem [ref=e295]:
              - img "Layton" [ref=e296]:
                - img "Frasco do perfume Layton" [ref=e298]
              - generic [ref=e299]:
                - heading "Layton" [level=3] [ref=e300]
                - paragraph [ref=e301]: Parfums de Marly
          - list "Prateleira 7" [ref=e302]:
            - listitem [ref=e303]:
              - img "Le Male" [ref=e304]:
                - img "Frasco do perfume Le Male" [ref=e306]
              - generic [ref=e307]:
                - heading "Le Male" [level=3] [ref=e308]
                - paragraph [ref=e309]: Jean Paul Gaultier
            - listitem [ref=e310]:
              - img "Luna Rossa Carbon" [ref=e311]:
                - img "Frasco do perfume Luna Rossa Carbon" [ref=e313]
              - generic [ref=e314]:
                - heading "Luna Rossa Carbon" [level=3] [ref=e315]
                - paragraph [ref=e316]: Prada
            - listitem [ref=e317]:
              - img "Luna Rossa Ocean" [ref=e318]:
                - img "Frasco do perfume Luna Rossa Ocean" [ref=e320]
              - generic [ref=e321]:
                - heading "Luna Rossa Ocean" [level=3] [ref=e322]
                - paragraph [ref=e323]: Prada
            - listitem [ref=e324]:
              - img "Luna Rossa Sport" [ref=e325]:
                - img "Frasco do perfume Luna Rossa Sport" [ref=e327]
              - generic [ref=e328]:
                - heading "Luna Rossa Sport" [level=3] [ref=e329]
                - paragraph [ref=e330]: Prada
            - listitem [ref=e331]:
              - img "Man Eau Fraîche" [ref=e332]:
                - img "Frasco do perfume Man Eau Fraîche" [ref=e334]
              - generic [ref=e335]:
                - heading "Man Eau Fraîche" [level=3] [ref=e336]
                - paragraph [ref=e337]: Versace
          - list "Prateleira 8" [ref=e338]:
            - listitem [ref=e339]:
              - img "MYSLF" [ref=e340]:
                - img "Frasco do perfume MYSLF" [ref=e342]
              - generic [ref=e343]:
                - heading "MYSLF" [level=3] [ref=e344]
                - paragraph [ref=e345]: Yves Saint Laurent
            - listitem [ref=e346]:
              - img "Noir Extreme" [ref=e347]:
                - img "Frasco do perfume Noir Extreme" [ref=e349]
              - generic [ref=e350]:
                - heading "Noir Extreme" [level=3] [ref=e351]
                - paragraph [ref=e352]: Tom Ford
            - listitem [ref=e353]:
              - img "Ombre Leather" [ref=e354]:
                - img "Frasco do perfume Ombre Leather" [ref=e356]
              - generic [ref=e357]:
                - heading "Ombre Leather" [level=3] [ref=e358]
                - paragraph [ref=e359]: Tom Ford
            - listitem [ref=e360]:
              - img "Oud Noir" [ref=e361]:
                - img "Frasco do perfume Oud Noir" [ref=e363]
              - generic [ref=e364]:
                - heading "Oud Noir" [level=3] [ref=e365]
                - paragraph [ref=e366]: Versace
            - listitem [ref=e367]:
              - img "Oud Wood" [ref=e368]:
                - img "Frasco do perfume Oud Wood" [ref=e370]
              - generic [ref=e371]:
                - heading "Oud Wood" [level=3] [ref=e372]
                - paragraph [ref=e373]: Tom Ford
          - list "Prateleira 9" [ref=e374]:
            - listitem [ref=e375]:
              - img "Oud Wood Intense" [ref=e376]:
                - img "Frasco do perfume Oud Wood Intense" [ref=e378]
              - generic [ref=e379]:
                - heading "Oud Wood Intense" [level=3] [ref=e380]
                - paragraph [ref=e381]: Tom Ford
            - listitem [ref=e382]:
              - img "Paradigme" [ref=e383]:
                - img "Frasco do perfume Paradigme" [ref=e385]
              - generic [ref=e386]:
                - heading "Paradigme" [level=3] [ref=e387]
                - paragraph [ref=e388]: Prada
            - listitem [ref=e389]:
              - img "Pegasus" [ref=e390]:
                - img "Frasco do perfume Pegasus" [ref=e392]
              - generic [ref=e393]:
                - heading "Pegasus" [level=3] [ref=e394]
                - paragraph [ref=e395]: Parfums de Marly
            - listitem [ref=e396]:
              - img "Percival" [ref=e397]:
                - img "Frasco do perfume Percival" [ref=e399]
              - generic [ref=e400]:
                - heading "Percival" [level=3] [ref=e401]
                - paragraph [ref=e402]: Parfums de Marly
            - listitem [ref=e403]:
              - img "Pi" [ref=e404]:
                - img "Frasco do perfume Pi" [ref=e406]
              - generic [ref=e407]:
                - heading "Pi" [level=3] [ref=e408]
                - paragraph [ref=e409]: Givenchy
          - list "Prateleira 10" [ref=e410]:
            - listitem [ref=e411]:
              - img "Prada L'Homme" [ref=e412]:
                - img "Frasco do perfume Prada L'Homme" [ref=e414]
              - generic [ref=e415]:
                - heading "Prada L'Homme" [level=3] [ref=e416]
                - paragraph [ref=e417]: Prada
            - listitem [ref=e418]:
              - img "Sauvage" [ref=e419]:
                - img "Frasco do perfume Sauvage" [ref=e421]
              - generic [ref=e422]:
                - heading "Sauvage" [level=3] [ref=e423]
                - paragraph [ref=e424]: Dior
                - generic [ref=e425]:
                  - generic [ref=e426]: "5.0"
                  - generic [ref=e427]: (1)
            - listitem [ref=e428]:
              - img "Silver Mountain Water" [ref=e429]:
                - img "Frasco do perfume Silver Mountain Water" [ref=e431]
              - generic [ref=e432]:
                - heading "Silver Mountain Water" [level=3] [ref=e433]
                - paragraph [ref=e434]: Creed
            - listitem [ref=e435]:
              - img "Spicebomb" [ref=e436]:
                - img "Frasco do perfume Spicebomb" [ref=e438]
              - generic [ref=e439]:
                - heading "Spicebomb" [level=3] [ref=e440]
                - paragraph [ref=e441]: Viktor & Rolf
            - listitem [ref=e442]:
              - img "Spicebomb Extreme" [ref=e443]:
                - img "Frasco do perfume Spicebomb Extreme" [ref=e445]
              - generic [ref=e446]:
                - heading "Spicebomb Extreme" [level=3] [ref=e447]
                - paragraph [ref=e448]: Viktor & Rolf
          - list "Prateleira 11" [ref=e449]:
            - listitem [ref=e450]:
              - img "Spicebomb Night Vision" [ref=e451]:
                - img "Frasco do perfume Spicebomb Night Vision" [ref=e453]
              - generic [ref=e454]:
                - heading "Spicebomb Night Vision" [level=3] [ref=e455]
                - paragraph [ref=e456]: Viktor & Rolf
            - listitem [ref=e457]:
              - img "Terre d'Hermès" [ref=e458]:
                - img "Frasco do perfume Terre d'Hermès" [ref=e460]
              - generic [ref=e461]:
                - heading "Terre d'Hermès" [level=3] [ref=e462]
                - paragraph [ref=e463]: Hermès
            - listitem [ref=e464]:
              - img "The Dreamer" [ref=e465]:
                - img "Frasco do perfume The Dreamer" [ref=e467]
              - generic [ref=e468]:
                - heading "The Dreamer" [level=3] [ref=e469]
                - paragraph [ref=e470]: Versace
            - listitem [ref=e471]:
              - img "The One for Men" [ref=e472]:
                - img "Frasco do perfume The One for Men" [ref=e474]
              - generic [ref=e475]:
                - heading "The One for Men" [level=3] [ref=e476]
                - paragraph [ref=e477]: Dolce & Gabbana
            - listitem [ref=e478]:
              - img "Tobacco Vanille" [ref=e479]:
                - img "Frasco do perfume Tobacco Vanille" [ref=e481]
              - generic [ref=e482]:
                - heading "Tobacco Vanille" [level=3] [ref=e483]
                - paragraph [ref=e484]: Tom Ford
          - list "Prateleira 12" [ref=e485]:
            - listitem [ref=e486]:
              - img "Ultra Male" [ref=e487]:
                - img "Frasco do perfume Ultra Male" [ref=e489]
              - generic [ref=e490]:
                - heading "Ultra Male" [level=3] [ref=e491]
                - paragraph [ref=e492]: Jean Paul Gaultier
            - listitem [ref=e493]:
              - img "Valentino Uomo" [ref=e494]:
                - img "Frasco do perfume Valentino Uomo" [ref=e496]
              - generic [ref=e497]:
                - heading "Valentino Uomo" [level=3] [ref=e498]
                - paragraph [ref=e499]: Valentino
            - listitem [ref=e500]:
              - img "Valentino Uomo Noir Absolu" [ref=e501]:
                - img "Frasco do perfume Valentino Uomo Noir Absolu" [ref=e503]
              - generic [ref=e504]:
                - heading "Valentino Uomo Noir Absolu" [level=3] [ref=e505]
                - paragraph [ref=e506]: Valentino
            - listitem [ref=e507]:
              - img "Versace Pour Homme" [ref=e508]:
                - img "Frasco do perfume Versace Pour Homme" [ref=e510]
              - generic [ref=e511]:
                - heading "Versace Pour Homme" [level=3] [ref=e512]
                - paragraph [ref=e513]: Versace
            - listitem [ref=e514]:
              - img "Y Eau de Parfum" [ref=e515]:
                - img "Frasco do perfume Y Eau de Parfum" [ref=e517]
              - generic [ref=e518]:
                - heading "Y Eau de Parfum" [level=3] [ref=e519]
                - paragraph [ref=e520]: Yves Saint Laurent
  - contentinfo [ref=e521]:
    - generic [ref=e523]:
      - generic [ref=e524]:
        - paragraph [ref=e525]: ScentHub
        - paragraph [ref=e526]: Projeto de estudo, sem fins comerciais. As marcas e os nomes dos perfumes pertencem aos seus respectivos donos.
      - navigation "Navegação do rodapé" [ref=e527]:
        - link "Perfumes" [ref=e528] [cursor=pointer]:
          - /url: /perfumes
        - link "Favoritos" [ref=e529] [cursor=pointer]:
          - /url: /favorites
        - link "Entrar" [ref=e530] [cursor=pointer]:
          - /url: /login
      - paragraph [ref=e531]: © 2026 ScentHub. Todos os direitos reservados.
  - button "Open Next.js Dev Tools" [ref=e537] [cursor=pointer]
  - alert [ref=e541]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import {
  3   |   measureCoreWebVitals,
  4   |   assertCoreWebVitals,
  5   |   getBundleInfo,
  6   |   assertBundleSizes,
  7   |   analyzeImages,
  8   |   assertImageOptimization,
  9   |   measureAnimationFPS,
  10  |   checkLayoutShiftDuringInteraction,
  11  |   waitForContentLoaded,
  12  |   waitForFonts,
  13  |   setViewport,
  14  |   VIEWPORTS,
  15  |   getFirstPerfumeCard,
  16  |   clickPerfumeCard,
  17  | } from '../utils/test-helpers';
  18  | 
  19  | test.describe('Core Web Vitals - Perfumes Page', () => {
  20  |   test.beforeEach(async ({ page }) => {
  21  |     await page.goto('/perfumes');
  22  |     await waitForContentLoaded(page);
  23  |     await waitForFonts(page);
  24  |   });
  25  | 
  26  |   test('LCP < 2.5s @perf', async ({ page }) => {
  27  |     await setViewport(page, 'desktop');
  28  |     const vitals = await measureCoreWebVitals(page);
  29  |     const result = assertCoreWebVitals(vitals, { lcp: 2500 });
  30  |     expect(result.passed).toBe(true);
  31  |   });
  32  | 
  33  |   test('INP < 200ms @perf', async ({ page }) => {
  34  |     await setViewport(page, 'desktop');
  35  |     const vitals = await measureCoreWebVitals(page);
  36  |     const result = assertCoreWebVitals(vitals, { inp: 200 });
  37  |     expect(result.passed).toBe(true);
  38  |   });
  39  | 
  40  |   test('CLS < 0.1 @perf', async ({ page }) => {
  41  |     await setViewport(page, 'desktop');
  42  |     const vitals = await measureCoreWebVitals(page);
  43  |     const result = assertCoreWebVitals(vitals, { cls: 0.1 });
  44  |     expect(result.passed).toBe(true);
  45  |   });
  46  | 
  47  |   test('FCP < 1.8s @perf', async ({ page }) => {
  48  |     await setViewport(page, 'desktop');
  49  |     const vitals = await measureCoreWebVitals(page);
  50  |     const result = assertCoreWebVitals(vitals, { fcp: 1800 });
  51  |     expect(result.passed).toBe(true);
  52  |   });
  53  | 
  54  |   test('TTFB < 600ms @perf', async ({ page }) => {
  55  |     await setViewport(page, 'desktop');
  56  |     const vitals = await measureCoreWebVitals(page);
  57  |     const result = assertCoreWebVitals(vitals, { ttfb: 600 });
  58  |     expect(result.passed).toBe(true);
  59  |   });
  60  | 
  61  |   test('All Core Web Vitals pass @perf', async ({ page }) => {
  62  |     await setViewport(page, 'desktop');
> 63  |     const vitals = await measureCoreWebVitals(page);
      |                          ^ TypeError: (0 , _testHelpers.measureCoreWebVitals) is not a function
  64  |     const result = assertCoreWebVitals(vitals);
  65  |     if (!result.passed) {
  66  |       console.log('CWV Failures:', result.failures);
  67  |     }
  68  |     expect(result.passed).toBe(true);
  69  |   });
  70  | });
  71  | 
  72  | test.describe('Core Web Vitals - Perfume Detail Page', () => {
  73  |   test.beforeEach(async ({ page }) => {
  74  |     await page.goto('/perfumes');
  75  |     await waitForContentLoaded(page);
  76  |     await waitForFonts(page);
  77  | 
  78  |     const card = await getFirstPerfumeCard(page);
  79  |     await clickPerfumeCard(page, card);
  80  |     await waitForContentLoaded(page, 'main');
  81  |     await waitForFonts(page);
  82  |   });
  83  | 
  84  |   test('LCP < 2.5s @perf', async ({ page }) => {
  85  |     await setViewport(page, 'desktop');
  86  |     const vitals = await measureCoreWebVitals(page);
  87  |     const result = assertCoreWebVitals(vitals, { lcp: 2500 });
  88  |     expect(result.passed).toBe(true);
  89  |   });
  90  | 
  91  |   test('CLS < 0.1 @perf', async ({ page }) => {
  92  |     await setViewport(page, 'desktop');
  93  |     const vitals = await measureCoreWebVitals(page);
  94  |     const result = assertCoreWebVitals(vitals, { cls: 0.1 });
  95  |     expect(result.passed).toBe(true);
  96  |   });
  97  | 
  98  |   test('All Core Web Vitals pass @perf', async ({ page }) => {
  99  |     await setViewport(page, 'desktop');
  100 |     const vitals = await measureCoreWebVitals(page);
  101 |     const result = assertCoreWebVitals(vitals);
  102 |     expect(result.passed).toBe(true);
  103 |   });
  104 | });
  105 | 
  106 | test.describe('Core Web Vitals - Home Page', () => {
  107 |   test.beforeEach(async ({ page }) => {
  108 |     await page.goto('/');
  109 |     await waitForContentLoaded(page);
  110 |     await waitForFonts(page);
  111 |   });
  112 | 
  113 |   test('LCP < 2.5s @perf', async ({ page }) => {
  114 |     await setViewport(page, 'desktop');
  115 |     const vitals = await measureCoreWebVitals(page);
  116 |     const result = assertCoreWebVitals(vitals, { lcp: 2500 });
  117 |     expect(result.passed).toBe(true);
  118 |   });
  119 | 
  120 |   test('CLS < 0.1 @perf', async ({ page }) => {
  121 |     await setViewport(page, 'desktop');
  122 |     const vitals = await measureCoreWebVitals(page);
  123 |     const result = assertCoreWebVitals(vitals, { cls: 0.1 });
  124 |     expect(result.passed).toBe(true);
  125 |   });
  126 | 
  127 |   test('All Core Web Vitals pass @perf', async ({ page }) => {
  128 |     await setViewport(page, 'desktop');
  129 |     const vitals = await measureCoreWebVitals(page);
  130 |     const result = assertCoreWebVitals(vitals);
  131 |     expect(result.passed).toBe(true);
  132 |   });
  133 | });
  134 | 
  135 | test.describe('Bundle Size', () => {
  136 |   test('JS bundle < 170KB gzipped @perf', async ({ page }) => {
  137 |     await page.goto('/perfumes');
  138 |     await waitForContentLoaded(page);
  139 |     await waitForFonts(page);
  140 |     await setViewport(page, 'desktop');
  141 | 
  142 |     const bundle = await getBundleInfo(page);
  143 |     const result = assertBundleSizes(bundle, { totalJS: 170_000 });
  144 |     if (!result.passed) {
  145 |       console.log('Bundle failures:', result.failures);
  146 |       console.log('Total JS:', (bundle.totalJS / 1024).toFixed(1), 'KB');
  147 |       console.log('Chunks:', bundle.chunks.map((c) => `${c.name}: ${(c.size / 1024).toFixed(1)}KB`));
  148 |     }
  149 |     expect(result.passed).toBe(true);
  150 |   });
  151 | 
  152 |   test('CSS bundle < 50KB gzipped @perf', async ({ page }) => {
  153 |     await page.goto('/perfumes');
  154 |     await waitForContentLoaded(page);
  155 |     await waitForFonts(page);
  156 |     await setViewport(page, 'desktop');
  157 | 
  158 |     const bundle = await getBundleInfo(page);
  159 |     const result = assertBundleSizes(bundle, { totalCSS: 50_000 });
  160 |     if (!result.passed) {
  161 |       console.log('CSS Bundle failures:', result.failures);
  162 |       console.log('Total CSS:', (bundle.totalCSS / 1024).toFixed(1), 'KB');
  163 |     }
```