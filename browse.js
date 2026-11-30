/* Browse one kind of media: search, filters, sort and a picture grid */
(function () {
  "use strict";
  const { KINDS, card, esc } = MA, $ = s => document.querySelector(s);
  const P = new URLSearchParams(location.search);
  const kind = MEDIA_TYPES[P.get("kind")] ? P.get("kind") : "film";
  const T = MEDIA_TYPES[kind], K = KINDS[kind];
  const person = kind === "youtuber" || kind === "streamer";
  const LEADS = {
    book: "Novels, poems, plays and other books with Wikipedia articles in many languages, from ancient epics to today's best sellers.",
    comic: "Comic books, graphic novels, manga and comic strips.", film: "Feature films, animated films and documentaries known around the world.",
    tv: "TV series, miniseries and animated series.", videogame: "Video games and game series, from arcade classics to today's hits.",
    tabletop: "Board games, card games and tabletop role-playing games, from chess and Go to Catan and Dungeons & Dragons.",
    youtuber: "People known for their YouTube channels.", streamer: "People known for streaming on Twitch.",
    web: "Viral videos, web series and Internet memes.", podcast: "Podcasts with Wikipedia articles."
  };
  document.body.dataset.page = kind; document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "browse.html?kind=" + kind));
  document.title = T.n + " · World Media Atlas";
  $("#bkick").textContent = K[1] + " " + K[0]; $("#btitle").textContent = T.n; $("#blead").textContent = LEADS[kind] || "";
  $("#bnote").innerHTML = `This list has every ${esc(T.n.toLowerCase().replace(/s$/, ""))} on <a href="https://www.wikidata.org" target="_blank" rel="noopener">Wikidata</a> with Wikipedia articles in at least ${T.min} languages, so it leans towards the best-known. Pictures are freely licensed files from Wikimedia Commons (film posters and book covers are usually not free, so many titles show a coloured card instead).`;
  if (!person) $("#sort").querySelector('option[value="f"]').remove();
  const st = { q: "", genre: "", country: "", decade: "", sort: P.get("sort") || "s", pics: false, limit: 60 };
  $("#sort").value = st.sort;
  const s = document.createElement("script"); s.src = "data-" + kind + ".js"; s.onload = start; s.onerror = () => { $("#count").textContent = "This list could not load. Check your connection and try again."; }; document.head.appendChild(s);
  $("#count").textContent = "Loading…";
  function start() {
    const all = MEDIA[kind];
    const tally = i => { const m = {}; all.forEach(x => { if (x[i]) m[x[i]] = (m[x[i]] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
    $("#genre").innerHTML = `<option value="">All ${person ? "fields" : "genres"}</option>` + tally(4).slice(0, 80).map(([g, n]) => `<option value="${esc(g)}">${esc(g)} (${n})</option>`).join("");
    $("#country").innerHTML = `<option value="">All countries</option>` + tally(3).map(([c, n]) => `<option value="${esc(c)}">${esc(c)} (${n})</option>`).join("");
    const decs = [...new Set(all.map(x => x[5] ? Math.floor(x[5] / 10) * 10 : null).filter(d => d != null))].sort((a, b) => b - a);
    $("#decade").innerHTML = `<option value="">Any time</option>` + decs.map(d => `<option value="${d}">${d < 0 ? -d + "s BC" : d + "s"}</option>`).join("");
    render();
  }
  function render() {
    const all = MEDIA[kind]; if (!all) return;
    const q = st.q.toLowerCase();
    let list = all.map((x, i) => [x, i + 1]).filter(([x]) => (!st.pics || x[6]) && (!st.genre || x[4] === st.genre) && (!st.country || x[3] === st.country) &&
      (!st.decade || (x[5] && Math.floor(x[5] / 10) * 10 === +st.decade)) && (!q || [x[0], x[2], x[3], x[4]].join(" ").toLowerCase().includes(q)));
    if (st.sort === "n") list.sort((a, b) => a[0][0].localeCompare(b[0][0], "en", { numeric: true, sensitivity: "base" }));
    else if (st.sort === "y") list = list.filter(([x]) => x[5]).sort((a, b) => a[0][5] - b[0][5]);
    else if (st.sort === "-y") list = list.filter(([x]) => x[5]).sort((a, b) => b[0][5] - a[0][5]);
    else if (st.sort === "f") list = list.filter(([x]) => x[10]).sort((a, b) => b[0][10] - a[0][10]);
    const shown = list.slice(0, st.limit);
    $("#count").textContent = `${list.length.toLocaleString("en")} of ${all.length.toLocaleString("en")} ${T.n.toLowerCase()}` + (list.length > shown.length ? `, showing ${shown.length}` : "");
    $("#grid").innerHTML = shown.map(([x, r]) => card(kind, x, st.sort === "s" ? r : 0)).join("") || `<p class="muted">Nothing matches. Try another word or clear the filters.</p>`;
    $("#more").hidden = list.length <= shown.length;
  }
  $("#q").addEventListener("input", e => { st.q = e.target.value.trim(); st.limit = 60; render(); });
  ["genre", "country", "decade", "sort"].forEach(k => $("#" + k).addEventListener("change", e => { st[k] = e.target.value; st.limit = 60; render(); }));
  $("#pics").addEventListener("change", e => { st.pics = e.target.checked; st.limit = 60; render(); });
  $("#more").addEventListener("click", () => { st.limit += 60; render(); });
})();
