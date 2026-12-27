/* Textos e dados do site. O português da página mora no index.html; aqui ficam o inglês e o que o script monta.
   Saiu versão nova? Troque VERSAO e ponha a novidade no alto de DEVLOG. */
window.TEXTOS = (function () {
  "use strict";

  const VERSAO = "0.4.9";

  const LINKS = {
    play: "jogar/",
    devlog: "devlog/",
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

  const SABORES = {
    pt: ["morango", "baunilha", "chocolate", "menta", "uva"],
    en: ["strawberry", "vanilla", "chocolate", "mint", "grape"]
  };

  /* Só o que não está escrito no HTML. */
  const PT = {
    page_title: "Perfeitamente Seguro: administre um parque de dinossauros",
    flavor_prefix: "Sorvete: ",
    filed_label: (n) => `Na gaveta: ${n}`,
    appeal_label: (n) => `${n} de 5`,
    photo_label: (n, total, nome) => `${n} de ${total}. ${nome}`,
    kofi_alt: "Compre um sorvete pro Hélio no Ko-fi",
    barra_titulo: "Barra de título. Use as setas para mover a janela.",
    group_herb: "Herbívoro",
    group_carn: "Carnívoro",
    group_aqua: "Aquático",
    ds_tank: "Mora em",
    st_default: "Clique em Jogar agora ou passeie pelo parque.",
    st_play: "Abre a demo em outra aba.",
    st_itch: "Abre a página do jogo no itch.io.",
    st_devlog: "Mostra o que mudou em cada versão.",
    st_kofi: "Abre o Ko-fi. O Hélio escolhe o sabor.",
    st_day: "Mostra o parque de dia. Atalho: D.",
    st_night: "Mostra o parque à noite. Atalho: N.",
    st_sound: "Liga ou desliga os sons. Atalho: M.",
    st_lang_pt: "Passa o site para o português.",
    st_lang_en: "Passa o site para o inglês.",
    st_about: "Conta quem fez o jogo. Atalho: F1.",
    st_logo: "Troca o sabor do sorvete no logo.",
    st_helio: "Pede outro recado pro Hélio.",
    st_log: "Registra o acidente e zera a placa.",
    st_file: "Guarda o acidente na gaveta. A placa continua subindo.",
    st_reset_win: "Devolve a janela ao lugar."
  };

  const EN = {
    page_title: "Perfectly Safe: run a dinosaur park",
    game_name: "Perfectly Safe",
    pula: "Skip to content",
    nav: "Main menu",
    flavor_prefix: "Ice cream: ",
    filed_label: (n) => `In the drawer: ${n}`,
    appeal_label: (n) => `${n} out of 5`,
    photo_label: (n, total, nome) => `${n} of ${total}. ${nome}`,

    menu_park: "<u>P</u>ark",
    menu_view: "<u>V</u>iew",
    menu_help: "<u>H</u>elp",
    menu_play: "Play in the browser",
    menu_itch: "Open on itch.io",
    menu_devlog: "Read the devlog",
    menu_roadmap: "See what's coming",
    menu_kofi: "Buy Helio an ice cream",
    menu_about: "About the game",
    theme_padrao: "Colors: Default",
    theme_sorveteria: "Colors: Ice Cream Shop",
    theme_lanchonete: "Colors: Diner",
    time_day: "Park by day",
    time_night: "Park at night",
    view_crt: "Tube monitor",
    view_sound: "Sounds",

    hud_species: "13 species",
    hud_levels: "8 levels",
    hud_crises: "7 crises",
    sign_label: "Hours without accident",
    sign_log: "Report",
    sign_file: "File away",

    hero_tagline: "Open a dinosaur park to the public.",
    hero_desc: "Build the enclosures, pick where each crate drops and keep the guests paying. Preferably in one piece.",
    hero_foot: "Play free in your browser, on a computer or a phone. You don't need an account.",
    cta_play: "Play now",
    cta_play_curto: "Play",

    helio: "Helio",
    helio_talk: "Talk to Helio",
    helio_next: "What else?",
    helio_safety: "What about the fences?",

    dock: "Parts of this page",
    dock_gallery: "Gallery",
    dock_park: "The park",
    dock_species: "Species",
    dock_news: "Demo",
    dock_support: "Support",

    sec_gallery: "Watch the park run",
    gal_play: "Watch",
    gal_expand: "Enlarge the photo",
    gal_prev: "Previous photo",
    gal_next: "Next photo",
    gal_list: "Trailer and photos",

    p1_title: "Build it your way",
    p1_desc: "Put up wood, steel or concrete fences, set up a tank and run the path to the overlook. When you run out of land, clear the woods and keep going.",
    p2_title: "Look after the animals",
    p2_desc: "Each species shows up in a crate and asks for the right fence, space and company. A restless dinosaur tests the fence.",
    p3_title: "Welcome the public",
    p3_desc: "Sell tickets, ice cream and balloons, light the lamps and empty the bins. Guests who like it stick a thumb out. So do the ones who don't.",
    p4_title: "Explain what happened",
    p4_desc: "The fence falls, the storm knocks the power out and the reporter walks in at the wrong time. Report the accident or put it in the drawer. Helio prefers the drawer.",

    sec_catalog: "Pick who gets to live here",
    cat_groups: "Catalog groups",
    cat_herb: "Herbivores",
    cat_carn: "Carnivores",
    cat_aqua: "Aquatic",
    group_herb: "Herbivore",
    group_carn: "Carnivore",
    group_aqua: "Aquatic",
    ds_fence: "Needs a fence of",
    ds_tank: "Lives in a",
    ds_side: "Needs a side of at least",
    ds_area: "Takes up",
    ds_appeal: "Draws guests",
    ptero_note: "The pterosaur isn't in the catalog. It steals ice cream and sometimes carries off a guest. Nobody here knows where it came from.",

    sec_demo: "Play the demo for free",
    demo_1: "Finish 8 campaign levels and keep going in sandbox mode.",
    demo_2: "Buy 13 species that walk or swim.",
    demo_3: "Send guests out on the cart, the balloon, the cable car and the dome.",
    demo_4: "Hold off 7 crises, from a breakout to gates that open on their own.",
    demo_5: "Hire people from level 1 to 7 and see how the work changes.",
    cta_roadmap: "See what's coming",
    sec_devlog: "See what changed",
    cta_all_devlog: "Read the whole devlog",

    sec_support: "Buy Helio an ice cream",
    support_desc: "The demo is free. If you had fun, buy an ice cream and help the full game get out the door.",
    kofi_alt: "Buy Helio an ice cream on Ko-fi",
    sec_follow: "Follow the park",
    go_youtube: "Watch the videos on YouTube",
    go_tiktok: "Follow on TikTok",
    go_itch: "Download it on itch.io",
    go_trello: "See what's coming on Trello",

    footer_music: "The trailer plays “Into The Wilds” and “Simulacra” by Scott Buckley (CC BY 4.0).",
    footer_about: "About the game",
    footer_top: "Back to top",
    versao: "version",
    barra_titulo: "Title bar. Use the arrow keys to move the window.",
    about_text: "Felipe Silva makes this game in Godot. The interface copies a 1993 computer, the year the park stopped replacing its computers.",
    about_demo: "The demo is still in an early stage. If something breaks, it was probably the fence.",
    btn_close: "Close",

    st_default: "Click Play now or wander around the park.",
    st_play: "Opens the demo in another tab.",
    st_itch: "Opens the game's page on itch.io.",
    st_devlog: "Shows what changed in each version.",
    st_kofi: "Opens Ko-fi. Helio picks the flavor.",
    st_day: "Shows the park by day. Shortcut: D.",
    st_night: "Shows the park at night. Shortcut: N.",
    st_sound: "Turns the sounds on or off. Shortcut: M.",
    st_lang_pt: "Switches the site to Portuguese.",
    st_lang_en: "Switches the site to English.",
    st_about: "Tells you who made the game. Shortcut: F1.",
    st_logo: "Changes the ice cream flavor on the logo.",
    st_helio: "Asks Helio for something else.",
    st_log: "Reports the accident and resets the sign.",
    st_file: "Puts the accident in the drawer. The sign keeps going up.",
    st_reset_win: "Puts the window back in place."
  };

  const FALAS = [
    { cara: "alerta", pt: "Oi! Sou o Hélio, cuido da segurança do parque. Se alguém perguntar dessa correria, a gente está fazendo um exercício de evacuação.", en: "Hi! I'm Helio, I look after park safety. If anyone asks about all the running, we're doing an evacuation drill." },
    { cara: "feliz", pt: "O Pitoco já está no cercado. A ficha diz que ele é dócil. Só falta achar a última página.", en: "Stubby is already in the enclosure. The spec sheet says he's docile. We just have to find the last page." },
    { cara: "normal", pt: "A partir de hoje a gente abre à noite! O seguro ainda não cobre esse horário, mas já estão vendo isso.", en: "We open at night starting today! The insurance doesn't cover those hours yet, but they're looking into it." },
    { cara: "feliz", pt: "Pedi pra imprimirem os termos de visitação nos guardanapos. Assim ninguém precisa procurar.", en: "I asked them to print the visitor waiver on the napkins. That way nobody has to look for it." }
  ];

  const FALAS_DE = {
    cercas: { cara: "alerta", pt: "Está ouvindo esse barulho perto da cerca? Deve ser a sonorização. Vou pedir pra conferirem.", en: "Do you hear that noise by the fence? It must be the sound system. I'll have someone check." },
    registrou: { cara: "normal", pt: "Registrei e zerei a placa. O marketing não gostou, mas o jurídico agradeceu.", en: "I reported it and reset the sign. Marketing didn't love it, but Legal said thank you." },
    arquivou: { cara: "feliz", pt: "Guardei na gaveta! A placa nem piscou. Agora é torcer pro fiscal não abrir essa pasta.", en: "I put it in the drawer! The sign didn't even blink. Now we hope the inspector never opens that folder." }
  };

  /* A primeira é o trailer. As fotos têm versão em português (-pt) e em inglês (-en). */
  const GALERIA = [
    { id: "trailer", video: true, pt: "Assista ao trailer", en: "Watch the trailer (in Portuguese)" },
    { id: "perto", pt: "Chegue perto e gire a câmera em volta dele", en: "Get close and swing the camera around it" },
    { id: "briga", pt: "Separe os dois antes que alguém caia", en: "Split them up before somebody falls" },
    { id: "parque", pt: "Abra os portões e veja a fila crescer", en: "Open the gates and watch the line grow" },
    { id: "fuga", pt: "Leve o tiranossauro de volta com iscas", en: "Lead the tyrannosaur back with bait" },
    { id: "tanque", pt: "Espere o mosassauro pular", en: "Wait for the mosasaur to jump" },
    { id: "refeicao", pt: "Sirva a refeição na frente do público", en: "Serve dinner in front of the crowd" },
    { id: "noite", pt: "Acenda os postes e abra à noite", en: "Light the lamps and open at night" },
    { id: "temporal", pt: "Segure os geradores no temporal", en: "Keep the generators up in a storm" },
    { id: "catalogo", pt: "Compre o bicho e escolha onde ele cai", en: "Buy the animal and pick where it drops" },
    { id: "equipe", pt: "Compare quem trabalha bem e quem cobra pouco", en: "Compare who works well and who works cheap" }
  ];

  /* Preço, cerca, lado, espaço e atração iguais aos do catálogo do jogo. */
  const ESPECIES = [
    { id: "tri", grupo: "herb", preco: 600, lado: 7, ocupa: 210, cerca: 1, atrai: 2, pt: ["Tricerátopo", "Tem três chifres. A ficha diz que é dócil e não diz quem mediu."], en: ["Triceratops", "Has three horns. The spec sheet says docile and doesn't say who tested it."] },
    { id: "para", grupo: "herb", preco: 900, lado: 12, ocupa: 380, cerca: 1, atrai: 2, pt: ["Parassaurolofo", "Come folha e faz barulho. Os vizinhos foram avisados por carta."], en: ["Parasaurolophus", "Eats leaves and makes a racket. The neighbors were notified by mail."] },
    { id: "paqui", grupo: "herb", preco: 500, lado: 8, ocupa: 156, cerca: 1, atrai: 2, pt: ["Paquicefalossauro", "Resolve tudo com a testa. Em dupla, junta gente para ver."], en: ["Pachycephalosaurus", "Settles everything headfirst. In pairs, they draw a crowd."] },
    { id: "gali", grupo: "herb", preco: 400, lado: 7, ocupa: 159, cerca: 1, atrai: 2, pt: ["Galimimo", "Corre muito. Vem um por caixa, mas só sossega em bando."], en: ["Gallimimus", "Runs fast. Ships one per crate, but only calms down in a flock."] },
    { id: "estego", grupo: "herb", preco: 1500, lado: 12, ocupa: 314, cerca: 2, atrai: 3, pt: ["Estegossauro", "Não gosta de plateia. Um mirante basta."], en: ["Stegosaurus", "Doesn't like an audience. One overlook is plenty."] },
    { id: "anqui", grupo: "herb", preco: 1900, lado: 11, ocupa: 247, cerca: 2, atrai: 3, pt: ["Anquilossauro", "Com ele no cercado, herbívoro não teme carnívoro."], en: ["Ankylosaurus", "With one in the enclosure, herbivores stop fearing carnivores."] },
    { id: "braq", grupo: "herb", preco: 5200, lado: 17, ocupa: 480, cerca: 3, atrai: 5, pt: ["Braquiossauro", "Passa o pescoço por cima da cerca para olhar o público."], en: ["Brachiosaurus", "Reaches its neck right over the fence to look at guests."] },
    { id: "compi", grupo: "carn", preco: 150, lado: 4, ocupa: 60, cerca: 1, atrai: 1, pt: ["Compsognato", "Come o lixo da calçada e passa por baixo da madeira. Ficou rosa de tanto sorvete."], en: ["Compsognathus", "Eats path litter and slips under wood fences. Turned pink from all the ice cream."] },
    { id: "deino", grupo: "carn", preco: 1100, lado: 9, ocupa: 115, cerca: 2, atrai: 3, pt: ["Deinonico", "Parece educado. Costuma aprender o trinco em uma semana."], en: ["Deinonychus", "Seems polite. Usually figures out the latch within a week."] },
    { id: "rex", grupo: "carn", preco: 4000, lado: 15, ocupa: 390, cerca: 3, atrai: 5, pt: ["Tiranossauro", "Vende mais que todos do catálogo. O fornecedor não faz troca."], en: ["Tyrannosaurus", "Draws better than anything in the catalog. Supplier accepts no returns."] },
    { id: "icti", grupo: "aqua", preco: 500, lado: 7, ocupa: 75, cerca: 4, atrai: 2, pt: ["Ictiossauro", "Nada em grupo e pula sem aviso. Leve em conta a primeira fila."], en: ["Ichthyosaurus", "Swims in pods and leaps without warning. Mind the front row."] },
    { id: "ples", grupo: "aqua", preco: 1600, lado: 11, ocupa: 153, cerca: 4, atrai: 3, pt: ["Plesiossauro", "Estica o pescoço e prefere um tanque só para ele."], en: ["Plesiosaurus", "Stretches its neck and prefers a tank all to itself."] },
    { id: "mosa", grupo: "aqua", preco: 3800, lado: 14, ocupa: 216, cerca: 4, atrai: 5, pt: ["Mosassauro", "Precisa do maior tanque que houver. O fornecedor cobra o peixe à parte."], en: ["Mosasaurus", "Needs the biggest tank you can build. Supplier bills the fish separately."] }
  ];
  const CERCAS = { pt: ["", "Madeira", "Aço", "Concreto", "Tanque"], en: ["", "Wood", "Steel", "Concrete", "Tank"] };

  const DEVLOG = [
    { versao: "0.4.9", pt: ["27 de dezembro", "O jogo ficou bem mais leve, a câmera chega no bicho sem travar e você escolhe quanta gente aparece na tela."], en: ["December 27", "The game runs much lighter, the camera reaches the animal without freezing, and you choose how many people show on screen."] },
    { versao: "0.4.8", pt: ["27 de dezembro", "Desenhe o cercado no formato que quiser, plante de graça lá dentro e chegue com a câmera bem perto do bicho."], en: ["December 27", "Draw the enclosure in any shape you like, plant inside it for free and bring the camera right up to the animal."] },
    { versao: "0.4.7", pt: ["26 de dezembro", "Os bichos reparam uns nos outros. Quem caça ataca, a presa foge ou revida, e quem come folha faz amigos."], en: ["December 26", "Animals notice each other now. Hunters attack, prey runs or fights back, and plant eaters make friends."] }
  ];

  return { VERSAO, LINKS, SABORES, PT, EN, FALAS, FALAS_DE, GALERIA, ESPECIES, CERCAS, DEVLOG };
})();
