/* Hero board: eight small interactive tiles, each tied to a course topic. */
(function () {
  const $ = (s) => document.querySelector(s);
  const C = window.COURSE;
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const relX = (e, el) => { const r = el.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1); };
  const relY = (e, el) => { const r = el.getBoundingClientRect(); return clamp((e.clientY - r.top) / r.height, 0, 1); };
  const onMove = (el, fn) => { el.addEventListener("pointermove", fn); el.addEventListener("pointerdown", fn); };
  const onPress = (el, fn) => { el.addEventListener("click", fn); el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); } }); };

  // Black-Scholes helpers (Day 6)
  const N = (x) => { const t = 1 / (1 + .2316419 * Math.abs(x)), d = .3989423 * Math.exp(-x * x / 2);
    const p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };
  const bs = (S, K, v, T, r = .065) => { const d1 = (Math.log(S / K) + (r + v * v / 2) * T) / (v * Math.sqrt(T)), d2 = d1 - v * Math.sqrt(T);
    return { call: S * N(d1) - K * Math.exp(-r * T) * N(d2), put: K * Math.exp(-r * T) * N(-d2) - S * N(-d1), delta: N(d1) }; };

  /* 1. Price chart: hover a candle for its prices, click for a new chart */
  (function () {
    const tile = $("#tCandles"), svg = $("#candles"), out = $("#ohlc");
    let seed = 11, bars = [];
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function make() {
      bars = []; let p = 100;
      for (let i = 0; i < 16; i++) { const o = p, c = p + (rnd() - .45) * 8; bars.push({ o, c, h: Math.max(o, c) + rnd() * 3, l: Math.min(o, c) - rnd() * 3 }); p = c; }
      draw(-1);
    }
    function draw(sel) {
      const lo = Math.min(...bars.map((b) => b.l)), hi = Math.max(...bars.map((b) => b.h));
      const y = (v) => 150 - ((v - lo) / (hi - lo)) * 110;
      let s = "", pts = [], w = [];
      bars.forEach((b, i) => {
        const x = 6 + i * 12;
        s += `<line class="w" x1="${x + 4}" x2="${x + 4}" y1="${y(b.h)}" y2="${y(b.l)}"/>`;
        s += `<rect class="${b.c >= b.o ? "cu" : "cd"}${i === sel ? " sel" : ""}" x="${x}" y="${y(Math.max(b.o, b.c))}" width="8" height="${Math.max(2, Math.abs(y(b.c) - y(b.o)))}"/>`;
        w.push(b.c); if (w.length > 4) w.shift(); pts.push(`${x + 4},${y(w.reduce((a, v) => a + v, 0) / w.length).toFixed(1)}`);
      });
      svg.innerHTML = s + `<polyline class="ma" points="${pts.join(" ")}"/>`;
    }
    onMove(tile, (e) => {
      const i = clamp(Math.floor(relX(e, svg) * 16), 0, 15), b = bars[i];
      draw(i);
      out.innerHTML = `O ${b.o.toFixed(1)} H ${b.h.toFixed(1)} L ${b.l.toFixed(1)} <b class="${b.c >= b.o ? "u" : "d"}">C ${b.c.toFixed(1)}</b>`;
    });
    tile.addEventListener("pointerleave", () => { draw(-1); out.textContent = "Hover a candle"; });
    onPress(tile, () => { seed = Math.floor(Math.random() * 1e6) + 1; make(); });
    make();
  })();

  /* 2. Call or put: click to switch (Day 3) */
  (function () {
    const tile = $("#tSide"); let call = true;
    onPress(tile, () => {
      call = !call;
      tile.classList.toggle("is-put", !call);
      $("#sideLabel").textContent = call ? "Call option" : "Put option";
      $("#sideText").textContent = call ? "The right to buy" : "The right to sell";
    });
  })();

  /* 3. Option chain: click a strike to move the stock price there (Day 3, moneyness) */
  (function () {
    const t = $("#chainTable"), strikes = [90, 95, 100, 105, 110]; let S = 100;
    function draw() {
      t.innerHTML = `<tr><th>Call</th><th>Strike</th><th>Put</th></tr>` + strikes.map((K) => {
        const p = bs(S, K, .22, .08);
        return `<tr data-k="${K}" class="${K === S ? "atm" : ""}"><td class="${K < S ? "itm" : ""}">${p.call.toFixed(1)}</td><td>${K}</td><td class="${K > S ? "itm" : ""}">${p.put.toFixed(1)}</td></tr>`;
      }).join("");
      $("#chainText").textContent = `Price ${S}: shaded = in the money`;
    }
    t.addEventListener("click", (e) => { const r = e.target.closest("tr[data-k]"); if (r) { S = +r.dataset.k; draw(); } });
    draw();
    $("#chainText").textContent = "Click a strike to set the price";
  })();

  /* 4. Delta gauge: move across the tile to change the stock price (Day 8) */
  (function () {
    const tile = $("#tDelta"), g = $("#gauge");
    const cx = 100, cy = 130, R = 78;
    const pt = (a, r) => [cx + r * Math.cos(Math.PI - a * Math.PI), cy - r * Math.sin(Math.PI - a * Math.PI)];
    function draw(S) {
      const d = bs(S, 100, .25, .25).delta;
      const [ex, ey] = pt(d, R), [nx, ny] = pt(d, R - 16);
      let ticks = "";
      for (let i = 0; i <= 10; i++) { const [a, b] = pt(i / 10, R + 4), [c, e] = pt(i / 10, R + (i % 5 ? 12 : 18)); ticks += `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}"/>`; }
      g.innerHTML = `<path class="g-bg" d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} Z"/>
        <path class="g-fill" d="M${cx} ${cy} L${cx - R} ${cy} A${R} ${R} 0 0 1 ${ex} ${ey} Z"/>
        <g class="g-ticks">${ticks}</g>
        <line class="g-needle" x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}"/>
        <rect class="g-hub" x="${cx - 6}" y="${cy - 6}" width="12" height="12"/>
        <text x="${cx - R}" y="${cy + 20}" text-anchor="middle">0</text><text x="${cx + R}" y="${cy + 20}" text-anchor="middle">1</text>`;
      $("#deltaText").textContent = `Price ${S}  Delta ${d.toFixed(2)}`;
    }
    onMove(tile, (e) => draw(Math.round(80 + relX(e, tile) * 40)));
    tile.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { tile._s = clamp((tile._s || 100) + (e.key === "ArrowRight" ? 2 : -2), 80, 120); draw(tile._s); } });
    draw(100);
  })();

  /* 6. Course day: click to step through the 14 topics */
  (function () {
    const tile = $("#tDay"); let i = 0;
    onPress(tile, () => {
      i = i % 14 + 1;
      const d = C.days[i - 1];
      $("#dayBig").textContent = pad(i);
      $("#dayText").textContent = d.title;
      tile.classList.toggle("is-cp", !!d.checkpoint);
    });
  })();

  /* 7. Payoff: click to change strategy (Days 3, 10, 12) */
  (function () {
    const tile = $("#tPayoff"), svg = $("#payoff");
    const S = [
      { n: "long call", f: (x) => Math.max(x - 100, 0) - 6 },
      { n: "long put", f: (x) => Math.max(100 - x, 0) - 6 },
      { n: "bull call spread", f: (x) => Math.min(Math.max(x - 95, 0), 10) - 4 },
      { n: "long straddle", f: (x) => Math.abs(x - 100) - 10 },
      { n: "short put", f: (x) => 6 - Math.max(100 - x, 0) }
    ];
    let i = 0;
    function draw() {
      const s = S[i], sx = (x) => 10 + (x - 70) / 60 * 180, sy = (y) => 95 - y * 2.2;
      const pts = []; for (let x = 70; x <= 130; x += 1) pts.push(`${sx(x)},${clamp(sy(s.f(x)), 28, 152)}`);
      svg.innerHTML = `<line class="axis" x1="10" y1="${sy(0)}" x2="190" y2="${sy(0)}"/>
        <line class="strike" x1="${sx(100)}" y1="28" x2="${sx(100)}" y2="152"/>
        <text x="${sx(100) + 4}" y="150">K</text><text x="186" y="${sy(0) - 5}" text-anchor="end">0</text>
        <polyline class="pl" points="${pts.join(" ")}"/>`;
      $("#payLabel").textContent = `Payoff: ${s.n}`;
    }
    onPress(tile, () => { i = (i + 1) % S.length; draw(); });
    draw();
  })();
  /* 8. Time decay: move across to change days to expiry (Day 9, theta) */
  (function () {
    const tile = $("#tTheta"), svg = $("#pie");
    function draw(days) {
      const f = Math.sqrt(days / 14), a = f * 2 * Math.PI, cx = 100, cy = 108, r = 62;
      const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a), large = a > Math.PI ? 1 : 0;
      let ticks = "";
      for (let k = 0; k < 14; k++) { const t = k / 14 * 2 * Math.PI; ticks += `<rect x="${cx + (r + 12) * Math.sin(t) - 3}" y="${cy - (r + 12) * Math.cos(t) - 3}" width="6" height="6" class="${k < days ? "on" : ""}"/>`; }
      const wedge = days >= 14 ? `<circle cx="${cx}" cy="${cy}" r="${r}" class="p-fill"/>`
        : days <= 0 ? "" : `<path class="p-fill" d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 ${large} 1 ${x} ${y} Z"/>`;
      svg.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" class="p-bg"/>${wedge}<g class="p-ticks">${ticks}</g>`;
      $("#thetaText").textContent = `${days} days left  Time value ${Math.round(f * 100)}%`;
    }
    onMove(tile, (e) => draw(Math.round((1 - relX(e, tile)) * 14)));
    tile.addEventListener("pointerleave", () => draw(14));
    draw(14);
    $("#thetaText").textContent = "14 days left";
  })();
})();
