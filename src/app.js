(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("testcard-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["ca", "#cards"], ["pa", "#patterns"], ["tu", "#tunes"], ["si", "#signoffs"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the set: one dial, three channels (bars, our own card, a closed slate), snow in between */
  var tv = $("tv");
  if (tv) {
    var cv = $("tv-cv"), g = cv.getContext("2d"), W = 640, H = 480, txt = $("tv-txt"), tune = $("tv-tune"), nm = $("tv-name"), bwB = $("tv-bw"), pow = $("tv-pow"), why = $("tv-why");
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches, on = true, bw = false, part = -1, raf = 0, sw = 0, swT = 0, STOPS = [15, 50, 85];
    var FACE = '"Michroma","Eurostile",sans-serif';
    var PARTS = [
      ["Circle", "If it looks like an egg, the set is stretching the picture.", function (x) { x.arc(320, 240, 196, 0, 7); }],
      ["Grid", "Straight lines and square boxes. Any bend is the set, not the card.", function (x) { x.rect(24, 24, 592, 432); }],
      ["Edge blocks", "They sit right at the border. If they are missing, the set is cropping the picture.", function (x) { x.rect(3, 3, 634, 474); }],
      ["Wings", "Six color blocks: yellow, cyan, green, magenta, red and blue.", function (x) { x.rect(150, 132, 340, 194); }],
      ["Moons", "Seven steps from black to white. You should be able to count all seven.", function (x) { x.rect(182, 338, 276, 44); }],
      ["Gratings", "Stripes that get finer. Where they blur to gray, the set has run out of detail.", function (x) { x.rect(38, 118, 66, 244); x.rect(536, 118, 66, 244); }],
      ["Corners", "Targets for focus. They should be as sharp as the middle.", function (x) { [[72, 72], [568, 72], [72, 408], [568, 408]].forEach(function (p) { x.moveTo(p[0] + 34, p[1]); x.arc(p[0], p[1], 34, 0, 7); }); }],
      ["Name", "How you knew whose picture you had caught.", function (x) { x.rect(214, 84, 212, 40); }]
    ];
    function col(r, gr, b) { if (bw) r = gr = b = Math.round(.299 * r + .587 * gr + .114 * b); return "rgb(" + r + "," + gr + "," + b + ")"; }
    var YL = [214, 208, 44], CY = [44, 195, 201], GN = [48, 181, 64], MG = [192, 47, 182], RD = [201, 49, 44], BL = [47, 64, 196];
    function C(a) { return col(a[0], a[1], a[2]); }
    function sheet() { var k = document.createElement("canvas"); k.width = W; k.height = H; return k; }
    function text(x, s, px, y, size, fill, max) { x.font = "400 " + size + "px " + FACE; while (max && size > 9 && x.measureText(s).width > max) { size--; x.font = "400 " + size + "px " + FACE; } x.fillStyle = fill; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, px, y); }
    function wing(x, pts, cols, m) {
      x.save(); if (m) { x.translate(640, 0); x.scale(-1, 1); }
      x.beginPath(); x.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 6) x.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5]); x.closePath();
      x.save(); x.clip(); cols.forEach(function (c, i) { x.fillStyle = C(c[0]); x.fillRect(c[1], 100, c[2], 260); }); x.restore();
      x.lineWidth = 4; x.strokeStyle = col(236, 239, 241); x.stroke(); x.restore();
    }
    var chan = [];
    function paint() {
      /* bars */
      var k = sheet(), x = k.getContext("2d");
      [[196, 199, 201], YL, CY, GN, MG, RD, BL].forEach(function (c, i) { x.fillStyle = C(c); x.fillRect(Math.floor(i * W / 7), 0, Math.ceil(W / 7) + 1, 360); });
      x.fillStyle = col(12, 14, 18); x.fillRect(0, 360, W, 120); for (var i = 0; i < 9; i++) { var v = Math.round(12 + i * 30); x.fillStyle = col(v, v, v); x.fillRect(80 + i * 53.4, 384, 54, 72); }
      chan[0] = k;
      /* our card: a moth on the late shift */
      k = sheet(); x = k.getContext("2d"); x.fillStyle = col(112, 118, 124); x.fillRect(0, 0, W, H);
      x.strokeStyle = col(226, 230, 232); x.lineWidth = 2; for (i = 0; i <= 14; i++) { x.beginPath(); x.moveTo(24 + i * 42.286, 24); x.lineTo(24 + i * 42.286, 456); x.stroke(); } for (i = 0; i <= 10; i++) { x.beginPath(); x.moveTo(24, 24 + i * 43.2); x.lineTo(616, 24 + i * 43.2); x.stroke(); }
      for (i = 0; i < 20; i++) { x.fillStyle = i % 2 ? col(10, 12, 16) : col(238, 241, 243); x.fillRect(i * 32, 0, 32, 20); x.fillRect(i * 32, 460, 32, 20); } for (i = 0; i < 15; i++) { x.fillStyle = i % 2 ? col(10, 12, 16) : col(238, 241, 243); x.fillRect(0, i * 32, 20, 32); x.fillRect(620, i * 32, 20, 32); }
      [[72, 72], [568, 72], [72, 408], [568, 408]].forEach(function (p) { for (var r = 32; r > 0; r -= 6) { x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fillStyle = (r / 6 | 0) % 2 ? col(238, 241, 243) : col(10, 12, 16); x.fill(); } });
      [38, 536].forEach(function (ox) { x.fillStyle = col(238, 241, 243); x.fillRect(ox, 118, 66, 244); x.fillStyle = col(10, 12, 16); [11, 6, 4, 3, 2].forEach(function (w, r) { for (var q = 0; q < 66 - w / 2; q += w * 2) x.fillRect(ox + q, 122 + r * 48, Math.min(w, 66 - q), 44); }); });
      x.beginPath(); x.arc(320, 240, 196, 0, 7); x.fillStyle = col(15, 22, 44); x.fill(); x.lineWidth = 6; x.strokeStyle = col(238, 241, 243); x.stroke();
      [[214, 160], [438, 150], [250, 300], [404, 306], [480, 236], [160, 246], [356, 142]].forEach(function (p, q) { x.fillStyle = col(226, 230, 240); x.fillRect(p[0], p[1], q % 2 ? 2 : 3, q % 2 ? 2 : 3); });
      wing(x, [316, 214, 280, 150, 200, 130, 168, 158, 160, 190, 190, 240, 316, 246], [[YL, 150, 72], [CY, 222, 48], [GN, 270, 60]]);
      wing(x, [316, 214, 280, 150, 200, 130, 168, 158, 160, 190, 190, 240, 316, 246], [[BL, 150, 72], [RD, 222, 48], [MG, 270, 60]], true);
      wing(x, [316, 238, 250, 236, 214, 262, 226, 296, 250, 322, 300, 306, 316, 262], [[MG, 200, 50], [YL, 250, 70]]);
      wing(x, [316, 238, 250, 236, 214, 262, 226, 296, 250, 322, 300, 306, 316, 262], [[GN, 200, 50], [CY, 250, 70]], true);
      [[214, 178], [426, 178]].forEach(function (p) { x.beginPath(); x.arc(p[0], p[1], 14, 0, 7); x.fillStyle = col(238, 241, 243); x.fill(); x.beginPath(); x.arc(p[0], p[1], 7, 0, 7); x.fillStyle = col(10, 12, 16); x.fill(); });
      x.fillStyle = col(238, 241, 243); x.beginPath(); x.ellipse(320, 246, 11, 50, 0, 0, 7); x.fill(); x.fillStyle = col(10, 12, 16); for (i = 0; i < 5; i++) x.fillRect(311, 240 + i * 11, 18, 3);
      x.fillStyle = col(238, 241, 243); x.beginPath(); x.arc(320, 194, 12, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = col(238, 241, 243); x.beginPath(); x.moveTo(315, 184); x.quadraticCurveTo(302, 156, 282, 148); x.moveTo(325, 184); x.quadraticCurveTo(338, 156, 358, 148); x.stroke();
      for (i = 0; i < 7; i++) { v = Math.round(i * 255 / 6); x.beginPath(); x.arc(200 + i * 40, 360, 16, 0, 7); x.fillStyle = col(v, v, v); x.fill(); x.lineWidth = 1.5; x.strokeStyle = col(150, 158, 170); x.stroke(); }
      x.fillStyle = col(10, 12, 16); x.fillRect(214, 84, 212, 40); text(x, (nm.value.trim() || "NO NAME").toUpperCase(), 320, 105, 24, col(238, 241, 243), 196);
      var d = new Date(), hh = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); x.fillStyle = col(10, 12, 16); x.fillRect(268, 390, 104, 28); text(x, hh, 320, 405, 17, col(238, 241, 243));
      chan[1] = k;
      /* closed */
      k = sheet(); x = k.getContext("2d"); x.fillStyle = col(20, 30, 62); x.fillRect(0, 0, W, H); x.beginPath(); x.arc(320, 170, 74, 0, 7); x.fillStyle = col(236, 230, 196); x.fill(); x.beginPath(); x.arc(352, 152, 66, 0, 7); x.fillStyle = col(20, 30, 62); x.fill();
      text(x, "CLOSED", 320, 312, 46, col(238, 241, 243)); text(x, "Programs resume at 6:00 AM", 320, 366, 19, col(180, 190, 214));
      chan[2] = k;
    }
    var snow = document.createElement("canvas"); snow.width = 200; snow.height = 150; var sx = snow.getContext("2d"), sd = sx.createImageData(200, 150);
    function fuzz() { var p = sd.data; for (var i = 0; i < p.length; i += 4) { var v = Math.random() * 235 | 0; p[i] = p[i + 1] = p[i + 2] = v; p[i + 3] = 255; } sx.putImageData(sd, 0, 0); }
    function where() { var v = +tune.value, b = 0; STOPS.forEach(function (s, i) { if (Math.abs(s - v) < Math.abs(STOPS[b] - v)) b = i; }); return {ch: b, off: Math.min(1, Math.max(0, (Math.abs(STOPS[b] - v) - 1) / 12))}; }
    function frame(t) {
      raf = 0; var w = where(), a = w.off;
      g.globalAlpha = 1; g.fillStyle = "#05070a"; g.fillRect(0, 0, W, H);
      var pr = sw ? Math.min(1, (t - swT) / (sw < 0 ? 420 : 650)) : 1;
      if (on || sw < 0) {
        g.save();
        if (sw < 0) { var sy = Math.max(.006, 1 - pr * 1.7), sxx = pr < .58 ? 1 : Math.max(.004, 1 - (pr - .58) / .42); g.translate(320, 240); g.scale(sxx, sy); g.translate(-320, -240); }
        if (a < 1) {
          var roll = a > .45 && !calm ? (t * .12 * (a - .4)) % H : 0;
          if (a > .02) for (var y = 0; y < H; y += 12) { var dx = Math.sin(y * .05 + t * .006) * a * 26 + (Math.random() - .5) * a * 14; var yy = (y + roll) % H; g.drawImage(chan[w.ch], 0, y, W, 12, dx, yy, W, 12); if (yy > H - 12) g.drawImage(chan[w.ch], 0, y, W, 12, dx, yy - H, W, 12); }
          else g.drawImage(chan[w.ch], 0, 0);
          if (a > .02) { g.globalAlpha = a * .35; g.drawImage(chan[w.ch], 18 * a + 6, 0); }
        }
        if (a > .02) { fuzz(); g.globalAlpha = Math.min(1, a * 1.1); g.drawImage(snow, 0, 0, W, H); }
        g.globalAlpha = 1;
        if (part > -1 && w.ch === 1 && a < .02) { g.save(); g.beginPath(); g.rect(0, 0, W, H); PARTS[part][2](g); g.fillStyle = "rgba(4,6,10,.66)"; g.fill("evenodd"); g.restore(); g.beginPath(); PARTS[part][2](g); g.lineWidth = 4; g.strokeStyle = "#fff"; g.stroke(); }
        if (sw < 0) { g.fillStyle = "rgba(255,255,255," + Math.min(.95, pr * 1.6) + ")"; g.fillRect(0, 0, W, H); }
        g.restore();
        if (sw > 0) { g.fillStyle = "rgba(5,7,10," + (1 - pr) + ")"; g.fillRect(0, 0, W, H); }
      }
      if (sw && pr >= 1) { sw = 0; frame(t); return; }
      if (sw || (on && a > .02 && !calm)) go();
    }
    function go() { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }
    function say() {
      var w = where(), ok = on && w.off < .02 && w.ch === 1;
      why.disabled = !ok; if (!ok) part = -1;
      txt.textContent = !on ? "Good night." : w.off >= .02 ? (w.off < .6 ? "Nearly. Keep turning." : "Snow. Keep turning.") : w.ch === 0 ? "Color bars and a gray staircase." : w.ch === 2 ? "Nothing on until morning." : part < 0 ? "A test card, on air all night. Tap any part to see what it is for." : PARTS[part][0] + ". " + PARTS[part][1];
      tune.setAttribute("aria-valuetext", w.off >= .02 ? "between channels" : ["color bars", "test card", "closed"][w.ch]);
    }
    function redo() { say(); go(); }
    tune.addEventListener("input", redo);
    tune.addEventListener("change", function () { var v = +tune.value; STOPS.forEach(function (s) { if (Math.abs(s - v) <= 4) tune.value = s; }); redo(); });
    nm.addEventListener("input", function () { paint(); redo(); });
    why.addEventListener("click", function () { part = part + 1 >= PARTS.length ? -1 : part + 1; redo(); });
    bwB.addEventListener("click", function () { bw = !bw; bwB.setAttribute("aria-pressed", bw ? "true" : "false"); paint(); redo(); });
    pow.addEventListener("click", function () { on = !on; part = -1; pow.textContent = on ? "Switch off" : "Switch on"; tune.disabled = nm.disabled = bwB.disabled = !on; if (!calm) { sw = on ? 1 : -1; swT = performance.now(); } redo(); });
    cv.addEventListener("click", function (e) {
      if (why.disabled) return; var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, hit = 1;
      if (x < 22 || x > 618 || y < 22 || y > 458) hit = 2;
      else [7, 4, 5, 6, 3].some(function (k) { var p = new Path2D(); PARTS[k][2](p); if (g.isPointInPath(p, x, y)) { hit = k; return true; } });
      if (hit === 1 && Math.hypot(x - 320, y - 240) < 206) hit = 0;
      part = hit === part ? -1 : hit; redo();
    });
    document.addEventListener("visibilitychange", go);
    setInterval(function () { paint(); go(); }, 20000);
    paint(); redo();
    if (document.fonts && document.fonts.load) document.fonts.load("24px Michroma").then(function () { paint(); go(); });
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
