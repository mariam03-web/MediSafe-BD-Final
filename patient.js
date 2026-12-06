
// ==========================================
// MediSafe BD - Patient Portal
// Firebase Authentication + Firestore
// ==========================================

let currentPatient = null;
let symptoms = [];
let patientPrescriptions = [];

const patientCollection = () => db.collection("patients");

function el(id) {
    return document.getElementById(id);
}

function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

function firebaseErrorMessage(error) {
    const messages = {
        "auth/email-already-in-use": "এই ইমেইল দিয়ে আগে থেকেই অ্যাকাউন্ট রয়েছে।",
        "auth/invalid-email": "সঠিক ইমেইল ঠিকানা লিখুন।",
        "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
        "auth/user-not-found": "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।",
        "auth/wrong-password": "পাসওয়ার্ড সঠিক নয়।",
        "auth/invalid-credential": "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",
        "auth/network-request-failed": "ইন্টারনেট সংযোগ পরীক্ষা করুন।",
        "permission-denied": "Firebase ডাটাবেজে অনুমতি পাওয়া যায়নি।"
    };

    return messages[error.code] ||
        "সমস্যা হয়েছে: " + (error.message || "আবার চেষ্টা করুন।");
}

function ageFromDate(dob) {
    if (!dob) return "";
    const birth = new Date(dob);
    if (isNaN(birth.getTime())) return "";

    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();

    if (
        today.getMonth() < birth.getMonth() ||
        (today.getMonth() === birth.getMonth() &&
        today.getDate() < birth.getDate())
    ) {
        age--;
    }

    return age >= 0 ? age : "";
}

function formatDateTime(value) {
    if (!value) return "তারিখ নেই";

    let date;
    if (value && typeof value.toDate === "function") {
        date = value.toDate();
    } else {
        date = new Date(value);
    }

    if (isNaN(date.getTime())) return safeText(value);

    return date.toLocaleString("bn-BD", {
        timeZone: "Asia/Dhaka",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

// ==========================================
// Login and Registration Form Switching
// ==========================================

function showRegister() {
    el("loginForm").classList.add("hidden");
    el("registerForm").classList.remove("hidden");
}

function showLogin() {
    el("registerForm").classList.add("hidden");
    el("loginForm").classList.remove("hidden");
}

// ==========================================
// Patient Registration
// ==========================================

async function register() {
    const name = el("regName").value.trim();
    const email = el("regEmail").value.trim().toLowerCase();
    const dob = el("regDob").value;
    const address = el("regAddress").value.trim();
    const blood = el("regBlood").value.trim();
    const password = el("regPassword").value;

    if (!name || !email || !dob || !password) {
        alert("নাম, ইমেইল, জন্ম তারিখ ও পাসওয়ার্ড পূরণ করুন।");
        return;
    }

    if (password.length < 6) {
        alert("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
        return;
    }

    const button = el("registerButton");
    button.disabled = true;
    button.textContent = "অপেক্ষা করুন...";

    let createdUser = null;

    try {
        const credential = await auth.createUserWithEmailAndPassword(
            email,
            password
        );

        createdUser = credential.user;

        const patientData = {
            uid: createdUser.uid,
            id: "MSBD" + Date.now().toString().slice(-8),
            name: name,
            email: email,
            dob: dob,
            address: address,
            blood: blood,
            role: "patient",
            createdAt: new Date().toISOString()
        };

        await patientCollection()
            .doc(createdUser.uid)
            .set(patientData);

        currentPatient = patientData;
        symptoms = [];
        patientPrescriptions = [];

        openDashboard();
        await loadRecords();

        alert("আপনার Patient Account সফলভাবে তৈরি হয়েছে।");

    } catch (error) {
        console.error("Registration error:", error);

        // Firestore-এ তথ্য সংরক্ষণ ব্যর্থ হলে অসম্পূর্ণ Auth account সরানোর চেষ্টা
        if (createdUser) {
            try {
                await createdUser.delete();
            } catch (deleteError) {
                console.error("Account cleanup error:", deleteError);
            }
        }

        alert(firebaseErrorMessage(error));

    } finally {
        button.disabled = false;
        button.textContent = "Registration করুন";
    }
}

// ==========================================
// Patient Login
// ==========================================

async function login() {
    const email = el("loginEmail").value.trim().toLowerCase();
    const password = el("loginPassword").value;

    if (!email || !password) {
        alert("ইমেইল ও পাসওয়ার্ড লিখুন।");
        return;
    }

    const button = el("loginButton");
    button.disabled = true;
    button.textContent = "অপেক্ষা করুন...";

    try {
        const credential = await auth.signInWithEmailAndPassword(
            email,
            password
        );

        const patientDoc = await patientCollection()
            .doc(credential.user.uid)
            .get();

        if (!patientDoc.exists || patientDoc.data().role !== "patient") {
            await auth.signOut();
            currentPatient = null;
            alert("এই অ্যাকাউন্টটি Patient Portal-এর নয়।");
            return;
        }

        currentPatient = patientDoc.data();
        openDashboard();
        await loadRecords();

    } catch (error) {
        console.error("Login error:", error);
        alert(firebaseErrorMessage(error));

    } finally {
        button.disabled = false;
        button.textContent = "Login করুন";
    }
}

// ==========================================
// Dashboard
// ==========================================

function openDashboard() {
    if (!currentPatient) return;

    el("loginPage").classList.add("hidden");
    el("dashboard").classList.remove("hidden");

    const p = currentPatient;
    const age = ageFromDate(p.dob);

    if (el("welcomeName")) el("welcomeName").textContent = p.name || "Patient";
    if (el("userInitial")) el("userInitial").textContent =
        (p.name || "P").trim().charAt(0).toUpperCase();

    if (el("homeName")) el("homeName").textContent = p.name || "-";
    if (el("homeAge")) el("homeAge").textContent = age || "তথ্য নেই";
    if (el("homeBlood")) el("homeBlood").textContent = p.blood || "তথ্য নেই";
    if (el("homeAddress")) el("homeAddress").textContent = p.address || "তথ্য নেই";
    if (el("homeEmail")) el("homeEmail").textContent = p.email || "-";
    if (el("homeDob")) el("homeDob").textContent = p.dob || "তথ্য নেই";
    if (el("patientID")) el("patientID").textContent = "Patient ID: " + (p.id || "-");

    if (el("profileID")) el("profileID").textContent = p.id || "-";
    if (el("profileName")) el("profileName").textContent = p.name || "-";
    if (el("profileDob")) el("profileDob").textContent = p.dob || "তথ্য নেই";
    if (el("profileAge")) el("profileAge").textContent = age || "তথ্য নেই";
    if (el("profileBlood")) el("profileBlood").textContent = p.blood || "তথ্য নেই";
    if (el("profileEmail")) el("profileEmail").textContent = p.email || "-";
    if (el("profileAddress")) el("profileAddress").textContent = p.address || "তথ্য নেই";

    openPanel("overview", document.querySelector(".nav"));
}

async function logout() {
    try {
        await auth.signOut();

        currentPatient = null;
        symptoms = [];
        patientPrescriptions = [];

        el("dashboard").classList.add("hidden");
        el("loginPage").classList.remove("hidden");

        el("loginEmail").value = "";
        el("loginPassword").value = "";

        showLogin();

    } catch (error) {
        console.error(error);
        alert(firebaseErrorMessage(error));
    }
}

// ==========================================
// Dashboard Navigation
// ==========================================

function openPanel(panel, button) {
    document.querySelectorAll(".panel").forEach(section => {
        section.classList.remove("active");
    });

    const target = el(panel);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav").forEach(navButton => {
        navButton.classList.remove("active");
    });

    if (button) button.classList.add("active");

    const sidebar = el("sidebar");
    if (sidebar) sidebar.classList.remove("show");
}

function toggleMenu() {
    const menu = el("sidebar");
    if (menu) menu.classList.toggle("show");
}

// ==========================================
// Load Patient Records from Firestore
// ==========================================

async function loadRecords() {
    if (!currentPatient || !currentPatient.uid) return;

    try {
        const uid = currentPatient.uid;

        const symptomSnapshot = await patientCollection()
            .doc(uid)
            .collection("symptoms")
            .orderBy("createdAt", "desc")
            .get();

        symptoms = symptomSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        const prescriptionSnapshot = await patientCollection()
            .doc(uid)
            .collection("prescriptions")
            .orderBy("date", "desc")
            .get();

        patientPrescriptions = prescriptionSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        renderSymptoms();
        renderDashboardSymptoms();
        renderDoctorPrescriptions();
        renderAntibioticHistory();
        updateRecordCounts();

    } catch (error) {
        console.error("Record loading error:", error);
        alert("রেকর্ড লোড করা যায়নি। ইন্টারনেট ও Firebase সংযোগ পরীক্ষা করুন।");
    }
}

// ==========================================
// Save Symptoms
// ==========================================

async function saveSymptom() {
    if (!currentPatient) {
        alert("প্রথমে লগইন করুন।");
        return;
    }

    const duration = el("duration").value.trim();
    const text = el("symptomText").value.trim();
    const extra = el("symptomExtra").value.trim();

    if (!text) {
        alert("আপনার উপসর্গ লিখুন।");
        return;
    }

    const button = el("saveSymptomButton");
    button.disabled = true;
    button.textContent = "সংরক্ষণ হচ্ছে...";

    // Save করার মুহূর্তের তারিখ ও সময়
    const record = {
        duration: duration,
        text: text,
        extra: extra,
        createdAt: new Date().toISOString()
    };

    try {
        await patientCollection()
            .doc(currentPatient.uid)
            .collection("symptoms")
            .add(record);

        el("duration").value = "";
        el("symptomText").value = "";
        el("symptomExtra").value = "";

        await loadRecords();

        alert("আপনার উপসর্গ সফলভাবে সংরক্ষণ হয়েছে।");

    } catch (error) {
        console.error("Symptom save error:", error);
        alert("উপসর্গ সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।");

    } finally {
        button.disabled = false;
        button.textContent = "Save করুন";
    }
}

// ==========================================
// Symptom Display
// ==========================================

function makeSymptomCard(s) {
    return `
        <div class="record-card">
            <p><b>তারিখ ও সময়:</b> ${formatDateTime(s.createdAt)}</p>
            <p><b>সমস্যা:</b> ${safeText(s.text)}</p>
            <p><b>কতদিন ধরে:</b> ${safeText(s.duration || "উল্লেখ নেই")}</p>
            <p><b>অতিরিক্ত তথ্য:</b> ${safeText(s.extra || "নেই")}</p>
        </div>
    `;
}

function renderSymptoms() {
    const list = el("symptomList");
    if (!list) return;

    list.innerHTML = symptoms.length
        ? symptoms.map(makeSymptomCard).join("")
        : '<div class="empty">এখনো কোনো উপসর্গ সংরক্ষণ করা হয়নি।</div>';
}

function renderDashboardSymptoms() {
    const list = el("dashboardSymptoms");
    if (!list) return;

    list.innerHTML = symptoms.length
        ? symptoms.slice(0, 3).map(makeSymptomCard).join("")
        : '<div class="empty">এখনো কোনো স্বাস্থ্য রেকর্ড যুক্ত হয়নি।</div>';
}

// ==========================================
// Prescription Display
// ==========================================

function makePrescriptionCard(rx) {
    let content = `
        <div class="record-card">
            <h3>Prescription</h3>
            <p><b>তারিখ:</b> ${formatDateTime(rx.date)}</p>
            <p><b>ডাক্তার:</b> ${safeText(rx.doctorName || "তথ্য নেই")}</p>
    `;

    if (rx.doctorId) {
        content += `<p><b>Doctor ID:</b> ${safeText(rx.doctorId)}</p>`;
    }

    if (rx.mode === "computer") {
        content += `
            <p><b>Diagnosis:</b> ${safeText(rx.diagnosis || "উল্লেখ নেই")}</p>
            <p><b>Assessment:</b> ${safeText(rx.assessment || "উল্লেখ নেই")}</p>
            <p><b>Investigation:</b> ${safeText(rx.investigation || "উল্লেখ নেই")}</p>
            <p><b>Medicines:</b><br>${safeText(rx.medicines || "উল্লেখ নেই").replace(/\n/g, "<br>")}</p>
            <p><b>Instructions:</b> ${safeText(rx.instructions || "উল্লেখ নেই")}</p>
        `;

        if (rx.hasAntibiotic) {
            content += `
                <p><b>Antibiotic:</b> ${safeText(rx.antibioticName || "নাম উল্লেখ নেই")}</p>
                <p><b>কোর্স:</b> ${safeText(rx.antibioticDuration || "উল্লেখ নেই")}</p>
                <span class="tag">Antibiotic উল্লেখ আছে</span>
            `;
        }
    }

    if (rx.mode === "pad") {
        content += `<p>${safeText(rx.text || "").replace(/\n/g, "<br>")}</p>`;
    }

    if (rx.mode === "image") {
        content += `<p>${safeText(rx.description || "")}</p>`;

        if (
            typeof rx.imageData === "string" &&
            rx.imageData.startsWith("data:image/")
        ) {
            content += `<img class="rx-image" src="${safeText(rx.imageData)}" alt="Prescription image">`;
        }
    }

    content += "</div>";
    return content;
}

function renderDoctorPrescriptions() {
    const list = el("prescriptionList");
    const history = el("historyPrescriptions");

    const content = patientPrescriptions.length
        ? patientPrescriptions.map(makePrescriptionCard).join("")
        : '<div class="empty">এখনো কোনো Prescription পাওয়া যায়নি।</div>';

    if (list) list.innerHTML = content;
    if (history) history.innerHTML = content;
}

// ==========================================
// Antibiotic History
// ==========================================

function renderAntibioticHistory() {
    const list = el("antibioticList");
    if (!list) return;

    const antibiotics = patientPrescriptions.filter(rx => rx.hasAntibiotic);

    list.innerHTML = antibiotics.length
        ? antibiotics.map(rx => `
            <div class="record-card">
                <p><b>Antibiotic:</b> ${safeText(rx.antibioticName || "নাম উল্লেখ নেই")}</p>
                <p><b>প্রেসক্রিপশনের তারিখ:</b> ${formatDateTime(rx.date)}</p>
                <p><b>নির্ধারিত কোর্স:</b> ${safeText(rx.antibioticDuration || "উল্লেখ নেই")}</p>
                <p><b>ডাক্তার:</b> ${safeText(rx.doctorName || "তথ্য নেই")}</p>
            </div>
        `).join("")
        : '<div class="empty">এখনো কোনো Antibiotic History পাওয়া যায়নি।</div>';
}

// ==========================================
// Dashboard Record Counts
// ==========================================

function updateRecordCounts() {
    if (el("symptomCount")) {
        el("symptomCount").textContent = symptoms.length;
    }

    if (el("prescriptionCount")) {
        el("prescriptionCount").textContent = patientPrescriptions.length;
    }

    // HTML-এ থাকা Medical History ও Report কার্ডের সংখ্যা
    if (el("historyCount")) {
        el("historyCount").textContent =
            document.querySelectorAll("#history .history-card").length;
    }

    if (el("reportCount")) {
        el("reportCount").textContent =
            document.querySelectorAll("#reports .report-card").length;
    }
}

// ==========================================
// Report Detail Toggle
// ==========================================

function toggleDetail(detailId) {
    const detail = typeof detailId === "string"
        ? el(detailId)
        : detailId;

    if (!detail) return;

    detail.classList.toggle("show");

    const button = detail.parentElement
        ? detail.parentElement.querySelector(
            `button[onclick*="${detail.id}"]`
        )
        : null;

    if (button) {
        button.textContent = detail.classList.contains("show")
            ? "বন্ধ করুন"
            : "রিপোর্ট দেখুন";
    }
}

// ==========================================
// Automatic Login Session Check
// ==========================================

auth.onAuthStateChanged(async user => {
    if (!user) return;

    try {
        const patientDoc = await patientCollection()
            .doc(user.uid)
            .get();

        if (!patientDoc.exists || patientDoc.data().role !== "patient") {
            return;
        }

        currentPatient = patientDoc.data();
        openDashboard();
        await loadRecords();

    } catch (error) {
        console.error("Session check error:", error);
    }
});
