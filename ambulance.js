
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const map = L.map("ambulanceMap").setView([23.8103, 90.4125], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const markers = L.layerGroup().addTo(map);

  let patientMarker = null;
  let patientCircle = null;
  let patientPosition = null;
  let unsubscribe = null;

  const radiusKm = 20;

  const testAmbulances = [
    {
      id: "test-ambulance-1",
      ambulanceName: "MediSafe Ambulance 01",
      vehicleNumber: "TEST-01",
      phone: "00000000000",
      status: "Available",
      lat: 23.8103,
      lng: 90.4125,
      isTest: true
    },
    {
      id: "test-ambulance-2",
      ambulanceName: "MediSafe Ambulance 02",
      vehicleNumber: "TEST-02",
      phone: "00000000000",
      status: "Available",
      lat: 23.8150,
      lng: 90.4200,
      isTest: true
    }
  ];

  const formatDistance = (km) =>
    km < 1
      ? `${Math.round(km * 1000)} মিটার`
      : `${km.toFixed(1)} কিমি`;

  const distanceKm = (aLat, aLng, bLat, bLng) => {
    const rad = n => n * Math.PI / 180;
    const dLat = rad(bLat - aLat);
    const dLng = rad(bLng - aLng);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(rad(aLat)) *
      Math.cos(rad(bLat)) *
      Math.sin(dLng / 2) ** 2;

    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const bn = n => Number(n).toLocaleString("bn-BD");

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function renderDrivers(snapshot) {
    window.currentAmbulanceSnapshot = snapshot;

    markers.clearLayers();

    if (patientMarker) patientMarker.addTo(markers);
    if (patientCircle) patientCircle.addTo(markers);

    const list = $("ambulanceList");
    list.innerHTML = "";

    let found = [];

    // Firebase থেকে আসা আসল চালকদের তথ্য
    if (snapshot) {
      snapshot.forEach(doc => {
        const d = doc.data();

        if (!d || !Number.isFinite(Number(d.lat)) ||
            !Number.isFinite(Number(d.lng))) return;

        if (!["Available", "On trip"].includes(d.status)) return;

        const km = patientPosition
          ? distanceKm(
              patientPosition.lat,
              patientPosition.lng,
              Number(d.lat),
              Number(d.lng)
            )
          : null;

        if (patientPosition && km > radiusKm) return;

        found.push({ ...d, id: doc.id, km, isTest: false });
      });
    }

    // দুটি পরীক্ষামূলক অ্যাম্বুলেন্স
    testAmbulances.forEach((d, index) => {
      let lat = d.lat;
      let lng = d.lng;

      if (patientPosition) {
        // রোগীর লোকেশনের কাছাকাছি পরীক্ষামূলক অবস্থান
        lat = patientPosition.lat + (index === 0 ? 0.003 : -0.004);
        lng = patientPosition.lng + (index === 0 ? 0.004 : -0.003);
      }

      const km = patientPosition
        ? distanceKm(
            patientPosition.lat,
            patientPosition.lng,
            lat,
            lng
          )
        : null;

      found.push({ ...d, lat, lng, km });
    });

    if (patientPosition) {
      found.sort((a, b) => a.km - b.km);
    }

    $("resultCount").textContent = `${bn(found.length)}টি`;

    found.forEach(d => {
      const available = d.status === "Available";
      const title = d.ambulanceName || "অ্যাম্বুলেন্স";

      const marker = L.marker([Number(d.lat), Number(d.lng)])
        .addTo(markers);

      marker.bindPopup(
        `<b>${escapeHtml(title)}</b><br>` +
        `${available ? "খালি অ্যাম্বুলেন্স" : "রোগী বহন করছে"}` +
        (d.isTest ? "<br>পরীক্ষামূলক অবস্থান" : "")
      );

      const card = document.createElement("article");
      card.className = "ambulance-card";

      const distance = patientPosition
        ? formatDistance(d.km)
        : "লোকেশন দিলে দূরত্ব দেখা যাবে";

      const testLabel = d.isTest
        ? '<p class="meta">⚠️ পরীক্ষামূলক অ্যাম্বুলেন্স — বাস্তব সেবা নয়</p>'
        : "";

      const callButton = available
        ? `<button type="button" class="call-btn"
             data-test-call="${d.isTest ? "yes" : "no"}"
             data-phone="${escapeHtml(d.phone || "")}">
             ☎ কল করুন
           </button>`
        : '<p class="meta">যোগাযোগের অপশন বন্ধ</p>';

      card.innerHTML = `
        <div class="card-top">
          <h3>${escapeHtml(title)}</h3>
          <span class="status ${available ? "available" : "trip"}">
            ${available ? "খালি অ্যাম্বুলেন্স" : "রোগী বহন করছে"}
          </span>
        </div>

        <p class="meta">📍 ${distance}</p>
        <p class="meta">🚑 ${escapeHtml(d.vehicleNumber || "নম্বর দেওয়া নেই")}</p>
        <p class="meta">📞 ${escapeHtml(d.phone || "ফোন নম্বর দেওয়া হয়নি")}</p>

        ${testLabel}
        ${callButton}
      `;

      list.appendChild(card);
    });

    // পরীক্ষামূলক কল বাটন বাস্তবে ফোন করবে না
    list.querySelectorAll('[data-test-call="yes"]').forEach(button => {
      button.addEventListener("click", () => {
        alert(
          "এটি একটি পরীক্ষামূলক অ্যাম্বুলেন্স। " +
          "এই নম্বরে বাস্তবে কল করা যাবে না।"
        );
      });
    });

    // আসল চালকদের জন্য আগের Call সুবিধা
    list.querySelectorAll('[data-test-call="no"]').forEach(button => {
      const phone = button.dataset.phone;

      if (phone) {
        button.addEventListener("click", () => {
          window.location.href = "tel:" + phone;
        });
      } else {
        button.disabled = true;
      }
    });
  }

  async function startFirebase() {
    try {
      if (
        typeof firebase === "undefined" ||
        typeof db === "undefined" ||
        typeof auth === "undefined"
      ) {
        throw new Error("Firebase configuration পাওয়া যায়নি।");
      }

      await auth.signInAnonymously();

      $("connectionState").textContent = "Firebase সংযুক্ত";

      unsubscribe = db.collection("ambulances").onSnapshot(
        renderDrivers,
        err => {
          console.error(err);
          $("connectionState").textContent = "ডেটা লোড হয়নি";
          $("locationMessage").textContent =
            "Firebase Rules বা সংযোগ পরীক্ষা করুন।";

          renderDrivers(null);
        }
      );

    } catch (err) {
      console.error(err);

      $("connectionState").textContent = "সংযোগ হয়নি";

      $("locationMessage").textContent =
        err.code === "auth/operation-not-allowed"
          ? "Firebase Console থেকে Anonymous Authentication চালু করুন।"
          : "Firebase সংযোগে সমস্যা: " +
            (err.message || err.code || "অজানা সমস্যা");

      renderDrivers(null);
    }
  }

  $("locateBtn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      $("locationMessage").textContent =
        "এই ব্রাউজারে লোকেশন সুবিধা নেই।";
      return;
    }

    $("locationMessage").textContent =
      "আপনার লোকেশন নেওয়া হচ্ছে…";

    navigator.geolocation.getCurrentPosition(
      pos => {
        patientPosition = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };

        const point = [
          patientPosition.lat,
          patientPosition.lng
        ];

        map.setView(point, 14);

        if (patientMarker) map.removeLayer(patientMarker);
        if (patientCircle) map.removeLayer(patientCircle);

        patientMarker = L.marker(point)
          .bindPopup("আপনার বর্তমান অবস্থান");

        patientCircle = L.circle(point, {
          radius: radiusKm * 1000,
          color: "#2563eb",
          fillOpacity: 0.05
        });

        patientMarker.addTo(markers);
        patientCircle.addTo(markers);

        $("locationMessage").textContent =
          "আপনার অবস্থান পাওয়া গেছে। কাছাকাছি অ্যাম্বুলেন্স দেখানো হচ্ছে।";

        renderDrivers(window.currentAmbulanceSnapshot || null);
      },
      err => {
        const messages = {
          1: "লোকেশন অনুমতি দেওয়া হয়নি। ব্রাউজারের Site settings থেকে Location Allow করুন।",
          2: "আপনার অবস্থান পাওয়া যাচ্ছে না।",
          3: "লোকেশন পেতে সময় শেষ হয়েছে। আবার চেষ্টা করুন।"
        };

        $("locationMessage").textContent =
          messages[err.code] || "লোকেশন পাওয়া যায়নি।";
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    );
  });

  renderDrivers(null);
  startFirebase();

  window.addEventListener("beforeunload", () => {
    if (unsubscribe) unsubscribe();
  });

})();
