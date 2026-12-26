/* Home — Perfeitamente Seguro / Perfectly Safe (SIS 1993) */
(function () {
  "use strict";

  const LINKS = {
    play: "https://perfectlysafe.madebyfelipe.com.br/",
    devlog: "https://perfectlysafe.madebyfelipe.com.br/devlog/",
    itch: {
      pt: "https://aragxmi.itch.io/perfeitamente-seguro",
      en: "https://aragxmi.itch.io/perfectly-safe"
    },
    roadmap: "https://trello.com/b/GduNB2rJ/perfeitamente-seguro-perfectly-safe-roadmap",
    kofi: "https://ko-fi.com/perfeitamenteseguro",
    youtube: "https://www.youtube.com/@perfeitamenteseguro",
    tiktok: "https://www.tiktok.com/@perfeitamenteseguro",
    felipe: "https://madebyfelipe.com.br"
  };

  const FLAVORS = {
    pt: ["morango", "baunilha", "chocolate", "menta", "uva"],
    en: ["strawberry", "vanilla", "chocolate", "mint", "grape"]
  };

  const I18N = {
    pt: {
      page_title: "Perfeitamente Seguro — Parque de Dinossauros",
      win_title: "Perfeitamente Seguro — v0.4.5",
      logo_alt: "Perfeitamente Seguro",
      flavor_prefix: "Sorvete: ",
      menu_park: "<u>P</u>arque",
      menu_view: "<u>V</u>er",
      menu_lang: "<u>I</u>dioma",
      menu_help: "<u>A</u>juda",
      menu_play: "Jogar no navegador",
      menu_itch: "Abrir no itch.io",
      menu_devlog: "Devlog (v0.4.5)",
      menu_roadmap: "Roadmap no Trello",
      menu_kofi: "Apoiar no Ko-fi...",
      menu_about: "Sobre o Perfeitamente Seguro...",
      theme_padrao: "Cores: Padrão",
      theme_sorveteria: "Cores: Sorveteria",
      theme_lanchonete: "Cores: Lanchonete",
      theme_short_padrao: "Padrão",
      theme_short_sorveteria: "Sorveteria",
      theme_short_lanchonete: "Lanchonete",
      time_day: "Parque de dia",
      time_night: "Parque à noite",
      view_crt: "Tela de tubo (CRT)",
      view_sound: "Sons",
      hud_demo: "Demo v0.4.5",
      hud_species: "14 espécies",
      hud_levels: "8 níveis",
      hud_crises: "7 crises",
      sign_label: "HORAS SEM ACIDENTE",
      sign_log: "Registrar",
      sign_file: "Arquivar",
      filed_label: (n) => `Gaveta: ${n}`,
      hero_tagline: "Tycoon de parque de dinossauros — com dentes.",
      hero_desc: "Construa os cercados, escolha onde cada caixa cai e tente manter os visitantes pagantes. De preferência, inteiros.",
      cta_play: "Jogar agora",
      hero_platforms: "Demo gratuita no navegador (PC e celular) · Português e English · Sem conta",
      helio_next: "Outro recado",
      helio_safety: "E as cercas?",
      dock_gallery: "Galeria",
      dock_park: "O parque",
      dock_species: "Espécies",
      dock_news: "Demo",
      dock_support: "Apoiar",
      sec_gallery: "Galeria",
      gal_expand: "Ampliar",
      p1_title: "Construa do seu jeito",
      p1_desc: "Cercados de madeira, aço ou concreto, tanques aquáticos, mirantes, 4 atrações e decoração direto sobre a calçada.",
      p2_title: "Cuide dos bichos (e do caixa)",
      p2_desc: "Cada espécie chega numa caixa FRÁGIL e tem dieta, espaço e humor próprios. Dinossauro entediado testa a cerca.",
      p3_title: "Visitante feliz gasta mais",
      p3_desc: "Venda ingressos, sorvete e balões, ilumine as noites e acerte a fila. Quem sai correndo vira manchete no jornal diário.",
      p4_title: "Crises, equipe e papelada",
      p4_desc: "Fugas, apagões e portões abertos pela TI. Contrate equipe do nível 1 ao 7 e decida: registrar o acidente ou arquivar na gaveta.",
      sec_catalog: "Catálogo de espécies",
      cat_herb: "Herbívoros (7)",
      cat_carn: "Carnívoros (3)",
      cat_aqua: "Aquáticos (3)",
      group_herb: "Herbívoro",
      group_carn: "Carnívoro",
      group_aqua: "Aquático",
      ds_fence: "Cerca",
      ds_area: "Espaço",
      ds_appeal: "Atrai",
      ptero_note: "14ª espécie fora do catálogo: o pterossauro não consta no inventário, rouba sorvete e às vezes carrega um visitante.",
      sec_demo: "Na demo gratuita (v0.4.5)",
      cta_roadmap: "Roadmap no Trello",
      sec_devlog: "Últimas versões",
      cta_all_devlog: "Devlog completo",
      sec_support: "Apoie o parque",
      support_desc: "A demo é gratuita. Se você gostou, pague um sorvete pro Hélio no Ko-fi — tudo vai direto pro desenvolvimento.",
      cta_kofi: "Sorvete pro Hélio (Ko-fi)",
      sec_follow: "Acompanhe",
      link_web: "Jogar no site",
      footer_sub: "Perfeitamente Seguro · SIS 1993",
      footer_about: "Sobre",
      footer_top: "Topo",
      about_title: "Sobre o Perfeitamente Seguro",
      about_name: "Perfeitamente Seguro — v0.4.5",
      about_text: "Tycoon de parque de dinossauros feito em Godot por Felipe Silva (Made by Felipe). Interface SIS 1993, 14 espécies e dois idiomas.",
      btn_close: "Fechar",
      st_default: "Pronto. Clique em Jogar agora ou explore o parque.",
      st_play: "Abre a demo gratuita direto no navegador.",
      st_itch: "Abre a página do jogo no itch.io.",
      st_devlog: "Lê todas as notas de versão (0.1.0 a 0.4.5).",
      st_roadmap: "Abre o roadmap do jogo completo no Trello.",
      st_kofi: "Apoie pagando um sorvete pro Hélio no Ko-fi.",
      st_cycle_theme: "Troca o esquema de cores SIS 1993 (teclas 1, 2, 3).",
      st_day: "Mostra o parque de dia (D).",
      st_night: "Mostra o parque à noite (N).",
      st_sound: "Liga ou desliga os sons da interface (M).",
      st_lang_pt: "Português (BR).",
      st_lang_en: "English (US).",
      st_about: "Abre Sobre o Perfeitamente Seguro (F1).",
      st_logo: "Clique para trocar o sabor do sorvete no logo.",
      st_helio: "Clique no Hélio para ouvir outro recado.",
      st_log: "Registra a ocorrência e zera a placa.",
      st_file: "Arquiva a ocorrência na gaveta: a placa continua subindo.",
      st_reset_win: "Devolve a janela principal para o lugar original.",
      st_zoom: "Abre a captura em tamanho grande."
    },
    en: {
      page_title: "Perfectly Safe — Dinosaur Park Tycoon",
      win_title: "Perfectly Safe — v0.4.5",
      logo_alt: "Perfectly Safe",
      flavor_prefix: "Ice cream: ",
      menu_park: "<u>P</u>ark",
      menu_view: "<u>V</u>iew",
      menu_lang: "<u>L</u>anguage",
      menu_help: "<u>H</u>elp",
      menu_play: "Play in browser",
      menu_itch: "Open on itch.io",
      menu_devlog: "Devlog (v0.4.5)",
      menu_roadmap: "Roadmap on Trello",
      menu_kofi: "Support on Ko-fi...",
      menu_about: "About Perfectly Safe...",
      theme_padrao: "Colors: Default",
      theme_sorveteria: "Colors: Ice Cream Shop",
      theme_lanchonete: "Colors: Diner",
      theme_short_padrao: "Default",
      theme_short_sorveteria: "Ice Cream",
      theme_short_lanchonete: "Diner",
      time_day: "Park by day",
      time_night: "Park at night",
      view_crt: "CRT monitor lines",
      view_sound: "Sounds",
      hud_demo: "Demo v0.4.5",
      hud_species: "14 species",
      hud_levels: "8 levels",
      hud_crises: "7 crises",
      sign_label: "HOURS WITHOUT ACCIDENT",
      sign_log: "Log",
      sign_file: "File away",
      filed_label: (n) => `Drawer: ${n}`,
      hero_tagline: "A dinosaur park tycoon — where the rides have teeth.",
      hero_desc: "Build enclosures, choose where each crate drops, and keep curious guests paying — preferably in one piece.",
      cta_play: "Play now",
      hero_platforms: "Free browser demo (Desktop & Mobile) · English & Português · No account",
      helio_next: "Next remark",
      helio_safety: "Are fences safe?",
      dock_gallery: "Gallery",
      dock_park: "The park",
      dock_species: "Species",
      dock_news: "Demo",
      dock_support: "Support",
      sec_gallery: "Gallery",
      gal_expand: "Expand",
      p1_title: "Build it your way",
      p1_desc: "Wood, steel, or concrete enclosures, aquatic tanks, overlooks, 4 rides, and decorations placed right on the paths.",
      p2_title: "Care for dinos (and cash)",
      p2_desc: "Each species drops in a FRAGILE crate with its own diet, space, and mood. Bored dinosaurs test the fence.",
      p3_title: "Happy guests spend more",
      p3_desc: "Sell tickets, ice cream, and balloons, light up the night, and manage lines. Running guests make the daily newspaper.",
      p4_title: "Crises, staff & paperwork",
      p4_desc: "Breakouts, blackouts, and IT gate updates. Hire level 1–7 staff and choose: log the incident or file it away.",
      sec_catalog: "Species catalog",
      cat_herb: "Herbivores (7)",
      cat_carn: "Carnivores (3)",
      cat_aqua: "Aquatic (3)",
      group_herb: "Herbivore",
      group_carn: "Carnivore",
      group_aqua: "Aquatic",
      ds_fence: "Fence",
      ds_area: "Space",
      ds_appeal: "Appeal",
      ptero_note: "14th unlisted species: the pterosaur is not in our inventory, steals ice cream, and occasionally lifts a guest.",
      sec_demo: "In the free demo (v0.4.5)",
      cta_roadmap: "Roadmap on Trello",
      sec_devlog: "Latest releases",
      cta_all_devlog: "Full devlog",
      sec_support: "Support the park",
      support_desc: "The demo is free. If you had fun, buy Helio an ice cream on Ko-fi — everything goes straight into development.",
      cta_kofi: "Buy Helio ice cream (Ko-fi)",
      sec_follow: "Follow",
      link_web: "Play on website",
      footer_sub: "Perfectly Safe · SIS 1993",
      footer_about: "About",
      footer_top: "Top",
      about_title: "About Perfectly Safe",
      about_name: "Perfectly Safe — v0.4.5",
      about_text: "A dinosaur park tycoon built in Godot by Felipe Silva (Made by Felipe). SIS 1993 interface, 14 species, and two languages.",
      btn_close: "Close",
      st_default: "Ready. Click Play now or explore the park.",
      st_play: "Opens the free demo right in your browser.",
      st_itch: "Opens the official game page on itch.io.",
      st_devlog: "Reads all release notes (0.1.0 to 0.4.5).",
      st_roadmap: "Opens the full-game roadmap on Trello.",
      st_kofi: "Support by buying Helio an ice cream on Ko-fi.",
      st_cycle_theme: "Cycles SIS 1993 color schemes (keys 1, 2, 3).",
      st_day: "Switches park backdrop to daytime (D).",
      st_night: "Switches park backdrop to night (N).",
      st_sound: "Toggles interface sounds (M).",
      st_lang_pt: "Português (BR).",
      st_lang_en: "English (US).",
      st_about: "Opens About Perfectly Safe (F1).",
      st_logo: "Click to swap the ice cream flavor on the logo.",
      st_helio: "Click Helio for another remark.",
      st_log: "Logs the incident and resets the sign.",
      st_file: "Files the incident in the drawer: the sign keeps climbing.",
      st_reset_win: "Resets the main window to its original position.",
      st_zoom: "Opens the screenshot at full size."
    }
  };

  /* Sons reais do jogo */
  const SOUNDS = {};
  const SOUND_FILES = {
    clique: "assets/sons/som_clique.wav",
    helio: "assets/sons/som_helio.wav",
    papel: "assets/sons/som_papel.wav",
    sino: "assets/sons/som_sino.wav"
  };

  let soundEnabled = true;
  function playSound(name, vol) {
    if (!soundEnabled) return;
    const src = SOUND_FILES[name];
    if (!src) return;
    try {
      if (!SOUNDS[name]) SOUNDS[name] = new Audio(src);
      const a = SOUNDS[name].cloneNode();
      a.volume = vol != null ? vol : 0.3;
      a.play().catch(() => {});
    } catch (_) {}
  }

  const HELIO_LINES = [
    { mood: "normal", pt: "Oi! Sou o Hélio, cuido da segurança e da operação do parque. Que tal começar por uma calçada?", en: "Hi! I'm Helio, I handle park safety and operations. How about starting with a path?" },
    { mood: "feliz", pt: "Pitoco já está no cercado. Na ficha diz que é dócil — só falta a última página.", en: "Stubby is in the enclosure. The spec sheet says docile — only the last page is missing." },
    { mood: "normal", pt: "A partir de hoje abrimos à noite! O seguro ainda não cobre esse horário, mas já estão vendo isso.", en: "Starting today we open at night too! Insurance doesn't cover those hours yet, but they're on it." },
    { mood: "alerta", pt: "Se alguém perguntar da correria lá na frente, estamos fazendo exercício de evacuação.", en: "If anyone asks about the running up ahead, we're doing an evacuation drill." },
    { mood: "feliz", pt: "Pedi pra imprimirem os termos de visitação nos guardanapos. Assim ninguém precisa procurar.", en: "I asked them to print our visitor waiver on the napkins so nobody has to look for it." }
  ];

  const HELIO_SPECIAL = {
    safety: { mood: "alerta", pt: "Ouvindo esse barulho perto da cerca? Deve ser a sonorização. Vou pedir pra conferirem.", en: "Hear that noise by the fence? Must be the sound system. I'll have someone check." },
    logged: { mood: "normal", pt: "Registrado e placa zerada. O marketing não gostou, mas o jurídico agradeceu.", en: "Logged and sign reset. Marketing wasn't thrilled, but Legal sent a thank-you note." },
    filed: { mood: "feliz", pt: "Arquivado na gaveta! A placa nem piscou. Só torcer pro fiscal não abrir essa pasta.", en: "Filed in the drawer! The sign didn't blink. Just hope the inspector skips that folder." }
  };

  const GALLERY = [
    { src: "assets/prints/parque.png", pt: "Parque aberto ao público", en: "Park open to the public" },
    { src: "assets/prints/fuga.png", pt: "Fuga de tiranossauro na praça", en: "Tyrannosaurus breakout" },
    { src: "assets/prints/0.4.1.png", pt: "Tanque do mosassauro", en: "Mosasaurus aquatic tank" },
    { src: "assets/prints/noite.png", pt: "Operação noturna", en: "Night operation" },
    { src: "assets/prints/0.4.3.png", pt: "Praça iluminada e a placa", en: "Lit plaza & safety sign" },
    { src: "assets/prints/catalogo.png", pt: "Catálogo de espécies", en: "Species catalog" },
    { src: "assets/prints/0.4.4.png", pt: "Equipe com níveis e traços", en: "Staff with levels & traits" },
    { src: "assets/prints/0.4.2.png", pt: "Decoração sobre a calçada", en: "Decorations on paths" }
  ];

  const SPECIES = [
    { id: "tri", cat: "herb", img: "assets/dinos/b_tri.png", price: "$ 600", area: "420 m²", fence: 1, appeal: 3, ptName: "Tricerátopo", enName: "Triceratops", ptAbout: "Tem três chifres. A ficha diz que é dócil e não diz quem mediu.", enAbout: "Has three horns. The spec sheet says docile and doesn't say who tested it." },
    { id: "para", cat: "herb", img: "assets/dinos/b_para.png", price: "$ 900", area: "380 m²", fence: 1, appeal: 3, ptName: "Parassaurolofo", enName: "Parasaurolophus", ptAbout: "Come folha e faz barulho. Os vizinhos foram avisados por carta.", enAbout: "Eats leaves and makes a racket. The neighbors were notified by mail." },
    { id: "paqui", cat: "herb", img: "assets/dinos/b_paqui.png", price: "$ 500", area: "300 m²", fence: 1, appeal: 2, ptName: "Paquicefalossauro", enName: "Pachycephalosaurus", ptAbout: "Resolve tudo com a testa. Em dupla, junta gente para ver.", enAbout: "Settles everything headfirst. In pairs, they draw a crowd." },
    { id: "gali", cat: "herb", img: "assets/dinos/b_gali.png", price: "$ 400", area: "260 m²", fence: 1, appeal: 2, ptName: "Galimimo", enName: "Gallimimus", ptAbout: "Corre muito. Vem um por caixa, mas só sossega em bando.", enAbout: "Runs fast. Ships one per crate, but only calms down in a flock." },
    { id: "estego", cat: "herb", img: "assets/dinos/b_estego.png", price: "$ 1.500", area: "380 m²", fence: 2, appeal: 4, ptName: "Estegossauro", enName: "Stegosaurus", ptAbout: "Não gosta de plateia. Um mirante basta.", enAbout: "Doesn't like an audience. One overlook is plenty." },
    { id: "anqui", cat: "herb", img: "assets/dinos/b_anqui.png", price: "$ 1.900", area: "320 m²", fence: 2, appeal: 4, ptName: "Anquilossauro", enName: "Ankylosaurus", ptAbout: "Com ele no cercado, herbívoro não teme carnívoro.", enAbout: "With one in the enclosure, herbivores stop fearing carnivores." },
    { id: "braq", cat: "herb", img: "assets/dinos/b_braq.png", price: "$ 5.200", area: "400 m²", fence: 3, appeal: 5, ptName: "Braquiossauro", enName: "Brachiosaurus", ptAbout: "Passa o pescoço por cima da cerca para olhar o público.", enAbout: "Reaches its neck right over the fence to look at guests." },
    { id: "compi", cat: "carn", img: "assets/dinos/b_compi.png", price: "$ 150", area: "300 m²", fence: 1, appeal: 2, ptName: "Compsognato", enName: "Compsognathus", ptAbout: "Come o lixo da calçada e passa por baixo da madeira. Ficou rosa de tanto sorvete.", enAbout: "Eats path litter and slips under wood fences. Turned pink from all the ice cream." },
    { id: "deino", cat: "carn", img: "assets/dinos/b_deino.png", price: "$ 1.100", area: "300 m²", fence: 2, appeal: 4, ptName: "Deinonico", enName: "Deinonychus", ptAbout: "Parece educado. Costuma aprender o trinco em uma semana.", enAbout: "Seems polite. Usually figures out the latch within a week." },
    { id: "rex", cat: "carn", img: "assets/dinos/b_rex.png", price: "$ 4.000", area: "420 m²", fence: 3, appeal: 5, ptName: "Tiranossauro", enName: "Tyrannosaurus", ptAbout: "Vende mais que todos do catálogo. O fornecedor não faz troca.", enAbout: "Draws better than anything in the catalog. Supplier accepts no returns." },
    { id: "icti", cat: "aqua", img: "assets/dinos/b_icti.png", price: "$ 500", area: "200 m²", fence: 4, appeal: 2, ptName: "Ictiossauro", enName: "Ichthyosaurus", ptAbout: "Nada em grupo e pula sem aviso. Leve em conta a primeira fila.", enAbout: "Swims in pods and leaps without warning. Mind the front row." },
    { id: "ples", cat: "aqua", img: "assets/dinos/b_ples.png", price: "$ 1.600", area: "260 m²", fence: 4, appeal: 4, ptName: "Plesiossauro", enName: "Plesiosaurus", ptAbout: "Estica o pescoço e prefere um tanque só para ele.", enAbout: "Stretches its neck and prefers a tank all to itself." },
    { id: "mosa", cat: "aqua", img: "assets/dinos/b_mosa.png", price: "$ 3.800", area: "300 m²", fence: 4, appeal: 5, ptName: "Mosassauro", enName: "Mosasaurus", ptAbout: "Precisa do maior tanque que houver. O fornecedor cobra o peixe à parte.", enAbout: "Needs the biggest tank you can build. Supplier bills the fish separately." }
  ];

  const FENCE_NAMES = { pt: ["", "Madeira", "Aço", "Concreto", "Tanque"], en: ["", "Wood", "Steel", "Concrete", "Tank"] };

  const DEMO_ITEMS = {
    pt: [
      "8 níveis de campanha + modo livre",
      "14 espécies (terra, água e pterossauros)",
      "4 atrações: carrinho, balão, teleférico e bolha",
      "7 crises + placa de acidentes + jornal diário",
      "Equipe do nível 1 ao 7 (com Regina e Dylan)",
      "3 temas SIS 1993, Português e English com voz"
    ],
    en: [
      "8 campaign levels + sandbox mode",
      "14 species (land, aquatic, and wild pterosaurs)",
      "4 rides: safari cart, balloon, cable car & dome",
      "7 crises + accident-free sign + daily newspaper",
      "Level 1–7 staff (including Regina & Dylan)",
      "3 SIS 1993 themes, English & Portuguese voiced"
    ]
  };

  const DEVLOG = [
    { ver: "0.4.5", ptDate: "26 dez", enDate: "Dec 26", pt: "Melhorias de áudio.", en: "Audio improvements." },
    { ver: "0.4.4", ptDate: "26 dez", enDate: "Dec 26", pt: "Equipe com nível (1–7), Regina e Dylan, pontos fortes e defeitos em números.", en: "Level 1–7 staff (Regina & Dylan) with strengths and flaws in exact numbers." },
    { ver: "0.4.2", ptDate: "26 dez", enDate: "Dec 26", pt: "Português e inglês na bandeira; bancos, lixeiras e postes sobre a calçada.", en: "Flag language switcher; benches, bins, and lamps directly on paths." },
    { ver: "0.4.1", ptDate: "26 dez", enDate: "Dec 26", pt: "Animação nova por passada para todos os dinossauros.", en: "Brand-new foot-planted animation for every dinosaur." }
  ];

  let lang = detectLang();
  let theme = "padrao";
  let parkTime = "day";
  let crtOn = false;
  let flavorIndex = 0;
  let helioIndex = 0;
  let galleryIndex = 0;
  let currentCat = "herb";
  let currentDinoId = "tri";
  let accidentHours = 4;
  let filedCount = 0;

  function detectLang() {
    const p = new URLSearchParams(location.search).get("lang");
    if (p === "pt" || p === "en") return p;
    try {
      const saved = localStorage.getItem("ps-lingua");
      if (saved === "pt" || saved === "en") return saved;
    } catch (_) {}
    return /^pt/i.test(navigator.language || "") ? "pt" : "en";
  }

  function t(key) {
    return I18N[lang][key] || I18N.pt[key] || "";
  }

  function setStatus(text) {
    document.getElementById("status-msg").textContent = text || t("st_default");
  }

  const THEMES = ["padrao", "sorveteria", "lanchonete"];
  function applyTheme(next) {
    theme = THEMES.includes(next) ? next : "padrao";
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-check-theme]").forEach((el) => {
      el.innerHTML = el.dataset.checkTheme === theme ? "&#x2713;" : "";
    });
    document.getElementById("theme-quick-label").textContent = t("theme_short_" + theme);
  }

  function applyParkTime(mode) {
    parkTime = mode === "night" ? "night" : "day";
    document.getElementById("topo").dataset.time = parkTime;
    document.getElementById("btn-day").setAttribute("aria-pressed", String(parkTime === "day"));
    document.getElementById("btn-night").setAttribute("aria-pressed", String(parkTime === "night"));
    document.querySelectorAll("[data-check-time]").forEach((el) => {
      el.innerHTML = el.dataset.checkTime === parkTime ? "&#x2713;" : "";
    });
  }

  function renderFlavorTip() {
    const pos = `-${flavorIndex * 240}px 0`;
    document.getElementById("hero-logo-sprite").style.backgroundPosition = pos;
    document.getElementById("about-logo-sprite").style.backgroundPosition = pos;
    document.getElementById("logo-flavor-tip").textContent = t("flavor_prefix") + FLAVORS[lang][flavorIndex];
  }

  function renderSign() {
    const cEl = document.getElementById("accident-hours");
    const fEl = document.getElementById("filed-badge");
    cEl.textContent = String(accidentHours).padStart(2, "0");
    cEl.classList.toggle("is-zero", accidentHours === 0);
    if (filedCount > 0) {
      fEl.textContent = I18N[lang].filed_label(filedCount);
      fEl.classList.add("visible");
    } else {
      fEl.classList.remove("visible");
    }
  }

  function renderHelio(entry) {
    const moodMap = { normal: "assets/marca/helio-normal.png", feliz: "assets/marca/helio-feliz.png", alerta: "assets/marca/helio-alerta.png" };
    document.getElementById("helio-img").src = moodMap[entry.mood] || moodMap.normal;
    window.SIS.fala(document.getElementById("helio-text"), entry[lang]);
  }

  function renderGallery() {
    const list = document.getElementById("gallery-list");
    list.innerHTML = "";
    GALLERY.forEach((item, idx) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(idx === galleryIndex));
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item-btn";
      btn.innerHTML = `<img src="${item.src}" alt=""><span><b>${idx + 1}.</b> ${item[lang]}</span>`;
      btn.addEventListener("click", () => { playSound("clique", 0.2); galleryIndex = idx; renderGallery(); });
      li.appendChild(btn);
      list.appendChild(li);
    });
    const cur = GALLERY[galleryIndex];
    const img = document.getElementById("gallery-main-img");
    img.src = cur.src;
    img.alt = cur[lang];
    document.getElementById("gallery-main-title").textContent = `${galleryIndex + 1}/${GALLERY.length} — ${cur[lang]}`;
    if (document.getElementById("modal-lightbox").classList.contains("open")) updateLightbox();
  }

  function updateLightbox() {
    const cur = GALLERY[galleryIndex];
    document.getElementById("lightbox-title").textContent = `${galleryIndex + 1}/${GALLERY.length} — ${cur[lang]}`;
    document.getElementById("lightbox-img").src = cur.src;
    document.getElementById("lightbox-desc").textContent = cur[lang];
  }

  function renderCatalog() {
    document.querySelectorAll("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === currentCat)));
    const items = SPECIES.filter((s) => s.cat === currentCat);
    if (!items.some((s) => s.id === currentDinoId)) currentDinoId = items[0].id;

    const grid = document.getElementById("dino-grid");
    grid.innerHTML = "";
    items.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dino-card";
      btn.setAttribute("aria-pressed", String(s.id === currentDinoId));
      const name = lang === "pt" ? s.ptName : s.enName;
      btn.innerHTML = `<img src="${s.img}" alt="${name}"><span class="dino-name">${name}</span><span class="dino-price-mini">${s.price}</span>`;
      btn.addEventListener("click", () => { playSound("clique", 0.2); currentDinoId = s.id; renderCatalog(); });
      grid.appendChild(btn);
    });

    const sel = SPECIES.find((s) => s.id === currentDinoId) || items[0];
    const name = lang === "pt" ? sel.ptName : sel.enName;
    document.getElementById("ds-img").src = sel.img;
    document.getElementById("ds-img").alt = name;
    document.getElementById("ds-name").textContent = name;
    document.getElementById("ds-group").textContent = t("group_" + sel.cat);
    document.getElementById("ds-about").textContent = lang === "pt" ? sel.ptAbout : sel.enAbout;
    document.getElementById("ds-fence").textContent = FENCE_NAMES[lang][sel.fence];
    document.getElementById("ds-area").textContent = sel.area;
    const gomos = document.getElementById("ds-appeal");
    gomos.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const seg = document.createElement("i");
      if (i < sel.appeal) seg.className = sel.appeal >= 4 ? "g" : sel.appeal === 3 ? "a" : "v";
      gomos.appendChild(seg);
    }
    const priceEl = document.getElementById("ds-price");
    priceEl.textContent = sel.price;
    priceEl.style.animation = "none";
    void priceEl.offsetWidth;
    priceEl.style.animation = "";
  }

  function renderDemoAndDevlog() {
    document.getElementById("demo-checklist").innerHTML = DEMO_ITEMS[lang]
      .map((txt) => `<div class="sis-meta feita">${txt}</div>`)
      .join("");
    document.getElementById("devlog-entries").innerHTML = DEVLOG
      .map((e) => `<article class="devlog-entry"><div class="devlog-entry-head"><span>v${e.ver}</span><span>${lang === "pt" ? e.ptDate : e.enDate}</span></div><p>${e[lang]}</p></article>`)
      .join("");
  }

  function applyLang(newLang, persist) {
    lang = newLang === "en" ? "en" : "pt";
    if (persist) { try { localStorage.setItem("ps-lingua", lang); } catch (_) {} }
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.documentElement.dataset.lang = lang;
    document.title = t("page_title");
    document.getElementById("hero-win-title").textContent = t("win_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { const v = t(el.dataset.i18nHtml); if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll(".flag-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelectorAll("[data-check-lang]").forEach((el) => { el.innerHTML = el.dataset.checkLang === lang ? "&#x2713;" : ""; });
    document.getElementById("link-itch-hero").href = LINKS.itch[lang];
    document.getElementById("link-itch-social").href = LINKS.itch[lang];
    const kofiImg = document.getElementById("kofi-banner-img");
    if (kofiImg) {
      kofiImg.src = lang === "en" ? "assets/marca/kofi-en.gif" : "assets/marca/kofi-pt.gif";
      kofiImg.alt = lang === "en" ? "Buy Hélio an ice cream — Tip on Ko-fi" : "Compre um sorvete pro Hélio — Apoiar no Ko-fi";
    }
    document.getElementById("theme-quick-label").textContent = t("theme_short_" + theme);
    renderFlavorTip();
    renderSign();
    renderHelio(HELIO_LINES[helioIndex]);
    renderGallery();
    renderCatalog();
    renderDemoAndDevlog();
    setStatus(t("st_default"));
  }

  function openModal(id) {
    if (id === "modal-lightbox") updateLightbox();
    const m = document.getElementById(id);
    if (m) m.classList.add("open");
  }

  function closeModals() {
    document.querySelectorAll(".sis-modal-backdrop.open").forEach((m) => m.classList.remove("open"));
  }

  function bindEvents() {
    window.SIS.menus(document.getElementById("main-menus"));
    const closeMenus = () => document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });

    document.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMenus();
        const a = btn.dataset.action;
        if (a === "play") window.open(LINKS.play, "_blank", "noopener");
        else if (a === "itch") window.open(LINKS.itch[lang], "_blank", "noopener");
        else if (a === "devlog") window.open(LINKS.devlog, "_blank", "noopener");
        else if (a === "roadmap") window.open(LINKS.roadmap, "_blank", "noopener");
        else if (a === "kofi") window.open(LINKS.kofi, "_blank", "noopener");
        else if (a === "youtube") window.open(LINKS.youtube, "_blank", "noopener");
        else if (a === "tiktok") window.open(LINKS.tiktok, "_blank", "noopener");
        else if (a === "felipe") window.open(LINKS.felipe, "_blank", "noopener");
        else if (a === "about") openModal("modal-about");
      });
    });

    document.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); applyTheme(b.dataset.setTheme); closeMenus();
    }));
    document.getElementById("btn-cycle-theme").addEventListener("click", () => {
      playSound("clique", 0.2); applyTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);
    });

    document.querySelectorAll("[data-set-time]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); applyParkTime(b.dataset.setTime); closeMenus();
    }));
    document.getElementById("btn-day").addEventListener("click", () => { playSound("clique", 0.2); applyParkTime("day"); });
    document.getElementById("btn-night").addEventListener("click", () => { playSound("clique", 0.2); applyParkTime("night"); });

    document.querySelector("[data-toggle-crt]").addEventListener("click", () => {
      crtOn = !crtOn;
      document.documentElement.dataset.crt = crtOn ? "on" : "off";
      document.querySelector("[data-check-crt]").innerHTML = crtOn ? "&#x2713;" : "";
      closeMenus();
      playSound("clique", 0.2);
    });

    const toggleSound = () => {
      soundEnabled = !soundEnabled;
      document.getElementById("btn-sound").setAttribute("aria-pressed", String(soundEnabled));
      document.getElementById("sound-icon").src = soundEnabled ? "assets/barra/s_som.png" : "assets/barra/s_mudo.png";
      document.querySelector("[data-check-sound]").innerHTML = soundEnabled ? "&#x2713;" : "";
      if (soundEnabled) playSound("clique", 0.25);
    };
    document.getElementById("btn-sound").addEventListener("click", toggleSound);
    document.querySelector("[data-toggle-sound]").addEventListener("click", () => { toggleSound(); closeMenus(); });

    document.querySelectorAll("[data-set-lang], .flag-btn").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); applyLang(b.dataset.setLang || b.dataset.lang, true); closeMenus();
    }));

    const nextFlavor = () => { flavorIndex = (flavorIndex + 1) % 5; playSound("clique", 0.25); renderFlavorTip(); };
    document.getElementById("logo-trigger").addEventListener("click", nextFlavor);
    document.getElementById("about-logo-trigger").addEventListener("click", nextFlavor);

    const nextHelio = () => { playSound("helio", 0.25); helioIndex = (helioIndex + 1) % HELIO_LINES.length; renderHelio(HELIO_LINES[helioIndex]); };
    document.getElementById("helio-btn").addEventListener("click", nextHelio);
    document.getElementById("btn-helio-next").addEventListener("click", nextHelio);
    document.getElementById("btn-helio-safety").addEventListener("click", () => { playSound("helio", 0.25); renderHelio(HELIO_SPECIAL.safety); });

    document.getElementById("btn-log-incident").addEventListener("click", () => {
      accidentHours = 0; renderSign(); playSound("sino", 0.3); renderHelio(HELIO_SPECIAL.logged);
    });
    document.getElementById("btn-file-incident").addEventListener("click", () => {
      accidentHours = Math.min(99, accidentHours + 1); filedCount += 1; renderSign(); playSound("papel", 0.35); renderHelio(HELIO_SPECIAL.filed);
    });

    const stepGal = (d) => { playSound("clique", 0.2); galleryIndex = (galleryIndex + d + GALLERY.length) % GALLERY.length; renderGallery(); };
    document.getElementById("gal-prev").addEventListener("click", () => stepGal(-1));
    document.getElementById("gal-next").addEventListener("click", () => stepGal(1));
    document.getElementById("lb-prev").addEventListener("click", () => stepGal(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepGal(1));
    document.getElementById("gal-expand").addEventListener("click", () => openModal("modal-lightbox"));
    document.getElementById("btn-lightbox").addEventListener("click", () => openModal("modal-lightbox"));
    document.getElementById("gallery-main-img").addEventListener("click", () => openModal("modal-lightbox"));

    document.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); currentCat = b.dataset.cat; renderCatalog();
    }));

    document.getElementById("btn-open-about-mini").addEventListener("click", () => openModal("modal-about"));
    document.getElementById("btn-footer-about").addEventListener("click", () => openModal("modal-about"));
    document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeModals));
    document.querySelectorAll(".sis-modal-backdrop").forEach((bd) => bd.addEventListener("click", (e) => { if (e.target === bd) closeModals(); }));

    document.getElementById("hero-reset-btn").addEventListener("click", () => {
      const hw = document.getElementById("hero-window");
      hw.style.left = ""; hw.style.top = "";
      playSound("clique", 0.2);
    });
    if (window.matchMedia("(min-width: 1041px)").matches) {
      window.SIS.arrasta(document.getElementById("hero-window"));
    }

    document.querySelectorAll("[data-status-key]").forEach((el) => {
      el.addEventListener("pointerenter", () => setStatus(t(el.dataset.statusKey)));
      el.addEventListener("focus", () => setStatus(t(el.dataset.statusKey)));
      el.addEventListener("pointerleave", () => setStatus(t("st_default")));
      el.addEventListener("blur", () => setStatus(t("st_default")));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModals();
      else if (e.key === "F1") { e.preventDefault(); openModal("modal-about"); }
      else if (document.getElementById("modal-lightbox").classList.contains("open")) {
        if (e.key === "ArrowLeft") stepGal(-1);
        else if (e.key === "ArrowRight") stepGal(1);
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === "1") applyTheme("padrao");
        else if (e.key === "2") applyTheme("sorveteria");
        else if (e.key === "3") applyTheme("lanchonete");
        else if (e.key === "d" || e.key === "D") applyParkTime("day");
        else if (e.key === "n" || e.key === "N") applyParkTime("night");
        else if (e.key === "t" || e.key === "T") document.querySelector("[data-toggle-crt]").click();
        else if (e.key === "m" || e.key === "M") toggleSound();
      }
    });
  }

  bindEvents();
  applyTheme("padrao");
  applyParkTime("day");
  applyLang(lang, false);
})();
