/* MediSafe BD - Live Antibiotic Safety Alert for Doctor Portal */
(() => {
  "use strict";

  const ANTIBIOTICS = [
    "Amoxicillin", "Azithromycin", "Ciprofloxacin", "Cefixime",
    "Cefuroxime", "Ceftriaxone", "Metronidazole", "Doxycycline",
    "Levofloxacin", "Flucloxacillin"
  ];

  const cache = new Map();
  let activeUid = "";

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function currentUid() {
    try {
      if (typeof selectedPatient !== "undefined" && selectedPatient && selectedPatient.uid) {
        return selectedPatient.uid;
      }
    } catch (_) {}
    return "";
  }

  function getDate(value) {
    if (!value) return null;
    if (typeof value.toDate === "function") return value.toDate();
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function findNames(text) {
    return ANTIBIOTICS.filter(name => {
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, "i").test(text || "");
    });
  }

  function alertElement() {
    let box = document.getElementById("antibioticSafetyAlert");
    const medicines = document.getElementById("medicines");
    if (!medicines) return null;

    if (!box) {
      box = document.createElement("div");
      box.id = "antibioticSafetyAlert";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      medicines.insertAdjacentElement("afterend", box);
    }
    return box;
  }

  function addStyles() {
    if (document.getElementById("msbd-antibiotic-style")) return;
    const style = document.createElement("style");
    style.id = "msbd-antibiotic-style";
    style.textContent = `
      #antibioticSafetyAlert{display:none;margin:10px 0 16px;padding:14px 16px;border:1px solid #ef9a9a;border-left:5px solid #c62828;border-radius:9px;background:#fff1f1;color:#8e1717;line-height:1.65}
      #antibioticSafetyAlert .msbd-alert-title{font-weight:800;font-size:16px;margin-bottom:5px;color:#b71c1c}
      #antibioticSafetyAlert p{margin:3px 0}
    `;
    document.head.appendChild(style);
  }

  async function loadHistory(uid) {
    if (cache.has(uid)) return cache.get(uid);
    const task = (async () => {
      if (typeof db === "undefined" || !db || typeof db.collection !== "function") {
        throw new Error("Firebase database is not available");
      }
      const snapshot = await db.collection("patients")
        .doc(uid)
        .collection("prescriptions")
        .where("hasAntibiotic", "==", true)
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    })();
    cache.set(uid, task);
    try {
      const records = await task;
      cache.set(uid, records);
      return records;
    } catch (error) {
      cache.delete(uid);
      throw error;
    }
  }

  function showAlert(box, matches) {
    if (!matches.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }

    const lines = matches.map(match => {
      const years = match.records
        .map(record => getDate(record.date))
        .filter(Boolean)
        .map(date => date.getFullYear());
      const uniqueYears = [...new Set(years)].sort((a, b) => a - b);
      const yearText = uniqueYears.length
        ? uniqueYears.join(", ")
        : "তারিখ পাওয়া যায়নি";

      return `<p>এই রোগী আগে <b>${escapeHTML(match.name)}</b> ${match.records.length} বার ব্যবহার করেছেন।</p>
        <p>আগের ব্যবহারের বছর: ${escapeHTML(yearText)}।</p>`;
    }).join("");

    box.innerHTML = `<div class="msbd-alert-title">Antibiotic Safety Alert</div>
      ${lines}
      <p>পুনরায় প্রেসক্রাইব করার আগে রোগীর পূর্বের ওষুধের ইতিহাস বিবেচনা করুন।</p>`;
    box.style.display = "block";
  }

  let requestNumber = 0;
  async function checkMedicineField() {
    const box = alertElement();
    const field = document.getElementById("medicines");
    if (!box || !field) return;

    const uid = currentUid();
    const names = findNames(field.value);

    if (!uid) {
      box.style.display = "none";
      box.innerHTML = "";
      activeUid = "";
      return;
    }

    if (uid !== activeUid) {
      activeUid = uid;
      box.style.display = "none";
      box.innerHTML = "";
    }

    if (!names.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }

    const thisRequest = ++requestNumber;
    box.style.display = "block";
    box.textContent = "রোগীর আগের Antibiotic History পরীক্ষা করা হচ্ছে...";

    try {
      const history = await loadHistory(uid);
      if (thisRequest !== requestNumber || uid !== currentUid()) return;

      const matches = names.map(name => ({
        name,
        records: history.filter(record =>
          findNames(record.antibioticName || "").some(oldName => oldName.toLowerCase() === name.toLowerCase())
        )
      })).filter(item => item.records.length > 0);

      showAlert(box, matches);
    } catch (error) {
      console.error("Antibiotic safety history check failed:", error);
      if (thisRequest === requestNumber) {
        box.style.display = "block";
        box.textContent = "আগের Antibiotic History যাচাই করা যায়নি। Firebase সংযোগ ও অনুমতি পরীক্ষা করুন।";
      }
    }
  }

  function init() {
    const field = document.getElementById("medicines");
    if (!field) return;
    addStyles();
    alertElement();
    field.addEventListener("input", checkMedicineField);
    field.addEventListener("change", checkMedicineField);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
