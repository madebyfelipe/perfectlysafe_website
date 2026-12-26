/* SIS 1993: o que o CSS não faz. Arrastar janela pelo contorno, fechar menu ao clicar fora, falar letra por letra. */
window.SIS = (function () {
  var P = 2;
  function passo(v) { return Math.round(v / P) * P; }
  function arrasta(j) { // como em 1993: só o contorno acompanha o mouse; a janela pula ao soltar
    var t = j.querySelector(".sis-titulo"), pai = j.offsetParent || document.body, dx = 0, dy = 0;
    function poe(x, y) {
      dx = Math.min(Math.max(passo(x), -j.offsetLeft), pai.clientWidth - j.offsetLeft - 60);
      dy = Math.min(Math.max(passo(y), -j.offsetTop), pai.clientHeight - j.offsetTop - 44);
      j.style.left = j.offsetLeft + dx + "px"; j.style.top = j.offsetTop + dy + "px"; dx = dy = 0;
    }
    t.tabIndex = 0; t.setAttribute("aria-label", "Barra de título. Use as setas para mover a janela.");
    t.addEventListener("keydown", function (e) {
      var d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
      if (d && e.target === t) { e.preventDefault(); poe(d[0], d[1]); }
    });
    t.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      var x0 = e.clientX, y0 = e.clientY, c = document.createElement("div"); c.className = "sis-contorno";
      c.style.cssText = "left:" + j.offsetLeft + "px;top:" + j.offsetTop + "px;width:" + j.offsetWidth + "px;height:" + j.offsetHeight + "px";
      j.parentNode.appendChild(c); t.setPointerCapture(e.pointerId);
      function anda(v) { c.style.left = j.offsetLeft + passo(v.clientX - x0) + "px"; c.style.top = j.offsetTop + passo(v.clientY - y0) + "px"; }
      function larga(v) { t.removeEventListener("pointermove", anda); t.removeEventListener("pointerup", larga); t.removeEventListener("pointercancel", larga); c.remove(); if (v.type === "pointerup") poe(v.clientX - x0, v.clientY - y0); }
      t.addEventListener("pointermove", anda); t.addEventListener("pointerup", larga); t.addEventListener("pointercancel", larga);
    });
  }
  function menus(m) { // um menu aberto por vez
    var ds = [].slice.call(m.querySelectorAll("details"));
    ds.forEach(function (d) {
      d.addEventListener("toggle", function () { if (d.open) ds.forEach(function (o) { if (o !== d) o.open = false; }); });
      d.addEventListener("pointerenter", function () { if (ds.some(function (o) { return o.open; })) d.open = true; });
    });
    document.addEventListener("click", function (e) { if (!m.contains(e.target)) ds.forEach(function (d) { d.open = false; }); });
    m.addEventListener("keydown", function (e) { if (e.key === "Escape") ds.forEach(function (d) { if (d.open) { d.open = false; d.querySelector("summary").focus(); } }); });
  }
  function fala(p, texto) { // 45 letras por segundo; com menos movimento, o texto aparece inteiro
    clearInterval(p._fala); p.setAttribute("aria-label", texto);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { p.textContent = texto; return; }
    var n = 0; p.textContent = ""; p._fala = setInterval(function () { n += 1; p.textContent = texto.slice(0, n); if (n >= texto.length) clearInterval(p._fala); }, 22);
  }
  function progresso(el, v) {
    v = Math.max(0, Math.min(100, Math.round(v))); el.style.setProperty("--v", v + "%"); el.setAttribute("aria-valuenow", v);
    [].forEach.call(el.querySelectorAll("span"), function (s) { s.textContent = v + "%"; });
  }
  return { arrasta: arrasta, menus: menus, fala: fala, progresso: progresso };
})();
