/* World Media Atlas: shared helpers, header, footer, cards and the detail window */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const hue = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  // kind -> [short name, icon, colour, group]
  const KINDS = {
    book: ["Books", "📚", "#ffb36b", "Read"], comic: ["Comics", "💥", "#ff5fa2", "Read"], press: ["Press", "📰", "#d9d4c4", "Read"],
    film: ["Movies", "🎬", "#ff5d73", "Watch"], tv: ["TV series", "📺", "#5ee0d0", "Watch"], stage: ["Stage", "🎭", "#e9a6ff", "Watch"], web: ["Web videos", "🎞️", "#4fb6ff", "Watch"],
    videogame: ["Video games", "🎮", "#9b6bff", "Play"], tabletop: ["Board games", "🎲", "#46e08a", "Play"],
    album: ["Albums", "💿", "#ffd166", "Listen"], song: ["Songs", "🎵", "#ff9f6b", "Listen"], podcast: ["Podcasts", "🎙️", "#c9a7ff", "Listen"], radio: ["Radio", "📻", "#8fd3ff", "Listen"],
    youtuber: ["YouTube", "▶️", "#ff4040", "Online"], streamer: ["Twitch", "🟣", "#a970ff", "Online"], website: ["Websites", "🌐", "#5ee0a0", "Online"],
    character: ["Characters", "🦸", "#ffcf5c", "People"],
    singer: ["Singers and musicians", "🎤", "#ff9f6b", "People"], band: ["Bands", "🎸", "#ffd166", "People"], actor: ["Actors", "🎭", "#ff5d73", "People"], director: ["Film directors", "🎬", "#ff7a8a", "People"],
    writer: ["Writers", "✒️", "#ffb36b", "People"], comicartist: ["Comic artists", "🖍️", "#ff5fa2", "People"], gamedesigner: ["Game designers", "🕹️", "#9b6bff", "People"], painter: ["Painters and artists", "🧑‍🎨", "#e9a6ff", "People"],
    painting: ["Paintings", "🖼️", "#e9a6ff", "Art"], sculpture: ["Sculptures", "🗿", "#cfc6b0", "Art"]
  };
  const GROUPS = ["Read", "Watch", "Play", "Listen", "Online", "People", "Art"];
  const commons = (f, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(String(f).replace(/^~/, "")) + "?width=" + (w || 360);
  // a picture starting with "~" shows the creator (artist, author, director...), not the title itself
  const BYWHO = { album: "Artist", song: "Artist", book: "Author", comic: "Author", film: "Director", tv: "Creator", stage: "Composer or writer", tabletop: "Designer", videogame: "Developer or publisher", character: "Actor or creator", press: "Publisher", podcast: "Host", radio: "Network", website: "Owner", web: "Creator" };
  const isBy = f => typeof f === "string" && f[0] === "~";
  const fmtN = n => n >= 1e9 ? (n / 1e9).toFixed(1).replace(/\.0$/, "") + "B" : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(n);
  const yearTxt = y => y < 0 ? -y + " BC" : String(y);
  // item: [title, qid, year, picture, enwiki, languages, extra id, followers, country, genre, field1, field2, ...]
  const wikiUrl = x => x[4] ? "https://en.wikipedia.org/wiki/" + encodeURIComponent(x[4].replace(/ /g, "_")) : "https://www.wikidata.org/wiki/Q" + x[1];
  const first = s => (s || "").split("|")[0];
  function links(k, x) {
    const L = [[wikiUrl(x), x[4] ? "📖 Wikipedia" : "🗂️ Wikidata"], ["https://www.wikidata.org/wiki/Q" + x[1], "🗂️ Wikidata"]];
    if (!x[4]) L.pop();
    const id = x[6], q = encodeURIComponent(x[0]);
    if (k === "film" || k === "tv") L.push([id ? "https://www.imdb.com/title/" + encodeURIComponent(id) + "/" : "https://www.imdb.com/find/?q=" + q, "🎞️ IMDb"]);
    if (k === "videogame") L.push([id ? "https://store.steampowered.com/app/" + encodeURIComponent(id) : "https://store.steampowered.com/search/?term=" + q, "🕹️ Steam"]);
    if (k === "tabletop") L.push([id ? "https://boardgamegeek.com/boardgame/" + encodeURIComponent(id) : "https://boardgamegeek.com/geeksearch.php?action=search&objecttype=boardgame&q=" + q, "🎲 BoardGameGeek"]);
    if (k === "book" || k === "comic") L.push([id ? "https://www.goodreads.com/book/show/" + encodeURIComponent(id) : "https://www.goodreads.com/search?q=" + q, "📗 Goodreads"]);
    if (k === "youtuber" && id) L.push(["https://www.youtube.com/channel/" + encodeURIComponent(id), "▶️ Channel"]);
    if (k === "streamer" && id) L.push(["https://www.twitch.tv/" + encodeURIComponent(id), "🟣 Twitch"]);
    if ((k === "actor" || k === "director") && id) L.push(["https://www.imdb.com/name/" + encodeURIComponent(id) + "/", "🎞️ IMDb"]);
    if ((k === "singer" || k === "band") && id) L.push(["https://www.youtube.com/channel/" + encodeURIComponent(id), "▶️ YouTube channel"]);
    if (k === "singer" || k === "band") L.push(["https://open.spotify.com/search/" + q, "🎧 Spotify"]);
    if (k === "painting" || k === "sculpture" || k === "painter") L.push(["https://artsandculture.google.com/search?q=" + q, "🖼️ Google Arts & Culture"]);
    if (k === "writer") L.push(["https://www.goodreads.com/search?q=" + q, "📗 Goodreads"]);
    if (k === "character") L.push(["https://www.fandom.com/?s=" + q, "🧭 Fandom wikis"]);
    if (["album", "song", "web", "podcast", "radio", "stage"].includes(k)) L.push(["https://www.youtube.com/results?search_query=" + encodeURIComponent(x[0] + " " + first(x[10])), "▶️ YouTube"]);
    return L.map(([u, t]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("");
  }
  const T = () => (typeof MEDIA_TYPES !== "undefined" ? MEDIA_TYPES : {});
  function card(k, x, rank) {
    const K = KINDS[k], info = T()[k] || {}, person = info.person;
    const by = first(x[10]) || (person ? first(x[9]) : "");
    const pic = x[3] ? `<img src="${commons(x[3])}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : "";
    const meta = [by, first(x[8]), person && x[7] ? fmtN(x[7]) + " followers" : first(x[9])].filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 2).map(esc).join(" · ");
    return `<article class="card k-${k}${person ? " person" : ""}" data-k="${k}" data-q="${x[1]}" tabindex="0" role="button" aria-label="${esc(x[0])}: more details">
      <div class="pic"><span class="cover" style="--h:${hue(x[0])}"><span>${K[1]}</span><b>${esc(x[0])}</b><small>${esc(by || K[0])}</small></span>${pic}
        ${isBy(x[3]) ? `<span class="pby">👤 ${BYWHO[k] || "Creator"}</span>` : ""}${rank ? `<span class="rank">#${rank}</span>` : ""}${x[2] ? `<span class="yr">${yearTxt(x[2])}</span>` : ""}</div>
      <div class="body"><h3>${esc(x[0])}</h3><p class="meta">${meta || "&nbsp;"}</p></div></article>`;
  }
  // detail window: every field as a clickable chip that opens the browse page filtered by it
  function detail(k, x) {
    const info = T()[k] || { f: [] }, K = KINDS[k];
    const chips = (label, val, field) => val ? `<div class="drow"><span>${esc(label)}</span><div>${val.split("|").map(v => `<a class="dchip" href="browse.html?kind=${k}&by=${encodeURIComponent(field)}&v=${encodeURIComponent(v)}">${esc(v)}</a>`).join("")}</div></div>` : "";
    const rows = (info.f || []).map((f, i) => chips(f, x[10 + i], f)).join("") + chips(info.person ? "Known for" : "Genre", x[9], "Genre") + chips("Country", x[8], "Country") +
      (x[2] ? `<div class="drow"><span>${info.person ? "" : "Year"}</span><div><a class="dchip" href="browse.html?kind=${k}&by=Decade&v=${Math.floor(x[2] / 10) * 10}">${yearTxt(x[2])}</a></div></div>` : "") +
      (x[7] ? `<div class="drow"><span>Social followers</span><div><b>${fmtN(x[7])}</b></div></div>` : "") +
      `<div class="drow"><span>Fame</span><div>Wikipedia articles in <b>${x[5]}</b> languages</div></div>`;
    let m = document.getElementById("dmodal");
    if (!m) { document.body.insertAdjacentHTML("beforeend", `<div id="dmodal" class="dmodal" hidden role="dialog" aria-modal="true"><div class="dpanel"><button type="button" class="dclose" aria-label="Close">×</button><div id="dbody"></div></div></div>`); m = document.getElementById("dmodal");
      m.addEventListener("click", e => { if (e.target === m || e.target.closest(".dclose")) close(); }); document.addEventListener("keydown", e => { if (e.key === "Escape" && !m.hidden) close(); }); }
    document.getElementById("dbody").innerHTML = `<div class="dgrid"><div class="dpic"><span class="cover" style="--h:${hue(x[0])}"><span>${K[1]}</span><b>${esc(x[0])}</b></span>${x[3] ? `<img src="${commons(x[3], 640)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}</div>
      <div><p class="kicker">${K[1]} ${esc(info.n || K[0])}</p><h2>${esc(x[0])}</h2>${x[4] ? `<div class="dabout" id="dabout"><p class="muted">Loading the Wikipedia text…</p></div>` : ""}${rows}<div class="links">${links(k, x)}</div>
      ${x[3] ? `<p class="muted" style="font-size:11.5px;margin-top:10px">${isBy(x[3]) ? `<b>Picture of the ${(BYWHO[k] || "creator").toLowerCase()}, not of this title.</b> ` : ""}Picture: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x[3].replace(/^~/, ""))}" target="_blank" rel="noopener">${esc(x[3].replace(/^~/, ""))}</a> (Wikimedia Commons, free licence)</p>` : ""}
      <p class="muted" style="font-size:11.5px">Facts from <a href="https://www.wikidata.org/wiki/Q${x[1]}" target="_blank" rel="noopener">Wikidata Q${x[1]}</a>; check the Wikipedia article for sources.</p></div></div>`;
    m.hidden = false; document.body.classList.add("modal-open"); window.dispatchEvent(new CustomEvent("atlas:detail", { detail: { k, x } }));
    if (window.WIKITEXT && x[4]) WIKITEXT.render(document.getElementById("dabout"), k, x[1], wikiUrl(x), x[4], () => document.querySelector("#dbody h2").textContent === x[0]);
    function close() { m.hidden = true; document.body.classList.remove("modal-open"); }
  }
  // clicking any card opens its detail window
  // load a kind's full list once (data-<kind>.js), then open any of its titles
  const loading = {};
  const loadKind = k => loading[k] || (loading[k] = new Promise(ok => { const full = (window.MEDIA || {})[k]; if (full && full.length > 14) return ok();
    const s = document.createElement("script"); s.src = "data-" + k + ".js"; s.onload = ok; s.onerror = ok; document.head.appendChild(s); }));
  async function open(k, q) {
    let x = ((window.MEDIA || {})[k] || []).find(i => String(i[1]) === String(q));
    if (!x) { document.body.style.cursor = "progress"; await loadKind(k); document.body.style.cursor = ""; x = ((window.MEDIA || {})[k] || []).find(i => String(i[1]) === String(q)); }
    if (x) detail(k, x); else window.open("https://www.wikidata.org/wiki/Q" + q, "_blank", "noopener");
  }
  async function surprise() {
    const T0 = T(), ks = Object.keys(KINDS).filter(k => T0[k]); const k = ks[Math.floor(Math.random() * ks.length)];
    await loadKind(k); const L = ((window.MEDIA || {})[k] || []).filter(x => x[3]); if (L.length) detail(k, L[Math.floor(Math.random() * Math.min(L.length, 4000))]);
  }
  document.addEventListener("click", e => { const s = e.target.closest("[data-surprise]"); if (s) { e.preventDefault(); surprise(); return; }
    const c = e.target.closest("[data-q][data-k]"); if (!c || e.target.closest("a")) return; open(c.dataset.k, c.dataset.q); });
  document.addEventListener("keydown", e => { if (e.key !== "Enter") return; const c = e.target.closest && e.target.closest("[data-q][data-k]"); if (c) c.click(); });
  window.MA = { esc, hue, KINDS, GROUPS, card, detail, commons, fmtN, first, yearTxt, open, loadKind, surprise };

  const page = document.body.dataset.page;
  document.body.insertAdjacentHTML("afterbegin", `<header class="site"><a class="logo" href="index.html"><img src="logo.svg" alt="" width="40" height="40"> WORLD MEDIA <b>ATLAS</b></a>
    <nav>${["Home", ...GROUPS].map(g => g === "Home" ? `<a class="nav-link${page === "home" ? " on" : ""}" href="index.html">Home</a>` :
      `<span class="nav-g"><a class="nav-link${KINDS[page] && KINDS[page][3] === g ? " on" : ""}" href="index.html#g-${g}">${g}</a><span class="nav-menu">${Object.entries(KINDS).filter(([, v]) => v[3] === g).map(([k, v]) => `<a href="browse.html?kind=${k}">${v[1]} ${v[0]}</a>`).join("")}</span></span>`).join("")}
      <span class="nav-g"><a class="nav-link nav-disc${["awards", "years", "quiz"].includes(page) ? " on" : ""}" href="awards.html">✨ Discover</a><span class="nav-menu"><a href="awards.html">🏆 Awards and winners</a><a href="years.html">🗓️ Year explorer</a><a href="quiz.html">❓ Which came first? quiz</a><a href="#" data-surprise>🎲 Surprise me</a></span></span>
      <a class="nav-link${page === "about" ? " on" : ""}" href="about.html">About</a></nav>
    <button type="button" class="surprise" data-surprise title="Open a random title">🎲 <span>Surprise me</span></button></header>`);
  document.body.insertAdjacentHTML("beforeend", `<button type="button" class="totop" id="totop" aria-label="Back to top" hidden>↑</button>`);
  const tt = document.getElementById("totop"); tt.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" }); window.addEventListener("scroll", () => { tt.hidden = window.scrollY < 900; }, { passive: true });
  document.body.insertAdjacentHTML("beforeend", `<footer class="site"><div class="fgrid">
    <div><a class="logo" href="index.html"><img src="logo.svg" alt="" width="40" height="40"> WORLD MEDIA <b>ATLAS</b></a><p>A free guide to the world's best-known books, films, series, games, music, creators and more.</p></div>
    ${GROUPS.slice(0, 3).map(g => `<div><h4>${g}</h4>${Object.entries(KINDS).filter(([, v]) => v[3] === g).map(([k, v]) => `<a href="browse.html?kind=${k}">${v[0]}</a>`).join("")}</div>`).join("")}
    <div><h4>Listen, online, people and art</h4>${Object.entries(KINDS).filter(([, v]) => v[3] === "Listen" || v[3] === "Online" || v[3] === "People" || v[3] === "Art").map(([k, v]) => `<a href="browse.html?kind=${k}">${v[0]}</a>`).join("")}</div>
    <div><h4>Discover</h4><a href="awards.html">Awards and winners</a><a href="years.html">Year explorer</a><a href="quiz.html">Which came first? quiz</a><a href="#" data-surprise>Surprise me</a></div>
    <div><h4>Site</h4><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy Policy</a><a href="https://www.worldmoneyatlas.com" target="_blank" rel="noopener">World Money Atlas</a><a href="https://world-car-atlas.vercel.app" target="_blank" rel="noopener">World Car Atlas</a></div></div>
    <p class="legal">Lists and facts from Wikidata (CC0). Pictures from Wikimedia Commons under their authors' free licences. Titles, names and trademarks belong to their owners; this site only describes them and links to more information.</p></footer>`);
})();
