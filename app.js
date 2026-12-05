(function () {
  "use strict";

  var STORAGE_KEY = "london-photo-walk-done";
  var KEY_STORAGE = "london-photo-walk-gmaps-key";
  var spots = window.SPOTS || [];
  var done = loadDone();
  var markers = {};
  var map = null;
  var mapLoaded = false;
  var routeBounds = null;
  var fittedVisible = false;

  // ---------- State ----------
  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveDone() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(done)); } catch (e) { /* ignore */ }
  }

  // ---------- Google Maps URLs (funktionieren ohne API-Key) ----------
  function coord(s) { return s.lat + "," + s.lng; }
  function fullRouteUrl() {
    return "https://www.google.com/maps/dir/" + spots.map(coord).join("/") + "/data=!4m2!4m1!3e2";
  }
  function navUrl(s) {
    return "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + encodeURIComponent(coord(s));
  }

  // ---------- Beispielfotos (Wikimedia Commons / Wikipedia) ----------
  var PHOTO_CACHE_KEY = "london-photo-walk-photos-v1";
  var photoCache = {};
  try { photoCache = JSON.parse(localStorage.getItem(PHOTO_CACHE_KEY)) || {}; } catch (e) { /* ignore */ }

  function commonsPath(file) { return encodeURIComponent(file.replace(/ /g, "_")); }

  // Liefert {src, href} über den Callback, oder null wenn kein Bild verfügbar ist.
  function getPhoto(s, cb) {
    var p = s.photo;
    if (!p) return cb(null);
    if (p.file) {
      return cb({
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/" + commonsPath(p.file) + "?width=640",
        href: "https://commons.wikimedia.org/wiki/File:" + commonsPath(p.file)
      });
    }
    if (p.wiki) {
      if (photoCache[p.wiki]) return cb(photoCache[p.wiki]);
      fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(p.wiki))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || !d.thumbnail) return cb(null);
          var res = {
            src: d.thumbnail.source.replace(/\/\d+px-/, "/640px-"),
            fallback: d.thumbnail.source,
            href: (d.content_urls && d.content_urls.mobile && d.content_urls.mobile.page) ||
              "https://en.wikipedia.org/wiki/" + encodeURIComponent(p.wiki)
          };
          photoCache[p.wiki] = res;
          try { localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(photoCache)); } catch (e) { /* ignore */ }
          cb(res);
        })
        .catch(function () { cb(null); });
      return;
    }
    cb(null);
  }

  function buildFigure(s, cssClass) {
    var fig = document.createElement("figure");
    fig.className = cssClass;
    fig.hidden = true;
    getPhoto(s, function (ph) {
      if (!ph) return;
      var a = document.createElement("a");
      a.href = ph.href;
      a.target = "_blank";
      a.rel = "noopener";
      var img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = "Beispielfoto: " + s.name;
      img.src = ph.src;
      img.onerror = function () {
        if (ph.fallback && img.src !== ph.fallback) { img.src = ph.fallback; }
        else { fig.hidden = true; }
      };
      a.appendChild(img);
      var cap = document.createElement("figcaption");
      cap.textContent = "So sieht's aus · Foto: Wikimedia Commons";
      fig.appendChild(a);
      fig.appendChild(cap);
      fig.hidden = false;
    });
    return fig;
  }

  // ---------- Liste ----------
  function renderList() {
    var list = document.getElementById("spots");
    list.innerHTML = "";
    spots.forEach(function (s, i) {
      var li = document.createElement("li");
      li.className = "spot" + (done[s.id] ? " is-done" : "");
      li.id = "spot-" + s.id;

      var label = document.createElement("label");
      label.className = "spot__check";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!done[s.id];
      cb.setAttribute("aria-label", s.name + " erledigt");
      cb.addEventListener("change", function () { toggle(s.id, cb.checked); });
      var box = document.createElement("span");
      box.className = "spot__box";
      box.textContent = i + 1;
      label.appendChild(cb);
      label.appendChild(box);

      var body = document.createElement("div");
      body.className = "spot__body";
      body.innerHTML =
        '<div class="spot__head"><h3></h3><span class="spot__time"></span></div>' +
        '<p class="spot__tip"></p>' +
        '<div class="spot__links">' +
        '<button type="button" class="link" data-action="show">Auf Karte zeigen</button>' +
        '<a class="link" target="_blank" rel="noopener">Navigation</a>' +
        "</div>";
      body.querySelector("h3").textContent = s.name;
      body.querySelector(".spot__time").textContent = "+" + s.time + " h";
      body.querySelector(".spot__tip").textContent = s.tip;
      body.querySelector("a").href = navUrl(s);
      body.querySelector('[data-action="show"]').addEventListener("click", function () { showOnMap(s); });
      body.insertBefore(buildFigure(s, "spot__photo"), body.querySelector(".spot__tip"));

      li.appendChild(label);
      li.appendChild(body);
      list.appendChild(li);
    });
    updateProgress();
  }

  function toggle(id, checked) {
    if (checked) done[id] = true; else delete done[id];
    saveDone();
    var li = document.getElementById("spot-" + id);
    if (li) li.classList.toggle("is-done", checked);
    updateMarker(id);
    updateProgress();
  }

  function updateProgress() {
    var count = spots.filter(function (s) { return done[s.id]; }).length;
    document.getElementById("progress-count").textContent = count + " / " + spots.length;
    document.getElementById("progress-fill").style.width = (spots.length ? (count / spots.length) * 100 : 0) + "%";
  }

  // ---------- Tabs (mobil) ----------
  function setView(view) {
    document.querySelectorAll(".tabs__btn").forEach(function (b) {
      var active = b.dataset.view === view;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active);
    });
    document.getElementById("view-list").classList.toggle("is-active", view === "list");
    document.getElementById("view-map").classList.toggle("is-active", view === "map");
    // Karte wurde evtl. im versteckten Tab initialisiert -> beim ersten Anzeigen neu einpassen
    if (view === "map" && map && routeBounds && !fittedVisible) {
      fittedVisible = true;
      map.fitBounds(routeBounds, 40);
    }
  }

  function showOnMap(s) {
    setView("map");
    if (map && markers[s.id]) {
      map.panTo({ lat: s.lat, lng: s.lng });
      map.setZoom(17);
      google.maps.event.trigger(markers[s.id], "click");
    }
    if (window.innerWidth >= 900) {
      document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // ---------- Google Map ----------
  function getApiKey() {
    var params = new URLSearchParams(location.search);
    var fromUrl = params.get("key");
    if (fromUrl) {
      try { localStorage.setItem(KEY_STORAGE, fromUrl); } catch (e) { /* ignore */ }
      params.delete("key");
      var clean = location.pathname + (params.toString() ? "?" + params : "") + location.hash;
      history.replaceState(null, "", clean);
      return fromUrl;
    }
    var stored = null;
    try { stored = localStorage.getItem(KEY_STORAGE); } catch (e) { /* ignore */ }
    return stored || (window.APP_CONFIG && window.APP_CONFIG.GOOGLE_MAPS_API_KEY) || "";
  }

  function showFallback() {
    document.getElementById("map").hidden = true;
    document.getElementById("map-fallback").hidden = false;
  }

  function loadMap() {
    var key = getApiKey();
    if (!key) { showFallback(); return; }
    window.gm_authFailure = showFallback;
    window.initLondonMap = initMap;
    var script = document.createElement("script");
    script.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(key) +
      "&callback=initLondonMap&language=de&region=GB&loading=async";
    script.async = true;
    script.onerror = showFallback;
    document.head.appendChild(script);
  }

  function markerIcon(s) {
    var isDone = !!done[s.id];
    return {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 13,
      fillColor: isDone ? "#012169" : "#C8102E",
      fillOpacity: 1,
      strokeColor: "#FFFFFF",
      strokeWeight: 3
    };
  }

  function updateMarker(id) {
    if (!mapLoaded || !markers[id]) return;
    var s = spots.filter(function (x) { return x.id === id; })[0];
    markers[id].setIcon(markerIcon(s));
  }

  function initMap() {
    mapLoaded = true;
    map = new google.maps.Map(document.getElementById("map"), {
      center: { lat: 51.5050, lng: -0.1100 },
      zoom: 14,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      gestureHandling: "greedy"
    });

    var info = new google.maps.InfoWindow();
    var bounds = new google.maps.LatLngBounds();

    spots.forEach(function (s, i) {
      var pos = { lat: s.lat, lng: s.lng };
      bounds.extend(pos);
      var m = new google.maps.Marker({
        position: pos,
        map: map,
        title: s.name,
        icon: markerIcon(s),
        label: { text: String(i + 1), color: "#FFFFFF", fontWeight: "700", fontSize: "12px" },
        zIndex: 10 + i
      });
      m.addListener("click", function () {
        var wrap = document.createElement("div");
        wrap.className = "info";
        var h = document.createElement("strong");
        h.textContent = (i + 1) + ". " + s.name;
        var p = document.createElement("p");
        p.textContent = s.tip;
        var btn = document.createElement("button");
        btn.className = "info__btn";
        btn.textContent = done[s.id] ? "✓ Erledigt – rückgängig" : "Als fotografiert markieren";
        btn.addEventListener("click", function () {
          var next = !done[s.id];
          var cb = document.querySelector("#spot-" + s.id + " input");
          if (cb) cb.checked = next;
          toggle(s.id, next);
          btn.textContent = next ? "✓ Erledigt – rückgängig" : "Als fotografiert markieren";
        });
        wrap.appendChild(h);
        wrap.appendChild(buildFigure(s, "info__photo"));
        wrap.appendChild(p);
        wrap.appendChild(btn);
        info.setContent(wrap);
        info.open({ map: map, anchor: m });
      });
      markers[s.id] = m;
    });

    routeBounds = bounds;
    if (document.getElementById("map").offsetWidth > 0) {
      fittedVisible = true;
      map.fitBounds(bounds, 40);
    }
    drawRoute();
  }

  function drawRoute() {
    var straight = function () {
      new google.maps.Polyline({
        path: spots.map(function (s) { return { lat: s.lat, lng: s.lng }; }),
        map: map,
        strokeColor: "#012169",
        strokeOpacity: 0.8,
        strokeWeight: 4,
        icons: [{ icon: { path: "M 0,-1 0,1", strokeOpacity: 1, scale: 3 }, offset: "0", repeat: "14px" }]
      });
    };

    var service = new google.maps.DirectionsService();
    var renderer = new google.maps.DirectionsRenderer({
      map: map,
      suppressMarkers: true,
      preserveViewport: true,
      polylineOptions: { strokeColor: "#012169", strokeOpacity: 0.85, strokeWeight: 5 }
    });

    service.route({
      origin: { lat: spots[0].lat, lng: spots[0].lng },
      destination: { lat: spots[spots.length - 1].lat, lng: spots[spots.length - 1].lng },
      waypoints: spots.slice(1, -1).map(function (s) {
        return { location: { lat: s.lat, lng: s.lng }, stopover: true };
      }),
      optimizeWaypoints: false,
      travelMode: google.maps.TravelMode.WALKING
    }, function (result, status) {
      if (status === "OK") {
        renderer.setDirections(result);
        var meters = 0, seconds = 0;
        result.routes[0].legs.forEach(function (l) { meters += l.distance.value; seconds += l.duration.value; });
        var el = document.querySelector(".hero__route");
        el.textContent = "Victoria Station → Tower Bridge · " + (meters / 1000).toFixed(1).replace(".", ",") +
          " km · ca. " + Math.round(seconds / 60) + " Min. reine Gehzeit";
      } else {
        straight();
      }
    });
  }

  // ---------- Init ----------
  document.querySelectorAll(".tabs__btn").forEach(function (b) {
    b.addEventListener("click", function () { setView(b.dataset.view); });
  });
  document.getElementById("reset").addEventListener("click", function () {
    if (!confirm("Alle Häkchen zurücksetzen?")) return;
    done = {};
    saveDone();
    renderList();
    spots.forEach(function (s) { updateMarker(s.id); });
  });
  document.getElementById("open-gmaps").href = fullRouteUrl();
  document.getElementById("open-gmaps-fallback").href = fullRouteUrl();

  renderList();
  loadMap();
})();
