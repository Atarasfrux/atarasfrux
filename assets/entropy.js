/* entropy.js — every page dissolves into pure black / white.
   One blue word (Stay / Likis / Bli / Fique) frames each actual piece of work, beside its title.
   Pressing it shows that work in full screen, which holds the page. Nothing else stops the clock.
   Includes seamless full-viewport fallback for iPhone Safari where HTMLElement.requestFullscreen is unsupported.
   The collapse starts at the centre and spreads outward as dark peat-amber (or warm peat-tea in light
   mode) reflective water with basin-wall rebounds: text and media sink smoothly beneath the surface.
   While a blue word is still visible it can be pressed, which rescues the page. After the
   last word has gone, input does nothing until the page settles to pure zero and returns to its start.
   Active only when entered through the front page (index.html) (sessionStorage flag) or with ?entropy=1.
   Testing: ?idle=10 sets the clock in seconds (kept for the session). */
(function () {
  /* Binary shadows (17.12.2026): in light mode the wave shading is drawn as 0 and 1 digits, not grey tone.
     Deeper shadow = darker digit; the deepest shadows turn to 1, the soft ones stay 0. */
  /* Water text (17.12.2026): soft shade 0, middle 1, deep shade the Syriac of Odes of Solomon 3 and 1 John 4:16,
     read right to left. Black on white, white on black. Translations: appendix.html. */
  var SLOTS = ["0", "1", " ", "ܐ", "ܒ", "ܓ", "ܕ", "ܗ", "ܘ", "ܙ", "ܚ", "ܛ", "ܝ", "ܟ", "ܠ", "ܡ", "ܢ", "ܣ", "ܥ", "ܦ", "ܨ", "ܩ", "ܪ", "ܫ", "ܬ"];
  var TXT = [22, 10, 15, 24, 7, 2, 6, 15, 22, 12, 3, 2, 15, 14, 4, 23, 2, 3, 16, 3, 2, 8, 7, 6, 15, 8, 7, 12, 2, 14, 8, 24, 7, 2, 3, 16, 8, 16, 2, 8, 4, 7, 8, 16, 2, 24, 14, 3, 2, 3, 16, 3, 2, 8, 15, 10, 4, 2, 14, 12, 2, 14, 3, 2, 5, 12, 22, 2, 12, 6, 18, 2, 7, 8, 12, 24, 2, 14, 15, 22, 10, 15, 2, 14, 15, 22, 12, 3, 2, 3, 14, 8, 2, 7, 8, 2, 14, 3, 2, 22, 10, 15, 2, 7, 8, 3, 2, 14, 12, 2, 15, 16, 8, 2, 15, 23, 13, 10, 2, 14, 15, 19, 22, 23, 2, 22, 10, 15, 24, 3, 2, 3, 14, 3, 2, 7, 8, 2, 6, 15, 24, 22, 10, 15, 2, 15, 10, 4, 2, 3, 16, 3, 2, 14, 22, 10, 12, 15, 3, 2, 8, 22, 10, 15, 3, 2, 14, 7, 2, 16, 19, 23, 12, 2, 8, 3, 12, 13, 3, 2, 6, 16, 12, 10, 7, 2, 3, 19, 2, 3, 16, 3, 2, 3, 12, 24, 12, 2, 8, 14, 3, 2, 3, 7, 8, 3, 2, 16, 8, 13, 22, 12, 3, 2, 15, 11, 14, 2, 6, 14, 12, 24, 2, 10, 17, 15, 3, 2, 14, 8, 24, 2, 15, 22, 12, 3, 2, 15, 22, 12, 15, 3, 2, 8, 15, 22, 10, 15, 16, 3, 2, 3, 24, 15, 9, 5, 24, 2, 15, 11, 14, 2, 6, 3, 23, 13, 10, 2, 22, 10, 15, 3, 2, 14, 7, 8, 2, 22, 10, 12, 15, 3, 2, 15, 11, 14, 2, 6, 3, 22, 10, 15, 2, 14, 7, 8, 2, 4, 22, 3, 2, 6, 3, 7, 8, 3, 2, 4, 22, 3, 2, 7, 8, 2, 5, 12, 22, 2, 6, 15, 24, 16, 21, 19, 2, 14, 7, 8, 2, 6, 14, 3, 2, 15, 3, 24, 2, 3, 19, 2, 7, 8, 2, 6, 14, 3, 2, 15, 8, 24, 3, 2, 16, 7, 8, 3, 2, 8, 7, 8, 2, 6, 4, 10, 12, 3, 2, 15, 20, 11, 4, 3, 2, 10, 12, 3, 2, 16, 7, 8, 3, 2, 7, 6, 3, 2, 7, 12, 2, 22, 8, 10, 7, 2, 6, 15, 22, 12, 3, 2, 6, 14, 3, 2, 6, 5, 14, 8, 24, 3, 2, 6, 15, 14, 19, 3, 2, 14, 4, 16, 12, 16, 23, 3, 2, 6, 16, 6, 18, 8, 16, 2, 3, 8, 22, 10, 24, 7, 2, 3, 24, 10, 13, 15, 8, 2, 8, 6, 18, 8, 2, 8, 3, 24, 24, 18, 12, 22, 8, 2, 7, 14, 14, 8, 12, 3, 2, 2, 2, 3, 14, 7, 3, 2, 5, 12, 22, 2, 10, 8, 4, 3, 2, 7, 8, 2, 8, 13, 14, 2, 6, 15, 21, 8, 3, 2, 4, 10, 8, 4, 3, 2, 4, 3, 14, 7, 3, 2, 15, 21, 8, 3, 2, 2, 2];
  /* Word water (17.12.2026): the dissolve water is drawn only in fragments of Syriac words (Odes of Solomon 3,
     1 John 4:16), black on white, white on black; never a readable page. Full text and translation: appendix.html */
  var MS = "ܪܚܡܬܗ ܕܡܪܝܐ ܡܠܒܫ ܐܢܐ ܘܗܕܡܘܗܝ ܠܘܬܗ ܐܢܘܢ ܘܒܗܘܢ ܬܠܐ ܐܢܐ ܘܡܚܒ ܠܝ ܠܐ ܓܝܪ ܝܕܥ ܗܘܝܬ ܠܡܪܚܡ ܠܡܪܝܐ ܐܠܘ ܗܘ ܠܐ ܪܚܡ ܗܘܐ ܠܝ ܡܢܘ ܡܫܟܚ ܠܡܦܪܫ ܪܚܡܬܐ ܐܠܐ ܗܘ ܕܡܬܪܚܡ ܡܚܒ ܐܢܐ ܠܪܚܝܡܐ ܘܪܚܡܐ ܠܗ ܢܦܫܝ ܘܐܝܟܐ ܕܢܝܚܗ ܐܦ ܐܢܐ ܐܝܬܝ ܘܠܐ ܐܗܘܐ ܢܘܟܪܝܐ ܡܛܠ ܕܠܝܬ ܚܣܡܐ ܠܘܬ ܡܪܝܐ ܡܪܝܡܐ ܘܡܪܚܡܢܐ ܐܬܡܙܓܬ ܡܛܠ ܕܐܫܟܚ ܪܚܡܐ ܠܗܘ ܪܚܝܡܐ ܡܛܠ ܕܐܪܚܡ ܠܗܘ ܒܪܐ ܕܐܗܘܐ ܒܪܐ ܗܘ ܓܝܪ ܕܡܬܢܩܦ ܠܗܘ ܕܠܐ ܡܐܬ ܐܦ ܗܘ ܕܠܐ ܡܘܬܐ ܢܗܘܐ ܘܗܘ ܕܒܚܝܐ ܡܨܛܒܐ ܚܝܐ ܢܗܘܐ ܗܕܐ ܗܝ ܪܘܚܗ ܕܡܪܝܐ ܕܠܐ ܕܓܠܘܬܐ ܕܡܠܦܐ ܠܒܢܝܢܫܐ ܕܢܕܥܘܢ ܐܘܪܚܬܗ ܐܬܚܟܡܘ ܘܕܥܘ ܘܐܬܬܥܝܪܘ ܗܠܠܘܝܐ ܐܠܗܐ ܓܝܪ ܚܘܒܐ ܗܘ ܘܟܠ ܕܡܩܘܐ ܒܚܘܒܐ ܒܐܠܗܐ ܡܩܘܐ";
  window.greifiksBin = function (cv) {
    var ctx = cv.getContext("2d"), dpr = 1, pages = { k: null, w: null }, gw = 0, gh = 0;
    var L = 1e9, T = 1e9, R = -1, B = -1, tick = 0, W0 = 0, H0 = 0;
    function page(color) {
      var c = document.createElement("canvas"); c.width = Math.round(W0 * dpr); c.height = Math.round(H0 * dpr);
      var x = c.getContext("2d"); x.scale(dpr, dpr);
      x.font = "16px 'Noto Sans Syriac', serif"; x.direction = "rtl"; x.textAlign = "right"; x.textBaseline = "middle"; x.fillStyle = color;
      var toks = MS.split(" "), LH = 25, M0 = 24, y = 14 + LH / 2, px = W0 - M0, k = 0;
      while (y + LH / 2 <= H0 && k < 20000) {
        var tk = toks[k % toks.length], w = x.measureText(tk).width;
        if (px - w < M0) { y += LH; px = W0 - M0; continue; }
        x.fillText(tk, px, y); px -= w + 9; k++;
      }
      return c;
    }
    function build() { if (!W0) return; pages.k = page("#666"); pages.w = page("#9a9a9a"); }
    return {
      cellPx: 12,
      size: function (w, h, r) { dpr = r || 1; W0 = w; H0 = h; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
        gw = Math.ceil(12 * dpr); gh = Math.ceil(13 * dpr); build(); L = 0; T = 0; R = cv.width; B = cv.height;
        if (document.fonts && document.fonts.load) document.fonts.load("19px 'Noto Sans Syriac'", "\u0710").then(build); },
      begin: function () { tick ^= 1; return tick === 1; },
      clear: function () {
        if (R >= 0) ctx.clearRect(L, T, R - L, B - T);
        L = 1e9; T = 1e9; R = -1; B = -1;
      },
      put: function (x, y, sh, n, light) {
        var a = sh * 3.2; if (a < 0.08) return; if (a > 1) a = 1;
        var hsh = Math.sin(n * 12.9898 + 4.1) * 43758.5453; hsh -= Math.floor(hsh);
        var thr = 0.02 + 0.16 * hsh; if (sh < thr) return;
        var pg = light ? pages.k : pages.w; if (!pg) return;
        var px = ((x * dpr) - gw * 0.5) | 0, py = ((y * dpr) - gh * 0.5) | 0;
        if (px < 0 || py < 0 || px + gw > pg.width || py + gh > pg.height) return;
        ctx.globalAlpha = a * Math.min(1, (sh - thr) * 10);
        ctx.drawImage(pg, px, py, gw, gh, px, py, gw, gh);
        ctx.globalAlpha = 1;
        if (px < L) L = px; if (py < T) T = py;
        if (px + gw > R) R = px + gw; if (py + gh > B) B = py + gh;
      }
    };
  };
})();
(function () {
  var ss = window.sessionStorage, qs = new URLSearchParams(location.search);
  var isTar = /\/(index(_tar)?(\.html)?)?$/.test(location.pathname);
  try {
    if (isTar || qs.get("entropy") === "1") ss.setItem("greifiks-entropy", "1");
    if (qs.get("idle")) ss.setItem("greifiks-idle", qs.get("idle"));
  } catch (e) {}
  var on = false; try { on = ss.getItem("greifiks-entropy") === "1"; } catch (e) {}
  if (!on) return;

  var CLOCK = 60000, DUR = 39000, HOME = "./";
  try { var q = parseFloat(ss.getItem("greifiks-idle")); if (isFinite(q) && q > 0) CLOCK = Math.max(5, Math.min(3600, q)) * 1000; } catch (e) {}

  var root = document.documentElement;
  function on_(name) { return new RegExp("/" + name + "(\\.html)?$").test(location.pathname); }
  var pageSlug = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
  function track(ev) { if (window.greifiksTrack) window.greifiksTrack(ev + "/" + pageSlug, ev + ": " + pageSlug); }
  var L = { en: ["Stay", "Leave"], lt: ["Likis", "Maukt"], nb: ["Bli", "Gå"], pt: ["Fique", "Saia"] };
  function lbl(i) { return (L[root.lang] || L.en)[i]; }

  /* ---------- styles: blue is the only colour on the site, and it means "stay with this work" ---------- */
  var css = document.createElement("style");
  css.textContent = [
    "html{--fs-blue:#4d8dff;}html[data-theme=light]{--fs-blue:#1a56f0;}",
    ".fs-btn{color:var(--fs-blue)!important;display:inline-block;font-family:var(--mono,ui-monospace,monospace);font-size:.68rem;",
    "letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;background:none;border:0;padding:4px 0;margin:0;cursor:pointer;line-height:1;}",
    ".fs-btn:hover,.fs-btn:focus-visible{text-decoration:underline;text-underline-offset:4px;outline:none;}",
    ".fs-head{display:flex;align-items:baseline;flex-wrap:wrap;column-gap:22px;row-gap:4px;}",
    ".fs-head>h1,.fs-head>h2,.fs-head>h3{flex:0 1 auto;min-width:0;}",
    ".fs-row{display:flex;margin:0 0 10px;}",
    ".fs-row.fs-inline{display:inline-flex;margin:0;}.lb-controls .fs-btn{padding:6px 10px;border:1px solid var(--fs-blue);}",
    /* a work in native full screen OR iPhone full-viewport fallback */
    ".fs-target:fullscreen{background:var(--bg);overflow-y:auto;box-sizing:border-box;margin:0;max-width:none;width:100vw;height:100vh;padding:9vh max(24px,calc(50vw - 380px)) 14vh;}",
    ".fs-target:fullscreen::backdrop{background:var(--bg);}",
    ".fs-target.fs-pseudo{position:fixed!important;inset:0!important;z-index:2147483644!important;background:var(--bg)!important;overflow-y:auto!important;box-sizing:border-box!important;margin:0!important;max-width:none!important;width:100vw!important;height:100vh!important;height:100dvh!important;padding:9vh max(24px,calc(50vw - 380px)) 14vh!important;}",
    ".fs-pseudo-exit{position:fixed!important;top:14px!important;right:18px!important;z-index:2147483645!important;background:rgba(9,10,12,.78)!important;padding:6px 10px!important;border:1px solid var(--fs-blue)!important;}",
    /* the film fills the whole screen: no reading column */
    ".stage-wrap.fs-target:fullscreen{padding:0;overflow:hidden;background:#000;width:100vw;height:100vh;max-width:none;}",
    ".stage-wrap.fs-target:-webkit-full-screen{padding:0;overflow:hidden;background:#000;width:100vw;height:100vh;max-width:none;}",
    ".stage-wrap.fs-target.fs-pseudo{padding:0!important;overflow:hidden!important;background:#000!important;display:flex!important;flex-direction:column!important;border:0!important;}",
    ".stage-wrap.fs-target.fs-pseudo .stage{flex:1!important;min-height:0!important;aspect-ratio:auto!important;}",
    ".craft-strip.fs-target:fullscreen{display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:2vh 2vw;background:#000;padding:4vh 3vw;}",
    ".craft-strip.fs-target.fs-pseudo{display:flex!important;flex-wrap:wrap!important;align-content:center!important;justify-content:center!important;gap:2vh 2vw!important;background:#000!important;padding:4vh 3vw!important;}",
    ".craft-strip.fs-target:fullscreen figure,.craft-strip.fs-target.fs-pseudo figure{flex:0 1 30vw;margin:0;}",
    ".craft-strip.fs-target:fullscreen img,.craft-strip.fs-target.fs-pseudo img{width:100%;height:auto;max-height:42vh;object-fit:contain;}",
    ".lightbox:fullscreen,.lightbox.fs-pseudo{background:#000!important;padding:0!important;}",
    ".lightbox:fullscreen .lb-stage,.lightbox.fs-pseudo .lb-stage{padding:0;}",
    ".lightbox:fullscreen .lb-stage img,.lightbox.fs-pseudo .lb-stage img{max-width:100vw;max-height:100vh;width:auto;height:auto;}",
    ".lightbox:fullscreen .lb-bar,.lightbox:fullscreen .lb-foot,.lightbox.fs-pseudo .lb-bar,.lightbox.fs-pseudo .lb-foot{position:fixed;left:0;right:0;z-index:2;opacity:0;transition:opacity .4s;background:rgba(0,0,0,.55);padding:12px 20px;border:0;}",
    ".lightbox:fullscreen .lb-bar,.lightbox.fs-pseudo .lb-bar{top:0;}.lightbox:fullscreen .lb-foot,.lightbox.fs-pseudo .lb-foot{bottom:0;}",
    ".lightbox:fullscreen.ui-show .lb-bar,.lightbox:fullscreen.ui-show .lb-foot,.lightbox.fs-pseudo.ui-show .lb-bar,.lightbox.fs-pseudo.ui-show .lb-foot{opacity:1;}",
    /* the collapse layers */
    "#entropy-water{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483645;pointer-events:none;display:block;}",
    "#entropy-bin{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483646;pointer-events:none;display:block;}",
    "#entropy-block{position:fixed;inset:0;z-index:2147483647;pointer-events:all;background:transparent;cursor:default;}",
    "#entropy-block.over-stay{cursor:pointer;}"
  ].join("");
  (document.head || root).appendChild(css);

  /* ---------- full screen (native + seamless iPhone Safari fallback) ---------- */
  var pseudoTarget = null, pseudoExitBtn = null, prevBodyOverflow = "";
  function nativeFsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function fsEl() { return nativeFsEl() || pseudoTarget; }
  function anyVideoFs() {
    var v = document.querySelectorAll("video");
    for (var i = 0; i < v.length; i++) if (v[i].webkitDisplayingFullscreen) return true;
    return false;
  }
  function locked() { return !!fsEl() || anyVideoFs(); }

  function enterPseudoFs(el) {
    if (pseudoTarget === el) return;
    exitPseudoFs();
    pseudoTarget = el;
    prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.classList.add("fs-pseudo");
    var hasInnerBtn = fsButtons.some(function (b) { return b.__target === el && el.contains(b); });
    if (!hasInnerBtn) {
      pseudoExitBtn = document.createElement("button");
      pseudoExitBtn.type = "button";
      pseudoExitBtn.className = "fs-btn fs-pseudo-exit";
      pseudoExitBtn.textContent = lbl(1);
      pseudoExitBtn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); exitPseudoFs(); });
      el.appendChild(pseudoExitBtn);
    }
    onFs();
  }
  function exitPseudoFs() {
    if (!pseudoTarget) return;
    if (pseudoExitBtn && pseudoExitBtn.parentNode) pseudoExitBtn.parentNode.removeChild(pseudoExitBtn);
    pseudoExitBtn = null;
    pseudoTarget.classList.remove("fs-pseudo");
    pseudoTarget = null;
    document.body.style.overflow = prevBodyOverflow;
    onFs();
  }
  function enterFs(el) {
    var r = el.requestFullscreen || el.webkitRequestFullscreen;
    if (r) {
      try {
        var p = r.call(el);
        if (p && p.catch) p.catch(function () { enterPseudoFs(el); });
        return;
      } catch (e) {}
    }
    enterPseudoFs(el);
  }
  function exitFs() {
    if (pseudoTarget) { exitPseudoFs(); return; }
    var x = document.exitFullscreen || document.webkitExitFullscreen;
    if (x && nativeFsEl()) { try { var p = x.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  }
  window.greifiksExitFs = exitFs;
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && pseudoTarget && !running) { e.preventDefault(); exitPseudoFs(); }
  });

  /* zero state: any film or sound that was not held by a blue word dies with the page, it must not play on in the background */
  var dead = false;
  function killMedia() {
    dead = true;
    [].forEach.call(document.querySelectorAll("video,audio"), function (m) {
      try { m.pause(); m.muted = true; m.removeAttribute("src"); m.srcObject = null; m.load(); } catch (x) {}
    });
    try { if (window.greifiksStopMedia) window.greifiksStopMedia(); } catch (x) {}
  }
  window.addEventListener("pagehide", function () { if (dead) killMedia(); });
  window.addEventListener("pageshow", function (ev) { if (dead && ev.persisted) location.replace(HOME); });

  var fsButtons = [];
  /* the blue word for one work. o.before: runs first. o.click: custom action instead of full screen */
  function makeBtn(target, o) {
    o = o || {};
    var b = document.createElement("button");
    b.type = "button"; b.className = "fs-btn"; b.__target = target;
    target.classList.add("fs-target");
    b.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (fsEl() !== target) track("stay");
      if (o.click) { o.click(); return; }
      if (fsEl() === target) { exitFs(); return; }
      if (o.before) o.before();
      enterFs(target);
    });
    fsButtons.push(b);
    return b;
  }
  function besideTitle(h, target, o) {
    if (!h || !target) return null;
    var w = document.createElement("div"); w.className = "fs-head";
    h.parentNode.insertBefore(w, h); w.appendChild(h);
    var b = makeBtn(target, o); w.appendChild(b);
    return b;
  }
  function aboveGroup(g, o) {
    if (!g) return null;
    var row = document.createElement("div"); row.className = "fs-row";
    var b = makeBtn(g, o); row.appendChild(b); g.parentNode.insertBefore(row, g);
    return b;
  }
  function syncFsLabels() {
    fsButtons.forEach(function (b) { b.textContent = lbl(fsEl() === b.__target ? 1 : 0); });
    if (pseudoExitBtn) pseudoExitBtn.textContent = lbl(1);
  }

  /* one word per actual work or act of attention; nothing for pure navigation hubs */
  function wire() {
    var main = document.querySelector("main"), q = function (s) { return document.querySelector(s); };
    if (on_("dossier")) {                                // Bio: the CV as a whole, and the five craft images as one set
      besideTitle(q("main h1"), main);
      aboveGroup(q(".craft-strip"));
    }
    if (on_("writing")) {                                // Ink: each piece of writing
      [].forEach.call(document.querySelectorAll("article.piece"), function (a) { besideTitle(a.querySelector("h2"), a); });
    }
    if (on_("mechanics")) {                              // Form: each designed plate (the reference list is left out)
      ["#frame", "#wall-physics", "#classics"].forEach(function (id) { var s = q(id); if (s) besideTitle(s.querySelector("h2"), s); });
    }
    if (on_("link")) {                                   // Back: holding the desk to write a direct letter
      besideTitle(q("main h1"), main);
    }
    var lb = document.getElementById("lightbox");
    if (on_("plates") && lb) {                           // Photography: the series, opened in the viewer from plate I
      besideTitle(q("main h1"), lb, { before: function () { var t = q("#plate-grid .plate-trigger"); if (t && !lb.classList.contains("open")) t.click(); } });
      var ctr = lb.querySelector(".lb-controls");
      if (ctr) { var row = document.createElement("div"); row.className = "fs-row fs-inline"; row.appendChild(makeBtn(lb)); ctr.insertBefore(row, ctr.lastElementChild); }
      var hideT;
      function showLbUi() {
        lb.classList.add("ui-show"); clearTimeout(hideT);
        hideT = setTimeout(function () { lb.classList.remove("ui-show"); }, 1800);
      }
      lb.addEventListener("mousemove", showLbUi);
      lb.addEventListener("touchstart", showLbUi, { passive: true });
      new MutationObserver(function () { if (!lb.classList.contains("open") && fsEl() === lb) exitFs(); })
        .observe(lb, { attributes: true, attributeFilter: ["class"] });
    }
    var stage = document.getElementById("stage-wrap"), pfs = document.getElementById("btn-fs");
    if (on_("vestiges") && stage && pfs) {               // Film: native fullscreen when available, clean viewport lock on iPhone
      besideTitle(q("main h1"), stage, {
        click: function () {
          if (fsEl() === stage) { exitFs(); return; }
          if (stage.requestFullscreen || stage.webkitRequestFullscreen) { pfs.click(); return; }
          enterPseudoFs(stage);
        }
      });
    }

    /* inside this path, Index links lead back to the tar front page */
    [].forEach.call(document.querySelectorAll('a[href="index.html"], a[href="/"], a[href="./"]'), function (a) {
      a.setAttribute("href", HOME);
    });
    syncFsLabels();
    new MutationObserver(syncFsLabels).observe(root, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire); else wire();

  /* ---------- the clock: input does not stop it, only Stay (full screen) does ---------- */
  var start0 = performance.now(), running = false;
  function onFs() { if (!running) start0 = performance.now(); syncFsLabels(); try { document.dispatchEvent(new Event("greifiks-fs-change")); } catch (e) {} }
  document.addEventListener("fullscreenchange", onFs);
  document.addEventListener("webkitfullscreenchange", onFs);
  setInterval(function () {
    if (running) return;
    if (locked()) { start0 = performance.now(); return; }
    if (performance.now() - start0 >= CLOCK) start();
  }, 250);
  window.greifiksClock = function () { return running ? -1 : Math.max(0, CLOCK - (performance.now() - start0)); };

  /* ---------- the collapse (dark peat-amber reflective liquid with Neumann wall rebound) ---------- */
  var items = [], S = null;
  var isLE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
  function packRGBA(r, g, b, a) {
    return isLE ? (((a << 24) | (b << 16) | (g << 8) | r) >>> 0) : (((r << 24) | (g << 16) | (b << 8) | a) >>> 0);
  }
  /* Same studio raking key light + half-vector as index.html */
  var Lx = -0.40, Ly = -0.60, Lz = 0.69, lLen = Math.sqrt(Lx * Lx + Ly * Ly + Lz * Lz);
  var Hx = Lx / lLen, Hy = Ly / lLen, Hz = Lz / lLen + 1, hLen = Math.sqrt(Hx * Hx + Hy * Hy + Hz * Hz);
  Hx /= hLen; Hy /= hLen; Hz /= hLen;
  var invOneMinusHz = 1 / (1 - Hz);

  function liveStay(x, y) {
    if (!S) return null;
    var t = performance.now() - S.t0;
    for (var i = 0; i < fsButtons.length; i++) {
      var b = fsButtons[i], r = b.getBoundingClientRect();
      if (r.width < 1 || x < r.left - 8 || x > r.right + 8 || y < r.top - 8 || y > r.bottom + 8) continue;
      var it = null;
      for (var k = 0; k < items.length; k++) if (items[k].el === b || items[k].el.contains(b)) { it = items[k]; break; }
      if (!it) continue;
      if ((t - it.delay) / it.len < 0.62) return b;
    }
    return null;
  }
  function guard(e) {
    if (!running) return;
    if ((e.type === "click" || e.type === "touchend") && S && e.isTrusted) {
      var pt = e.changedTouches ? e.changedTouches[0] : e;
      var b = pt ? liveStay(pt.clientX, pt.clientY) : null;
      if (b) { e.preventDefault(); e.stopPropagation(); rescue(); b.click(); return; }
    }
    e.preventDefault(); e.stopPropagation();
  }
  ["keydown", "wheel", "touchmove", "touchend", "click", "mousedown", "contextmenu"].forEach(function (ev) {
    window.addEventListener(ev, guard, { capture: true, passive: false });
  });

  function pokePool(pool, gx, gy, amt, radPx) {
    var W = pool.W, H = pool.H, cur = pool.cur, prev = pool.prev;
    var rad = Math.max(4.5, radPx / pool.C);
    var r0 = Math.ceil(rad), ix0 = Math.round(gx), iy0 = Math.round(gy);
    for (var j = -r0; j <= r0; j++) {
      var Y = iy0 + j; if (Y < 1 || Y >= H - 1) continue;
      var dy = Y - gy;
      for (var i = -r0; i <= r0; i++) {
        var X = ix0 + i; if (X < 1 || X >= W - 1) continue;
        var dx = X - gx, d = Math.sqrt(dx * dx + dy * dy); if (d >= rad) continue;
        var w = 0.5 * (1 + Math.cos(Math.PI * d / rad)), dv = amt * w * w;
        var idx = Y * W + X;
        cur[idx] -= dv;
        prev[idx] -= dv * 0.78;
      }
    }
  }

  function initPool(vw, vh) {
    var targetCells = 48000;
    var C = Math.max(6, Math.round(Math.sqrt((vw * vh) / targetCells)));
    var W = Math.max(64, Math.ceil(vw / C) + 2);
    var H = Math.max(48, Math.ceil(vh / C) + 2);
    /* Grid-invariant physics matching index.html identically (V_PX = 3.46 CSS px/step) */
    var vCell = 3.46 / C;
    var waveC2 = Math.min(1.60, (vCell * vCell) / 0.3);
    var waveVisc = Math.max(0.014, waveC2 * 0.014);
    var slopeGain = 3.2 * (5 / C);
    var cv = document.createElement("canvas");
    cv.id = "entropy-water";
    cv.width = W; cv.height = H;
    var ctx = cv.getContext("2d");
    var img = ctx.createImageData(W, H);
    var u32 = new Uint32Array(img.data.buffer);
    var cur = new Float32Array(W * H), prev = new Float32Array(W * H), nxt = new Float32Array(W * H), ren = new Float32Array(W * H);
    var radMap = new Float32Array(W * H);
    var cx = W * 0.5, cy = H * 0.5;
    for (var y = 0; y < H; y++) {
      var dy = y - cy;
      for (var x = 0; x < W; x++) {
        var dx = x - cx;
        radMap[y * W + x] = Math.sqrt(dx * dx + dy * dy);
      }
    }
    var bv = document.createElement("canvas"); bv.id = "entropy-bin";
    var bin = window.greifiksBin(bv); bin.size(vw, vh, Math.min(window.devicePixelRatio || 1, 2));
    var pool = {
      cv: cv, ctx: ctx, img: img, u32: u32, bv: bv, bin: bin, shd: new Float32Array(W * H),
      W: W, H: H, C: C, cx: cx, cy: cy, Rmax: Math.hypot(cx, cy) + 8,
      c2: waveC2, visc: waveVisc, slopeGain: slopeGain,
      cur: cur, prev: prev, nxt: nxt, ren: ren, radMap: radMap,
      stepAcc: 0, nextPulse: 0, splashes: 0,
      pulses: [0.09, 0.21, 0.34, 0.47, 0.61]
    };
    /* Identical opening center plunge as index.html (28px plunge + 52px meniscus rim) */
    pokePool(pool, cx, cy, 1.45, 28);
    pokePool(pool, cx, cy, -0.28, 52);
    return pool;
  }

  function stepPool(pool, damp, rest) {
    var W = pool.W, H = pool.H, cur = pool.cur, prev = pool.prev, nxt = pool.nxt;
    var c2 = pool.c2, visc = pool.visc;
    for (var y = 1; y < H - 1; y++) {
      var row = y * W;
      for (var x = 1, i = row + 1; x < W - 1; x++, i++) {
        var lapC = 0.2 * (cur[i - 1] + cur[i + 1] + cur[i - W] + cur[i + W])
                 + 0.05 * (cur[i - W - 1] + cur[i - W + 1] + cur[i + W - 1] + cur[i + W + 1])
                 - cur[i];
        var lapP = 0.2 * (prev[i - 1] + prev[i + 1] + prev[i - W] + prev[i + W])
                 + 0.05 * (prev[i - W - 1] + prev[i - W + 1] + prev[i + W - 1] + prev[i + W + 1])
                 - prev[i];
        nxt[i] = (cur[i] + (cur[i] - prev[i]) * damp + c2 * lapC + visc * (lapC - lapP)) * rest;
      }
    }
    /* Neumann basin-wall reflection: waves bounce off screen edges realistically back toward center */
    var wEnd = W - 1, lastRow = (H - 1) * W, prevRow = (H - 2) * W;
    for (var bx = 1; bx < wEnd; bx++) {
      nxt[bx] = nxt[W + bx] * 0.994;
      nxt[lastRow + bx] = nxt[prevRow + bx] * 0.994;
    }
    for (var by = 0; by < H; by++) {
      var br = by * W;
      nxt[br] = nxt[br + 1] * 0.994;
      nxt[br + wEnd] = nxt[br + wEnd - 1] * 0.994;
    }
    pool.prev = cur; pool.cur = nxt; pool.nxt = prev;
  }

  function shadePool(pool, ep, light) {
    var W = pool.W, H = pool.H, ren = pool.ren, u32 = pool.u32, radMap = pool.radMap, sg = pool.slopeGain;
    var fp = ep <= 0.14 ? 0 : (ep >= 0.86 ? 1 : (ep - 0.14) / 0.72);
    var poolR = fp * fp * (3 - 2 * fp) * (pool.Rmax + 26);
    var fullFlood = ep >= 0.88;
    var invSoft = 1 / Math.max(14, 180 / pool.C);
    var flatDark = packRGBA(0, 0, 0, 255), flatLight = packRGBA(255, 255, 255, 255);
    var shd = pool.shd; shd.fill(0);

    for (var y = 0; y < H; y++) {
      var yu0 = y > 0 ? y - 1 : 0, yd0 = y < H - 1 ? y + 1 : H - 1;
      var row = y * W, rowU = yu0 * W, rowD = yd0 * W;
      for (var x = 0; x < W; x++) {
        var xl0 = x > 0 ? x - 1 : 0, xr0 = x < W - 1 ? x + 1 : W - 1;
        var i = row + x;
        var h = ren[i];
        var gx = 0.5 * (ren[row + xr0] - ren[row + xl0])
               + 0.25 * (ren[rowU + xr0] - ren[rowU + xl0] + ren[rowD + xr0] - ren[rowD + xl0]);
        var gy = 0.5 * (ren[rowD + x] - ren[rowU + x])
               + 0.25 * (ren[rowD + xl0] - ren[rowU + xl0] + ren[rowD + xr0] - ren[rowU + xr0]);

        var fa;
        if (fullFlood) {
          fa = 1;
        } else if (fp <= 0) {
          fa = 0;
        } else {
          /* Organic wave-perturbed tide edge (zero rigid geometric black circle) */
          var edge = (radMap[i] - h * (450 / pool.C)) - poolR;
          var s0 = 0.5 - edge * invSoft;
          fa = s0 <= 0 ? 0 : (s0 >= 1 ? 1 : s0 * s0 * (3 - 2 * s0));
        }

        if (gx > -0.0012 && gx < 0.0012 && gy > -0.0012 && gy < 0.0012) {
          if (fa <= 0.003) { u32[i] = 0; continue; }
          if (fa >= 0.997) { u32[i] = light ? flatLight : flatDark; continue; }
          var a0 = (fa * 255) | 0;
          u32[i] = light ? packRGBA(255, 255, 255, a0) : packRGBA(0, 0, 0, a0);
          continue;
        }

        var sx = -gx * sg, sy = -gy * sg;
        var invL = 1 / Math.sqrt(1 + sx * sx + sy * sy);
        var nx = sx * invL, ny = sy * invL, nz = invL;
        var ndh = nx * Hx + ny * Hy + nz * Hz;
        var rim = 1 - nz, rimP = rim * 0.36 + Math.sqrt(rim) * 0.64;

        {
          var sd = ndh < Hz ? (Hz - ndh) * invOneMinusHz : 0;
          var suL = ndh > Hz ? (ndh - Hz) * invOneMinusHz : 0;
          var sdP = sd > 0 ? sd * (0.90 * Math.sqrt(sd) + 0.10 * sd) : 0;
          var rawL = sdP * 340 + rimP * 145;
          var sh = (225 * rawL / (150 + rawL) - suL * suL * 24 - h * 5) / 255;
          if (sh < 0) sh = 0; else if (sh > 0.88) sh = 0.88;
          var rl = Math.max(0, Math.min(255, ((1 - sh * 0.80) * 255) | 0)); /* neutral grey water (17.12.2026), no warm tint */
          var gl = rl, bl = rl;
          /* binary shadows: the white flood stays as pixels, the shade goes to the digit layer */
          shd[i] = sh;
          u32[i] = fa <= 0.003 ? 0 : (light ? packRGBA(255, 255, 255, (fa * 255) | 0) : packRGBA(0, 0, 0, (fa * 255) | 0));
        }
      }
    }
    pool.ctx.putImageData(pool.img, 0, 0);
    if (pool.bin.begin()) { pool.bin.clear();
    {
      var sxp = innerWidth / W, syp = innerHeight / H;
      var step = Math.max(1, Math.round(pool.bin.cellPx / Math.min(sxp, syp)));
      var cols = Math.ceil((W - 2) / step), rowN = 0;
      for (var by = 1; by < H - 1; by += step, rowN++)
        for (var bx = 1, colN = 0; bx < W - 1; bx += step, colN++) {
          var v = shd[by * W + bx];
          if (v > 0.03) pool.bin.put((bx + 0.5) * sxp, (by + 0.5) * syp, v, rowN * cols + (cols - 1 - colN), light);
        }
    } }
  }

  function start() {
    running = true;
    var blk = document.createElement("div"); blk.id = "entropy-block";
    var pool = null;
    if (!isTar) {
      pool = initPool(innerWidth, innerHeight);
      document.body.appendChild(pool.cv);
      document.body.appendChild(pool.bv);
    }
    document.body.appendChild(blk);
    blk.addEventListener("mousemove", function (e) { blk.classList.toggle("over-stay", !!liveStay(e.clientX, e.clientY)); });

    S = { t0: performance.now(), pool: pool, blk: blk, raf: 0, end: 0, last: performance.now() };
    window.greifiksEntropy = { t0: S.t0, dur: DUR };
    try { window.dispatchEvent(new CustomEvent("greifiks-entropy", { detail: { dur: DUR } })); } catch (e) {}

    if (!isTar) {
      collect(pool);
      S.raf = requestAnimationFrame(frame);
    }

    S.end = setTimeout(function () {
      if (!isTar) { track("collapse"); killMedia(); setTimeout(function () { location.replace(HOME); }, 80); return; }
      try { window.dispatchEvent(new CustomEvent("greifiks-entropy-done")); } catch (e) {}
      window.greifiksEntropy = null;
      if (S.blk) S.blk.remove();
      S = null; running = false; start0 = performance.now();
    }, DUR);
  }

  function rescue() {
    if (!S) return;
    track("rescue");
    clearTimeout(S.end); cancelAnimationFrame(S.raf);
    if (S.pool && S.pool.cv) S.pool.cv.remove();
    if (S.pool && S.pool.bv) S.pool.bv.remove();
    if (S.blk) S.blk.remove();
    items.forEach(function (it) {
      var st = it.el.style;
      st.opacity = it.o.opacity; st.transform = it.o.transform; st.display = it.o.display;
    });
    items = []; S = null;
    window.greifiksEntropy = null;
    running = false; start0 = performance.now();
  }

  function collect(pool) {
    var vh = innerHeight, picked = [];
    var all = document.body.querySelectorAll("h1,h2,h3,h4,p,li,a,button,span,img,video,figure,canvas,svg,blockquote,code,td,th,label,input,textarea,figcaption,hr");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.id === "entropy-water" || el.id === "entropy-bin" || el.id === "entropy-block") continue;
      var r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 1 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > innerWidth) continue;
      var dup = false;
      for (var k = 0; k < picked.length; k++) if (picked[k].contains(el)) { dup = true; break; }
      if (!dup) picked.push(el);
    }
    var cx = innerWidth / 2, cy = vh / 2;
    items = picked.map(function (el, idx) {
      var st = el.style, cs = getComputedStyle(el);
      var it = { el: el, o: { opacity: st.opacity, transform: st.transform, display: st.display } };
      if (cs.display === "inline") st.display = "inline-block";
      var r = el.getBoundingClientRect();
      var dx = (Math.max(r.left, Math.min(cx, r.right)) - cx) / cx, dy = (Math.max(r.top, Math.min(cy, r.bottom)) - cy) / cy;
      var d = Math.min(1, Math.sqrt(dx * dx + dy * dy) / 1.18);
      it.len = DUR * (0.20 + Math.random() * 0.06);
      it.delay = DUR * 0.12 + d * DUR * 0.62 + Math.random() * DUR * 0.02;
      if (it.delay + it.len > DUR * 0.92) it.delay = DUR * 0.92 - it.len;
      it.gx = (r.left + r.right) * 0.5 / pool.C;
      it.gy = (r.top + r.bottom) * 0.5 / pool.C;
      it.seed = idx * 1.37;
      it.splashed = false;
      return it;
    });
  }

  var STEP = 1000 / 60;
  function frame(now) {
    if (!S || !S.pool) return;
    var pool = S.pool;
    var t = now - S.t0, ep = Math.min(1, t / DUR);
    var dt = Math.min(34, Math.max(0, now - S.last));
    if (dt > 15.0 && dt < 18.4) dt = STEP;
    S.last = now;

    /* Identical central peat-water pulse cadence as index.html */
    while (pool.nextPulse < pool.pulses.length && ep >= pool.pulses[pool.nextPulse]) {
      var amp = 0.88 - pool.nextPulse * 0.06;
      pokePool(pool, pool.cx, pool.cy, amp, 32);
      pool.nextPulse++;
    }

    /* Smooth liquid submersion of page elements (mirror of index.html emergence; zero B&W pixelation) */
    var sec = t * 0.001;
    for (var i = 0; i < items.length; i++) {
      var it = items[i], p = (t - it.delay) / it.len;
      if (p <= 0) continue;
      if (p > 1) p = 1;
      if (!it.splashed && p >= 0.22) {
        it.splashed = true;
        if (pool.splashes < 14) {
          pool.splashes++;
          pokePool(pool, it.gx, it.gy, 0.52, 26);
        }
      }
      var sink = p * p * 20;
      var sway = Math.sin(sec * 2.1 + it.seed) * p * 3.2;
      it.el.style.transform = "translate3d(" + sway.toFixed(1) + "px," + sink.toFixed(1) + "px,0)";
      it.el.style.opacity = Math.max(0, 1 - p * p * 1.05).toFixed(3);
    }

    /* Fixed-timestep wave simulation with exact same damping & tail parameters as index.html */
    var tail = ep > 0.78 ? (ep - 0.78) / 0.22 : 0;
    var damp = 0.9962 - tail * tail * 0.095;
    var rest = 0.9997 - tail * tail * 0.085;
    pool.stepAcc = Math.min(pool.stepAcc + dt, STEP * 2.2);
    var steps = 0;
    while (pool.stepAcc >= STEP && steps < 2) {
      stepPool(pool, damp, rest);
      pool.stepAcc -= STEP;
      steps++;
    }
    var alpha = Math.min(1, pool.stepAcc / STEP), invA = 1 - alpha;
    var cur = pool.cur, prev = pool.prev, ren = pool.ren;
    for (var k = 0; k < cur.length; k++) ren[k] = prev[k] * invA + cur[k] * alpha;

    var light = root.getAttribute("data-theme") === "light";
    shadePool(pool, ep, light);

    S.raf = requestAnimationFrame(frame);
  }
})();
