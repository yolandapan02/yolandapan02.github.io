(function () {
  "use strict";

  function getIso(props) {
    var iso = props.ISO_A3;
    if (iso && iso !== "-99") return iso;
    return props.ADM0_A3 || "";
  }

  function parseVisits() {
    var el = document.getElementById("travel-visits-json");
    if (!el || !el.textContent.trim()) return [];
    try {
      return JSON.parse(el.textContent);
    } catch (e) {
      console.warn("travel-map: could not parse visits JSON", e);
      return [];
    }
  }

  function indexVisits(list) {
    var byIso = {};
    if (!Array.isArray(list)) return byIso;
    list.forEach(function (row) {
      if (row && row.iso_a3) byIso[row.iso_a3] = row;
    });
    return byIso;
  }

  function countryStyle(feature, visitsByIso) {
    var iso = getIso(feature.properties);
    var visited = visitsByIso[iso];
    return {
      fillColor: visited ? "#2a6f97" : "#cfe2f3",
      weight: 0.6,
      opacity: 1,
      color: "#5c6b7a",
      fillOpacity: visited ? 0.72 : 0.45,
    };
  }

  function renderPanel(panel, name, iso, record) {
    panel.innerHTML = "";

    var h2 = document.createElement("h2");
    h2.textContent = name || iso || "Country";
    panel.appendChild(h2);

    if (!record || !record.trips || !record.trips.length) {
      var p = document.createElement("p");
      p.textContent =
        "No visit details logged yet. Add an entry with the same iso_a3 in _data/travel_visits.yml to show dates and notes here.";
      panel.appendChild(p);
      return;
    }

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
  }

  function init() {
    if (typeof L === "undefined") {
      console.warn("travel-map: Leaflet not loaded");
      return;
    }
    var root = document.getElementById("travel-map-root");
    var mapEl = document.getElementById("travel-map");
    var panel = document.getElementById("travel-map-panel");
    if (!root || !mapEl || !panel) return;

    var geoUrl = root.getAttribute("data-geojson");
    if (!geoUrl) return;

    var visitsByIso = indexVisits(parseVisits());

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
            return countryStyle(feature, visitsByIso);
          },
          onEachFeature: function (feature, lyr) {
            lyr.on({
              click: function () {
                var props = feature.properties || {};
                var iso = getIso(props);
                var name = props.NAME || props.ADMIN || iso;
                renderPanel(panel, name, iso, visitsByIso[iso]);
              },
            });
          },
        }).addTo(map);

        try {
          map.fitBounds(layer.getBounds(), { padding: [12, 12], maxZoom: 5 });
        } catch (e) {
          /* ignore fit errors */
        }
      })
      .catch(function (err) {
        console.error(err);
        panel.innerHTML =
          "<h2>Map data</h2><p>Could not load country boundaries. Check the GeoJSON path and network.</p>";
      });

    map.on("click", function (e) {
      if (e.originalEvent && e.originalEvent.target === map.getContainer()) {
        /* only clear when clicking empty ocean is hard; skip */
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
