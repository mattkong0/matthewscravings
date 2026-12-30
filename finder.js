/* finder.js - nearby eateries, filtered by cuisine. Needs eateries.js loaded first. */
(function () {
  var state = { loc: null, cuisine: "All", sort: "name", radius: 25 };

  var $chips = document.getElementById("chips");
  var $results = document.getElementById("results");
  var $count = document.getElementById("count");
  var $status = document.getElementById("loc-status");
  var $sort = document.getElementById("sort");
  var $radius = document.getElementById("radius");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Haversine distance in miles
  function miles(a, b) {
    var R = 3958.8, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function buildChips() {
    var counts = {};
    EATERIES.forEach(function (e) { counts[e.cuisine] = (counts[e.cuisine] || 0) + 1; });
    var names = ["All"].concat(Object.keys(counts).sort());
    $chips.innerHTML = names.map(function (n) {
      var c = n === "All" ? EATERIES.length : counts[n];
      return '<button type="button" class="chip' + (n === state.cuisine ? " active" : "") +
             '" data-cuisine="' + esc(n) + '" aria-pressed="' + (n === state.cuisine) + '">' +
             esc(n) + ' <span class="chip-n">' + c + "</span></button>";
    }).join("");
  }

  function render() {
    var list = EATERIES.map(function (e) {
      return Object.assign({}, e, { d: state.loc ? miles(state.loc, e) : null });
    }).filter(function (e) {
      if (state.cuisine !== "All" && e.cuisine !== state.cuisine) return false;
      if (state.loc && state.radius > 0 && e.d > state.radius) return false;
      return true;
    });

    list.sort(function (a, b) {
      if (state.sort === "distance" && state.loc) return a.d - b.d;
      if (state.sort === "cuisine") return a.cuisine.localeCompare(b.cuisine) || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });

    $count.textContent = list.length + (list.length === 1 ? " spot" : " spots") +
      (state.cuisine !== "All" ? " · " + state.cuisine : "") +
      (state.loc && state.radius > 0 ? " · within " + state.radius + " mi" : "");

    if (!list.length) {
      $results.innerHTML = '<div class="empty"><h3>Nothing here yet</h3><p>Try a bigger radius or a different cuisine' +
        ' - or pick "Any distance".</p></div>';
      return;
    }

    $results.innerHTML = list.map(function (e, i) {
      var dist = e.d == null ? "" : '<span class="dist">' + (e.d < 10 ? e.d.toFixed(1) : Math.round(e.d)) + " mi away</span>";
      var dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(e.name + " " + e.city);
      return '<div class="col-xs-4"><article class="eatery">' +
        '<div class="eatery-top"><span class="tag">' + esc(e.cuisine) + "</span>" + dist + "</div>" +
        "<h2>" + esc(e.name) + "</h2>" +
        '<p class="city">' + esc(e.city) + "</p>" +
        '<p class="tip">' + esc(e.tip) + "</p>" +
        '<a href="' + esc(e.url) + '" target="_blank" rel="noopener"><button type="button">Check it Out!</button></a> ' +
        '<a class="dir" href="' + esc(dir) + '" target="_blank" rel="noopener">Directions</a>' +
        "</article></div>" +
        ((i + 1) % 3 === 0 ? '<div class="clearfix"></div>' : "");
    }).join("");
  }

  function setLocation(lat, lng, label) {
    state.loc = { lat: lat, lng: lng };
    state.sort = "distance";
    $sort.value = "distance";
    $sort.querySelector('option[value="distance"]').disabled = false;
    $status.textContent = "Showing eateries near " + label + ".";
    render();
  }

  function useMyLocation() {
    if (!navigator.geolocation) { $status.textContent = "Your browser can't share location. Search by city instead."; return; }
    $status.textContent = "Finding you…";
    navigator.geolocation.getCurrentPosition(
      function (p) { setLocation(p.coords.latitude, p.coords.longitude, "you"); },
      function () { $status.textContent = "Location was blocked. Allow it in your browser, or search by city instead."; },
      { timeout: 10000 }
    );
  }

  function searchPlace(q) {
    if (!q.trim()) return;
    $status.textContent = "Searching…";
    fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(q))
      .then(function (r) { return r.json(); })
      .then(function (rows) {
        if (!rows.length) { $status.textContent = 'Couldn\'t find "' + q + '". Try a city or ZIP code.'; return; }
        setLocation(parseFloat(rows[0].lat), parseFloat(rows[0].lon), rows[0].display_name.split(",").slice(0, 2).join(","));
      })
      .catch(function () { $status.textContent = "Search failed. Check your connection and try again."; });
  }

  function clearLocation() {
    state.loc = null;
    if (state.sort === "distance") { state.sort = "name"; $sort.value = "name"; }
    $sort.querySelector('option[value="distance"]').disabled = true;
    $status.textContent = "";
    render();
  }

  $chips.addEventListener("click", function (ev) {
    var b = ev.target.closest(".chip");
    if (!b) return;
    state.cuisine = b.getAttribute("data-cuisine");
    buildChips();
    render();
  });
  $sort.addEventListener("change", function () { state.sort = $sort.value; render(); });
  $radius.addEventListener("change", function () { state.radius = parseInt($radius.value, 10); render(); });
  document.getElementById("use-loc").addEventListener("click", useMyLocation);
  document.getElementById("clear-loc").addEventListener("click", clearLocation);
  document.getElementById("place-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    searchPlace(document.getElementById("place-q").value);
  });

  $sort.querySelector('option[value="distance"]').disabled = true;
  buildChips();
  render();
})();
