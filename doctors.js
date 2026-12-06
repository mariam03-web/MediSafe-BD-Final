const DOCTORS = [
  {
    "id": 1,
    "name": "Dr. A F M Ekramuddaula",
    "degree": "MBBS, FCPS (ENT), MS (Otolaryngology), FRCS (Glasgow)",
    "specialty": "ENT & Head-Neck Surgery",
    "bn": "নাক-কান-গলা বিশেষজ্ঞ",
    "role": "Coordinator & Senior Consultant",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 2,
    "name": "Dr. A. T. M. Zulfiqur Rahman",
    "degree": "MBBS, MS (Orthopaedics), Diploma (Orthopaedics)",
    "specialty": "Orthopaedics",
    "bn": "হাড়-জোড়া ও অর্থোপেডিক বিশেষজ্ঞ",
    "role": "Consultant",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 3,
    "name": "Dr. A.Q.M. Reza",
    "degree": "MBBS, MD (Cardiology), FACC (USA), FRCP (Glasgow)",
    "specialty": "Cardiology",
    "bn": "হৃদরোগ বিশেষজ্ঞ",
    "role": "Senior Consultant & Coordinator",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 4,
    "name": "Prof. Dr. Abdul Kader Shaikh",
    "degree": "MBBS, FCPS (Internal Medicine), MD (Neurology)",
    "specialty": "Neurology",
    "bn": "স্নায়ুরোগ বিশেষজ্ঞ",
    "role": "Senior Consultant & Coordinator",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 5,
    "name": "Prof. Dr. Abdul Mannan Sarker",
    "degree": "MBBS, DEM (DU), MD (Endocrinology)",
    "specialty": "Diabetology & Endocrinology",
    "bn": "ডায়াবেটিস ও হরমোন বিশেষজ্ঞ",
    "role": "Coordinator & Senior Consultant",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 6,
    "name": "Dr. Abu Sayeed Mohammad Iqbal",
    "degree": "MBBS, FCPS, MD",
    "specialty": "Paediatrics & Neonatology",
    "bn": "শিশু ও নবজাতক বিশেষজ্ঞ",
    "role": "Senior Consultant / Coordinator",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 7,
    "name": "Dr. Ahsanul Haq Amin",
    "degree": "MBBS, MD (Endocrinology & Metabolism)",
    "specialty": "Diabetology & Endocrinology",
    "bn": "ডায়াবেটিস ও হরমোন বিশেষজ্ঞ",
    "role": "Senior Consultant",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 8,
    "name": "Prof. Dr. Anwar Israil",
    "degree": "MBBS, MD (Neurology)",
    "specialty": "Neurology",
    "bn": "স্নায়ুরোগ বিশেষজ্ঞ",
    "role": "Senior Consultant",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 9,
    "name": "Prof. Dr. Md. Atahar Ali",
    "degree": "MBBS, FCPS (Internal Medicine), MD (Cardiology)",
    "specialty": "Cardiology",
    "bn": "হৃদরোগ বিশেষজ্ঞ",
    "role": "Senior Consultant",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 10,
    "name": "Dr. Gulshan Ara",
    "degree": "MBBS, MCPS, FCPS, MS (Gynae/Obs)",
    "specialty": "Obstetrics & Gynaecology",
    "bn": "স্ত্রীরোগ ও প্রসূতি বিশেষজ্ঞ",
    "role": "Senior Consultant & Coordinator",
    "hospital": "Evercare Hospital Dhaka",
    "hospitalType": "বেসরকারি",
    "city": "ঢাকা",
    "address": "Plot 81, Block-E, Bashundhara R/A, Dhaka 1229",
    "source": "https://www.evercarebd.com/en/dhaka/doctors/all"
  },
  {
    "id": 11,
    "name": "Dr. Nafisa Anwar Mariana",
    "degree": "MBBS, BCS (Health), MS (OBGYN), PGT (USG)",
    "specialty": "Obstetrics & Gynaecology",
    "bn": "স্ত্রীরোগ ও প্রসূতি বিশেষজ্ঞ",
    "role": "Consultant, Obstetrics & Gynecology",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Elite Care Hospital, Gazipur; 6 PM–10 PM (Friday closed)",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 12,
    "name": "Dr. Md. Ashraful Alam",
    "degree": "MBBS, MD (Hepatology)",
    "specialty": "Hepatology",
    "bn": "লিভার বিশেষজ্ঞ",
    "role": "Associate Professor & Head, Hepatology",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Labaid Diagnostic, Uttara Unit 02; 3 PM–5 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 13,
    "name": "Dr. Choudhury Taslima Nasrin",
    "degree": "MBBS, BCS (Health), FCPS (Gynae & Obs)",
    "specialty": "Obstetrics & Gynaecology",
    "bn": "স্ত্রীরোগ ও প্রসূতি বিশেষজ্ঞ",
    "role": "Associate Professor, Gyne & Obs Dept.",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Labaid Diagnostic, Uttara Unit 02; 7:30 PM–9:30 PM (Thu & Fri closed)",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 14,
    "name": "Dr. Sarwat Jahan Zubyra",
    "degree": "MBBS, BCS (Health), MS (OBGYN)",
    "specialty": "Obstetrics & Gynaecology",
    "bn": "স্ত্রীরোগ ও প্রসূতি বিশেষজ্ঞ",
    "role": "Assistant Professor, Gynecology & Obstetrics",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Ibn Sina Diagnostic Center, Keraniganj; Sat, Mon & Wed, 4 PM–7 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 15,
    "name": "Dr. M A B Siddique",
    "degree": "MBBS, BCS (Health), FCPS (Surgery), MS (Surgery)",
    "specialty": "General & Colorectal Surgery",
    "bn": "জেনারেল ও কোলোরেক্টাল সার্জন",
    "role": "Assistant Professor, Surgery",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Labaid Diagnostic, Uttara Unit 01; 7 PM–9 PM (Tue & Fri closed)",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 16,
    "name": "Dr. Abu Hena Mohammad Parvez Humayun",
    "degree": "MBBS, FCPS (ENT), MS (ENT)",
    "specialty": "ENT & Head-Neck Surgery",
    "bn": "নাক-কান-গলা বিশেষজ্ঞ",
    "role": "Assistant Professor, ENT",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Khidmah Hospital, Khilgaon, Dhaka; Sat, Mon & Thu, 6:30 PM–9:30 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 17,
    "name": "Dr. Md. Soroar Hossain",
    "degree": "MBBS, BCS (Health), DTCD, FCPS (Medicine)",
    "specialty": "Respiratory Medicine",
    "bn": "বক্ষব্যাধি ও শ্বাসতন্ত্র বিশেষজ্ঞ",
    "role": "Associate Professor, Respiratory Medicine",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Ibn Sina Diagnostic Center, Keraniganj; Sat, Mon & Wed, 7 PM–9:30 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 18,
    "name": "Dr. Sohail Mirza",
    "degree": "MBBS, BCS (Health), MD (Skin & Sex)",
    "specialty": "Dermatology",
    "bn": "চর্ম ও যৌনরোগ বিশেষজ্ঞ",
    "role": "Assistant Professor, Dermatology",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Popular Diagnostic Center, Gazipur Unit 01; Sat, Mon & Wed, 1:30 PM–4 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 19,
    "name": "Dr. Mostafa Kamruzzaman",
    "degree": "MBBS (CMC), BCS (Health), MD (Neurology)",
    "specialty": "Neurology",
    "bn": "স্নায়ুরোগ বিশেষজ্ঞ",
    "role": "Associate Professor, Neurology",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Ahsania Mission Cancer & General Hospital, Uttara; Sun, Mon & Thu, 3 PM–4 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  },
  {
    "id": 20,
    "name": "Dr. Birendra Nath Saha",
    "degree": "MBBS, BCS (Health), MD (Gastroenterology)",
    "specialty": "Gastroenterology & Hepatology",
    "bn": "পরিপাকতন্ত্র ও লিভার বিশেষজ্ঞ",
    "role": "Assistant Professor, Gastroenterology",
    "hospital": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "hospitalType": "সরকারি",
    "city": "গাজীপুর",
    "address": "Fakail–Joydebpur Road, Joydebpur, Gazipur",
    "chamber": "Labaid Diagnostic, Uttara Unit 01; Sat, Sun, Tue & Wed, 7 PM–9 PM",
    "source": "https://doctorbangladesh.bd/shaheed-tajuddin-ahmad-medical-college-hospital"
  }
];

const byId = (id) => document.getElementById(id);
const searchInput = byId("doctorSearchInput");
const resultsBox = byId("doctorResults");
const summary = byId("resultSummary");
const emptyState = byId("emptyState");
const typeFilter = byId("hospitalTypeFilter");
const cityFilter = byId("cityFilter");
const specialtyFilter = byId("specialtyFilter");
const hospitalFilter = byId("hospitalFilter");
const sortFilter = byId("sortFilter");

function normalizeText(value) {
  return String(value ?? "")
    .toLocaleLowerCase("bn")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,;:()[\]{}\-_/\\]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchText(doctor) {
  return normalizeText([
    doctor.name, doctor.degree, doctor.specialty, doctor.bn, doctor.role,
    doctor.hospital, doctor.hospitalType, doctor.city, doctor.address,
    doctor.chamber || ""
  ].join(" "));
}

function fillFilters() {
  const specialties = [...new Set(DOCTORS.map(d => d.specialty))].sort((a,b)=>a.localeCompare(b));
  const hospitals = [...new Set(DOCTORS.map(d => d.hospital))].sort((a,b)=>a.localeCompare(b));
  specialties.forEach(value => specialtyFilter.add(new Option(value, value)));
  hospitals.forEach(value => hospitalFilter.add(new Option(value, value)));
}

function getFilteredDoctors() {
  const query = normalizeText(searchInput.value);
  let list = DOCTORS.filter(d => {
    const matchesQuery = !query || getSearchText(d).includes(query);
    const matchesType = !typeFilter.value || d.hospitalType === typeFilter.value;
    const matchesCity = !cityFilter.value || d.city === cityFilter.value;
    const matchesSpecialty = !specialtyFilter.value || d.specialty === specialtyFilter.value;
    const matchesHospital = !hospitalFilter.value || d.hospital === hospitalFilter.value;
    return matchesQuery && matchesType && matchesCity && matchesSpecialty && matchesHospital;
  });
  const sort = sortFilter.value;
  list.sort((a,b) => {
    if (sort === "hospital") return a.hospital.localeCompare(b.hospital) || a.name.localeCompare(b.name);
    if (sort === "specialty") return a.specialty.localeCompare(b.specialty) || a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name);
  });
  return list;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
}

function doctorCard(d) {
  const initial = [...d.name.replace(/^(Prof\.?\s*)?(Dr\.?\s*)?/i, "").trim()][0] || "D";
  const typeClass = d.hospitalType === "বেসরকারি" ? "private" : "";
  return `
    <article class="doctor-card">
      <div class="card-top">
        <div class="doctor-avatar" aria-hidden="true">${escapeHTML(initial)}</div>
        <div>
          <h3 class="doctor-name">${escapeHTML(d.name)}</h3>
          <div class="doctor-role">${escapeHTML(d.role || d.specialty)}</div>
          <span class="type-pill ${typeClass}">${escapeHTML(d.hospitalType)} হাসপাতাল</span>
        </div>
      </div>
      <div class="card-details">
        <div class="detail-row"><span aria-hidden="true">✚</span><span><strong>বিশেষজ্ঞ:</strong> ${escapeHTML(d.specialty)} · ${escapeHTML(d.bn)}</span></div>
        <div class="detail-row"><span aria-hidden="true">⌂</span><span><strong>হাসপাতাল:</strong> ${escapeHTML(d.hospital)}</span></div>
        <div class="detail-row"><span aria-hidden="true">⌖</span><span><strong>ঠিকানা:</strong> ${escapeHTML(d.address)}</span></div>
        <div class="detail-row"><span aria-hidden="true">▤</span><span><strong>যোগ্যতা:</strong> ${escapeHTML(d.degree)}</span></div>
      </div>
      ${d.chamber ? `<div class="chamber"><strong>প্রকাশিত চেম্বার তথ্য:</strong> ${escapeHTML(d.chamber)}<br><span class="small-muted">যাওয়ার আগে সময়সূচি নিশ্চিত করুন।</span></div>` : ""}
      <div class="card-actions">
        <a class="source-link" href="${escapeHTML(d.source)}" target="_blank" rel="noopener noreferrer">তথ্যের উৎস দেখুন ↗</a>
        <span class="small-muted">${escapeHTML(d.city)}</span>
      </div>
    </article>`;
}

function renderDoctors() {
  const list = getFilteredDoctors();
  resultsBox.innerHTML = list.map(doctorCard).join("");
  summary.textContent = `মোট ${list.length} জন ডাক্তার পাওয়া গেছে · প্রাথমিক তালিকায় ${DOCTORS.length} জন`;
  emptyState.hidden = list.length !== 0;
  resultsBox.hidden = list.length === 0;
}

function resetAll() {
  searchInput.value = "";
  typeFilter.value = "";
  cityFilter.value = "";
  specialtyFilter.value = "";
  hospitalFilter.value = "";
  sortFilter.value = "name";
  renderDoctors();
}

byId("doctorSearchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderDoctors();
});
searchInput.addEventListener("input", renderDoctors);
[typeFilter, cityFilter, specialtyFilter, hospitalFilter, sortFilter].forEach(el => {
  el.addEventListener("change", renderDoctors);
});
byId("clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  renderDoctors();
  searchInput.focus();
});
byId("resetFilters").addEventListener("click", resetAll);
byId("emptyReset").addEventListener("click", resetAll);

fillFilters();
renderDoctors();
