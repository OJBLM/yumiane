/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var locInput = document.getElementById("loc-main-input");
      var locValidate = document.getElementById("loc-main-validate");
      var locGeo = document.getElementById("loc-main-geo");
      var locStatus = document.getElementById("loc-main-status");
      var locRow = locInput ? locInput.closest(".meno-city-pill-row") : null;

      var defaultStatusText = "La géolocalisation s'applique à tous les liens de proximité de la page. Elle reste facultative, interroge uniquement geo.api.gouv.fr pour identifier votre commune et n'est pas enregistrée par Yumiane.";

      function setLocState(state) {
        if (locRow) {
          locRow.classList.remove("is-loading", "is-validated");
          if (state === "loading") locRow.classList.add("is-loading");
          if (state === "validated") locRow.classList.add("is-validated");
        }
        if (locGeo) {
          locGeo.classList.toggle("is-loading", state === "loading");
          locGeo.disabled = state === "loading";
        }
      }

      function updateSearchLinks(rawCity) {
        var city = (rawCity || "").trim();

        var sosAround = document.getElementById("link-sos-around");
        var subSosAround = document.getElementById("sub-sos-around");
        var mapsPharmacies = document.getElementById("link-maps-pharmacies");
        var subMapsPharmacies = document.getElementById("sub-maps-pharmacies");

        var mapsMed = document.getElementById("link-maps-med");
        var subMapsMed = document.getElementById("sub-maps-med");
        var mapsPsy = document.getElementById("link-maps-psy");
        var subMapsPsy = document.getElementById("sub-maps-psy");

        var mapsDouce = document.getElementById("link-maps-douce");
        var subMapsDouce = document.getElementById("sub-maps-douce");

        var coachYoga = document.getElementById("link-coach-yoga");
        var subCoachYoga = document.getElementById("sub-coach-yoga");
        var coachFitness = document.getElementById("link-coach-fitness");
        var subCoachFitness = document.getElementById("sub-coach-fitness");
        var coachReeduc = document.getElementById("link-coach-reeduc");
        var subCoachReeduc = document.getElementById("sub-coach-reeduc");

        var localizedLinks = [
          sosAround,
          mapsPharmacies,
          mapsMed,
          mapsPsy,
          mapsDouce,
          coachYoga,
          coachFitness,
          coachReeduc
        ];

        localizedLinks.forEach(function (linkEl) {
          if (!linkEl) return;
          linkEl.classList.toggle("is-loc-active", Boolean(city));
        });

        if (city) {
          if (sosAround) sosAround.href = "https://www.google.com/maps/search/" + encodeURIComponent("SOS Medecins " + city);
          if (subSosAround) subSosAround.textContent = "Redirection Google / Maps — SOS Médecins autour de " + city;

          if (mapsPharmacies) mapsPharmacies.href = "https://www.google.com/maps/search/" + encodeURIComponent("pharmacie " + city);
          if (subMapsPharmacies) subMapsPharmacies.textContent = "Redirection Google / Maps — Pharmacies autour de " + city;

          if (mapsMed) mapsMed.href = "https://www.google.com/maps/search/" + encodeURIComponent("medecin " + city);
          if (subMapsMed) subMapsMed.textContent = "Redirection Google / Maps — Médecins autour de " + city;

          if (mapsPsy) mapsPsy.href = "https://www.google.com/maps/search/" + encodeURIComponent("psychologue " + city);
          if (subMapsPsy) subMapsPsy.textContent = "Redirection Google / Maps — Psychologues autour de " + city;

          if (mapsDouce) mapsDouce.href = "https://www.google.com/maps/search/" + encodeURIComponent("medecine douce osteopathe " + city);
          if (subMapsDouce) subMapsDouce.textContent = "Redirection Google / Maps — Praticiens autour de " + city;

          if (coachYoga) coachYoga.href = "https://www.google.com/maps/search/" + encodeURIComponent("yoga doux yin yoga " + city);
          if (subCoachYoga) subCoachYoga.textContent = "Redirection Google / Maps — Yoga doux / Yin yoga autour de " + city;

          if (coachFitness) coachFitness.href = "https://www.google.com/maps/search/" + encodeURIComponent("remise en forme douce pilates " + city);
          if (subCoachFitness) subCoachFitness.textContent = "Redirection Google / Maps — Remise en forme / Pilates autour de " + city;

          if (coachReeduc) coachReeduc.href = "https://www.google.com/maps/search/" + encodeURIComponent("reeducation kinesitherapie douce " + city);
          if (subCoachReeduc) subCoachReeduc.textContent = "Redirection Google / Maps — Rééducation / Kinésithérapie autour de " + city;
        } else {
          if (sosAround) sosAround.href = "https://www.google.com/maps/search/SOS+Medecins";
          if (subSosAround) subSosAround.textContent = "Redirection Google / Maps — Renseignez ou géolocalisez une ville pour cibler votre secteur";

          if (mapsPharmacies) mapsPharmacies.href = "https://www.google.com/maps/search/pharmacie";
          if (subMapsPharmacies) subMapsPharmacies.textContent = "Redirection Google / Maps — Voir les pharmacies autour de votre zone";

          if (mapsMed) mapsMed.href = "https://www.google.com/maps/search/medecin+generaliste";
          if (subMapsMed) subMapsMed.textContent = "Redirection Google / Maps — Selon la localisation définie en haut de page";

          if (mapsPsy) mapsPsy.href = "https://www.google.com/maps/search/psychologue";
          if (subMapsPsy) subMapsPsy.textContent = "Redirection Google / Maps — Selon la localisation définie en haut de page";

          if (mapsDouce) mapsDouce.href = "https://www.google.com/maps/search/medecine+douce+osteopathe+acupuncture";
          if (subMapsDouce) subMapsDouce.textContent = "Redirection Google / Maps — Selon la localisation définie en haut de page";

          if (coachYoga) coachYoga.href = "https://www.google.com/maps/search/cours+yoga+doux+yin+yoga";
          if (subCoachYoga) subCoachYoga.textContent = "Redirection Google / Maps — Selon la localisation définie en haut de page";

          if (coachFitness) coachFitness.href = "https://www.google.com/maps/search/remise+en+forme+douce+pilates+adapte";
          if (subCoachFitness) subCoachFitness.textContent = "Redirection Google / Maps — Selon la localisation définie en haut de page";

          if (coachReeduc) coachReeduc.href = "https://www.google.com/maps/search/reeducation+kinesitherapie+douce";
          if (subCoachReeduc) subCoachReeduc.textContent = "Redirection Google / Maps — Selon la localisation définie en haut de page";
        }
      }

      function applyCity(val) {
        var clean = (val || "").trim();
        if (locInput) locInput.value = clean;
        updateSearchLinks(clean);

        if (clean) {
          setLocState("validated");
          if (locStatus) {
            locStatus.textContent = "Zone active pour tous les liens : " + clean + " (non enregistrée par Yumiane).";
          }
        } else {
          setLocState("idle");
          if (locStatus) locStatus.textContent = defaultStatusText;
        }
      }

      function geolocate() {
        if (!navigator.geolocation) {
          setLocState("idle");
          if (locStatus) {
            locStatus.textContent = "La géolocalisation n'est pas disponible sur cet appareil. Vous pouvez saisir votre ville.";
          }
          return;
        }

        setLocState("loading");
        if (locStatus) locStatus.textContent = "Recherche de votre ville approximative en cours…";

        navigator.geolocation.getCurrentPosition(
          function (pos) {
            var lat = pos.coords.latitude;
            var lon = pos.coords.longitude;
            fetch("https://geo.api.gouv.fr/communes?lat=" + encodeURIComponent(lat) + "&lon=" + encodeURIComponent(lon) + "&fields=nom,codesPostaux&limit=1")
              .then(function (r) { return r.json(); })
              .then(function (list) {
                if (Array.isArray(list) && list.length > 0) {
                  var cp = (list[0].codesPostaux && list[0].codesPostaux[0]) ? " (" + list[0].codesPostaux[0] + ")" : "";
                  applyCity(list[0].nom + cp);
                } else {
                  applyCity(lat.toFixed(2) + ", " + lon.toFixed(2));
                }
              })
              .catch(function () {
                setLocState("idle");
                if (locStatus) {
                  locStatus.textContent = "Position détectée, mais la ville n'a pas pu être identifiée. Vous pouvez la saisir à la main.";
                }
              });
          },
          function () {
            setLocState("idle");
            if (locStatus) {
              locStatus.textContent = "Géolocalisation refusée ou indisponible. Vous pouvez saisir votre ville ou code postal.";
            }
          },
          { timeout: 8000 }
        );
      }

      if (locInput) {
        locInput.addEventListener("input", function () {
          if (!locInput.value.trim()) {
            setLocState("idle");
            updateSearchLinks("");
            if (locStatus) locStatus.textContent = defaultStatusText;
          }
        });
        locInput.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {
            e.preventDefault();
            applyCity(locInput.value);
          }
        });
      }

      if (locValidate && locInput) {
        locValidate.addEventListener("click", function () {
          applyCity(locInput.value);
        });
      }

      if (locGeo) {
        locGeo.addEventListener("click", geolocate);
      }

      var triggers = document.querySelectorAll(".meno-hub-trigger");
      triggers.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var expanded = btn.getAttribute("aria-expanded") === "true";
          var panelId = btn.getAttribute("aria-controls");
          var panel = panelId ? document.getElementById(panelId) : null;
          var arrow = btn.querySelector(".meno-hub-arrow");
          btn.setAttribute("aria-expanded", String(!expanded));
          if (panel) panel.hidden = expanded;
          if (arrow) arrow.textContent = !expanded ? "↘" : "↗";
        });
      });
    })();
  