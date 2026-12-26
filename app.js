/* Comportamento da página. Textos e dados ficam em textos.js; janela, menu e fala letra por letra vêm de sis/bundle.js. */
(function () {
  "use strict";

  const { VERSAO, LINKS, SABORES, PT, EN, FALAS, FALAS_DE, GALERIA, ESPECIES, CERCAS, DEVLOG } = window.TEXTOS;
  const $ = (id) => document.getElementById(id);
  const todos = (seletor, fn) => document.querySelectorAll(seletor).forEach(fn);
  const raiz = document.documentElement;

  /* ---------- idioma ---------- */
  // O português está escrito no HTML: guarda antes de trocar, para poder voltar.
  todos("[data-i18n]", (el) => { PT[el.dataset.i18n] ??= el.textContent; });
  todos("[data-i18n-html]", (el) => { PT[el.dataset.i18nHtml] ??= el.innerHTML; });
  const ariaPt = new Map();
  todos("[data-i18n-aria]", (el) => ariaPt.set(el, el.getAttribute("aria-label")));

  const guarda = (chave, valor) => { try { localStorage.setItem(chave, valor); } catch (_) {} };
  const le = (chave) => { try { return localStorage.getItem(chave); } catch (_) { return null; } };

  let lang = (function () { // endereço, depois o que a pessoa escolheu (aqui ou no jogo), depois o navegador
    const pedido = new URLSearchParams(location.search).get("lang");
    if (pedido === "pt" || pedido === "en") return pedido;
    const salvo = le("ps-lingua");
    if (salvo === "pt" || salvo === "en") return salvo;
    return /^pt/i.test(navigator.language || "") ? "pt" : "en";
  })();
  const t = (chave) => (lang === "en" ? EN[chave] : undefined) ?? PT[chave] ?? "";

  /* ---------- preferências ---------- */
  const TEMAS = ["padrao", "sorveteria", "lanchonete"];
  const prefs = { tema: "padrao", hora: "day", som: true, tubo: false };
  try { Object.assign(prefs, JSON.parse(le("ps-site") || "{}")); } catch (_) {}
  if (!TEMAS.includes(prefs.tema)) prefs.tema = "padrao";
  const salvaPrefs = () => guarda("ps-site", JSON.stringify(prefs));

  /* ---------- sons do jogo ---------- */
  const SONS = { clique: "assets/sons/som_clique.wav", helio: "assets/sons/som_helio.wav", papel: "assets/sons/som_papel.wav", sino: "assets/sons/som_sino.wav" };
  const audios = {};
  function toca(nome, volume = 0.2) {
    if (!prefs.som) return;
    audios[nome] ??= new Audio(SONS[nome]);
    const a = audios[nome].cloneNode();
    a.volume = volume;
    a.play().catch(() => {});
  }

  const marca = (seletor, on) => todos(seletor, (el) => { el.textContent = on(el) ? "\u2713" : ""; });
  const estado = (texto) => { $("status-msg").textContent = texto || t("st_default"); };

  function aplicaPrefs() {
    raiz.dataset.theme = prefs.tema;
    raiz.dataset.crt = prefs.tubo ? "on" : "off";
    $("topo").dataset.time = prefs.hora;
    $("btn-day").setAttribute("aria-pressed", String(prefs.hora === "day"));
    $("btn-night").setAttribute("aria-pressed", String(prefs.hora === "night"));
    $("btn-sound").setAttribute("aria-pressed", String(prefs.som));
    $("sound-icon").src = prefs.som ? "assets/barra/s_som.png" : "assets/barra/s_mudo.png";
    marca("[data-check-theme]", (el) => el.dataset.checkTheme === prefs.tema);
    marca("[data-check-time]", (el) => el.dataset.checkTime === prefs.hora);
    marca("[data-check-crt]", () => prefs.tubo);
    marca("[data-check-sound]", () => prefs.som);
  }
  function muda(campo, valor) { prefs[campo] = valor; salvaPrefs(); aplicaPrefs(); toca("clique"); }

  /* ---------- placa e Hélio ---------- */
  let horas = 4, naGaveta = 0, fala = 0, sabor = 0;

  function pintaPlaca() {
    $("accident-hours").textContent = String(horas).padStart(2, "0");
    $("accident-hours").classList.toggle("is-zero", horas === 0);
    $("filed-badge").hidden = naGaveta === 0;
    $("filed-badge").textContent = t("filed_label")(naGaveta);
  }
  function diz(f) {
    $("helio-img").src = `assets/marca/helio-${f.cara}.png`;
    window.SIS.fala($("helio-text"), f[lang]);
  }
  function pintaSabor() {
    todos(".logo-sprite", (el) => { el.style.backgroundPosition = `-${sabor * 240}px 0`; });
    $("logo-flavor-tip").textContent = t("flavor_prefix") + SABORES[lang][sabor];
  }

  /* ---------- galeria ---------- */
  let foto = 0;
  const arquivo = (g) => `assets/galeria/${g.id}-${lang}.webp`;

  function montaGaleria() {
    const lista = $("gallery-list");
    lista.textContent = "";
    GALERIA.forEach((g, i) => {
      const li = document.createElement("li"), b = document.createElement("button"), img = new Image(80, 45), s = document.createElement("span");
      img.alt = ""; img.loading = "lazy"; img.src = `assets/galeria/mini/${g.id}-${lang}.webp`;
      s.textContent = g[lang];
      b.type = "button"; b.className = "gallery-item-btn"; b.append(img, s);
      b.addEventListener("click", () => { toca("clique"); mostra(i); });
      li.append(b); lista.append(li);
    });
  }
  function mostra(i) {
    foto = (i + GALERIA.length) % GALERIA.length;
    const g = GALERIA[foto], video = $("gallery-video"), nome = t("photo_label")(foto + 1, GALERIA.length, g[lang]);
    $("gallery-trailer").hidden = !g.video; $("gallery-photo").hidden = !!g.video;
    if (g.video) video.poster = arquivo(g); else { video.pause(); $("gallery-main-img").src = arquivo(g); $("gallery-main-img").alt = g[lang]; }
    $("gallery-main-title").textContent = nome;
    const lista = $("gallery-list");
    [...lista.children].forEach((li, k) => { if (k === foto) li.setAttribute("aria-current", "true"); else li.removeAttribute("aria-current"); });
    const item = lista.children[foto]; // rola só a lista, nunca a página
    if (item.offsetTop < lista.scrollTop || item.offsetTop + item.offsetHeight > lista.scrollTop + lista.clientHeight) lista.scrollTop = item.offsetTop - 60;
    if (lista.scrollWidth > lista.clientWidth) lista.scrollLeft = item.offsetLeft - 12;
    if ($("modal-foto").open) ampliada();
  }
  function ampliada() {
    const g = GALERIA[foto];
    $("lightbox-title").textContent = g[lang];
    $("lightbox-img").src = arquivo(g);
    $("lightbox-img").alt = g[lang];
  }
  function passa(d) {
    toca("clique");
    const n = GALERIA.length;
    let i = (foto + d + n) % n;
    if ($("modal-foto").open && GALERIA[i].video) i = (i + d + n) % n; // na janela grande só entram fotos
    mostra(i);
  }

  /* ---------- catálogo ---------- */
  let grupo = "herb", bicho = "tri";
  const dinheiro = (v) => "$ " + v.toLocaleString(lang === "pt" ? "pt-BR" : "en-US");

  function montaCatalogo() {
    todos("[data-cat]", (b) => b.setAttribute("aria-pressed", String(b.dataset.cat === grupo)));
    const lista = ESPECIES.filter((e) => e.grupo === grupo), grade = $("dino-grid");
    if (!lista.some((e) => e.id === bicho)) bicho = lista[0].id;
    grade.textContent = "";
    lista.forEach((e) => {
      const b = document.createElement("button"), img = new Image(138, 116), nome = document.createElement("span"), preco = document.createElement("span");
      img.alt = ""; img.src = `assets/dinos/b_${e.id}.png`;
      nome.className = "dino-name"; nome.textContent = e[lang][0];
      preco.className = "dino-price-mini"; preco.textContent = dinheiro(e.preco);
      b.type = "button"; b.className = "dino-card"; b.dataset.id = e.id; b.append(img, nome, preco);
      b.addEventListener("click", () => { toca("clique"); bicho = e.id; pintaFicha(); });
      grade.append(b);
    });
    pintaFicha();
  }
  function pintaFicha() {
    const e = ESPECIES.find((x) => x.id === bicho), preco = $("ds-price"), gomos = $("ds-appeal");
    todos(".dino-card", (b) => {
      const meu = b.dataset.id === bicho, grade = b.parentElement;
      b.setAttribute("aria-pressed", String(meu));
      if (meu && grade.scrollWidth > grade.clientWidth) grade.scrollTo({ left: b.offsetLeft - (grade.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); // no celular a grade é uma fita
    });
    $("ds-img").src = `assets/dinos/b_${e.id}.png`;
    $("ds-name").textContent = e[lang][0];
    $("ds-group").textContent = t("group_" + e.grupo);
    $("ds-about").textContent = e[lang][1];
    $("ds-fence-rotulo").textContent = t(e.cerca === 4 ? "ds_tank" : "ds_fence");
    $("ds-fence").textContent = CERCAS[lang][e.cerca];
    $("ds-side").textContent = e.lado + " m";
    $("ds-area").textContent = e.ocupa + " m²";
    gomos.setAttribute("aria-label", t("appeal_label")(e.atrai));
    gomos.textContent = "";
    for (let i = 0; i < 5; i++) { const g = document.createElement("i"); if (i < e.atrai) g.className = e.atrai >= 4 ? "g" : e.atrai >= 2 ? "a" : "v"; gomos.append(g); }
    preco.textContent = dinheiro(e.preco);
    preco.style.animation = "none"; void preco.offsetWidth; preco.style.animation = ""; // a etiqueta balança de novo
  }

  function montaDevlog() {
    $("devlog-entries").textContent = "";
    DEVLOG.forEach((d) => {
      const a = document.createElement("article"), h = document.createElement("h3"), dia = document.createElement("time"), p = document.createElement("p"), cab = document.createElement("header");
      a.className = "devlog-entry"; h.textContent = d.versao; dia.textContent = d[lang][0]; p.textContent = d[lang][1];
      cab.append(h, dia); a.append(cab, p); $("devlog-entries").append(a);
    });
  }

  function aplicaIdioma(novo, salva) {
    lang = novo === "en" ? "en" : "pt";
    if (salva) guarda("ps-lingua", lang);
    raiz.lang = lang === "pt" ? "pt-BR" : "en";
    raiz.dataset.lang = lang;
    document.title = t("page_title");
    todos("[data-i18n]", (el) => { el.textContent = t(el.dataset.i18n); });
    todos("[data-i18n-html]", (el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    ariaPt.forEach((pt, el) => el.setAttribute("aria-label", (lang === "en" && EN[el.dataset.i18nAria]) || pt));
    todos("#hero-window .sis-titulo[tabindex]", (el) => el.setAttribute("aria-label", t("barra_titulo")));
    todos(".flag-btn", (b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    todos("[data-link=itch]", (a) => { a.href = LINKS.itch[lang]; });
    $("kofi-parado").srcset = `assets/marca/kofi-${lang}-parado.webp`;
    $("kofi-banner-img").src = `assets/marca/kofi-${lang}.webp`;
    $("kofi-banner-img").alt = t("kofi_alt");
    pintaSabor(); pintaPlaca(); diz(FALAS[fala]); montaGaleria(); mostra(foto); montaCatalogo(); montaDevlog(); estado();
  }

  /* ---------- cliques ---------- */
  const abre = (id) => { if (id === "modal-foto") ampliada(); if (!$(id).open) $(id).showModal(); };
  const fechaMenus = () => todos("#main-menus details[open]", (d) => { d.open = false; });
  const troca = (id, fn) => $(id).addEventListener("click", fn);

  window.SIS.menus($("main-menus"));
  todos("[data-versao]", (el) => { el.textContent = VERSAO; });
  todos("[data-go]", (b) => b.addEventListener("click", () => {
    fechaMenus();
    const para = b.dataset.go;
    if (para === "about") { toca("clique"); abre("modal-about"); return; }
    if (para === "play") guarda("ps-lingua", lang);
    window.open(para === "itch" ? LINKS.itch[lang] : LINKS[para], "_blank", "noopener");
  }));
  todos('a[href="jogar/"]', (a) => a.addEventListener("click", () => guarda("ps-lingua", lang))); // o jogo abre no idioma em que a pessoa estava lendo

  todos("[data-set-theme]", (b) => b.addEventListener("click", () => { muda("tema", b.dataset.setTheme); fechaMenus(); }));
  todos("[data-set-time]", (b) => b.addEventListener("click", () => { muda("hora", b.dataset.setTime); fechaMenus(); }));
  todos("[data-toggle-crt]", (b) => b.addEventListener("click", () => { muda("tubo", !prefs.tubo); fechaMenus(); }));
  todos("[data-toggle-sound]", (b) => b.addEventListener("click", () => { muda("som", !prefs.som); fechaMenus(); }));
  troca("btn-sound", () => muda("som", !prefs.som));
  troca("btn-day", () => muda("hora", "day"));
  troca("btn-night", () => muda("hora", "night"));
  todos(".flag-btn", (b) => b.addEventListener("click", () => { toca("clique"); if (b.dataset.lang !== lang) aplicaIdioma(b.dataset.lang, true); }));

  troca("logo-trigger", () => { sabor = (sabor + 1) % 5; toca("clique", 0.25); pintaSabor(); });
  const outraFala = () => { toca("helio", 0.25); fala = (fala + 1) % FALAS.length; diz(FALAS[fala]); };
  troca("helio-btn", outraFala);
  troca("btn-helio-next", outraFala);
  troca("btn-helio-safety", () => { toca("helio", 0.25); diz(FALAS_DE.cercas); });
  troca("btn-log-incident", () => { horas = 0; pintaPlaca(); toca("sino", 0.3); diz(FALAS_DE.registrou); });
  troca("btn-file-incident", () => { horas = Math.min(99, horas + 1); naGaveta += 1; pintaPlaca(); toca("papel", 0.35); diz(FALAS_DE.arquivou); });

  troca("gal-prev", () => passa(-1));
  troca("gal-next", () => passa(1));
  troca("lb-prev", () => passa(-1));
  troca("lb-next", () => passa(1));
  troca("gallery-photo", () => abre("modal-foto"));
  $("gallery-video").controls = false; // os controles do navegador só entram depois do primeiro clique
  troca("gallery-play", () => { const v = $("gallery-video"); $("gallery-play").hidden = true; v.controls = true; v.play().catch(() => {}); v.focus(); });
  todos("[data-cat]", (b) => b.addEventListener("click", () => { toca("clique"); grupo = b.dataset.cat; montaCatalogo(); }));

  todos("[data-close-modal]", (b) => b.addEventListener("click", () => b.closest("dialog").close()));
  todos("dialog", (d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  const janela = $("hero-window");
  troca("hero-reset-btn", () => { janela.style.left = janela.style.top = ""; toca("clique"); });
  if (matchMedia("(min-width: 1041px) and (pointer: fine)").matches) window.SIS.arrasta(janela);

  todos("[data-status-key]", (el) => {
    const conta = () => estado(t(el.dataset.statusKey)), limpa = () => estado();
    el.addEventListener("pointerenter", conta); el.addEventListener("focus", conta);
    el.addEventListener("pointerleave", limpa); el.addEventListener("blur", limpa);
  });

  // O "Jogar agora" sobe para a barra quando o da janela sai da tela.
  new IntersectionObserver(([e]) => {
    const some = e.isIntersecting, b = $("top-play");
    b.classList.toggle("on", !some); b.tabIndex = some ? -1 : 0; b.setAttribute("aria-hidden", String(some));
  }, { rootMargin: "-38px 0px 0px" }).observe($("hero-actions"));

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, video, #hero-window .sis-titulo")) return;
    if (e.key === "F1") { e.preventDefault(); abre("modal-about"); return; }
    if ($("modal-foto").open) { if (e.key === "ArrowLeft") passa(-1); else if (e.key === "ArrowRight") passa(1); return; }
    if ($("modal-about").open) return;
    const k = e.key.toLowerCase();
    if (TEMAS[+k - 1]) muda("tema", TEMAS[+k - 1]);
    else if (k === "d") muda("hora", "day");
    else if (k === "n") muda("hora", "night");
    else if (k === "t") muda("tubo", !prefs.tubo);
    else if (k === "m") muda("som", !prefs.som);
  });

  aplicaPrefs();
  aplicaIdioma(lang, false);
})();
