/* Perfeitamente Seguro / Perfectly Safe — Desktop SIS 1993 (Windows 3.1) */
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

  const I18N = {
    pt: {
      page_title: "Perfeitamente Seguro — SIS 1993",
      win_title: "Perfeitamente Seguro — v0.4.5",
      logo_alt: "Perfeitamente Seguro",
      menu_park: "<u>P</u>arque",
      menu_windows: "<u>J</u>anelas",
      menu_view: "<u>V</u>er",
      menu_help: "<u>A</u>juda",
      menu_play: "Jogar no navegador",
      menu_itch: "Abrir no itch.io",
      menu_devlog: "Devlog completo",
      menu_roadmap: "Roadmap no Trello",
      menu_kofi: "Apoiar no Ko-fi...",
      menu_about: "Sobre e links...",
      wm_cascade: "Cascata",
      wm_tile: "Lado a lado",
      wm_close_all: "Fechar todas",
      wt_play: "Perfeitamente Seguro",
      wt_gallery: "Galeria",
      wt_catalog: "Espécies",
      wt_game: "O Jogo",
      wt_support: "Apoiar",
      di_play: "Jogar",
      di_gallery: "Galeria",
      di_catalog: "Espécies",
      di_game: "O Jogo",
      di_support: "Apoiar",
      wall_win31: "Fundo: Prata (Win 3.1)",
      wall_teal: "Fundo: Verde-azulado (1993)",
      wall_trama: "Fundo: Trama 3.1",
      wall_park_day: "Fundo: Parque (dia)",
      wall_park_night: "Fundo: Parque (noite)",
      theme_padrao: "Cores: Padrão",
      theme_sorveteria: "Cores: Sorveteria",
      theme_lanchonete: "Cores: Lanchonete",
      view_crt: "Tela de tubo (CRT)",
      view_sound: "Sons",
      hero_tagline: "Parque de dinossauros aberto ao público.",
      hero_desc: "Você constrói os cercados, compra os bichos e escolhe onde cada caixa cai. O Hélio cuida da papelada.",
      cta_play: "Jogar agora",
      hero_platforms: "Demo gratuita no navegador (PC e celular) · 14 espécies · 8 níveis · Português e English",
      gal_expand: "Ampliar",
      cat_herb: "Herbívoros",
      cat_carn: "Carnívoros",
      cat_aqua: "Aquáticos",
      group_herb: "Herbívoro",
      group_carn: "Carnívoro",
      group_aqua: "Aquático",
      ds_fence: "Cerca",
      ds_area: "Espaço",
      ds_appeal: "Atrai",
      gtab_demo: "Na demo",
      gtab_crises: "Crises",
      gtab_devlog: "Novidades",
      cta_roadmap: "Roadmap no Trello",
      cta_all_devlog: "Devlog completo",
      sign_label: "HORAS SEM ACIDENTE",
      sign_log: "Registrar",
      sign_file: "Arquivar",
      filed_label: (n) => `Gaveta: ${n}`,
      support_desc: "A demo é gratuita. Se você se divertiu, pode pagar um sorvete pro Hélio no Ko-fi.",
      cta_kofi: "Pagar sorvete no Ko-fi",
      helio_next: "Outro recado",
      btn_close: "Fechar",
      st_default: "Pronto. Arraste as janelas ou abra os ícones à esquerda.",
      st_play: "Abre a demo gratuita direto no navegador.",
      st_itch: "Abre a página do jogo no itch.io.",
      st_devlog: "Abre todas as notas de versão (0.1.0 a 0.4.5).",
      st_logo: "Clique no logo para trocar o sabor do sorvete.",
      st_sound: "Liga ou desliga os sons da interface (M).",
      st_lang_pt: "Português (BR).",
      st_lang_en: "English (US).",
      st_helio: "Clique no Hélio para conversar.",
      st_icon_play: "Abre a janela Perfeitamente Seguro.",
      st_icon_gallery: "Abre a galeria com 9 capturas da demo.",
      st_icon_catalog: "Abre o catálogo com 13 espécies compráveis.",
      st_icon_game: "Abre resumo da demo, crises e novidades.",
      st_icon_support: "Abre Ko-fi, redes e créditos."
    },
    en: {
      page_title: "Perfectly Safe — SIS 1993",
      win_title: "Perfectly Safe — v0.4.5",
      logo_alt: "Perfectly Safe",
      menu_park: "<u>P</u>ark",
      menu_windows: "<u>W</u>indow",
      menu_view: "<u>V</u>iew",
      menu_help: "<u>H</u>elp",
      menu_play: "Play in browser",
      menu_itch: "Open on itch.io",
      menu_devlog: "Full devlog",
      menu_roadmap: "Roadmap on Trello",
      menu_kofi: "Support on Ko-fi...",
      menu_about: "About & links...",
      wm_cascade: "Cascade",
      wm_tile: "Tile",
      wm_close_all: "Close all",
      wt_play: "Perfectly Safe",
      wt_gallery: "Gallery",
      wt_catalog: "Species",
      wt_game: "The Game",
      wt_support: "Support",
      di_play: "Play",
      di_gallery: "Gallery",
      di_catalog: "Species",
      di_game: "The Game",
      di_support: "Support",
      wall_win31: "Wallpaper: Silver (Win 3.1)",
      wall_teal: "Wallpaper: Teal (1993)",
      wall_trama: "Wallpaper: Weave 3.1",
      wall_park_day: "Wallpaper: Park (day)",
      wall_park_night: "Wallpaper: Park (night)",
      theme_padrao: "Colors: Default",
      theme_sorveteria: "Colors: Ice Cream Shop",
      theme_lanchonete: "Colors: Diner",
      view_crt: "CRT monitor lines",
      view_sound: "Sounds",
      hero_tagline: "A dinosaur park open to the public.",
      hero_desc: "Build enclosures, buy dinosaurs, and choose where each crate drops. Helio handles the paperwork.",
      cta_play: "Play now",
      hero_platforms: "Free browser demo (Desktop & Mobile) · 14 species · 8 levels · English & Português",
      gal_expand: "Expand",
      cat_herb: "Herbivores",
      cat_carn: "Carnivores",
      cat_aqua: "Aquatic",
      group_herb: "Herbivore",
      group_carn: "Carnivore",
      group_aqua: "Aquatic",
      ds_fence: "Fence",
      ds_area: "Space",
      ds_appeal: "Appeal",
      gtab_demo: "In the demo",
      gtab_crises: "Crises",
      gtab_devlog: "What's new",
      cta_roadmap: "Roadmap on Trello",
      cta_all_devlog: "Full devlog",
      sign_label: "HOURS WITHOUT ACCIDENT",
      sign_log: "Log",
      sign_file: "File away",
      filed_label: (n) => `Drawer: ${n}`,
      support_desc: "The demo is free. If you had fun, buy Helio an ice cream on Ko-fi.",
      cta_kofi: "Buy ice cream on Ko-fi",
      helio_next: "Next remark",
      btn_close: "Close",
      st_default: "Ready. Drag windows by their title bar or open the icons on the left.",
      st_play: "Opens the free demo right in your browser.",
      st_itch: "Opens the official game page on itch.io.",
      st_devlog: "Reads all release notes (0.1.0 to 0.4.5).",
      st_logo: "Click the logo to swap the ice cream flavor.",
      st_sound: "Toggles interface sounds (M).",
      st_lang_pt: "Português (BR).",
      st_lang_en: "English (US).",
      st_helio: "Click Helio to chat.",
      st_icon_play: "Opens the Perfectly Safe window.",
      st_icon_gallery: "Opens the gallery with 9 demo screenshots.",
      st_icon_catalog: "Opens the catalog of 13 buyable species.",
      st_icon_game: "Opens demo overview, crises, and devlog.",
      st_icon_support: "Opens Ko-fi, socials, and credits."
    }
  };

  /* Sons reais do jogo */
  const SOUNDS = {};
  const SOUND_FILES = {
    clique: "assets/sons/som_clique.wav",
    abre: "assets/sons/som_gaveta.wav",
    fecha: "assets/sons/som_fecha.wav",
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

  /* Falas curtas do Hélio */
  const HELIO_LINES = [
    { mood: "normal", pt: "Oi! Sou o Hélio, cuido da segurança do parque. Pode abrir as janelas à vontade.", en: "Hi! I'm Helio, I handle park safety. Feel free to open any window." },
    { mood: "feliz", pt: "Pitoco está no cercado. A ficha diz que é dócil — só falta a última página.", en: "Stubby is in the pen. The spec sheet says docile — only the last page is missing." },
    { mood: "normal", pt: "Coloquei os termos de visitação nos guardanapos. Assim ninguém precisa procurar.", en: "I had the liability waiver printed on the napkins so nobody has to look for it." },
    { mood: "alerta", pt: "Se alguém perguntar sobre a correria, estamos fazendo exercício de evacuação.", en: "If anyone asks about the running, we're doing an evacuation drill." },
    { mood: "normal", pt: "Dica: clica no logo do jogo pra trocar o sabor do sorvete do tiranossauro.", en: "Tip: click the game logo to swap the tyrannosaurus's ice cream flavor." }
  ];

  const GALLERY = [
    { src: "assets/prints/parque.png", pt: "Parque aberto ao público", en: "Park open to the public" },
    { src: "assets/prints/fuga.png", pt: "Fuga de tiranossauro", en: "Tyrannosaurus breakout" },
    { src: "assets/prints/0.4.1.png", pt: "Tanque do mosassauro", en: "Mosasaurus tank" },
    { src: "assets/prints/noite.png", pt: "Parque à noite", en: "Park at night" },
    { src: "assets/prints/0.4.3.png", pt: "Praça e placa de acidentes", en: "Plaza & safety sign" },
    { src: "assets/prints/catalogo.png", pt: "Catálogo de espécies", en: "Species catalog" },
    { src: "assets/prints/0.4.4.png", pt: "Equipe com níveis", en: "Staff with levels" },
    { src: "assets/prints/0.4.2.png", pt: "Decoração na calçada", en: "Path decorations" },
    { src: "assets/prints/0.4.0.png", pt: "Mapa de humor", en: "Guest mood map" }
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
      ["Campanha e modo livre", "8 níveis"],
      ["Espécies (com pterossauro)", "14"],
      ["Atrações (carrinho, balão, teleférico, bolha)", "4"],
      ["Crises e jornal diário", "7 crises"],
      ["Equipe com níveis e traços", "Nível 1 a 7"],
      ["Temas SIS 1993", "Padrão, Sorveteria, Lanchonete"],
      ["Idiomas e voz do Hélio", "PT e EN"]
    ],
    en: [
      ["Campaign & sandbox", "8 levels"],
      ["Species (incl. pterosaur)", "14"],
      ["Rides (cart, balloon, cable car, dome)", "4"],
      ["Crises & daily newspaper", "7 crises"],
      ["Staff with levels & traits", "Level 1 to 7"],
      ["SIS 1993 themes", "Default, Ice Cream, Diner"],
      ["Languages & Helio voice", "EN & PT"]
    ]
  };

  const CRISES = [
    { pt: "Compis soltos — fogem por baixo da cerca e roubam sorvete.", en: "Loose compys — slip under fences and steal ice cream." },
    { pt: "Fuga — a cerca cede; faça trilha de isca e chame o Controle de Danos.", en: "Breakout — fence snaps; lay a bait trail and call Damage Control." },
    { pt: "Atualização dos portões — a TI abre todos os portões ao mesmo tempo.", en: "Gate update — IT opens every gate at the same time." },
    { pt: "Temporal com apagão — raios derrubam geradores e param atrações.", en: "Storm blackout — lightning kills generators and stalls rides." },
    { pt: "Imprensa, jurídico e fiscal — procuram o que você arquivou na gaveta.", en: "Press, lawyers & inspector — dig up whatever you filed away." }
  ];

  const DEVLOG = [
    { ver: "0.4.5", ptDate: "26 dez", enDate: "Dec 26", pt: ["Melhorias de áudio."], en: ["Audio improvements."] },
    { ver: "0.4.4", ptDate: "26 dez", enDate: "Dec 26", pt: ["Nível 1 a 7 para equipe (Regina e Dylan), pontos fortes e defeitos em números."], en: ["Level 1–7 staff (Regina & Dylan) with numeric strengths and flaws."] },
    { ver: "0.4.2", ptDate: "26 dez", enDate: "Dec 26", pt: ["Português e inglês na bandeira; bancos, lixeiras e postes direto na calçada."], en: ["Flag language switcher; benches, bins, and lamps directly on paths."] },
    { ver: "0.4.1", ptDate: "26 dez", enDate: "Dec 26", pt: ["Animação nova por passada para todos os dinossauros."], en: ["Foot-planted animation for every dinosaur."] }
  ];

  /* Estado */
  let lang = detectLang();
  let theme = "padrao";
  let wall = "win31";
  let crtOn = false;
  let flavorIndex = 0;
  let helioIndex = 0;
  let galleryIndex = 0;
  let currentCat = "herb";
  let currentDinoId = "tri";
  let accidentHours = 4;
  let filedCount = 0;
  let topZ = 60;
  let activeWinId = null;

  const minimizedWins = new Set();
  const positionedWins = new Set();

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

  /* ---------- Janelas Windows 3.1 ---------- */
  function getStageSize() {
    const s = document.getElementById("desktop-stage");
    return { w: s.clientWidth, h: s.clientHeight };
  }

  function centerWindow(win, offset) {
    const s = getStageSize();
    const w = Math.min(parseInt(win.dataset.defaultW || "640", 10), s.w - 32);
    const h = Math.min(parseInt(win.dataset.defaultH || "420", 10), s.h - 48);
    const x = Math.max(150, Math.round((s.w - w) / 2) + (offset || 0));
    const y = Math.max(20, Math.round((s.h - h) / 2) - 16 + (offset || 0));
    win.style.width = Math.round(w / 2) * 2 + "px";
    win.style.height = Math.round(h / 2) * 2 + "px";
    win.style.left = Math.round(Math.min(x, s.w - w - 16) / 2) * 2 + "px";
    win.style.top = Math.round(Math.min(y, s.h - h - 24) / 2) * 2 + "px";
  }

  function animateZoom(fromRect, toRect, done) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !fromRect) {
      done();
      return;
    }
    const layer = document.getElementById("windows-layer");
    const lr = layer.getBoundingClientRect();
    const z = document.createElement("div");
    z.className = "win-zoom-rect";
    z.style.left = Math.round((fromRect.left - lr.left) / 2) * 2 + "px";
    z.style.top = Math.round((fromRect.top - lr.top) / 2) * 2 + "px";
    z.style.width = Math.max(40, Math.round(fromRect.width / 2) * 2) + "px";
    z.style.height = Math.max(24, Math.round(fromRect.height / 2) * 2) + "px";
    layer.appendChild(z);
    void z.offsetWidth;
    z.style.left = toRect.left + "px";
    z.style.top = toRect.top + "px";
    z.style.width = toRect.width + "px";
    z.style.height = toRect.height + "px";
    setTimeout(() => { z.remove(); done(); }, 125);
  }

  function focusWindow(id) {
    activeWinId = id;
    document.querySelectorAll(".os-window").forEach((w) => {
      const isMe = w.id === id && w.classList.contains("is-open");
      w.classList.toggle("sis-inativa", !isMe);
      if (isMe) {
        topZ += 1;
        w.style.zIndex = String(topZ);
      }
    });
    syncChrome();
  }

  function openWindow(id, triggerEl, silent) {
    const win = document.getElementById(id);
    if (!win) return;

    if (window.innerWidth <= 900) {
      document.querySelectorAll(".os-window.is-open").forEach((w) => {
        if (w.id !== id) w.classList.remove("is-open");
      });
    }

    if (!positionedWins.has(id)) {
      const openCount = document.querySelectorAll(".os-window.is-open").length;
      centerWindow(win, openCount * 24);
      positionedWins.add(id);
    }

    const wasOpen = win.classList.contains("is-open");
    minimizedWins.delete(id);
    renderMinimizedTray();

    const finish = () => {
      win.classList.add("is-open");
      focusWindow(id);
    };

    if (!wasOpen) {
      if (!silent) playSound("abre", 0.3);
      const fromRect = triggerEl ? triggerEl.getBoundingClientRect() : null;
      const toRect = {
        left: parseInt(win.style.left, 10) || 200,
        top: parseInt(win.style.top, 10) || 60,
        width: parseInt(win.style.width, 10) || 640,
        height: parseInt(win.style.height, 10) || 400
      };
      animateZoom(fromRect, toRect, finish);
    } else {
      if (!silent) playSound("clique", 0.25);
      focusWindow(id);
    }
  }

  function closeWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.remove("is-open", "is-maximized");
    minimizedWins.delete(id);
    renderMinimizedTray();
    playSound("fecha", 0.3);
    focusTopOpen();
  }

  function minimizeWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.remove("is-open");
    minimizedWins.add(id);
    renderMinimizedTray();
    playSound("fecha", 0.25);
    focusTopOpen();
  }

  function focusTopOpen() {
    let best = null;
    let bestZ = -1;
    document.querySelectorAll(".os-window.is-open").forEach((w) => {
      const z = parseInt(w.style.zIndex || "0", 10);
      if (z > bestZ) { bestZ = z; best = w; }
    });
    if (best) focusWindow(best.id);
    else { activeWinId = null; syncChrome(); }
  }

  function renderMinimizedTray() {
    const tray = document.getElementById("minimized-tray");
    tray.innerHTML = "";
    minimizedWins.forEach((id) => {
      const win = document.getElementById(id);
      if (!win) return;
      const title = win.querySelector(".sis-titulo h2").textContent;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "min-icon";
      btn.innerHTML = `<img src="${win.dataset.icon}" alt=""><span>${title}</span>`;
      btn.addEventListener("click", () => openWindow(id, btn));
      tray.appendChild(btn);
    });
  }

  function syncChrome() {
    document.querySelectorAll(".desk-icon[data-open-win]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.openWin === activeWinId);
    });
    document.querySelectorAll("[data-check-win]").forEach((el) => {
      const id = el.dataset.checkWin;
      const win = document.getElementById(id);
      if (id === activeWinId) el.innerHTML = "&#x2713;";
      else if (win && win.classList.contains("is-open")) el.textContent = "•";
      else el.textContent = "";
    });
  }

  function makeDraggable(win) {
    const titleBar = win.querySelector(".sis-titulo");
    win.addEventListener("pointerdown", () => {
      if (win.classList.contains("is-open") && activeWinId !== win.id) focusWindow(win.id);
    });
    titleBar.addEventListener("dblclick", (e) => {
      if (e.target.closest("button") || window.innerWidth <= 900) return;
      win.classList.toggle("is-maximized");
      playSound("clique", 0.25);
    });
    titleBar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || window.innerWidth <= 900 || win.classList.contains("is-maximized")) return;
      focusWindow(win.id);
      const x0 = e.clientX, y0 = e.clientY;
      const startL = win.offsetLeft, startT = win.offsetTop;
      const s = getStageSize();
      const ghost = document.createElement("div");
      ghost.className = "sis-contorno";
      ghost.style.zIndex = "890";
      ghost.style.left = startL + "px";
      ghost.style.top = startT + "px";
      ghost.style.width = win.offsetWidth + "px";
      ghost.style.height = win.offsetHeight + "px";
      win.parentNode.appendChild(ghost);
      titleBar.setPointerCapture(e.pointerId);

      const cx = (v) => Math.round(Math.min(Math.max(v, 4), s.w - 80) / 2) * 2;
      const cy = (v) => Math.round(Math.min(Math.max(v, 4), s.h - 44) / 2) * 2;
      const onMove = (ev) => { ghost.style.left = cx(startL + ev.clientX - x0) + "px"; ghost.style.top = cy(startT + ev.clientY - y0) + "px"; };
      const onUp = (ev) => {
        titleBar.removeEventListener("pointermove", onMove);
        titleBar.removeEventListener("pointerup", onUp);
        titleBar.removeEventListener("pointercancel", onUp);
        ghost.remove();
        if (ev.type === "pointerup") {
          win.style.left = cx(startL + ev.clientX - x0) + "px";
          win.style.top = cy(startT + ev.clientY - y0) + "px";
        }
      };
      titleBar.addEventListener("pointermove", onMove);
      titleBar.addEventListener("pointerup", onUp);
      titleBar.addEventListener("pointercancel", onUp);
    });
  }

  /* ---------- Renderizadores ---------- */
  function applyWallpaper(next) {
    wall = next;
    document.getElementById("desktop-stage").dataset.wall = wall;
    document.querySelectorAll("[data-check-wall]").forEach((el) => {
      el.innerHTML = el.dataset.checkWall === wall ? "&#x2713;" : "";
    });
  }

  function applyTheme(next) {
    theme = next;
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-check-theme]").forEach((el) => {
      el.innerHTML = el.dataset.checkTheme === theme ? "&#x2713;" : "";
    });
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
      btn.textContent = `${idx + 1}. ${item[lang]}`;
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
      btn.innerHTML = `<img src="${s.img}" alt="${name}"><span class="dino-name">${name}</span>`;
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

  function renderGameTabs() {
    document.getElementById("demo-list").innerHTML = DEMO_ITEMS[lang]
      .map(([k, v]) => `<li><span>${k}</span><span class="wire-row-val">${v}</span></li>`)
      .join("");
    document.getElementById("crises-list").innerHTML = CRISES
      .map((c) => `<li><span style="display:flex;gap:8px"><span class="sis-dot is-err"></span><span>${c[lang]}</span></span></li>`)
      .join("");
    document.getElementById("devlog-entries").innerHTML = DEVLOG
      .map((e) => `<div class="devlog-entry"><div class="devlog-entry-head"><span>v${e.ver}</span><span>${lang === "pt" ? e.ptDate : e.enDate}</span></div><ul>${e[lang].map((x) => `<li>${x}</li>`).join("")}</ul></div>`)
      .join("");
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

  function speakHelio(entry) {
    const dock = document.getElementById("helio-dock");
    dock.classList.add("is-talking");
    const moodMap = { normal: "assets/marca/helio-normal.png", feliz: "assets/marca/helio-feliz.png", alerta: "assets/marca/helio-alerta.png" };
    document.getElementById("helio-img").src = moodMap[entry.mood] || moodMap.normal;
    window.SIS.fala(document.getElementById("helio-text"), entry[lang]);
  }

  function applyLang(newLang, persist) {
    lang = newLang === "en" ? "en" : "pt";
    if (persist) { try { localStorage.setItem("ps-lingua", lang); } catch (_) {} }
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.documentElement.dataset.lang = lang;
    document.title = t("page_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { const v = t(el.dataset.i18nHtml); if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll(".flag-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.getElementById("link-itch-hero").href = LINKS.itch[lang];
    document.getElementById("link-itch-social").href = LINKS.itch[lang];
    document.getElementById("hero-logo-sprite").setAttribute("aria-label", t("logo_alt"));
    renderGallery();
    renderCatalog();
    renderGameTabs();
    renderSign();
    renderMinimizedTray();
    if (document.getElementById("helio-dock").classList.contains("is-talking")) {
      speakHelio(HELIO_LINES[helioIndex]);
    }
    setStatus(t("st_default"));
  }

  function updateClock() {
    const d = new Date();
    document.getElementById("status-clock").textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} · SIS 1993`;
  }

  /* ---------- Eventos ---------- */
  function bindEvents() {
    window.SIS.menus(document.getElementById("main-menus"));
    document.querySelectorAll(".os-window").forEach(makeDraggable);

    const closeMenus = () => document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });

    document.querySelectorAll("[data-open-win]").forEach((btn) => {
      btn.addEventListener("click", () => { closeMenus(); openWindow(btn.dataset.openWin, btn); });
    });
    document.querySelectorAll("[data-close-win]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); closeWindow(btn.dataset.closeWin); });
    });
    document.querySelectorAll("[data-min-win]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); minimizeWindow(btn.dataset.minWin); });
    });

    document.querySelectorAll("[data-wm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMenus();
        const act = btn.dataset.wm;
        const open = [...document.querySelectorAll(".os-window.is-open")];
        if (act === "cascade") {
          const s = getStageSize();
          open.forEach((w, idx) => {
            w.classList.remove("is-maximized");
            w.style.left = Math.min(160 + idx * 32, Math.max(16, s.w - w.offsetWidth - 16)) + "px";
            w.style.top = Math.min(28 + idx * 32, Math.max(16, s.h - w.offsetHeight - 24)) + "px";
          });
          playSound("clique", 0.25);
        } else if (act === "tile" && open.length) {
          const s = getStageSize();
          const cols = open.length === 1 ? 1 : 2;
          const rows = Math.ceil(open.length / cols);
          const cw = Math.floor((s.w - 170) / cols) - 10;
          const ch = Math.floor((s.h - 48) / rows) - 10;
          open.forEach((w, idx) => {
            w.classList.remove("is-maximized");
            w.style.left = (156 + (idx % cols) * (cw + 10)) + "px";
            w.style.top = (18 + Math.floor(idx / cols) * (ch + 10)) + "px";
            w.style.width = cw + "px";
            w.style.height = ch + "px";
          });
          playSound("clique", 0.25);
        } else if (act === "close-all") {
          open.forEach((w) => w.classList.remove("is-open"));
          minimizedWins.clear();
          renderMinimizedTray();
          activeWinId = null;
          syncChrome();
          playSound("fecha", 0.3);
        }
      });
    });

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
      });
    });

    document.querySelectorAll("[data-set-wall]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); applyWallpaper(b.dataset.setWall); closeMenus();
    }));
    document.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); applyTheme(b.dataset.setTheme); closeMenus();
    }));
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

    document.querySelectorAll(".flag-btn").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); applyLang(b.dataset.lang, true);
    }));

    document.getElementById("logo-trigger").addEventListener("click", () => {
      flavorIndex = (flavorIndex + 1) % 5;
      document.getElementById("hero-logo-sprite").style.backgroundPosition = `-${flavorIndex * 240}px 0`;
      playSound("clique", 0.25);
    });

    // Hélio
    document.getElementById("helio-btn").addEventListener("click", () => {
      const dock = document.getElementById("helio-dock");
      playSound("helio", 0.25);
      if (dock.classList.contains("is-talking")) {
        helioIndex = (helioIndex + 1) % HELIO_LINES.length;
      }
      speakHelio(HELIO_LINES[helioIndex]);
    });
    document.getElementById("btn-helio-next").addEventListener("click", () => {
      playSound("helio", 0.25);
      helioIndex = (helioIndex + 1) % HELIO_LINES.length;
      speakHelio(HELIO_LINES[helioIndex]);
    });
    document.getElementById("btn-helio-close").addEventListener("click", () => {
      document.getElementById("helio-dock").classList.remove("is-talking");
      playSound("fecha", 0.2);
    });

    // Placa dentro de Crises
    document.getElementById("btn-log-incident").addEventListener("click", () => {
      accidentHours = 0; renderSign(); playSound("sino", 0.3);
    });
    document.getElementById("btn-file-incident").addEventListener("click", () => {
      accidentHours = Math.min(99, accidentHours + 1); filedCount += 1; renderSign(); playSound("papel", 0.35);
    });

    // Galeria & Lightbox
    const stepGal = (d) => { playSound("clique", 0.2); galleryIndex = (galleryIndex + d + GALLERY.length) % GALLERY.length; renderGallery(); };
    document.getElementById("gal-prev").addEventListener("click", () => stepGal(-1));
    document.getElementById("gal-next").addEventListener("click", () => stepGal(1));
    document.getElementById("lb-prev").addEventListener("click", () => stepGal(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepGal(1));
    const openLb = () => { updateLightbox(); document.getElementById("modal-lightbox").classList.add("open"); playSound("abre", 0.25); };
    document.getElementById("gal-expand").addEventListener("click", openLb);
    document.getElementById("gallery-main-img").addEventListener("click", openLb);
    document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", () => {
      document.getElementById(b.dataset.closeModal).classList.remove("open"); playSound("fecha", 0.2);
    }));
    document.getElementById("modal-lightbox").addEventListener("click", (e) => {
      if (e.target.id === "modal-lightbox") e.currentTarget.classList.remove("open");
    });

    // Abas
    document.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2); currentCat = b.dataset.cat; renderCatalog();
    }));
    document.querySelectorAll("[data-gtab]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.2);
      const id = b.dataset.gtab;
      document.querySelectorAll("[data-gtab]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      ["demo", "crises", "devlog"].forEach((k) => { document.getElementById("gtab-" + k).style.display = k === id ? "" : "none"; });
    }));

    // Linha de estado
    document.querySelectorAll("[data-status-key]").forEach((el) => {
      el.addEventListener("pointerenter", () => setStatus(t(el.dataset.statusKey)));
      el.addEventListener("focus", () => setStatus(t(el.dataset.statusKey)));
      el.addEventListener("pointerleave", () => setStatus(t("st_default")));
      el.addEventListener("blur", () => setStatus(t("st_default")));
    });

    // Teclado
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") document.getElementById("modal-lightbox").classList.remove("open");
      else if (e.key === "F1") { e.preventDefault(); openWindow("win-support"); }
      else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === "1") applyTheme("padrao");
        else if (e.key === "2") applyTheme("sorveteria");
        else if (e.key === "3") applyTheme("lanchonete");
        else if (e.key === "t" || e.key === "T") document.querySelector("[data-toggle-crt]").click();
        else if (e.key === "m" || e.key === "M") toggleSound();
      }
    });
  }

  bindEvents();
  applyWallpaper("win31");
  applyTheme("padrao");
  applyLang(lang, false);
  updateClock();
  setInterval(updateClock, 15000);

  // Apenas 1 janela limpa no centro ao entrar!
  openWindow("win-play", null, true);
})();
