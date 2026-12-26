/* SIS 1993 Desktop OS — Perfeitamente Seguro / Perfectly Safe
   Gerenciador de janelas estilo Windows 3.1 (arrastar pelo contorno, foco ativo/inativo,
   minimizar em ícones na área de trabalho, cascata, lado a lado, zoom-open),
   brinquedo interativo de soltar caixas no parque, sons reais do jogo e bilíngue PT/EN. */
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
      page_title: "Perfeitamente Seguro — SIS 1993",
      win_title: "Perfeitamente Seguro — v0.4.5",
      logo_alt: "Placa amarela com tiranossauro vermelho tomando sorvete. Perfeitamente Seguro.",
      flavor_prefix: "Sorvete: ",
      flavor_hint: " (clique)",
      menu_park: "<u>P</u>arque",
      menu_windows: "<u>J</u>anelas",
      menu_view: "<u>V</u>er",
      menu_lang: "<u>I</u>dioma",
      menu_help: "<u>A</u>juda",
      menu_play: "Jogar no navegador",
      menu_itch: "Abrir no itch.io",
      menu_crate: "Soltar caixa no parque",
      menu_clear_dinos: "Recolher dinossauros soltos",
      menu_devlog: "Devlog completo",
      menu_roadmap: "Roadmap no Trello",
      menu_kofi: "Apoiar no Ko-fi...",
      menu_about: "Sobre o Perfeitamente Seguro...",
      wm_cascade: "Cascata",
      wm_tile: "Lado a lado",
      wm_restore: "Restaurar minimizadas",
      wm_close_all: "Fechar todas (ver parque)",
      wt_play: "Perfeitamente Seguro",
      wt_gallery: "Galeria do parque",
      wt_catalog: "Catálogo de espécies",
      wt_park: "Como funciona o parque",
      wt_crises: "Atrações e crises",
      wt_devlog: "Demo e novidades (v0.4.5)",
      wt_support: "Apoie o parque",
      di_play: "Jogar.exe",
      di_gallery: "Galeria",
      di_catalog: "Espécies",
      di_park: "O Parque",
      di_crises: "Crises",
      di_devlog: "Devlog.txt",
      di_support: "Apoiar",
      di_about: "Sobre",
      dock_play: "Jogar",
      dock_gallery: "Galeria",
      dock_species: "Espécies",
      dock_park: "Parque",
      dock_crises: "Crises",
      dock_news: "Demo",
      dock_support: "Apoiar",
      theme_padrao: "Cores: Padrão",
      theme_sorveteria: "Cores: Sorveteria",
      theme_lanchonete: "Cores: Lanchonete",
      theme_short_padrao: "Padrão",
      theme_short_sorveteria: "Sorveteria",
      theme_short_lanchonete: "Lanchonete",
      time_day: "Parque de dia",
      time_night: "Parque à noite",
      view_solid: "Fundo liso (1993)",
      view_crt: "Tela de tubo (CRT)",
      view_sound: "Sons da interface",
      view_helio: "Mostrar Hélio",
      sign_label: "HORAS SEM ACIDENTE",
      sign_log: "Registrar",
      sign_file: "Arquivar",
      filed_label: (n) => `Gaveta: ${n}`,
      crate_banner: "Clique no gramado para soltar uma caixa de dinossauro ($ 600)",
      btn_cancel: "Parar",
      pin_dino: "Cercado: Tricerátopos",
      pin_overlook: "Mirante — Ver galeria",
      pin_icecream: "Sorveteria — Apoiar parque",
      pin_alert: "Cerca rangendo — Ver crises",
      hero_tagline: "Tycoon de parque de dinossauros — com dentes.",
      hero_desc: "Você desenha os cercados, traça os caminhos, escolhe onde cada caixa cai e tenta transformar visitantes curiosos em visitantes pagantes. De preferência, inteiros.",
      cta_play: "Jogar agora",
      cta_play_free: "Jogar demo gratuita no navegador",
      cta_devlog: "Devlog 0.4.5",
      hero_platforms: "Demo gratuita no navegador (PC e celular) · Português e English · Sem conta",
      sc_catalog: "Ver 14 espécies",
      sc_gallery: "Ver 9 capturas",
      sc_crate: "Soltar caixa no mapa",
      gal_expand: "Ampliar",
      sec_catalog: "Catálogo de espécies — Fornecedor oficial",
      cat_herb: "Herbívoros (7)",
      cat_carn: "Carnívoros (3)",
      cat_aqua: "Aquáticos (3)",
      group_herb: "Herbívoro",
      group_carn: "Carnívoro",
      group_aqua: "Aquático",
      ds_fence: "Cerca mínima",
      ds_area: "Espaço",
      ds_social: "Convivência",
      ds_names: "Nomes",
      ds_appeal: "Atrai",
      ds_drop: "Soltar no mapa",
      ptero_note: "14ª espécie fora do catálogo: o pterossauro não consta no inventário. Faz ninho no telhado da sorveteria, rouba sorvete e às vezes carrega um visitante.",
      ptab_build: "Construir",
      ptab_dinos: "Dinossauros",
      ptab_guests: "Visitantes",
      ptab_staff: "Equipe",
      ctab_crises: "7 Crises",
      ctab_rides: "4 Atrações",
      shelter_title: "Sala de espera (abrigo)",
      shelter_desc: "Para onde o público corre quando você toca a sirene. O Hélio prefere chamar de sala de espera.",
      choice_title: "Quando acontece: Registrar ou Arquivar",
      choice_desc: "Registrar zera a placa de horas sem acidente, mas ninguém pode acusar o parque. Arquivar mantém a placa subindo — e enche a gaveta onde a imprensa, o advogado e o fiscal procuram.",
      dtab_demo: "Na demo grátis",
      dtab_log: "Devlog 0.4.5",
      roadmap_group: "Desenvolvimento em andamento",
      prog_demo: "Demo pública no navegador (v0.4.5)",
      prog_lang: "Português + English + voz do Hélio",
      cta_roadmap: "Roadmap no Trello",
      cta_all_devlog: "Ler devlog completo (0.1.0 a 0.4.5)",
      support_desc: "A demo é gratuita. Se você se divertiu, pode pagar um sorvete para o Hélio no Ko-fi: toda doação vai direto para o desenvolvimento do jogo.",
      cta_kofi: "Sorvete pro Hélio (Ko-fi)",
      sec_follow: "Acompanhe o desenvolvimento",
      link_web: "Jogar no site",
      link_trello: "Roadmap Trello",
      about_title: "Sobre o Perfeitamente Seguro",
      about_name: "Perfeitamente Seguro — v0.4.5",
      about_text: "Tycoon de parque de dinossauros feito em Godot por Felipe Silva (Made by Felipe). Interface SIS 1993 com 3 esquemas de cores, 14 espécies e dois idiomas.",
      about_easter: "Dica: clique no logo para trocar o sabor do sorvete, ou arraste qualquer janela pela barra de título.",
      helio_next: "Outro recado",
      helio_safety: "E as cercas?",
      btn_close: "Fechar",
      wins_count: (n) => (n === 1 ? "1 janela" : `${n} janelas`),
      st_default: "Arraste janelas pela barra de título, clique nos ícones ou solte uma caixa no gramado.",
      st_play: "Abre a demo gratuita de Perfeitamente Seguro direto no navegador.",
      st_itch: "Abre a página oficial do jogo no itch.io.",
      st_devlog: "Abre todas as notas de atualização (0.1.0 a 0.4.5).",
      st_roadmap: "Abre o roadmap do jogo completo no Trello.",
      st_kofi: "Apoie o desenvolvimento pagando um sorvete pro Hélio no Ko-fi.",
      st_crate_tool: "Ativa a caixa: clique no gramado para derrubar um dinossauro com onda no chão!",
      st_clear_dinos: "Recolhe os dinossauros soltos na área de trabalho.",
      st_cascade: "Organiza todas as janelas abertas em cascata estilo Windows 3.1.",
      st_tile: "Distribui as janelas abertas lado a lado.",
      st_restore_all: "Restaura todas as janelas minimizadas.",
      st_close_all: "Fecha todas as janelas para ver o parque inteiro.",
      st_theme_padrao: "Esquema Padrão: cinza de escritório 1993 e barra azul-marinho.",
      st_theme_sorveteria: "Esquema Sorveteria: moldura rosa e barra bordô.",
      st_theme_lanchonete: "Esquema Lanchonete: moldura amarela e barra vermelha.",
      st_cycle_theme: "Troca o esquema de cores SIS 1993 (teclas 1, 2, 3).",
      st_day: "Mostra o parque durante o dia (tecla D).",
      st_night: "Mostra o parque à noite com postes acesos (tecla N).",
      st_bg_solid: "Alterna entre o parque vivo e o fundo verde-petróleo de 1993.",
      st_crt: "Liga ou desliga as linhas de monitor de tubo (CRT, tecla T).",
      st_sound: "Liga ou desliga os sons reais do jogo (tecla M).",
      st_helio_toggle: "Mostra ou esconde o Hélio (tecla H).",
      st_lang_pt: "Muda o sistema inteiro para Português.",
      st_lang_en: "Switch the entire desktop to English.",
      st_about: "Abre Sobre o Perfeitamente Seguro (F1).",
      st_logo: "Clique para trocar o sabor do sorvete do tiranossauro.",
      st_helio: "Clique no Hélio para ouvir outro recado.",
      st_helio_dismiss: "Esconde o Hélio no canto (clique nele para voltar).",
      st_helio_next: "Próximo comentário do Hélio.",
      st_helio_safety: "Pergunta ao Hélio se as cercas aguentam.",
      st_log: "Registra a ocorrência: zera a placa, tudo certo com o jurídico.",
      st_file: "Arquiva a ocorrência na gaveta: a placa continua subindo.",
      st_icon_play: "Abre a janela principal de Perfeitamente Seguro.",
      st_icon_gallery: "Abre a galeria com 9 capturas reais da demo.",
      st_icon_catalog: "Abre o catálogo interativo de espécies.",
      st_icon_park: "Abre o guia de construção, dinossauros, visitantes e equipe.",
      st_icon_crises: "Abre o dossiê de 7 crises e 4 atrações.",
      st_icon_devlog: "Abre a lista da demo grátis e o Devlog 0.4.5.",
      st_icon_support: "Abre Ko-fi, YouTube, TikTok e redes.",
      st_drop_selected: "Ativa o modo caixa já escolhido para esta espécie!",
      st_pin_dino: "Cercado de tricerátopos — clique para abrir o catálogo.",
      st_pin_overlook: "Mirante do parque — clique para abrir a galeria.",
      st_pin_icecream: "Sorveteria — clique para faturar $ 18 e abrir Apoie o parque.",
      st_pin_alert: "Aviso de cerca — clique para abrir Atrações e crises.",
      st_felipe: "Abre madebyfelipe.com.br."
    },
    en: {
      page_title: "Perfectly Safe — SIS 1993",
      win_title: "Perfectly Safe — v0.4.5",
      logo_alt: "Yellow sign with a red tyrannosaurus eating ice cream. Perfectly Safe.",
      flavor_prefix: "Ice cream: ",
      flavor_hint: " (click)",
      menu_park: "<u>P</u>ark",
      menu_windows: "<u>W</u>indow",
      menu_view: "<u>V</u>iew",
      menu_lang: "<u>L</u>anguage",
      menu_help: "<u>H</u>elp",
      menu_play: "Play in browser",
      menu_itch: "Open on itch.io",
      menu_crate: "Drop dinosaur crate",
      menu_clear_dinos: "Clear spawned dinosaurs",
      menu_devlog: "Full devlog",
      menu_roadmap: "Roadmap on Trello",
      menu_kofi: "Support on Ko-fi...",
      menu_about: "About Perfectly Safe...",
      wm_cascade: "Cascade",
      wm_tile: "Tile windows",
      wm_restore: "Restore minimized",
      wm_close_all: "Close all (view park)",
      wt_play: "Perfectly Safe",
      wt_gallery: "Park gallery",
      wt_catalog: "Species catalog",
      wt_park: "How the park works",
      wt_crises: "Rides & crises",
      wt_devlog: "Demo & devlog (v0.4.5)",
      wt_support: "Support the park",
      di_play: "Play.exe",
      di_gallery: "Gallery",
      di_catalog: "Species",
      di_park: "The Park",
      di_crises: "Crises",
      di_devlog: "Devlog.txt",
      di_support: "Support",
      di_about: "About",
      dock_play: "Play",
      dock_gallery: "Gallery",
      dock_species: "Species",
      dock_park: "Park",
      dock_crises: "Crises",
      dock_news: "Demo",
      dock_support: "Support",
      theme_padrao: "Colors: Default",
      theme_sorveteria: "Colors: Ice Cream Shop",
      theme_lanchonete: "Colors: Diner",
      theme_short_padrao: "Default",
      theme_short_sorveteria: "Ice Cream",
      theme_short_lanchonete: "Diner",
      time_day: "Park by day",
      time_night: "Park at night",
      view_solid: "Solid teal desktop (1993)",
      view_crt: "CRT monitor lines",
      view_sound: "Interface sounds",
      view_helio: "Show Helio",
      sign_label: "HOURS WITHOUT ACCIDENT",
      sign_log: "Log",
      sign_file: "File away",
      filed_label: (n) => `Drawer: ${n}`,
      crate_banner: "Click anywhere on the park to drop a dinosaur crate ($ 600)",
      btn_cancel: "Stop",
      pin_dino: "Enclosure: Triceratops",
      pin_overlook: "Overlook — Open gallery",
      pin_icecream: "Ice Cream Shop — Support park",
      pin_alert: "Creaking fence — Open crises",
      hero_tagline: "A dinosaur park tycoon — where the rides have teeth.",
      hero_desc: "Lay out enclosures, draw paths, choose where each crate drops, and turn curious onlookers into paying visitors — preferably in one piece.",
      cta_play: "Play now",
      cta_play_free: "Play free demo in browser",
      cta_devlog: "Devlog 0.4.5",
      hero_platforms: "Free browser demo (Desktop & Mobile) · English & Português · No account",
      sc_catalog: "Browse 14 species",
      sc_gallery: "View 9 screenshots",
      sc_crate: "Drop a crate on park",
      gal_expand: "Expand",
      sec_catalog: "Species catalog — Official supplier",
      cat_herb: "Herbivores (7)",
      cat_carn: "Carnivores (3)",
      cat_aqua: "Aquatic (3)",
      group_herb: "Herbivore",
      group_carn: "Carnivore",
      group_aqua: "Aquatic",
      ds_fence: "Min. fence",
      ds_area: "Space",
      ds_social: "Social need",
      ds_names: "Names",
      ds_appeal: "Appeal",
      ds_drop: "Drop on park",
      ptero_note: "14th unlisted species: the pterosaur is not in our inventory. It nests on the ice cream shop roof, steals cones, and occasionally carries a guest.",
      ptab_build: "Build",
      ptab_dinos: "Dinosaurs",
      ptab_guests: "Guests",
      ptab_staff: "Staff",
      ctab_crises: "7 Crises",
      ctab_rides: "4 Rides",
      shelter_title: "Waiting room (shelter)",
      shelter_desc: "Where guests run when you sound the siren. Helio prefers to call it the waiting room.",
      choice_title: "When it hits: Log or File away",
      choice_desc: "Logging resets the accident-free sign so nobody can blame you. Filing keeps the counter climbing — and fills the drawer where reporters, lawyers, and inspectors look.",
      dtab_demo: "Free demo",
      dtab_log: "Devlog 0.4.5",
      roadmap_group: "Active development",
      prog_demo: "Public browser demo (v0.4.5)",
      prog_lang: "English + Portuguese + Helio voice",
      cta_roadmap: "Roadmap on Trello",
      cta_all_devlog: "Read full devlog (0.1.0 to 0.4.5)",
      support_desc: "The demo is free. If you had fun, buy Helio an ice cream on Ko-fi: every donation goes straight into developing the game.",
      cta_kofi: "Buy Helio ice cream (Ko-fi)",
      sec_follow: "Follow development",
      link_web: "Play on website",
      link_trello: "Trello Roadmap",
      about_title: "About Perfectly Safe",
      about_name: "Perfectly Safe — v0.4.5",
      about_text: "A dinosaur park tycoon built in Godot by Felipe Silva (Made by Felipe). Powered by SIS 1993 with 3 color schemes, 14 species, and two languages.",
      about_easter: "Tip: click the logo to swap ice cream flavors, or drag any window by its title bar.",
      helio_next: "Next remark",
      helio_safety: "Are fences safe?",
      btn_close: "Close",
      wins_count: (n) => (n === 1 ? "1 window" : `${n} windows`),
      st_default: "Drag windows by their title bar, open desktop icons, or drop a crate onto the park.",
      st_play: "Opens the free Perfectly Safe demo right in your browser.",
      st_itch: "Opens the official game page on itch.io.",
      st_devlog: "Reads all release notes from 0.1.0 to 0.4.5.",
      st_roadmap: "Opens the full-game roadmap on Trello.",
      st_kofi: "Support development by buying Helio an ice cream on Ko-fi.",
      st_crate_tool: "Crate tool: click anywhere on the grass to drop a dinosaur crate with a shockwave!",
      st_clear_dinos: "Clears spawned desktop dinosaurs.",
      st_cascade: "Arranges all open windows in a classic Windows 3.1 cascade.",
      st_tile: "Tiles all open windows side by side.",
      st_restore_all: "Restores all minimized desktop icons.",
      st_close_all: "Closes all windows so you can admire the park.",
      st_theme_padrao: "Default scheme: 1993 office gray and navy title bar.",
      st_theme_sorveteria: "Ice Cream Shop scheme: pastel pink frame and berry title bar.",
      st_theme_lanchonete: "Diner scheme: warm yellow frame and red title bar.",
      st_cycle_theme: "Cycles SIS 1993 color schemes (keys 1, 2, 3).",
      st_day: "Switches park backdrop to daytime (key D).",
      st_night: "Switches park backdrop to night with lit lamps (key N).",
      st_bg_solid: "Toggles between the live park and classic 1993 solid teal.",
      st_crt: "Toggles CRT monitor scanlines (key T).",
      st_sound: "Toggles real in-game interface sounds (key M).",
      st_helio_toggle: "Shows or hides Helio (key H).",
      st_lang_pt: "Muda a área de trabalho inteira para Português.",
      st_lang_en: "Switches the entire desktop to English.",
      st_about: "Opens About Perfectly Safe (F1).",
      st_logo: "Click to swap the tyrannosaurus's ice cream flavor.",
      st_helio: "Click Helio for another safety update.",
      st_helio_dismiss: "Tucks Helio into the corner (click him to pop back up).",
      st_helio_next: "Next remark from Helio.",
      st_helio_safety: "Ask Helio about the fences.",
      st_log: "Logs the incident: resets the sign to zero, by the book.",
      st_file: "Files the incident in the drawer: the sign keeps climbing.",
      st_icon_play: "Opens the main Perfectly Safe launcher window.",
      st_icon_gallery: "Opens the gallery with 9 real screenshots.",
      st_icon_catalog: "Opens the interactive species catalog.",
      st_icon_park: "Opens the park building, dinosaur, guest, and staff guide.",
      st_icon_crises: "Opens the 7 crises and 4 rides dossier.",
      st_icon_devlog: "Opens the free demo checklist and Devlog 0.4.5.",
      st_icon_support: "Opens Ko-fi, YouTube, TikTok, and links.",
      st_drop_selected: "Arms the crate tool with this dinosaur selected!",
      st_pin_dino: "Triceratops pen — click to open species catalog.",
      st_pin_overlook: "Park overlook — click to open gallery.",
      st_pin_icecream: "Ice cream stand — click to earn $ 18 and open Support.",
      st_pin_alert: "Fence warning — click to open Rides & crises.",
      st_felipe: "Opens madebyfelipe.com.br."
    }
  };

  /* Sons reais copiados do repositório do jogo */
  const SOUNDS = {};
  const SOUND_FILES = {
    clique: "assets/sons/som_clique.wav",
    abre: "assets/sons/som_gaveta.wav",
    fecha: "assets/sons/som_fecha.wav",
    helio: "assets/sons/som_helio.wav",
    moeda: "assets/sons/som_moeda.wav",
    papel: "assets/sons/som_papel.wav",
    tum: "assets/sons/som_tum.wav",
    rugido: "assets/sons/som_rugido.ogg",
    nao: "assets/sons/som_nao.wav",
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
      a.volume = vol != null ? vol : 0.35;
      a.play().catch(() => {});
    } catch (_) {}
  }

  /* Falas oficiais do Hélio */
  const HELIO_LINES = [
    {
      mood: "normal",
      pt: "Oi! Sou o Hélio, cuido da segurança e da operação do parque. Arrasta as janelas à vontade — ou pega a caixa lá embaixo pra soltar um bicho no gramado!",
      en: "Hi! I'm Helio, I handle park safety and operations. Drag windows around freely — or grab the crate button below to drop a dinosaur onto the grass!"
    },
    {
      mood: "feliz",
      pt: "Pitoco já está no cercado. Na ficha diz que ele é dócil. Só está faltando a última página, mas o fornecedor garantiu que não tem nada importante ali.",
      en: "Stubby is in the enclosure. The spec sheet says he's docile. The last page is missing, but the supplier assured me there's nothing important on it."
    },
    {
      mood: "normal",
      pt: "Ficou ótimo! Pedi pra colocarem nossos termos de visitação junto aos guardanapos. Assim ninguém precisa procurar depois.",
      en: "Looks great! I asked them to print our visitor liability waiver on the napkins. That way nobody has to go looking for it later."
    },
    {
      mood: "alerta",
      pt: "O pessoal está correndo ali na frente. Se alguém perguntar, estamos fazendo um exercício de evacuação. Pelo menos é o que vou colocar no relatório.",
      en: "Folks are running up ahead. If anyone asks, we're running an evacuation drill. At least that's what I'm putting in the report."
    },
    {
      mood: "normal",
      pt: "Esse aí é uma ave grande. Procurei no nosso inventário e não achei. Deve ser da região.",
      en: "That's a big bird. I checked our inventory and didn't find it. Must be local."
    }
  ];

  const HELIO_EVENTS = {
    safety: {
      mood: "alerta",
      pt: "Você também está ouvindo aquele barulho perto da cerca? Deve ser a sonorização. Vou pedir pra alguém conferir quando der.",
      en: "Do you hear that noise by the fence too? Must be the sound system. I'll have someone check it when they get a chance."
    },
    logged: {
      mood: "normal",
      pt: "Pronto, registrei direitinho e zerei a placa. O marketing ficou meio chateado, mas o jurídico agradeceu.",
      en: "Done, logged it properly and reset the sign. Marketing wasn't thrilled, but Legal sent a thank-you note."
    },
    filed: {
      mood: "feliz",
      pt: "Arquivei na gaveta de cima! A placa nem piscou. Só espero que o fiscal não peça pra abrir essa pasta hoje.",
      en: "Filed in the top drawer! The sign didn't even blink. Just hope the inspector doesn't ask for that folder today."
    },
    night: {
      mood: "normal",
      pt: "A partir de hoje, podemos abrir também à noite! O seguro ainda não cobre esse horário, mas o pessoal já está resolvendo isso.",
      en: "Starting today, we can stay open at night too! Insurance doesn't cover those hours yet, but the team is already looking into it."
    },
    crateOn: {
      mood: "feliz",
      pt: "Chegou uma caixa na doca! Clica em qualquer lugar do gramado pra escolher onde ela cai.",
      en: "A crate arrived at the loading dock! Click anywhere on the grass to choose where it drops."
    },
    crateDrop: (dinoPt, dinoEn) => ({
      mood: "feliz",
      pt: `${dinoPt} saiu da caixa! Está dando umas voltas por aqui. Clica nele se quiser conferir de perto.`,
      en: `${dinoEn} popped out of the crate! Taking a little stroll on your desktop. Click it for a closer look.`
    }),
    noMoney: {
      mood: "alerta",
      pt: "Falta dinheiro no caixa pra essa caixa! Clica na sorveteria no mapa que o pessoal compra rapidinho.",
      en: "Not enough cash for that crate! Click the ice cream stand pin on the map to bring in quick sales."
    },
    crt: {
      mood: "normal",
      pt: "Monitor de tubo ligado! O pessoal do TI disse que dura mais vinte anos se ninguém encostar atrás.",
      en: "CRT monitor on! IT says it'll last another twenty years as long as nobody touches the back."
    },
    icecream: {
      mood: "feliz",
      pt: "Mais $ 18 no caixa! O pessoal costuma ficar de bom humor quando tem alguma coisa gelada na mão.",
      en: "Another $ 18 in the register! Folks stay in a much better mood with something cold in their hand."
    },
    catalog: {
      mood: "normal",
      pt: "Esse é o catálogo do fornecedor. Você pode clicar em Soltar no mapa pra derrubar o bicho direto aqui na área de trabalho!",
      en: "That's the supplier catalog. Click Drop on park to drop any dinosaur right onto your desktop!"
    },
    crises: {
      mood: "alerta",
      pt: "Relatório de crises aberto. Fica tranquilo: toda crise dá sinal antes. Quer dizer, quase toda.",
      en: "Crisis dossier open. Relax: every crisis gives you a warning first. Well, almost every one."
    }
  };

  /* Galeria */
  const GALLERY = [
    { src: "assets/prints/parque.png", ptTitle: "Parque aberto ao público", enTitle: "Park open to the public", ptDesc: "Cercados, mirantes, lojas, praça central e o Hélio comentando o movimento no sistema SIS 1993.", enDesc: "Enclosures, overlooks, shops, central plaza, and Helio commenting live in SIS 1993." },
    { src: "assets/prints/fuga.png", ptTitle: "Fuga de tiranossauro na praça", enTitle: "Tyrannosaurus breakout in plaza", ptDesc: "Quando a cerca cede, o tiranossauro passeia entre as lojas. O Hélio registra como exercício de evacuação.", enDesc: "When a fence snaps, the tyrannosaurus strolls past the shops. Helio calls it an evacuation drill." },
    { src: "assets/prints/0.4.1.png", ptTitle: "Tanque do mosassauro", enTitle: "Mosasaurus aquatic tank", ptDesc: "Espécies aquáticas mergulham de cabeça e saltam na frente do mirante lotado.", enDesc: "Aquatic species dive headfirst and leap right in front of a packed viewing deck." },
    { src: "assets/prints/noite.png", ptTitle: "Operação noturna", enTitle: "Night operation", ptDesc: "O gramado esfria em azul-esverdeado e os postes iluminam caminhos, lojas e mirantes.", enDesc: "The park cools to teal at night while lamp posts illuminate paths, shops, and overlooks." },
    { src: "assets/prints/0.4.3.png", ptTitle: "Praça iluminada e a placa", enTitle: "Lit plaza & safety sign", ptDesc: "A placa HORAS SEM ACIDENTE fica bem no meio da praça, marcando zero quando o dia aperta.", enDesc: "The HOURS WITHOUT ACCIDENT sign sits in the plaza — ticking to zero on rough days." },
    { src: "assets/prints/catalogo.png", ptTitle: "Catálogo de espécies", enTitle: "Species catalog", ptDesc: "Herbívoros, carnívoros e aquáticos com foto, cerca mínima, espaço e ficha do fornecedor.", enDesc: "Herbivores, carnivores, and aquatic species with portraits, fence rating, and supplier notes." },
    { src: "assets/prints/0.4.4.png", ptTitle: "Equipe com níveis e traços", enTitle: "Staff with levels & traits", ptDesc: "Compare barato, médio e veterano. Todo ponto forte e defeito mexe em número real.", enDesc: "Compare budget, mid-tier, and pro hires. Every strength and flaw changes a real number." },
    { src: "assets/prints/0.4.2.png", ptTitle: "Decoração sobre a calçada", enTitle: "Path decorations", ptDesc: "Bancos, postes, lixeiras e palmeiras sobem direto na calçada e o público desvia.", enDesc: "Benches, lamps, trash cans, and palms go straight on paths while guests walk around." },
    { src: "assets/prints/0.4.0.png", ptTitle: "Mapa de humor dos visitantes", enTitle: "Guest mood path overlay", ptDesc: "Calçada pintada de azul onde o público está satisfeito e de laranja onde falta algo.", enDesc: "Paths painted blue where guests are happy and orange where something is missing." }
  ];

  /* Espécies */
  const SPECIES = [
    { id: "tri", cat: "herb", img: "assets/dinos/b_tri.png", cost: 600, price: "$ 600", area: "420 m²", fence: 1, appeal: 3, ptName: "Tricerátopo", enName: "Triceratops", ptAbout: "Tem três chifres. A ficha diz que é dócil e não diz quem mediu.", enAbout: "Has three horns. The spec sheet says docile and doesn't say who tested it.", ptSocial: "Companhia", enSocial: "Company", ptNames: "Pitoco, Dona Neide, Cabide", enNames: "Stubby, Mrs. Nancy, Coat Rack" },
    { id: "para", cat: "herb", img: "assets/dinos/b_para.png", cost: 900, price: "$ 900", area: "380 m²", fence: 1, appeal: 3, ptName: "Parassaurolofo", enName: "Parasaurolophus", ptAbout: "Come folha e faz barulho. Os vizinhos foram avisados por carta.", enAbout: "Eats leaves and makes a racket. The neighbors were notified by mail.", ptSocial: "Companhia", enSocial: "Company", ptNames: "Trombone, Fagote, Interfone", enNames: "Trombone, Bassoon, Intercom" },
    { id: "paqui", cat: "herb", img: "assets/dinos/b_paqui.png", cost: 500, price: "$ 500", area: "300 m²", fence: 1, appeal: 2, ptName: "Paquicefalossauro", enName: "Pachycephalosaurus", ptAbout: "Resolve tudo com a testa. Em dupla, junta gente para ver.", enAbout: "Settles everything headfirst. In pairs, they draw a crowd.", ptSocial: "Em dupla (2+)", enSocial: "In pairs (2+)", ptNames: "Capacete, Teimosia, Reunião", enNames: "Hard Hat, Stubborn, Meeting" },
    { id: "gali", cat: "herb", img: "assets/dinos/b_gali.png", cost: 400, price: "$ 400", area: "260 m²", fence: 1, appeal: 2, ptName: "Galimimo", enName: "Gallimimus", ptAbout: "Corre muito. Vem um por caixa, mas só sossega em bando.", enAbout: "Runs fast. Ships one per crate, but only calms down in a flock.", ptSocial: "Bando (3+)", enSocial: "Flock (3+)", ptNames: "Pressa, Atraso, Carlos", enNames: "Rush, Delay, Carl" },
    { id: "estego", cat: "herb", img: "assets/dinos/b_estego.png", cost: 1500, price: "$ 1.500", area: "380 m²", fence: 2, appeal: 4, ptName: "Estegossauro", enName: "Stegosaurus", ptAbout: "Não gosta de plateia. Um mirante basta.", enAbout: "Doesn't like an audience. One overlook is plenty.", ptSocial: "Tímido", enSocial: "Shy", ptNames: "Telhado, Dona Cida, Leque", enNames: "Roofing, Mrs. Clara, Folding Fan" },
    { id: "anqui", cat: "herb", img: "assets/dinos/b_anqui.png", cost: 1900, price: "$ 1.900", area: "320 m²", fence: 2, appeal: 4, ptName: "Anquilossauro", enName: "Ankylosaurus", ptAbout: "Com ele no cercado, herbívoro não teme carnívoro.", enAbout: "With one in the enclosure, herbivores stop fearing carnivores.", ptSocial: "Tranquilo sozinho", enSocial: "Fine alone", ptNames: "Cofre, Dona Marta, Almoxarife", enNames: "Safebox, Mrs. Martha, Stock Clerk" },
    { id: "braq", cat: "herb", img: "assets/dinos/b_braq.png", cost: 5200, price: "$ 5.200", area: "400 m²", fence: 3, appeal: 5, ptName: "Braquiossauro", enName: "Brachiosaurus", ptAbout: "Passa o pescoço por cima da cerca para olhar o público.", enAbout: "Reaches its neck right over the fence to look at guests.", ptSocial: "Companhia", enSocial: "Company", ptNames: "Andaime, Cobertura, Dona Zulmira", enNames: "Scaffold, Penthouse, Mrs. Zelda" },
    { id: "compi", cat: "carn", img: "assets/dinos/b_compi.png", cost: 150, price: "$ 150", area: "300 m²", fence: 1, appeal: 2, ptName: "Compsognato", enName: "Compsognathus", ptAbout: "Come o lixo da calçada e passa por baixo da madeira. Ficou rosa de tanto sorvete.", enAbout: "Eats path litter and slips under wood fences. Turned pink from all the ice cream.", ptSocial: "Bando (4+)", enSocial: "Pack (4+)", ptNames: "Recibo, Troco, Migalha, Clipe", enNames: "Receipt, Spare Change, Crumb, Paperclip" },
    { id: "deino", cat: "carn", img: "assets/dinos/b_deino.png", cost: 1100, price: "$ 1.100", area: "300 m²", fence: 2, appeal: 4, ptName: "Deinonico", enName: "Deinonychus", ptAbout: "Parece educado. Costuma aprender o trinco em uma semana.", enAbout: "Seems polite. Usually figures out the latch within a week.", ptSocial: "Dupla (2+)", enSocial: "Pair (2+)", ptNames: "Estagiário, Suplente, Temporário", enNames: "Intern, Temp, Contractor" },
    { id: "rex", cat: "carn", img: "assets/dinos/b_rex.png", cost: 4000, price: "$ 4.000", area: "420 m²", fence: 3, appeal: 5, ptName: "Tiranossauro", enName: "Tyrannosaurus", ptAbout: "Vende mais que todos do catálogo. O fornecedor não faz troca.", enAbout: "Draws better than anything in the catalog. Supplier accepts no returns.", ptSocial: "Territorial", enSocial: "Territorial", ptNames: "Seu Ademir, Dona Sônia, Doutor Paulo", enNames: "Mr. Arthur, Mrs. Sonia, Dr. Paul" },
    { id: "icti", cat: "aqua", img: "assets/dinos/b_icti.png", cost: 500, price: "$ 500", area: "200 m²", fence: 4, appeal: 2, ptName: "Ictiossauro", enName: "Ichthyosaurus", ptAbout: "Nada em grupo e pula sem aviso. Leve em conta a primeira fila.", enAbout: "Swims in pods and leaps without warning. Mind the front row.", ptSocial: "Cardume (3+)", enSocial: "Pod (3+)", ptNames: "Sardinha, Tainha, Cláudio", enNames: "Sardine, Mullet, Claude" },
    { id: "ples", cat: "aqua", img: "assets/dinos/b_ples.png", cost: 1600, price: "$ 1.600", area: "260 m²", fence: 4, appeal: 4, ptName: "Plesiossauro", enName: "Plesiosaurus", ptAbout: "Estica o pescoço e prefere um tanque só para ele.", enAbout: "Stretches its neck and prefers a tank all to itself.", ptSocial: "Sozinho", enSocial: "Solitary", ptNames: "Mangueira, Cachecol, Extensão", enNames: "Garden Hose, Scarf, Power Cord" },
    { id: "mosa", cat: "aqua", img: "assets/dinos/b_mosa.png", cost: 3800, price: "$ 3.800", area: "300 m²", fence: 4, appeal: 5, ptName: "Mosassauro", enName: "Mosasaurus", ptAbout: "Precisa do maior tanque que houver. O fornecedor cobra o peixe à parte.", enAbout: "Needs the biggest tank you can build. Supplier bills the fish separately.", ptSocial: "Tanque grande", enSocial: "Huge tank", ptNames: "Boia, Lancha, Comporta", enNames: "Buoy, Speedboat, Floodgate" }
  ];

  const FENCE_NAMES = { pt: ["", "Madeira", "Aço", "Concreto", "Tanque"], en: ["", "Wood", "Steel", "Concrete", "Tank"] };

  const PARK_TABS = {
    build: {
      thumbs: ["assets/parque/cerca.png", "assets/parque/mirante.png", "assets/parque/sorvete.png", "assets/parque/poste.png"],
      ptLead: "Comece pequeno, com um cercado, um caminho e uma bilheteria. Depois compre lotes de mata, erga lojas e veja a fila crescer na entrada.",
      enLead: "Start small with one enclosure, one path, and one ticket booth. Buy woodland lots, place shops, and watch the queue form at the gate.",
      ptItems: [
        "Cercados de madeira, aço, concreto e tanques aquáticos expansíveis sem tirar os bichos",
        "Bancos, lixeiras, postes, canteiros e árvores direto sobre a calçada",
        "Onda no chão a cada construção e etiquetas de preço que balançam no mapa"
      ],
      enItems: [
        "Wood, steel, and concrete enclosures plus expandable aquatic tanks",
        "Place benches, trash cans, lamps, flower beds, and trees right on paths",
        "Ground shockwaves on every build and swinging price tags over the map"
      ]
    },
    dinos: {
      thumbs: ["assets/dinos/b_tri.png", "assets/dinos/b_rex.png", "assets/dinos/b_mosa.png", "assets/dinos/b_braq.png"],
      ptLead: "Todo dinossauro chega numa caixa de papelão marcada FRÁGIL que cai do céu, treme três vezes e abre onde você clicou.",
      enLead: "Every dinosaur arrives in a cardboard crate stamped FRAGILE that drops from the sky, shakes three times, and opens where you click.",
      ptItems: [
        "Dieta, espaço, companhia e cerca mínima próprios de cada espécie",
        "Animação por passada: cada bicho corre, fareja, come, deita e chicoteia a cauda",
        "Bicho entediado testa a cerca golpe a golpe até abrir buraco"
      ],
      enItems: [
        "Each species has its own diet, space, herd need, and minimum fence rating",
        "Foot-planted animation: every species walks, sniffs, eats, sleeps, and whips its tail",
        "Bored dinosaurs test the fence blow by blow until it snaps open"
      ]
    },
    guests: {
      thumbs: ["assets/parque/baloes.png", "assets/parque/pudim.png", "assets/parque/mesa.png", "assets/parque/banco.png"],
      ptLead: "Venda ingresso, sorvete, pudim e balões — e ofereça um sorvete para a repórter antes que ela olhe a cerca.",
      enLead: "Sell tickets, ice cream, pudding, and balloons — and offer the reporter an ice cream before she checks the fence.",
      ptItems: [
        "Humor real: cansaço, fome, sede, lixo, sombra, plantas e luz à noite",
        "Mapa de calor pintado na calçada mostra exatamente onde falta algo",
        "Jornal diário, repórteres, advogados e preço justo do ingresso"
      ],
      enItems: [
        "Real guest mood: hunger, thirst, fatigue, litter, greenery, and night lighting",
        "Path heat-map overlay highlights exactly where benches or lamps are missing",
        "Daily newspaper, visiting reporters, lawyers, and fair ticket pricing"
      ]
    },
    staff: {
      thumbs: ["assets/parque/amonite.png", "assets/parque/canteiro.png", "assets/parque/copa.png", "assets/parque/arauca.png"],
      ptLead: "Contrate tratadores, faxineiros, seguranças, Controle de Danos e Controle de Pragas — do nível 1 aos veteranos Regina (nível 7) e Dylan (nível 6).",
      enLead: "Hire keepers, janitors, guards, Damage Control, and Pest Control — from level-1 rookies to veterans Regina (level 7) and Dylan (level 6).",
      ptItems: [
        "Cada candidato mostra nível, salário, ponto forte e defeito em números",
        "A equipe trabalha sozinha: enche cocho, varre lixo e conserta cerca",
        "Livro-caixa completo, empréstimo no banco e 3 temas SIS 1993"
      ],
      enItems: [
        "Every candidate lists level, pay, strength, and flaw in exact numbers",
        "Staff work autonomously: refilling feeders, emptying bins, and patching fences",
        "Full cashbook, bank loans, and 3 SIS 1993 interface themes"
      ]
    }
  };

  const RIDES = [
    { ptName: "Passeio de carrinho", enName: "Safari cart ride", ptGood: "Atravessa o cercado por dentro. Cobra mais quando o bicho chega perto.", enGood: "Drives straight through the enclosure. Earns more up close.", ptBad: "Risco: o motor tosse e para no meio do cercado.", enBad: "Risk: engine stalls inside the enclosure." },
    { ptName: "Balão preso", enName: "Tethered balloon", ptGood: "Sobe perto da calçada e cobra por cada espécie visível lá de cima.", enGood: "Rises next to paths and charges for every visible species.", ptBad: "Risco: vento forte, pterossauro curioso e cabo solto.", enBad: "Risk: gusts, curious pterosaurs, and snapping cables." },
    { ptName: "Teleférico", enName: "Cable car", ptGood: "Liga dois pontos sobre cercas e mata, atravessando o parque.", enGood: "Connects two points across enclosures and woods.", ptBad: "Risco: a luz cai e a cabine para sobre alguém com fome.", enBad: "Risk: power fails right above a hungry carnivore." },
    { ptName: "Bolha de vidro", enName: "Glass dome", ptGood: "Túnel subterrâneo que termina numa cúpula cara a cara com o bicho.", enGood: "Tunnel enters the pen to a dome face-to-face with dinos.", ptBad: "Risco: bicho grande testa o vidro — e vidro racha.", enBad: "Risk: big dinosaurs test the glass — and it cracks." }
  ];

  const CRISES = [
    { ptName: "Compis soltos", enName: "Loose compys", ptText: "Passam por baixo da cerca e roubam sorvete. Toque neles ou jogue isca.", enText: "Slip under fences and steal ice cream. Tap to catch or toss bait." },
    { ptName: "Fuga de dinossauro", enName: "Dinosaur breakout", ptText: "A cerca entorta e cai. Faça trilha de isca, toque a sirene e chame o Controle de Danos.", enText: "Fence bends and snaps. Lay a bait trail, sound siren, call Damage Control." },
    { ptName: "Atualização dos portões", enName: "Gate firmware update", ptText: "A TI marca hora sem remarcar e abre todos os portões juntos. Corra para fechar.", enText: "IT won't reschedule and opens every gate at once. Race to shut them." },
    { ptName: "Passeio parado", enName: "Stalled ride", ptText: "Visitantes presos dentro do cercado. Sirva refeição do outro lado para distrair.", enText: "Guests stuck inside an enclosure. Serve food on the far side to distract." },
    { ptName: "Temporal com apagão", enName: "Storm & blackout", ptText: "Raios derrubam geradores, desligam cercas elétricas e param o teleférico.", enText: "Lightning knocks out generators, cuts power, and halts the cable car." },
    { ptName: "Revoada de pterossauros", enName: "Pterosaur flock", ptText: "Sombras na praça, ninhos no telhado e visitantes erguidos pelo ar.", enText: "Shadows over the plaza, rooftop nests, and guests lifted into the sky." },
    { ptName: "Imprensa, jurídico e fiscal", enName: "Press, lawyers & inspector", ptText: "Quanto mais ocorrências você arquiva na gaveta, mais dura fica a visita.", enText: "The more incidents hidden in the drawer, the tougher their inspection." }
  ];

  const DEMO_ITEMS = {
    pt: [
      "8 níveis de campanha + modo livre",
      "14 espécies (herbívoros, carnívoros, aquáticos e pterossauros)",
      "4 atrações (carrinho, balão, teleférico, bolha) + mirantes e lojas",
      "7 crises interativas + placa de horas sem acidente + jornal diário",
      "Equipe autônoma do nível 1 ao 7 (incluindo Regina e Dylan)",
      "3 temas SIS 1993 (Padrão, Sorveteria, Lanchonete) e 4 presets visuais",
      "Português e English completos com voz do Hélio",
      "Gratuita no navegador (PC e celular), sem cadastro"
    ],
    en: [
      "8 campaign levels + sandbox mode",
      "14 species (herbivores, carnivores, aquatic, and wild pterosaurs)",
      "4 rides (safari cart, balloon, cable car, glass dome) + overlooks & shops",
      "7 interactive crises + accident-free sign + daily newspaper",
      "Autonomous staff from level 1 to 7 (including Regina and Dylan)",
      "3 SIS 1993 themes (Default, Ice Cream Shop, Diner) & 4 visual presets",
      "Full English & Portuguese localization with voiced Helio",
      "Free in browser (Desktop & Mobile), no account needed"
    ]
  };

  const DEVLOG_RECENT = [
    { ver: "0.4.5", ptDate: "26 de dezembro", enDate: "December 26", pt: ["Melhorias de áudio."], en: ["Audio improvements."] },
    { ver: "0.4.4", ptDate: "26 de dezembro", enDate: "December 26", pt: ["Funcionários têm nível (1 a 7), pontos fortes e defeitos em números reais.", "Regina chega no nível 7 e Dylan no 6."], en: ["Staff have levels (1 to 7) with strengths and flaws in exact numbers.", "Regina arrives at level 7 and Dylan at 6."] },
    { ver: "0.4.2", ptDate: "26 de dezembro", enDate: "December 26", pt: ["Português e inglês selecionáveis pela bandeira.", "Bancos, lixeiras, postes e árvores sobem direto na calçada."], en: ["Pick Portuguese or English by its flag.", "Benches, trash cans, lamps, and trees go right on paths."] },
    { ver: "0.4.1", ptDate: "26 de dezembro", enDate: "December 26", pt: ["Animação nova por passada para todos os dinossauros; mosassauro mergulha de cabeça."], en: ["Foot-planted animation for every dinosaur; Mosasaurus dives headfirst."] }
  ];

  /* Estado global do Desktop OS */
  let lang = detectLang();
  let theme = "padrao";
  let parkTime = "day";
  let solidBg = false;
  let crtOn = false;
  let flavorIndex = 0;
  let helioIndex = 0;
  let galleryIndex = 0;
  let currentCat = "herb";
  let currentDinoId = "tri";
  let currentParkTab = "build";
  let crateMode = false;
  let crateDinoId = "tri";
  let cash = 12400;
  let guests = 520;
  let spawnedDinos = 0;
  let accidentHours = 4;
  let filedCount = 0;
  let topZ = 60;
  let activeWinId = null;

  const minimizedWins = new Set();
  const initializedPos = new Set();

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

  function formatCash(v) {
    return "$ " + Math.max(0, Math.round(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function updateHud() {
    const cEl = document.getElementById("hud-cash");
    cEl.textContent = formatCash(cash);
    cEl.classList.toggle("is-low", cash < 600);
    document.getElementById("hud-guests").textContent = String(guests);
    document.getElementById("hud-dinos").textContent = String(14 + spawnedDinos);
    const ratingEl = document.getElementById("hud-rating");
    const filled = Math.max(1, 5 - Math.floor(filedCount / 2));
    ratingEl.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const seg = document.createElement("i");
      if (i < filled) seg.className = filled >= 4 ? "g" : filled === 3 ? "a" : "v";
      ratingEl.appendChild(seg);
    }
  }

  function setStatus(text) {
    document.getElementById("status-msg").textContent = text || t("st_default");
  }

  /* ---------- Gerenciador de Janelas Win 3.1 ---------- */
  function getStageSize() {
    const stage = document.getElementById("desktop-stage");
    return { w: stage.clientWidth, h: stage.clientHeight };
  }

  function clampWindowRect(win) {
    const s = getStageSize();
    const w = Math.min(parseInt(win.dataset.defaultW || "640", 10), s.w - 24);
    const h = Math.min(parseInt(win.dataset.defaultH || "440", 10), s.h - 92);
    let x = parseInt(win.dataset.defaultX || "160", 10);
    let y = parseInt(win.dataset.defaultY || "84", 10);
    x = Math.max(12, Math.min(x, s.w - w - 12));
    y = Math.max(66, Math.min(y, s.h - h - 74));
    win.style.width = w + "px";
    win.style.height = h + "px";
    win.style.left = Math.round(x / 2) * 2 + "px";
    win.style.top = Math.round(y / 2) * 2 + "px";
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
    setTimeout(() => {
      z.remove();
      done();
    }, 125);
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
    syncWindowChrome();
  }

  function openWindow(id, triggerEl, silent) {
    const win = document.getElementById(id);
    if (!win) return;
    if (crateMode) setCrateMode(false);

    // No celular, uma janela de cada vez para não empilhar
    if (window.innerWidth <= 960) {
      document.querySelectorAll(".os-window.is-open").forEach((w) => {
        if (w.id !== id) w.classList.remove("is-open");
      });
    }

    if (!initializedPos.has(id)) {
      clampWindowRect(win);
      initializedPos.add(id);
    }

    const wasOpen = win.classList.contains("is-open");
    minimizedWins.delete(id);
    renderMinimizedTray();

    const finish = () => {
      win.classList.add("is-open");
      focusWindow(id);
    };

    if (!wasOpen) {
      if (!silent) playSound("abre", 0.35);
      const fromRect = triggerEl ? triggerEl.getBoundingClientRect() : null;
      const toRect = {
        left: parseInt(win.style.left, 10) || 160,
        top: parseInt(win.style.top, 10) || 86,
        width: parseInt(win.style.width, 10) || 620,
        height: parseInt(win.style.height, 10) || 420
      };
      animateZoom(fromRect, toRect, finish);

      if (!silent) {
        if (id === "win-catalog") speakHelio(HELIO_EVENTS.catalog, true);
        else if (id === "win-crises") speakHelio(HELIO_EVENTS.crises, true);
      }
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
    playSound("fecha", 0.35);
    focusTopOpen();
  }

  function minimizeWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.remove("is-open");
    minimizedWins.add(id);
    renderMinimizedTray();
    playSound("fecha", 0.3);
    focusTopOpen();
  }

  function focusTopOpen() {
    let best = null;
    let bestZ = -1;
    document.querySelectorAll(".os-window.is-open").forEach((w) => {
      const z = parseInt(w.style.zIndex || "0", 10);
      if (z > bestZ) {
        bestZ = z;
        best = w;
      }
    });
    if (best) focusWindow(best.id);
    else {
      activeWinId = null;
      syncWindowChrome();
    }
  }

  function renderMinimizedTray() {
    const tray = document.getElementById("minimized-tray");
    tray.innerHTML = "";
    minimizedWins.forEach((id) => {
      const win = document.getElementById(id);
      if (!win) return;
      const title = win.querySelector(".sis-titulo h2").textContent;
      const icon = win.dataset.icon || "assets/barra/parque.png";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "min-icon";
      btn.innerHTML = `<img src="${icon}" alt=""><span>${title}</span>`;
      btn.addEventListener("click", () => openWindow(id, btn));
      tray.appendChild(btn);
    });
  }

  function syncWindowChrome() {
    const openCount = document.querySelectorAll(".os-window.is-open").length;
    document.getElementById("status-wins").textContent = I18N[lang].wins_count(openCount);

    document.querySelectorAll("[data-dock-win]").forEach((btn) => {
      const id = btn.dataset.dockWin;
      const isActive = id === activeWinId;
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll(".desk-icon[data-open-win]").forEach((btn) => {
      const id = btn.dataset.openWin;
      const win = document.getElementById(id);
      btn.classList.toggle("is-open", !!(win && win.classList.contains("is-open")));
    });

    document.querySelectorAll("[data-check-win]").forEach((el) => {
      const id = el.dataset.checkWin;
      const win = document.getElementById(id);
      if (id === activeWinId) el.innerHTML = "&#x2713;";
      else if (win && win.classList.contains("is-open")) el.textContent = "•";
      else el.textContent = "";
    });
  }

  function cascadeWindows() {
    const open = [...document.querySelectorAll(".os-window.is-open")];
    if (!open.length) {
      openWindow("win-play", null, true);
      openWindow("win-gallery", null, true);
      return cascadeWindows();
    }
    const s = getStageSize();
    open.forEach((w, idx) => {
      w.classList.remove("is-maximized");
      const width = Math.min(parseInt(w.dataset.defaultW || "640", 10), s.w - 180);
      const height = Math.min(parseInt(w.dataset.defaultH || "440", 10), s.h - 140);
      const x = Math.min(148 + idx * 36, Math.max(12, s.w - width - 16));
      const y = Math.min(74 + idx * 36, Math.max(66, s.h - height - 74));
      w.style.width = Math.round(width / 2) * 2 + "px";
      w.style.height = Math.round(height / 2) * 2 + "px";
      w.style.left = Math.round(x / 2) * 2 + "px";
      w.style.top = Math.round(y / 2) * 2 + "px";
      topZ += 1;
      w.style.zIndex = String(topZ);
    });
    focusWindow(open[open.length - 1].id);
    playSound("clique", 0.3);
  }

  function tileWindows() {
    const open = [...document.querySelectorAll(".os-window.is-open")];
    if (!open.length) return;
    const s = getStageSize();
    const cols = open.length === 1 ? 1 : 2;
    const rows = Math.ceil(open.length / cols);
    const padX = 140;
    const availW = Math.max(320, s.w - padX - 16);
    const availH = Math.max(260, s.h - 148);
    const cellW = Math.floor(availW / cols) - 8;
    const cellH = Math.floor(availH / rows) - 8;
    open.forEach((w, idx) => {
      w.classList.remove("is-maximized");
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      w.style.left = Math.round((padX + c * (cellW + 8)) / 2) * 2 + "px";
      w.style.top = Math.round((70 + r * (cellH + 8)) / 2) * 2 + "px";
      w.style.width = Math.round(cellW / 2) * 2 + "px";
      w.style.height = Math.round(cellH / 2) * 2 + "px";
    });
    playSound("clique", 0.3);
  }

  /* Arrastar janelas pelo contorno oco estilo Windows 3.1 (2px grid) */
  function makeWin31Draggable(win) {
    const titleBar = win.querySelector(".sis-titulo");
    win.addEventListener("pointerdown", () => {
      if (win.classList.contains("is-open") && activeWinId !== win.id) {
        focusWindow(win.id);
      }
    });

    titleBar.addEventListener("dblclick", (e) => {
      if (e.target.closest("button") || window.innerWidth <= 960) return;
      win.classList.toggle("is-maximized");
      playSound("clique", 0.25);
    });

    titleBar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || window.innerWidth <= 960 || win.classList.contains("is-maximized")) return;
      focusWindow(win.id);
      const x0 = e.clientX;
      const y0 = e.clientY;
      const startL = win.offsetLeft;
      const startT = win.offsetTop;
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

      function clampX(val) {
        return Math.round(Math.min(Math.max(val, 4), s.w - 80) / 2) * 2;
      }
      function clampY(val) {
        return Math.round(Math.min(Math.max(val, 4), s.h - 44) / 2) * 2;
      }

      function onMove(ev) {
        ghost.style.left = clampX(startL + (ev.clientX - x0)) + "px";
        ghost.style.top = clampY(startT + (ev.clientY - y0)) + "px";
      }

      function onUp(ev) {
        titleBar.removeEventListener("pointermove", onMove);
        titleBar.removeEventListener("pointerup", onUp);
        titleBar.removeEventListener("pointercancel", onUp);
        ghost.remove();
        if (ev.type === "pointerup") {
          win.style.left = clampX(startL + (ev.clientX - x0)) + "px";
          win.style.top = clampY(startT + (ev.clientY - y0)) + "px";
        }
      }

      titleBar.addEventListener("pointermove", onMove);
      titleBar.addEventListener("pointerup", onUp);
      titleBar.addEventListener("pointercancel", onUp);
    });
  }

  /* ---------- Brinquedo Interativo: Soltar Caixa no Parque ---------- */
  function setCrateMode(on) {
    crateMode = !!on;
    document.getElementById("desktop-stage").classList.toggle("crate-mode", crateMode);
    document.getElementById("crate-banner").classList.toggle("visible", crateMode);
    document.getElementById("btn-crate-tool").setAttribute("aria-pressed", String(crateMode));
    document.querySelectorAll("[data-check-crate]").forEach((el) => {
      el.innerHTML = crateMode ? "&#x2713;" : "";
    });
    if (crateMode) {
      playSound("clique", 0.3);
      speakHelio(HELIO_EVENTS.crateOn, false);
      setStatus(t("st_crate_tool"));
    } else {
      setStatus(t("st_default"));
    }
  }

  function spawnFloatingPrice(x, y, text, good) {
    const tag = document.createElement("span");
    tag.className = "sis-preco floating-price" + (good ? " sis-bom" : "");
    tag.style.left = x + "px";
    tag.style.top = y + "px";
    tag.textContent = text;
    document.getElementById("park-layer").appendChild(tag);
    setTimeout(() => tag.remove(), 1550);
  }

  function dropCrateAt(x, y) {
    const spec = SPECIES.find((s) => s.id === crateDinoId) || SPECIES[0];
    const cost = Math.min(spec.cost, 600);
    if (cash < cost) {
      playSound("nao", 0.4);
      speakHelio(HELIO_EVENTS.noMoney, true);
      return;
    }

    cash -= cost;
    updateHud();

    const layer = document.getElementById("park-layer");
    const crate = document.createElement("img");
    crate.src = "assets/barra/caixa.png";
    crate.className = "crate-drop";
    crate.alt = "";
    crate.style.left = x + "px";
    crate.style.top = y + "px";
    layer.appendChild(crate);

    setTimeout(() => {
      playSound("tum", 0.45);
      const wave = document.createElement("div");
      wave.className = "ground-wave";
      wave.style.left = x + "px";
      wave.style.top = y + "px";
      layer.appendChild(wave);
      setTimeout(() => wave.remove(), 550);
      spawnFloatingPrice(x, y - 24, "- $ " + cost, false);
      crate.classList.add("shaking");
    }, 390);

    setTimeout(() => {
      crate.remove();
      playSound("rugido", 0.3);
      spawnedDinos += 1;
      guests += 18;
      updateHud();

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "park-dino";
      btn.style.left = x + "px";
      btn.style.top = y + "px";
      const dName = lang === "pt" ? spec.ptName : spec.enName;
      btn.innerHTML = `<span class="park-dino-tag">${dName}</span><img src="${spec.img}" alt="${dName}">`;
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        playSound("rugido", 0.25);
        speakHelio({ mood: "feliz", pt: `${spec.ptName}: ${spec.ptAbout}`, en: `${spec.enName}: ${spec.enAbout}` }, false);
      });
      layer.appendChild(btn);

      speakHelio(HELIO_EVENTS.crateDrop(spec.ptName, spec.enName), false);
      // Gira para a próxima espécie para variedade!
      const idx = SPECIES.findIndex((s) => s.id === crateDinoId);
      crateDinoId = SPECIES[(idx + 1) % SPECIES.length].id;
    }, 900);
  }

  function clearSpawnedDinos() {
    const dinos = document.querySelectorAll(".park-dino");
    if (!dinos.length) return;
    dinos.forEach((d) => d.remove());
    cash += dinos.length * 300;
    spawnedDinos = 0;
    updateHud();
    playSound("moeda", 0.35);
  }

  /* ---------- Hélio ---------- */
  let lastHelioEntry = HELIO_LINES[0];
  function speakHelio(entry, popUp) {
    lastHelioEntry = entry;
    const dock = document.getElementById("helio-dock");
    if (popUp && window.innerWidth > 960) {
      dock.classList.remove("is-peeking");
      updateHelioCheck();
    }
    const moodMap = {
      normal: "assets/marca/helio-normal.png",
      feliz: "assets/marca/helio-feliz.png",
      alerta: "assets/marca/helio-alerta.png"
    };
    document.getElementById("helio-img").src = moodMap[entry.mood] || moodMap.normal;
    window.SIS.fala(document.getElementById("helio-text"), entry[lang]);
  }

  function updateHelioCheck() {
    const peeking = document.getElementById("helio-dock").classList.contains("is-peeking");
    document.querySelectorAll("[data-check-helio]").forEach((el) => {
      el.innerHTML = peeking ? "" : "&#x2713;";
    });
  }

  /* ---------- Renderização de Idioma, Tema, Galeria, Catálogo, Abas ---------- */
  const THEMES = ["padrao", "sorveteria", "lanchonete"];
  function applyTheme(next) {
    theme = THEMES.includes(next) ? next : "padrao";
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-check-theme]").forEach((el) => {
      el.innerHTML = el.dataset.checkTheme === theme ? "&#x2713;" : "";
    });
    document.getElementById("theme-quick-label").textContent = t("theme_short_" + theme);
  }

  function applyParkTime(mode, notify) {
    parkTime = mode === "night" ? "night" : "day";
    document.getElementById("desktop-stage").dataset.time = parkTime;
    document.getElementById("btn-day").setAttribute("aria-pressed", String(parkTime === "day"));
    document.getElementById("btn-night").setAttribute("aria-pressed", String(parkTime === "night"));
    document.querySelectorAll("[data-check-time]").forEach((el) => {
      el.innerHTML = el.dataset.checkTime === parkTime ? "&#x2713;" : "";
    });
    if (notify && parkTime === "night") speakHelio(HELIO_EVENTS.night, false);
  }

  function renderFlavorTip() {
    const pos = `-${flavorIndex * 240}px 0`;
    document.getElementById("hero-logo-sprite").style.backgroundPosition = pos;
    document.getElementById("about-logo-sprite").style.backgroundPosition = pos;
    document.getElementById("logo-flavor-tip").textContent = t("flavor_prefix") + FLAVORS[lang][flavorIndex] + t("flavor_hint");
  }

  function nextFlavor() {
    flavorIndex = (flavorIndex + 1) % 5;
    playSound("clique", 0.3);
    renderFlavorTip();
    setStatus(t("flavor_prefix") + FLAVORS[lang][flavorIndex]);
  }

  function renderSign() {
    const countEl = document.getElementById("accident-hours");
    const badgeEl = document.getElementById("filed-badge");
    countEl.textContent = String(accidentHours).padStart(2, "0");
    countEl.classList.toggle("is-zero", accidentHours === 0);
    if (filedCount > 0) {
      badgeEl.textContent = I18N[lang].filed_label(filedCount);
      badgeEl.classList.add("visible");
    } else {
      badgeEl.classList.remove("visible");
    }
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
      btn.innerHTML = `<img src="${item.src}" alt=""><span><b>${idx + 1}.</b> ${lang === "pt" ? item.ptTitle : item.enTitle}</span>`;
      btn.addEventListener("click", () => {
        playSound("clique", 0.25);
        galleryIndex = idx;
        renderGallery();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });

    const cur = GALLERY[galleryIndex];
    const title = lang === "pt" ? cur.ptTitle : cur.enTitle;
    const desc = lang === "pt" ? cur.ptDesc : cur.enDesc;
    const img = document.getElementById("gallery-main-img");
    img.src = cur.src;
    img.alt = title;
    document.getElementById("gallery-main-title").textContent = `${galleryIndex + 1}/${GALLERY.length} — ${title}`;
    document.getElementById("gallery-main-desc").textContent = desc;
    if (document.getElementById("modal-lightbox").classList.contains("open")) updateLightbox();
  }

  function updateLightbox() {
    const cur = GALLERY[galleryIndex];
    const title = lang === "pt" ? cur.ptTitle : cur.enTitle;
    document.getElementById("lightbox-title").textContent = `${galleryIndex + 1}/${GALLERY.length} — ${title}`;
    const img = document.getElementById("lightbox-img");
    img.src = cur.src;
    img.alt = title;
    document.getElementById("lightbox-desc").textContent = lang === "pt" ? cur.ptDesc : cur.enDesc;
  }

  function renderCatalog() {
    document.querySelectorAll("[data-cat]").forEach((tab) => {
      tab.setAttribute("aria-pressed", String(tab.dataset.cat === currentCat));
    });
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
      btn.addEventListener("click", () => {
        playSound("clique", 0.25);
        currentDinoId = s.id;
        renderCatalog();
        setStatus(`${name} — ${s.price}`);
      });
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
    document.getElementById("ds-social").textContent = lang === "pt" ? sel.ptSocial : sel.enSocial;
    document.getElementById("ds-names").textContent = lang === "pt" ? sel.ptNames : sel.enNames;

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

  function renderParkTab() {
    document.querySelectorAll("[data-park-tab]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.parkTab === currentParkTab));
    });
    const d = PARK_TABS[currentParkTab];
    const wrap = document.getElementById("park-tab-content");
    const thumbsHtml = d.thumbs.map((src) => `<div class="pillar-thumb"><img src="${src}" alt=""></div>`).join("");
    const items = (lang === "pt" ? d.ptItems : d.enItems)
      .map((txt) => `<li><span class="wire-row-main"><span class="sis-dot"></span><span>${txt}</span></span></li>`)
      .join("");
    wrap.innerHTML = `<div class="pillar-thumbs">${thumbsHtml}</div><p>${lang === "pt" ? d.ptLead : d.enLead}</p><ul class="sis-wire-list">${items}</ul>`;
  }

  function renderCrisesAndRides() {
    document.getElementById("crises-list").innerHTML = CRISES.map(
      (c) => `<li><span class="wire-row-main"><span class="sis-dot is-err"></span><span><b>${lang === "pt" ? c.ptName : c.enName}:</b> ${lang === "pt" ? c.ptText : c.enText}</span></span></li>`
    ).join("");

    document.getElementById("rides-grid").innerHTML = RIDES.map(
      (r) => `<div class="ride-box"><b>${lang === "pt" ? r.ptName : r.enName}</b><p>${lang === "pt" ? r.ptGood : r.enGood}</p><p class="tag-err">${lang === "pt" ? r.ptBad : r.enBad}</p></div>`
    ).join("");
  }

  function renderDemoAndDevlog() {
    document.getElementById("demo-checklist").innerHTML = DEMO_ITEMS[lang]
      .map((txt) => `<div class="sis-meta feita">${txt}</div>`)
      .join("");
    document.getElementById("devlog-entries").innerHTML = DEVLOG_RECENT.map((entry) => {
      const li = entry[lang].map((b) => `<li>${b}</li>`).join("");
      return `<article class="devlog-entry"><div class="devlog-entry-head"><span>v${entry.ver}</span><span>${lang === "pt" ? entry.ptDate : entry.enDate}</span></div><ul>${li}</ul></article>`;
    }).join("");
  }

  function applyLang(newLang, persist) {
    lang = newLang === "en" ? "en" : "pt";
    if (persist) {
      try { localStorage.setItem("ps-lingua", lang); } catch (_) {}
    }

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.documentElement.dataset.lang = lang;
    document.title = t("page_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = t(el.getAttribute("data-i18n-html"));
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll(".flag-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelectorAll("[data-check-lang]").forEach((el) => { el.innerHTML = el.dataset.checkLang === lang ? "&#x2713;" : ""; });
    document.getElementById("link-itch-hero").href = LINKS.itch[lang];
    document.getElementById("link-itch-social").href = LINKS.itch[lang];
    document.getElementById("hero-logo-sprite").setAttribute("aria-label", t("logo_alt"));
    document.getElementById("about-logo-sprite").setAttribute("aria-label", t("logo_alt"));
    document.getElementById("theme-quick-label").textContent = t("theme_short_" + theme);

    renderFlavorTip();
    renderSign();
    renderGallery();
    renderCatalog();
    renderParkTab();
    renderCrisesAndRides();
    renderDemoAndDevlog();
    renderMinimizedTray();
    syncWindowChrome();
    speakHelio(lastHelioEntry, false);
    setStatus(t("st_default"));
  }

  /* ---------- Relógio ao vivo + bilheteria pingando ---------- */
  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("status-clock").textContent = `${hh}:${mm} · SIS 1993`;
  }

  /* ---------- Bind de Eventos ---------- */
  function bindEvents() {
    window.SIS.menus(document.getElementById("main-menus"));
    document.querySelectorAll(".os-window").forEach(makeWin31Draggable);

    // Abrir / fechar / minimizar janelas
    document.querySelectorAll("[data-open-win]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
        openWindow(btn.dataset.openWin, btn);
      });
    });

    document.querySelectorAll("[data-dock-win]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.dockWin;
        const win = document.getElementById(id);
        if (win.classList.contains("is-open") && activeWinId === id && window.innerWidth > 960) {
          minimizeWindow(id);
        } else {
          openWindow(id, btn);
        }
      });
    });

    document.querySelectorAll("[data-close-win]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); closeWindow(btn.dataset.closeWin); });
    });

    document.querySelectorAll("[data-min-win]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); minimizeWindow(btn.dataset.minWin); });
    });

    // Window Manager menu
    document.querySelectorAll("[data-wm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
        const act = btn.dataset.wm;
        if (act === "cascade") cascadeWindows();
        else if (act === "tile") tileWindows();
        else if (act === "restore-all") {
          [...minimizedWins].forEach((id) => openWindow(id, null, true));
          playSound("abre", 0.3);
        } else if (act === "close-all") {
          document.querySelectorAll(".os-window.is-open").forEach((w) => w.classList.remove("is-open"));
          minimizedWins.clear();
          renderMinimizedTray();
          activeWinId = null;
          syncWindowChrome();
          playSound("fecha", 0.35);
        }
      });
    });

    // Ações externas / especiais
    document.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
        const a = btn.dataset.action;
        if (a === "play") window.open(LINKS.play, "_blank", "noopener");
        else if (a === "itch") window.open(LINKS.itch[lang], "_blank", "noopener");
        else if (a === "devlog") window.open(LINKS.devlog, "_blank", "noopener");
        else if (a === "roadmap") window.open(LINKS.roadmap, "_blank", "noopener");
        else if (a === "kofi") window.open(LINKS.kofi, "_blank", "noopener");
        else if (a === "youtube") window.open(LINKS.youtube, "_blank", "noopener");
        else if (a === "tiktok") window.open(LINKS.tiktok, "_blank", "noopener");
        else if (a === "felipe") window.open(LINKS.felipe, "_blank", "noopener");
        else if (a === "crate") setCrateMode(!crateMode);
        else if (a === "clear-dinos") clearSpawnedDinos();
      });
    });

    // Temas, Dia/Noite, Fundo liso, CRT, Som, Hélio
    document.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.25);
      applyTheme(b.dataset.setTheme);
      document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
    }));
    document.getElementById("btn-cycle-theme").addEventListener("click", () => {
      playSound("clique", 0.25);
      applyTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);
    });

    document.querySelectorAll("[data-set-time]").forEach((b) => b.addEventListener("click", () => {
      playSound("clique", 0.25);
      applyParkTime(b.dataset.setTime, true);
      document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
    }));
    document.getElementById("btn-day").addEventListener("click", () => { playSound("clique", 0.25); applyParkTime("day", false); });
    document.getElementById("btn-night").addEventListener("click", () => { playSound("clique", 0.25); applyParkTime("night", true); });

    document.querySelector("[data-toggle-bg]").addEventListener("click", () => {
      solidBg = !solidBg;
      document.getElementById("desktop-stage").dataset.bg = solidBg ? "solid" : "park";
      document.querySelector("[data-check-bg]").innerHTML = solidBg ? "&#x2713;" : "";
      document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
      playSound("clique", 0.25);
    });

    document.querySelector("[data-toggle-crt]").addEventListener("click", () => {
      crtOn = !crtOn;
      document.documentElement.dataset.crt = crtOn ? "on" : "off";
      document.querySelector("[data-check-crt]").innerHTML = crtOn ? "&#x2713;" : "";
      document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
      playSound("clique", 0.25);
      if (crtOn) speakHelio(HELIO_EVENTS.crt, false);
    });

    const toggleSound = () => {
      soundEnabled = !soundEnabled;
      document.getElementById("btn-sound").setAttribute("aria-pressed", String(soundEnabled));
      document.getElementById("sound-icon").src = soundEnabled ? "assets/barra/s_som.png" : "assets/barra/s_mudo.png";
      document.querySelector("[data-check-sound]").innerHTML = soundEnabled ? "&#x2713;" : "";
      if (soundEnabled) playSound("clique", 0.3);
    };
    document.getElementById("btn-sound").addEventListener("click", toggleSound);
    document.querySelector("[data-toggle-sound]").addEventListener("click", () => {
      toggleSound();
      document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
    });

    document.querySelector("[data-toggle-helio]").addEventListener("click", () => {
      document.getElementById("helio-dock").classList.toggle("is-peeking");
      updateHelioCheck();
      document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
      playSound("helio", 0.25);
    });

    // Idioma
    document.querySelectorAll("[data-set-lang], .flag-btn").forEach((b) => {
      b.addEventListener("click", () => {
        playSound("clique", 0.25);
        applyLang(b.dataset.setLang || b.dataset.lang, true);
        document.querySelectorAll("#main-menus details[open]").forEach((d) => { d.open = false; });
      });
    });

    // Logo sabores
    document.getElementById("logo-trigger").addEventListener("click", nextFlavor);
    document.getElementById("about-logo-trigger").addEventListener("click", nextFlavor);

    // Pinos do mapa
    document.querySelectorAll(".map-pin").forEach((pin) => {
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        const k = pin.dataset.pin;
        if (k === "dino") {
          currentCat = "herb";
          currentDinoId = "tri";
          renderCatalog();
          openWindow("win-catalog", pin);
        } else if (k === "overlook") {
          openWindow("win-gallery", pin);
        } else if (k === "icecream") {
          cash += 18;
          updateHud();
          playSound("moeda", 0.35);
          const r = pin.getBoundingClientRect();
          const sr = document.getElementById("desktop-stage").getBoundingClientRect();
          spawnFloatingPrice(r.left - sr.left + 20, r.top - sr.top, "+ $ 18", true);
          speakHelio(HELIO_EVENTS.icecream, false);
          openWindow("win-support", pin);
        } else if (k === "alert") {
          openWindow("win-crises", pin);
        }
      });
    });

    // Modo caixa no gramado
    document.getElementById("btn-crate-tool").addEventListener("click", () => setCrateMode(!crateMode));
    document.getElementById("btn-exit-crate").addEventListener("click", () => setCrateMode(false));
    document.getElementById("park-layer").addEventListener("click", (e) => {
      if (!crateMode) return;
      if (e.target.closest(".map-pin") || e.target.closest(".park-dino")) return;
      const rect = e.currentTarget.getBoundingClientRect();
      dropCrateAt(Math.round(e.clientX - rect.left), Math.round(e.clientY - rect.top));
    });

    document.getElementById("btn-drop-selected").addEventListener("click", () => {
      crateDinoId = currentDinoId;
      minimizeWindow("win-catalog");
      setCrateMode(true);
    });

    // Placa HORAS SEM ACIDENTE
    document.getElementById("btn-log-incident").addEventListener("click", () => {
      accidentHours = 0;
      renderSign();
      updateHud();
      playSound("sino", 0.35);
      speakHelio(HELIO_EVENTS.logged, true);
    });
    document.getElementById("btn-file-incident").addEventListener("click", () => {
      accidentHours = Math.min(99, accidentHours + 1);
      filedCount += 1;
      renderSign();
      updateHud();
      playSound("papel", 0.4);
      speakHelio(HELIO_EVENTS.filed, true);
    });

    // Hélio controles
    const nextHelio = () => {
      playSound("helio", 0.25);
      helioIndex = (helioIndex + 1) % HELIO_LINES.length;
      speakHelio(HELIO_LINES[helioIndex], true);
    };
    document.getElementById("helio-btn").addEventListener("click", () => {
      const dock = document.getElementById("helio-dock");
      if (dock.classList.contains("is-peeking")) {
        dock.classList.remove("is-peeking");
        updateHelioCheck();
        playSound("helio", 0.3);
      } else {
        nextHelio();
      }
    });
    document.getElementById("btn-helio-next").addEventListener("click", nextHelio);
    document.getElementById("btn-helio-safety").addEventListener("click", () => {
      playSound("helio", 0.3);
      speakHelio(HELIO_EVENTS.safety, true);
    });
    document.getElementById("btn-helio-dismiss").addEventListener("click", () => {
      document.getElementById("helio-dock").classList.add("is-peeking");
      updateHelioCheck();
      playSound("fecha", 0.25);
    });

    // Galeria & Lightbox
    const stepGal = (d) => {
      playSound("clique", 0.25);
      galleryIndex = (galleryIndex + d + GALLERY.length) % GALLERY.length;
      renderGallery();
    };
    document.getElementById("gal-prev").addEventListener("click", () => stepGal(-1));
    document.getElementById("gal-next").addEventListener("click", () => stepGal(1));
    document.getElementById("lb-prev").addEventListener("click", () => stepGal(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepGal(1));
    const openLightbox = () => {
      updateLightbox();
      document.getElementById("modal-lightbox").classList.add("open");
      playSound("abre", 0.3);
    };
    document.getElementById("gal-expand").addEventListener("click", openLightbox);
    document.getElementById("gallery-main-img").addEventListener("click", openLightbox);
    document.querySelectorAll("[data-close-modal]").forEach((b) => {
      b.addEventListener("click", () => {
        document.getElementById(b.dataset.closeModal).classList.remove("open");
        playSound("fecha", 0.25);
      });
    });
    document.getElementById("modal-lightbox").addEventListener("click", (e) => {
      if (e.target.id === "modal-lightbox") {
        e.currentTarget.classList.remove("open");
        playSound("fecha", 0.25);
      }
    });

    // Abas internas
    document.querySelectorAll("[data-cat]").forEach((tab) => tab.addEventListener("click", () => {
      playSound("clique", 0.25);
      currentCat = tab.dataset.cat;
      renderCatalog();
    }));

    document.querySelectorAll("[data-park-tab]").forEach((tab) => tab.addEventListener("click", () => {
      playSound("clique", 0.25);
      currentParkTab = tab.dataset.parkTab;
      renderParkTab();
    }));

    document.querySelectorAll("[data-crise-tab]").forEach((tab) => tab.addEventListener("click", () => {
      playSound("clique", 0.25);
      const isCrises = tab.dataset.criseTab === "crises";
      document.querySelectorAll("[data-crise-tab]").forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
      document.getElementById("crises-tab-crises").style.display = isCrises ? "" : "none";
      document.getElementById("crises-tab-rides").style.display = isCrises ? "none" : "";
    }));

    document.querySelectorAll("[data-dev-tab]").forEach((tab) => tab.addEventListener("click", () => {
      playSound("clique", 0.25);
      const isDemo = tab.dataset.devTab === "demo";
      document.querySelectorAll("[data-dev-tab]").forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
      document.getElementById("dev-tab-demo").style.display = isDemo ? "" : "none";
      document.getElementById("dev-tab-log").style.display = isDemo ? "none" : "";
    }));

    // Linha de estado ao passar o mouse
    document.querySelectorAll("[data-status-key]").forEach((el) => {
      el.addEventListener("pointerenter", () => setStatus(t(el.dataset.statusKey)));
      el.addEventListener("focus", () => setStatus(t(el.dataset.statusKey)));
      el.addEventListener("pointerleave", () => setStatus(crateMode ? t("st_crate_tool") : t("st_default")));
      el.addEventListener("blur", () => setStatus(crateMode ? t("st_crate_tool") : t("st_default")));
    });

    // Atalhos de teclado
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.getElementById("modal-lightbox").classList.contains("open")) {
          document.getElementById("modal-lightbox").classList.remove("open");
        } else if (crateMode) {
          setCrateMode(false);
        }
      } else if (e.key === "F1") {
        e.preventDefault();
        openWindow("win-about");
      } else if (document.getElementById("modal-lightbox").classList.contains("open")) {
        if (e.key === "ArrowLeft") stepGal(-1);
        else if (e.key === "ArrowRight") stepGal(1);
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === "1") applyTheme("padrao");
        else if (e.key === "2") applyTheme("sorveteria");
        else if (e.key === "3") applyTheme("lanchonete");
        else if (e.key === "d" || e.key === "D") applyParkTime("day", false);
        else if (e.key === "n" || e.key === "N") applyParkTime("night", true);
        else if (e.key === "c" || e.key === "C") setCrateMode(!crateMode);
        else if (e.key === "t" || e.key === "T") document.querySelector("[data-toggle-crt]").click();
        else if (e.key === "m" || e.key === "M") toggleSound();
        else if (e.key === "h" || e.key === "H") document.querySelector("[data-toggle-helio]").click();
      }
    });

    // Bilheteria viva pingando devagarzinho
    setInterval(() => {
      cash += 12 + spawnedDinos * 8;
      updateHud();
    }, 6000);
  }

  bindEvents();
  applyTheme("padrao");
  applyParkTime("day", false);
  applyLang(lang, false);
  updateHud();
  updateClock();
  setInterval(updateClock, 15000);

  // Estado inicial do desktop: Galeria atrás (inativa) + Perfeitamente Seguro na frente (ativa)!
  if (window.innerWidth > 960) {
    openWindow("win-gallery", null, true);
    openWindow("win-play", null, true);
  } else {
    document.getElementById("helio-dock").classList.add("is-peeking");
    updateHelioCheck();
    openWindow("win-play", null, true);
  }
})();
