/* World Media Atlas: shared helpers, header, footer and the card used on every page */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const hue = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  // kind id -> [nav label, icon, colour, page title]
  const KINDS = {
    book: ["Books", "📚", "#ffb36b"], comic: ["Comics", "💥", "#ff5fa2"], film: ["Movies", "🎬", "#ff5d73"], tv: ["TV series", "📺", "#5ee0d0"],
    videogame: ["Video games", "🎮", "#9b6bff"], tabletop: ["Board games", "🎲", "#46e08a"], youtuber: ["YouTube", "▶️", "#ff4040"],
    streamer: ["Twitch", "🟣", "#a970ff"], web: ["Web videos", "🌐", "#4fb6ff"], podcast: ["Podcasts", "🎙️", "#ffd166"]
  };
  const commons = (f, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=" + (w || 360);
  const fmtN = n => n >= 1e9 ? (n / 1e9).toFixed(1).replace(/\.0$/, "") + "B" : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(n);
  // [title, qid, by, country, genre, year, picture, enwiki, languages, extra id, followers]
  function links(k, x) {
    const L = [[x[7] ? "https://en.wikipedia.org/wiki/" + encodeURIComponent(x[7].replace(/ /g, "_")) : "https://www.wikidata.org/wiki/Q" + x[1], x[7] ? "📖 Wikipedia" : "🗂️ Wikidata"]];
    const id = x[9], q = encodeURIComponent(x[0]);
    if (k === "film" || k === "tv") L.push([id ? "https://www.imdb.com/title/" + encodeURIComponent(id) + "/" : "https://www.imdb.com/find/?q=" + q, "🎞️ IMDb"]);
    if (k === "videogame") L.push([id ? "https://store.steampowered.com/app/" + encodeURIComponent(id) : "https://store.steampowered.com/search/?term=" + q, "🕹️ Steam"]);
    if (k === "tabletop") L.push([id ? "https://boardgamegeek.com/boardgame/" + encodeURIComponent(id) : "https://boardgamegeek.com/geeksearch.php?action=search&objecttype=boardgame&q=" + q, "🎲 BoardGameGeek"]);
    if (k === "book" || k === "comic") L.push([id ? "https://www.goodreads.com/book/show/" + encodeURIComponent(id) : "https://www.goodreads.com/search?q=" + q, "📗 Goodreads"]);
    if (k === "youtuber" && id) L.push(["https://www.youtube.com/channel/" + encodeURIComponent(id), "▶️ Channel"]);
    if (k === "streamer" && id) L.push(["https://www.twitch.tv/" + encodeURIComponent(id), "🟣 Twitch"]);
    if (k === "web" || k === "podcast") L.push(["https://www.youtube.com/results?search_query=" + q, "▶️ Watch"]);
    return L.map(([u, t]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("");
  }
  function card(k, x, rank) {
    const person = k === "youtuber" || k === "streamer", K = KINDS[k];
    const pic = x[6] ? `<img src="${commons(x[6])}" alt="${esc(x[0])}" loading="lazy" decoding="async" referrerpolicy="no-referrer" title="Picture: ${esc(x[6])} (Wikimedia Commons)" onerror="this.remove()">` : "";
    const meta = [x[2], x[3], person && x[10] ? fmtN(x[10]) + " followers" : x[4]].filter(Boolean).map(esc).join(" · ");
    return `<article class="card${person ? " person" : ""}${k === "web" || k === "podcast" ? " wide" : ""}">
      <a class="pic" href="${x[7] ? "https://en.wikipedia.org/wiki/" + encodeURIComponent(x[7].replace(/ /g, "_")) : "https://www.wikidata.org/wiki/Q" + x[1]}" target="_blank" rel="noopener">
        <span class="cover" style="--h:${hue(x[0])}"><span>${K[1]}</span><b>${esc(x[0])}</b><small>${esc(x[2] || K[0])}</small></span>${pic}
        ${rank ? `<span class="rank">#${rank}</span>` : ""}${x[5] ? `<span class="yr">${x[5] < 0 ? -x[5] + " BC" : x[5]}</span>` : ""}</a>
      <div class="body"><h3>${esc(x[0])}</h3><p class="meta">${meta || "&nbsp;"}</p><div class="links">${links(k, x)}</div></div></article>`;
  }
  window.MA = { esc, hue, KINDS, card, commons, fmtN };

  const page = document.body.dataset.page;
  const nav = [["index.html", "home", "Home"], ...Object.entries(KINDS).map(([k, v]) => ["browse.html?kind=" + k, k, v[0]]), ["about.html", "about", "About"]];
  document.body.insertAdjacentHTML("afterbegin", `<header class="site"><a class="logo" href="index.html"><img src="logo.svg" alt="" width="40" height="40"> WORLD MEDIA <b>ATLAS</b></a>
    <nav>${nav.map(([h, k, t]) => `<a class="nav-link${k === page ? " on" : ""}" href="${h}">${t}</a>`).join("")}</nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `<footer class="site"><div class="fgrid">
    <div><a class="logo" href="index.html"><img src="logo.svg" alt="" width="40" height="40"> WORLD MEDIA <b>ATLAS</b></a><p>A free guide to the world's best-known books, movies, TV series, games, online creators and more.</p></div>
    <div><h4>Read and watch</h4><a href="browse.html?kind=book">Books</a><a href="browse.html?kind=comic">Comics and manga</a><a href="browse.html?kind=film">Movies</a><a href="browse.html?kind=tv">TV series</a></div>
    <div><h4>Play and stream</h4><a href="browse.html?kind=videogame">Video games</a><a href="browse.html?kind=tabletop">Board games</a><a href="browse.html?kind=youtuber">YouTube</a><a href="browse.html?kind=streamer">Twitch</a><a href="browse.html?kind=web">Web videos</a><a href="browse.html?kind=podcast">Podcasts</a></div>
    <div><h4>Site</h4><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy Policy</a><a href="https://www.worldmoneyatlas.com" target="_blank" rel="noopener">World Money Atlas</a><a href="https://world-car-atlas.vercel.app" target="_blank" rel="noopener">World Car Atlas</a></div></div>
    <p class="legal">Lists from Wikidata (CC0). Pictures from Wikimedia Commons under their authors' free licences. Titles, names and trademarks belong to their owners; this site only describes them and links to more information.</p></footer>`);
})();
