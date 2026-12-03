/* SHARE Fellowship — page logic. Content lives in js/data.js; you should not need to edit this file. */
(function () {
  "use strict";

  var DATA = window.FELLOWSHIP || { years: {} };
  var COLORS = ["#a4d7e7", "#ff3366", "#ffd545", "#00adee", "#f07f2e"];
  var years = Object.keys(DATA.years).sort(function (a, b) { return b - a; }); // newest first
  var currentYear = null;

  var $ = function (id) { return document.getElementById(id); };
  var yearsNav = $("years"), cards = $("cards"), listView = $("list-view"), profileView = $("profile-view");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n/).filter(Boolean).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  function initials(name) {
    return String(name || "?").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  }

  // Placeholder portrait: colored block, pixel squares and initials (used when "photo" is empty)
  function placeholder(f, i) {
    var c = COLORS[i % COLORS.length], seed = 0, sq = "";
    for (var k = 0; k < f.id.length; k++) seed = (seed * 31 + f.id.charCodeAt(k)) % 9973;
    for (var n = 0; n < 9; n++) {
      seed = (seed * 16807) % 2147483647;
      var x = (seed % 10) * 40, y = ((seed >> 4) % 8) * 40;
      sq += '<rect x="' + x + '" y="' + y + '" width="40" height="40" fill="#000" opacity="' + (n % 3 ? .08 : .16) + '"/>';
    }
    return '<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Photo placeholder for ' + esc(f.name) + '">' +
      '<rect width="400" height="320" fill="' + c + '"/>' + sq +
      '<circle cx="200" cy="300" r="120" fill="#000" opacity=".85"/>' +
      '<circle cx="200" cy="140" r="62" fill="#000" opacity=".85"/>' +
      '<text x="200" y="162" text-anchor="middle" font-family="Chakra Petch, monospace" font-weight="700" font-size="58" fill="' + c + '">' + esc(initials(f.name)) + '</text></svg>';
  }
  function photo(f, i) {
    return f.photo ? '<img src="' + esc(f.photo) + '" alt="Photo of ' + esc(f.name) + '" loading="lazy">' : placeholder(f, i);
  }

  function renderYears() {
    yearsNav.innerHTML = years.map(function (y) {
      return '<button class="year-btn" type="button" data-year="' + esc(y) + '" aria-current="' + (y === currentYear) + '">' + esc(y) + '</button>';
    }).join("");
  }

  function renderList(year) {
    var y = DATA.years[year] || { fellows: [] };
    $("year-title").textContent = year;
    $("year-intro").textContent = y.intro || "";
    if (!y.fellows.length) { cards.innerHTML = '<p class="empty">Fellows for ' + esc(year) + ' will be announced soon.</p>'; return; }
    cards.innerHTML = y.fellows.map(function (f, i) {
      return '<a class="card" href="#' + esc(year) + '-' + esc(f.id) + '" style="--i:' + i + ';--c:' + COLORS[i % COLORS.length] + '">' +
        '<div class="card-body"><h3 class="card-name">' + esc(f.name) + '</h3>' +
        '<p class="card-project">' + esc(f.projectTitle) + '</p>' +
        '<span class="card-more">View profile <span>&rarr;</span></span></div></a>';
    }).join("");
  }

  function renderProfile(year, f, i) {
    var out = f.outputUrl ? '<a class="output-btn" href="' + esc(f.outputUrl) + '" target="_blank" rel="noopener">' + esc(f.outputLabel || "See the final output") + ' <span aria-hidden="true">&#8599;</span></a>' : "";
    var pic = f.photo ? '<div class="profile-photo" style="--c:' + COLORS[i % COLORS.length] + '">' + photo(f, i) + '</div>' : "";
    $("profile").className = "profile" + (f.photo ? "" : " no-photo");
    $("profile").innerHTML = pic +
      '<div class="profile-text">' +
        '<span class="profile-year">Fellow ' + esc(year) + '</span>' +
        '<h2 class="profile-name">' + esc(f.name) + '</h2>' +
        (f.from ? '<p class="profile-from">' + esc(f.from) + '</p>' : "") +
        '<h3>About</h3>' + paragraphs(f.bio) +
        '<h3>Project</h3><p class="profile-project-title">' + esc(f.projectTitle) + '</p>' + paragraphs(f.project) +
        out +
      '</div>';
    $("back").setAttribute("href", "#" + year);
    document.title = f.name + " — SHARE Digital Security Fellowship " + year;
  }

  // Fade the old view out, then show the new one (CSS does the fade-in)
  function swap(show, hide, fill) {
    var visible = !hide.hidden ? hide : (!show.hidden ? show : null);
    var done = function () {
      fill();
      hide.hidden = true;
      show.hidden = false;
      show.classList.remove("leaving");
      // restart the entry animation
      show.style.animation = "none"; void show.offsetWidth; show.style.animation = "";
    };
    if (visible && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      visible.classList.add("leaving");
      setTimeout(function () { visible.classList.remove("leaving"); done(); }, 220);
    } else { done(); }
  }

  // Routes: "#2026" = list for a year, "#2026-fellow-id" = profile
  function route() {
    var hash = decodeURIComponent(location.hash.slice(1));
    var m = hash.match(/^(\d{4})(?:-(.+))?$/);
    var year = m && DATA.years[m[1]] ? m[1] : years[0];
    var id = m && m[2];
    var changedYear = year !== currentYear;
    currentYear = year;
    renderYears();

    var list = DATA.years[year] ? DATA.years[year].fellows : [];
    var idx = id ? list.findIndex(function (f) { return f.id === id; }) : -1;

    if (idx > -1) {
      swap(profileView, listView, function () { renderProfile(year, list[idx], idx); });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.title = "SHARE Digital Security Fellowship " + year;
      if (changedYear || listView.hidden) swap(listView, profileView, function () { renderList(year); });
    }
  }

  yearsNav.addEventListener("click", function (e) {
    var b = e.target.closest(".year-btn");
    if (b) location.hash = b.dataset.year;
  });
  window.addEventListener("hashchange", route);

  if (!years.length) { cards.innerHTML = '<p class="empty">No fellows yet.</p>'; return; }
  route();
})();
