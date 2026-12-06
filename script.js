// MediSafe BD - Homepage navigation and smooth scrolling
// Keeps the existing Doctor, Hospital and Ambulance routes and adds the two final service routes.
document.addEventListener("DOMContentLoaded", function () {
  document.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link) return;
    const href = (link.getAttribute("href") || "").trim();
    const linkText = (link.textContent || "").replace(/\s+/g, " ").trim();
    let parentText = "", parent = link.parentElement, depth = 0;
    while (parent && depth < 5) { parentText += " " + (parent.textContent || ""); parent = parent.parentElement; depth++; }
    const isDoctor = href === "#doctors" || linkText.includes("ডাক্তার খুঁজুন") || (href === "#" && parentText.includes("ডাক্তার খুঁজুন"));
    const isHospital = href === "#hospitals" || href === "#hospital-services" || linkText.includes("হাসপাতাল ও সেবা খুঁজুন") || (href === "#" && parentText.includes("হাসপাতাল ও সেবা খুঁজুন"));
    const isAmbulance = href === "#ambulance" || linkText.includes("অ্যাম্বুলেন্স খুঁজুন") || (href === "#" && parentText.includes("অ্যাম্বুলেন্স খুঁজুন"));
    const isBlood = href === "#blood-donor" || href === "#blood-donation" || linkText.includes("ব্লাড ডোনার খুঁজুন") || linkText.includes("ব্লাড ডোনেশন") || (href === "#" && (parentText.includes("ব্লাড ডোনার খুঁজুন") || parentText.includes("ব্লাড ডোনেশন")));
    const isVaccine = href === "#vaccination" || href === "#free-vaccination" || linkText.includes("ফ্রি টিকা") || linkText.includes("ফ্রি ভ্যাকসিন") || (href === "#" && (parentText.includes("ফ্রি টিকা") || parentText.includes("ফ্রি ভ্যাকসিন")));
    if (isDoctor) { event.preventDefault(); window.location.href = "doctors.html"; return; }
    if (isHospital) { event.preventDefault(); window.location.href = "hospitals.html"; return; }
    if (isAmbulance) { event.preventDefault(); window.location.href = "ambulance.html"; return; }
    if (isBlood) { event.preventDefault(); window.location.href = "blood-donation.html"; return; }
    if (isVaccine) { event.preventDefault(); window.location.href = "free-vaccination.html"; return; }
    if (href.startsWith("#") && href !== "#") { const target = document.querySelector(href); if (target) { event.preventDefault(); target.scrollIntoView({behavior:"smooth",block:"start"}); } }
  });
  console.log("MediSafe BD website loaded successfully!");
});
