(function () {
  "use strict";

  var CITY_MARKER = {
    radius: 7,
    fillColor: "#e63946",
    color: "#ffffff",
    weight: 2,
    opacity: 1,
    fillOpacity: 0.9,
  };

  function getIso(props) {
    var iso = props.ISO_A3;
    if (iso && iso !== "-99") return iso;
    return props.ADM0_A3 || "";
  }

  function parseJsonScript(id) {
    var el = document.getElementById(id);
    if (!el || !el.textContent.trim()) return [];
    try {
      var data = JSON.parse(el.textContent);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      console.warn("travel-map: could not parse " + id, e);
      return [];
    }
  }

  function indexVisits(list) {
    var byIso = {};
    list.forEach(function (row) {
      if (row && row.iso_a3) byIso[row.iso_a3] = row;
    });
    return byIso;
  }

  function asNumber(v) {
    if (typeof v === "number" && !isNaN(v)) return v;
    if (typeof v === "string" && v.trim() !== "") {
      var n = parseFloat(v);
      return isNaN(n) ? null : n;
    }
    return null;
  }

  function normalizeCity(c) {
    if (!c || typeof c.name !== "string") return null;
    var lat = asNumber(c.lat);
    var lng = asNumber(c.lng);
    if (lat === null || lng === null) return null;
    var copy = {};
    Object.keys(c).forEach(function (k) {
      copy[k] = c[k];
    });
    copy.lat = lat;
    copy.lng = lng;
    return copy;
  }

  function parseCities() {
    return parseJsonScript("travel-cities-json")
      .map(normalizeCity)
      .filter(function (c) {
        return c !== null;
      });
  }

  function groupCitiesByIso(cities) {
    var map = {};
    cities.forEach(function (c) {
      if (!c.country_iso) return;
      if (!map[c.country_iso]) map[c.country_iso] = [];
      map[c.country_iso].push(c);
    });
    return map;
  }

  /** Country is “visited” (blue fill) if listed in travel_visits or has any city pin. */
  function buildVisitedIsoSet(visitsByIso, cities) {
    var set = {};
    Object.keys(visitsByIso).forEach(function (k) {
      set[k] = true;
    });
    cities.forEach(function (c) {
      if (c.country_iso) set[c.country_iso] = true;
    });
    return set;
  }

  function countryStyle(feature, visitedIsoSet) {
    var iso = getIso(feature.properties);
    var visited = visitedIsoSet[iso];
    return {
      fillColor: visited ? "#2a6f97" : "#cfe2f3",
      weight: 0.6,
      opacity: 1,
      color: "#5c6b7a",
      fillOpacity: visited ? 0.72 : 0.45,
    };
  }

  function appendTripsAndJournals(panel, record) {
    if (!record || !record.trips || !record.trips.length) return false;
    record.trips.forEach(function (trip) {
      var block = document.createElement("dl");
      block.className = "travel-trip";
      if (trip.dates) {
        var dt = document.createElement("dt");
        dt.textContent = "When";
        var dd = document.createElement("dd");
        dd.textContent = trip.dates;
        block.appendChild(dt);
        block.appendChild(dd);
      }
      if (trip.notes) {
        var dtN = document.createElement("dt");
        dtN.textContent = "Notes";
        var ddN = document.createElement("dd");
        ddN.textContent = trip.notes;
        block.appendChild(dtN);
        block.appendChild(ddN);
      }
      panel.appendChild(block);
    });

    if (record.journals && record.journals.length) {
      var ul = document.createElement("ul");
      ul.className = "travel-journals";
      var cap = document.createElement("p");
      cap.style.marginTop = "0.5rem";
      cap.style.fontWeight = "600";
      cap.textContent = "Journal & pages";
      panel.appendChild(cap);
      record.journals.forEach(function (j) {
        if (!j || !j.url) return;
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = j.url;
        a.textContent = j.label || j.url;
        li.appendChild(a);
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }
    return true;
  }

  function renderCityPanel(panel, city) {
    panel.innerHTML = "";
    var h2 = document.createElement("h2");
    h2.textContent = city.name;
    panel.appendChild(h2);
    if (city.country_name || city.country_iso) {
      var sub = document.createElement("p");
      sub.className = "travel-map-panel__meta";
      sub.textContent = city.country_name || city.country_iso || "";
      panel.appendChild(sub);
    }
    var hadTrips = appendTripsAndJournals(panel, city);
    if (!hadTrips) {
      var p = document.createElement("p");
      p.textContent =
        "Add trips (and optional journals) for this city in _data/travel_cities.yml.";
      panel.appendChild(p);
    }
  }

  function renderCountryPanel(panel, countryName, iso, record, citiesHere) {
    panel.innerHTML = "";
    var h2 = document.createElement("h2");
    h2.textContent = countryName || iso || "Country";
    panel.appendChild(h2);

    var hadCountryTrips = appendTripsAndJournals(panel, record);

    if (citiesHere && citiesHere.length) {
      var cap = document.createElement("p");
      cap.style.fontWeight = "600";
      cap.style.marginTop = hadCountryTrips ? "1rem" : "0";
      cap.textContent = "Cities on the map";
      panel.appendChild(cap);
      var hint = document.createElement("p");
      hint.style.fontSize = "0.9rem";
      hint.style.marginTop = "0.25rem";
      hint.textContent = "Red pins — click a pin for that city’s notes.";
      panel.appendChild(hint);
      var ul = document.createElement("ul");
      ul.className = "travel-city-list";
      citiesHere.forEach(function (c) {
        var li = document.createElement("li");
        li.textContent = c.name;
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }

    if (!hadCountryTrips && (!citiesHere || !citiesHere.length)) {
      var p = document.createElement("p");
      p.textContent =
        "No visit details yet. Add this country to _data/travel_visits.yml and/or add cities in _data/travel_cities.yml (with country_iso matching this country’s code).";
      panel.appendChild(p);
    }
  }

  function addCityMarkers(map, cities, panel, afterRender) {
    var group = L.layerGroup();
    cities.forEach(function (c) {
      var m = L.circleMarker([c.lat, c.lng], CITY_MARKER);
      m.bindTooltip(c.name, { direction: "top", offset: [0, -6] });
      m.on("click", function (e) {
        L.DomEvent.stopPropagation(e);
        renderCityPanel(panel, c);
        if (typeof afterRender === "function") afterRender();
      });
      m.addTo(group);
    });
    group.addTo(map);
    return group;
  }

  function init() {
    if (typeof L === "undefined") {
      console.warn("travel-map: Leaflet not loaded");
      return;
    }
    var root = document.getElementById("travel-map-root");
    var mapEl = document.getElementById("travel-map");
    var popup = document.getElementById("travel-map-popup");
    var panel = document.getElementById("travel-map-panel");
    if (!root || !mapEl || !popup || !panel) return;

    var closeBtn = popup.querySelector(".travel-map-popup__close");
    var backdrop = popup.querySelector(".travel-map-popup__backdrop");

    function openDetailPopup() {
      popup.removeAttribute("hidden");
      if (closeBtn && typeof closeBtn.focus === "function") {
        closeBtn.focus();
      }
    }

    function closeDetailPopup() {
      popup.setAttribute("hidden", "");
    }

    if (backdrop) backdrop.addEventListener("click", closeDetailPopup);
    if (closeBtn) closeBtn.addEventListener("click", closeDetailPopup);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (popup.hasAttribute("hidden")) return;
      e.preventDefault();
      closeDetailPopup();
    });

    var geoUrl = root.getAttribute("data-geojson");
    if (!geoUrl) return;

    var visitsList = parseJsonScript("travel-visits-json");
    var visitsByIso = indexVisits(visitsList);
    var cities = parseCities();
    var citiesByIso = groupCitiesByIso(cities);
    var visitedIsoSet = buildVisitedIsoSet(visitsByIso, cities);

    var map = L.map(mapEl, {
      scrollWheelZoom: true,
      worldCopyJump: true,
    }).setView([20, 0], 2);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
          '&copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    fetch(geoUrl)
      .then(function (r) {
        if (!r.ok) throw new Error("GeoJSON fetch failed");
        return r.json();
      })
      .then(function (geojson) {
        var layer = L.geoJSON(geojson, {
          style: function (feature) {
            return countryStyle(feature, visitedIsoSet);
          },
          onEachFeature: function (feature, lyr) {
            lyr.on({
              click: function () {
                var props = feature.properties || {};
                var iso = getIso(props);
                var name = props.NAME || props.ADMIN || iso;
                renderCountryPanel(panel, name, iso, visitsByIso[iso], citiesByIso[iso]);
                openDetailPopup();
              },
            });
          },
        }).addTo(map);

        /* Markers after polygons so pins stay clickable on top of filled countries. */
        if (cities.length) addCityMarkers(map, cities, panel, openDetailPopup);

        try {
          var b = layer.getBounds();
          cities.forEach(function (c) {
            b.extend([c.lat, c.lng]);
          });
          map.fitBounds(b, { padding: [20, 20], maxZoom: cities.length === 1 ? 8 : 6 });
        } catch (e) {
          /* ignore */
        }

        function reflowMap() {
          map.invalidateSize();
        }
        reflowMap();
        setTimeout(reflowMap, 100);
        setTimeout(reflowMap, 400);
        window.addEventListener("resize", reflowMap);
      })
      .catch(function (err) {
        console.error(err);
        panel.innerHTML =
          "<h2>Map data</h2><p>Could not load country boundaries. Check the GeoJSON path and network.</p>";
        openDetailPopup();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
