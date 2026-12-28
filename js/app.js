(function () {
  const C = window.COURSE;
  const $ = (s, el = document) => el.querySelector(s);
  const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^(https:|mailto:)/i.test(u || "") ? u : "");

  /* ---------- time & unlocking ---------- */
  /* The time comes from the web server (the Date header it sends), not from the
     visitor's device, so changing the device clock does not open a day early.
     If the server cannot be asked, the device clock is used so the course still opens. */
  const DAY = 864e5;
  const start = new Date(C.startDate).getTime();
  let serverTime = null, serverMark = 0;   // server time, and performance.now() when it arrived
  let known = false;                       // false until the first answer (or failure)
  let current = 0;                         // number of the latest open day; 0 = none
  const now = () => serverTime === null ? Date.now() : serverTime + performance.now() - serverMark;
  const dayNow = () => Math.max(0, Math.min(14, Math.floor((now() - start) / DAY) + 1));
  const isOpen = (n) => n <= current;
  async function askServer() {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 4000);
    try {
      const res = await fetch(`js/data.js?time=${Math.random().toString(36).slice(2)}`, { method: "HEAD", cache: "no-store", signal: stop.signal });
      const t = Date.parse(res.headers.get("date"));
      if (Number.isNaN(t)) return false;
      serverTime = t; serverMark = performance.now();
      return true;
    } catch { return false; } finally { clearTimeout(timer); }
  }
  /* week 2 topic names stay blacked out until Day 8 opens */
  const VEIL_WEEK = 2, VEIL_DAY = C.days.find((d) => d.week === VEIL_WEEK)?.day || 99;
  const veiled = (d) => d && !d.checkpoint && d.week === VEIL_WEEK && current < VEIL_DAY;
  const bars = (t) => `<span class="redact" aria-hidden="true">${"x".repeat(Math.max(8, Math.min(26, (t || "").length)))}</span>`;
  const titleOf = (d) => veiled(d) ? bars(d.title) : esc(d.title);
  const plainTitle = (d) => veiled(d) ? "Topic hidden until " + fmtLate(unlockAt(VEIL_DAY)) : d.title;
  function fmtLate(x) { return x.toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "Asia/Kolkata" }); }
  window.IOPT_VEIL = { veiled, plainTitle, unveil: () => fmtLate(unlockAt(VEIL_DAY)) };
  const unlockAt = (n) => new Date(start + (n - 1) * DAY);
  const fmt = (d) => d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "Asia/Kolkata" });
  const weekday = (d) => d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" });

  /* ---------- progress, saved in this browser ---------- */
  const KEY = "iopt-read-v1";
  const read = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  const save = () => localStorage.setItem(KEY, JSON.stringify([...read]));

  /* ---------- config-driven bits ---------- */
  $("#releaseLabel").textContent = C.releaseLabel;
  if (safeUrl(C.registration)) { const b = $("#regBtn"); b.href = C.registration; b.hidden = false; }
  if (safeUrl(C.whatsapp)) { const w = $("#waLink"); w.href = C.whatsapp; w.hidden = false; }

  const showClock = () => { if (known) $("#clock").textContent = new Date(now()).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }) + " IST"; };

  // status chip
  function drawStatus() {
    let status, next = "";
    if (!known) status = "DAY --/14";
    else if (current === 0) { status = `STARTS ${fmt(unlockAt(1)).toUpperCase()}`; next = `Day 1 opens on ${fmt(unlockAt(1))} at ${C.releaseLabel}.`; }
    else if (current >= 14) status = "ALL 14 DAYS OPEN";
    else { status = `DAY ${pad(current)}/14 OPEN`; next = `Day ${current + 1} opens on ${fmt(unlockAt(current + 1))} at ${C.releaseLabel}.`; }
    $("#status").textContent = status;
    $("#nextUnlock").textContent = next;
  }

  /* ---------- ticker: the course topics, styled like a market tape ---------- */
  function drawTicker() {
    const items = C.days.map((d, i) => `<span><b>D${pad(d.day)}</b>${veiled(d) ? bars(d.title) : esc(d.title.toUpperCase())} <i class="${i % 3 === 2 ? "d" : "u"}">${i % 3 === 2 ? "▼" : "▲"}</i></span>`).join("");
    $("#ticker").innerHTML = items + items;
  }

  /* ---------- progress squares ---------- */
  const sq = $("#squares");
  sq.innerHTML = C.days.map((d) => `<i data-day="${d.day}" title="Day ${d.day}"></i>`).join("");
  function refresh() {
    sq.querySelectorAll("i").forEach((el) => { const n = +el.dataset.day; el.className = read.has(n) ? "done" : isOpen(n) ? "open" : ""; });
    $("#progNum").textContent = `${pad(read.size)}/14`;
    document.querySelectorAll(".day").forEach((el) => {
      const n = +el.dataset.day;
      el.classList.toggle("done", read.has(n));
      if (isOpen(n) && n !== current) el.querySelector(".d-tag").innerHTML = read.has(n) ? "Done" : `${icon("unlock")}Open`;
      if (isOpen(n) && n === current) el.querySelector(".d-tag").textContent = read.has(n) ? "Done" : "Today";
    });
  }

  /* ---------- schedule ---------- */
  const count = (d, k) => d.tasks.filter((t) => !t.optional).reduce((a, t) => a + t.links.filter((l) => l.kind === k).length, 0);
  const drawWeeks = () => { $("#weeks").innerHTML = C.weeks.map((w) => `
    <div class="week">
      <div class="week-label"><b>${esc(w.label.toUpperCase())}</b><span>${esc(w.title)}</span><em>${esc(w.blurb)}</em></div>
      <div class="days">${C.days.filter((d) => d.week === w.id).map((d) => {
        const open = isOpen(d.day), today = d.day === current, date = unlockAt(d.day);
        const tag = !open ? `${icon("lock")}Locked` : today ? "Today" : `${icon("unlock")}Open`;
        const meta = d.checkpoint
          ? `<span>${icon("notes")}Notebook</span><span>${icon("checkbox")}Quiz</span>`
          : `<span>${icon("book-open")}${count(d, "read")}</span><span>${icon("play")}${count(d, "video")}</span>`;
        return `<button class="day ${open ? "" : "locked"} ${today ? "today" : ""} ${d.checkpoint ? "checkpoint" : ""}" data-day="${d.day}"
                  ${open ? "" : 'aria-disabled="true"'} aria-label="Day ${d.day}: ${esc(plainTitle(d))}${open ? "" : ", opens " + fmt(date)}">
            <div class="d-top"><span class="d-num">${pad(d.day)}</span><span class="d-tag">${tag}</span></div>
            <span class="d-date">${weekday(date)} ${fmt(date)}</span>
            <span class="d-title">${veiled(d) ? bars(d.title) + bars("x") : esc(d.title)}</span>
            <div class="d-meta">${meta}</div>
          </button>`;
      }).join("")}</div>
    </div>`).join(""); };

  /* ---------- day panel ---------- */
  const panel = $("#panel");
  const kindLabel = { read: "Read", video: "Watch", notebook: "Notebook", form: "Submit", quiz: "Quiz" };
  const kindIcon = { read: "book-open", video: "play", notebook: "notes", form: "clipboard", quiz: "checkbox" };
  function openDay(n) {
    const d = C.days.find((x) => x.day === n);
    if (!d || !isOpen(n)) return;
    const w = C.weeks.find((x) => x.id === d.week), done = read.has(n);
    $("#panelNum").textContent = `DAY ${pad(n)} / 14`;
    $("#panelBody").innerHTML = `
      <p class="p-week mono">${esc(w.label)}: ${esc(w.title)}</p>
      <h3 class="p-title" id="panelTitle">${titleOf(d)}</h3>
      ${d.note ? `<p class="p-note">${esc(d.note)}</p>` : ""}
      ${d.tasks.map((t, i) => `
        <div class="task">
          <h4><span>${pad(i + 1)}</span>${esc(t.title)}${t.optional ? `<em class="t-opt">Optional</em>` : ""}</h4>
          ${t.links.map((l) => {
            const u = safeUrl(l.url);
            const inner = `<span class="ri ${l.kind}">${icon(kindIcon[l.kind])}</span><span>${esc(l.label)}</span><span class="rk">${u ? kindLabel[l.kind] : "Coming soon"}</span>`;
            return u ? `<a class="res" href="${esc(u)}" target="_blank" rel="noopener">${inner}<span class="ra">${icon("external-link")}</span></a>`
                     : `<div class="res soon">${inner}<span></span></div>`;
          }).join("")}
        </div>`).join("")}
      <button class="btn mark ${done ? "is-done" : ""}" data-day="${n}">${done ? `${icon("check")} Marked as done (click to undo)` : `${icon("check")} Mark day ${n} as done`}</button>`;
    if (!panel.open) panel.showModal();
    history.replaceState(null, "", `#day-${n}`);
  }
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".day");
    if (card && !card.classList.contains("locked")) openDay(+card.dataset.day);
    const mk = e.target.closest(".mark");
    if (mk) { const n = +mk.dataset.day; read.has(n) ? read.delete(n) : read.add(n); save(); refresh(); openDay(n); }
  });
  $("#panelClose").addEventListener("click", () => panel.close());
  panel.addEventListener("click", (e) => { if (e.target === panel) panel.close(); });
  panel.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search + "#schedule"));

  /* ---------- checkpoints ---------- */
  const drawCheckpoints = () => { $("#cps").innerHTML = C.days.filter((d) => d.checkpoint).map((d, i) => {
    const open = isOpen(d.day);
    const links = d.tasks.flatMap((t) => t.links.map((l) => ({ ...l, label: `${t.title}: ${l.label}` })));
    return `<article class="cp ${open ? "" : "locked"}">
      <span class="cp-num">${pad(i + 1)}</span>
      <div class="cp-head"><span class="cp-when mono">${open ? "Opened" : "Opens"} ${fmt(unlockAt(d.day))}, ${esc(C.releaseLabel)}, Day ${d.day}</span>
      <span class="cp-lock">${icon(open ? "unlock" : "lock")}${open ? "Unlocked" : "Locked"}</span></div>
      <h3>${titleOf(d)}</h3>
      <p>${veiled(d) ? "" : esc(d.note || "")}</p>
      <div class="cp-links">${links.map((l) => {
        const u = open && safeUrl(l.url);
        return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${icon(kindIcon[l.kind])}${esc(l.label)}<span class="tail">${kindLabel[l.kind]}</span></a>`
                 : `<span>${icon(open ? kindIcon[l.kind] : "lock")}${esc(l.label)}<span class="tail">${open ? "Coming soon" : "Locked"}</span></span>`;
      }).join("")}</div>
    </article>`;
  }).join(""); };

  /* ---------- faq & contact ---------- */
  $("#faqList").innerHTML = C.faq.map((f, i) =>
    `<details${i === 0 ? " open" : ""}><summary><span class="q-n">${pad(i + 1)}</span><span class="q-t">${esc(f.q)}</span></summary><p>${esc(f.a)}</p></details>`).join("");
  const socialIcon = { "instagram-logo": "instagram", "linkedin-logo": "linkedin", "facebook-logo": "facebook", "envelope-simple": "mail" };
  $("#socials").innerHTML = C.socials.map((s) =>
    `<a href="${esc(safeUrl(s.url))}" ${s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>${icon(socialIcon[s.icon] || s.icon)}<span>${esc(s.label)}</span>${icon("arrow-right")}</a>`).join("");

  /* ---------- draw, and draw again whenever a new day opens ---------- */
  function draw() { drawStatus(); drawTicker(); drawWeeks(); drawCheckpoints(); refresh(); showClock(); }
  function update() {
    const n = dayNow();
    if (n === current) return showClock();
    current = n;
    const shown = panel.open && +$("#panelBody .mark").dataset.day;
    if (shown && !isOpen(shown)) panel.close();
    draw();
  }
  draw();   // everything stays locked until the time is known
  (async function () {
    let ok = await askServer();
    known = true; current = dayNow(); draw();
    const m = location.hash.match(/^#day-(\d+)$/);
    if (m) openDay(+m[1]);
    setInterval(update, 1000);
    // the server could not be asked: keep trying, and correct the page once it answers
    for (let wait = 5; !ok; wait = Math.min(wait * 2, 300)) {
      await new Promise((r) => setTimeout(r, wait * 1000));
      ok = await askServer();
    }
  })();
  // timers can pause while a phone or laptop sleeps, so check the time again on return
  document.addEventListener("visibilitychange", () => { if (known && !document.hidden) askServer().then(update); });
})();

/* measure header and ticker so the hero fills exactly one screen */
(function () {
  const set = () => {
    const t = document.querySelector(".top"), k = document.querySelector(".ticker"), r = document.documentElement.style;
    if (t) r.setProperty("--top-h", t.offsetHeight + "px");
    if (k) r.setProperty("--tick-h", k.offsetHeight + "px");
  };
  set(); addEventListener("resize", set); document.fonts && document.fonts.ready.then(set);
})();
