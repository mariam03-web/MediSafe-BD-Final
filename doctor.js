
// ==========================================
// MediSafe BD - Doctor Portal
// Firebase Authentication + Firestore
// ==========================================

let currentDoctor = null;
let selectedPatient = null;
let uploadedImageData = "";

function el(id) {
    return document.getElementById(id);
}

function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

function showMessage(message, type = "error") {
    const box = el("loginMessage");
    if (box) {
        box.textContent = message;
        box.className = type;
    } else {
        alert(message);
    }
}

function firebaseErrorMessage(error) {
    const messages = {
        "auth/email-already-in-use": "এই ইমেইল দিয়ে আগে থেকেই অ্যাকাউন্ট রয়েছে।",
        "auth/invalid-email": "সঠিক ইমেইল লিখুন।",
        "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
        "auth/user-not-found": "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।",
        "auth/wrong-password": "পাসওয়ার্ড সঠিক নয়।",
        "auth/invalid-credential": "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",
        "auth/network-request-failed": "ইন্টারনেট সংযোগ পরীক্ষা করুন।"
    };

    return messages[error.code] || error.message;
}

// ==========================================
// Doctor Registration
// ==========================================

function showDoctorRegister() {
    el("doctorLoginForm").classList.add("hidden");
    el("doctorRegisterForm").classList.remove("hidden");
}

function showDoctorLogin() {
    el("doctorRegisterForm").classList.add("hidden");
    el("doctorLoginForm").classList.remove("hidden");
}

async function registerDoctor() {
    const name = el("registerDoctorName").value.trim();
    const email = el("registerDoctorEmail").value.trim().toLowerCase();
    const password = el("registerDoctorPassword").value;

    if (!name || !email || !password) {
        showMessage("সব তথ্য পূরণ করুন।");
        return;
    }

    if (password.length < 6) {
        showMessage("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
        return;
    }

    try {
        const credential = await auth.createUserWithEmailAndPassword(
            email,
            password
        );

        const doctorData = {
            uid: credential.user.uid,
            name,
            email,
            role: "doctor",
            createdAt: new Date().toISOString()
        };

        await db.collection("doctors")
            .doc(credential.user.uid)
            .set(doctorData);

        currentDoctor = doctorData;
        openPortal();

        alert("ডাক্তারের অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।");

    } catch (error) {
        console.error(error);
        showMessage(firebaseErrorMessage(error));
    }
}

// ==========================================
// Doctor Login
// ==========================================

async function login() {
    const email = el("doctorEmail").value.trim().toLowerCase();
    const password = el("doctorPassword").value;

    if (!email || !password) {
        showMessage("ইমেইল ও পাসওয়ার্ড লিখুন।");
        return;
    }

    try {
        const credential = await auth.signInWithEmailAndPassword(
            email,
            password
        );

        const doc = await db.collection("doctors")
            .doc(credential.user.uid)
            .get();

        if (!doc.exists || doc.data().role !== "doctor") {
            await auth.signOut();
            showMessage("এই অ্যাকাউন্টটি Doctor Portal-এর নয়।");
            return;
        }

        currentDoctor = doc.data();
        openPortal();

    } catch (error) {
        console.error(error);
        showMessage(firebaseErrorMessage(error));
    }
}

// ==========================================
// Portal and Logout
// ==========================================

function openPortal() {
    el("loginBox").classList.add("hidden");
    el("portal").classList.remove("hidden");
    el("logoutBtn").classList.remove("hidden");

    el("welcomeDoctor").textContent = currentDoctor.name;
    el("previewDoctor").textContent = currentDoctor.name;

    updateDashboard();
}

async function logout() {
    try {
        await auth.signOut();

        currentDoctor = null;
        selectedPatient = null;

        el("portal").classList.add("hidden");
        el("loginBox").classList.remove("hidden");
        el("logoutBtn").classList.add("hidden");

        showDoctorLogin();

    } catch (error) {
        alert(firebaseErrorMessage(error));
    }
}

// ==========================================
// Navigation
// ==========================================

function showPage(page, button) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    el(page).classList.add("active");

    document.querySelectorAll(".navbtn").forEach(b => {
        b.classList.remove("active");
    });

    if (button) button.classList.add("active");
}

// ==========================================
// Patient Search
// ==========================================

async function searchPatient() {
    const query = el("patientSearch").value.trim();

    if (!query) {
        el("searchResult").innerHTML =
            '<p class="error">Patient ID অথবা Email লিখুন।</p>';
        return;
    }

    el("searchResult").textContent = "রোগী খোঁজা হচ্ছে...";

    try {
        let snapshot = await db.collection("patients")
            .where("id", "==", query)
            .get();

        if (snapshot.empty) {
            snapshot = await db.collection("patients")
                .where("email", "==", query.toLowerCase())
                .get();
        }

        if (snapshot.empty) {
            el("searchResult").innerHTML =
                '<p class="error">রোগী পাওয়া যায়নি। Patient ID অথবা Email পরীক্ষা করুন।</p>';
            return;
        }

        const patientDoc = snapshot.docs[0];

        await selectPatient({
            uid: patientDoc.id,
            ...patientDoc.data()
        });

        el("searchResult").innerHTML =
            `<div class="success">রোগী পাওয়া গেছে: <b>${safe(selectedPatient.name)}</b> (${safe(selectedPatient.id)})</div>`;

    } catch (error) {
        console.error(error);
        el("searchResult").innerHTML =
            '<p class="error">রোগী খুঁজতে সমস্যা হয়েছে। আবার চেষ্টা করুন।</p>';
    }
}

// ==========================================
// Select Patient
// ==========================================

async function selectPatient(patient) {
    selectedPatient = patient;

    el("rxPatientName").textContent =
        "নির্বাচিত রোগী: " + patient.name + " (" + patient.id + ")";

    el("previewPatient").textContent =
        patient.name + " (" + patient.id + ")";

    await renderPatientRecords();
    await renderAntibiotics();
    updateDashboard();
}

// ==========================================
// Date Formatting
// ==========================================

function formatDate(value) {
    if (!value) return "তারিখ নেই";

    const date = new Date(value);

    if (isNaN(date.getTime())) return safe(value);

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
// Patient Records
// ==========================================

async function renderPatientRecords() {
    if (!selectedPatient) return;

    const p = selectedPatient;

    el("selectedPatientLabel").innerHTML =
        `<b>নির্বাচিত রোগী:</b> ${safe(p.name)} | ${safe(p.id)}`;

    el("patientInfo").innerHTML = `
        <p><b>নাম:</b> ${safe(p.name)}</p>
        <p><b>Patient ID:</b> ${safe(p.id)}</p>
        <p><b>Email:</b> ${safe(p.email)}</p>
        <p><b>জন্ম তারিখ:</b> ${safe(p.dob || "তথ্য নেই")}</p>
        <p><b>ঠিকানা:</b> ${safe(p.address || "তথ্য নেই")}</p>
        <p><b>Blood Group:</b> ${safe(p.blood || "তথ্য নেই")}</p>
    `;

    try {
        const symptomSnapshot = await db.collection("patients")
            .doc(p.uid)
            .collection("symptoms")
            .orderBy("createdAt", "desc")
            .get();

        const symptoms = symptomSnapshot.docs.map(d => d.data());

        el("symptomRecords").innerHTML = symptoms.length
            ? symptoms.map(s => `
                <div class="record">
                    <span class="tag">রোগীর লেখা</span>
                    <p><b>তারিখ ও সময়:</b> ${formatDate(s.createdAt)}</p>
                    <p><b>সমস্যা:</b> ${safe(s.text)}</p>
                    <p><b>কতদিন ধরে:</b> ${safe(s.duration || "উল্লেখ নেই")}</p>
                    <p><b>অতিরিক্ত তথ্য:</b> ${safe(s.extra || "নেই")}</p>
                </div>
            `).join("")
            : '<p class="muted">কোনো উপসর্গ সংরক্ষিত পাওয়া যায়নি।</p>';

        const rxSnapshot = await db.collection("patients")
            .doc(p.uid)
            .collection("prescriptions")
            .orderBy("date", "desc")
            .get();

        const prescriptions = rxSnapshot.docs.map(d => d.data());

        el("previousPrescriptions").innerHTML = prescriptions.length
            ? prescriptions.map(rx => `
                <div class="record">
                    <b>তারিখ:</b> ${formatDate(rx.date)}
                    <p><b>ডাক্তার:</b> ${safe(rx.doctorName)}</p>
                    <p><b>রোগ নির্ণয়:</b> ${safe(rx.diagnosis || "")}</p>
                    <p><b>পরীক্ষা:</b> ${safe(rx.investigation || "")}</p>
                    <p><b>ওষুধ:</b> ${safe(rx.medicines || rx.text || rx.description || "উল্লেখ নেই")}</p>
                    ${rx.hasAntibiotic ? '<span class="tag">Antibiotic উল্লেখ আছে</span>' : ""}
                </div>
            `).join("")
            : '<p class="muted">কোনো প্রেসক্রিপশন পাওয়া যায়নি।</p>';

        el("testReports").innerHTML =
            '<p class="muted">এই রোগীর কোনো Test Report সংরক্ষিত পাওয়া যায়নি।</p>';

    } catch (error) {
        console.error(error);
        alert("রোগীর রেকর্ড লোড করা যায়নি।");
    }
}

// ==========================================
// Prescription Mode
// ==========================================

function changeRxMode() {
    const mode = el("rxMode").value;

    el("computerMode").classList.toggle("hidden", mode !== "computer");
    el("padMode").classList.toggle("hidden", mode !== "pad");
    el("imageMode").classList.toggle("hidden", mode !== "image");
}

function toggleAntibiotic() {
    el("antibioticFields").classList.toggle(
        "hidden",
        el("hasAntibiotic").value !== "yes"
    );
}

function previewImage(event) {
    const file = event.target.files && event.target.files[0];

    if (!file) {
        uploadedImageData = "";
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("শুধু ছবির ফাইল নির্বাচন করুন।");
        event.target.value = "";
        return;
    }

    if (file.size > 500 * 1024) {
        alert("ছবির আকার ৫০০ KB-এর কম রাখুন।");
        event.target.value = "";
        uploadedImageData = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        uploadedImageData = reader.result;

        el("imagePreview").innerHTML =
            `<img alt="Prescription preview" src="${uploadedImageData}" style="max-width:100%;max-height:300px;margin-top:12px;border:1px solid #ddd;border-radius:8px">`;
    };

    reader.readAsDataURL(file);
}

// ==========================================
// Create Prescription Data
// ==========================================

function currentRxData() {
    const mode = el("rxMode").value;

    const data = {
        date: new Date().toISOString(),
        doctorName: currentDoctor.name,
        doctorId: "",
        doctorUid: currentDoctor.uid,
        mode,
        diagnosis: el("diagnosis").value.trim(),
        assessment: el("assessment").value.trim(),
        investigation: el("investigation").value.trim(),
        medicines: el("medicines").value.trim(),
        instructions: el("instructions").value.trim(),
        hasAntibiotic:
            mode === "computer" &&
            el("hasAntibiotic").value === "yes",
        antibioticName: el("antibioticName").value.trim(),
        antibioticDuration: el("antibioticDuration").value.trim()
    };

    if (mode === "pad") {
        data.text = el("padText").value.trim();
    }

    if (mode === "image") {
        data.imageData = uploadedImageData;
        data.description = el("imageDescription").value.trim();
    }

    return data;
}

// ==========================================
// Save Prescription to Firestore
// ==========================================

async function savePrescription() {
    if (!selectedPatient) {
        el("rxMessage").innerHTML =
            '<p class="error">প্রথমে রোগী নির্বাচন করুন।</p>';
        return;
    }

    const data = currentRxData();

    if (data.mode === "computer" && !data.diagnosis && !data.medicines) {
        el("rxMessage").innerHTML =
            '<p class="error">Diagnosis অথবা Medicine লিখুন।</p>';
        return;
    }

    if (data.mode === "pad" && !data.text) {
        el("rxMessage").innerHTML =
            '<p class="error">প্রেসক্রিপশনের লেখা লিখুন।</p>';
        return;
    }

    if (data.mode === "image" && !data.imageData) {
        el("rxMessage").innerHTML =
            '<p class="error">প্রেসক্রিপশনের ছবি নির্বাচন করুন।</p>';
        return;
    }

    try {
        await db.collection("patients")
            .doc(selectedPatient.uid)
            .collection("prescriptions")
            .add(data);

        el("rxMessage").innerHTML =
            '<p class="success">প্রেসক্রিপশন সফলভাবে সংরক্ষণ হয়েছে।</p>';

        await renderPatientRecords();
        await renderAntibiotics();
        updateDashboard();

        showPrescriptionPreview(data);

    } catch (error) {
        console.error(error);

        el("rxMessage").innerHTML =
            '<p class="error">প্রেসক্রিপশন সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।</p>';
    }
}

// ==========================================
// Prescription Preview
// ==========================================

function showPrescriptionPreview(data) {
    let content = `
        <h3>MediSafe BD - Prescription</h3>
        <p><b>রোগী:</b> ${safe(selectedPatient.name)} (${safe(selectedPatient.id)})</p>
        <p><b>ডাক্তার:</b> ${safe(data.doctorName)}</p>
        <p><b>তারিখ:</b> ${formatDate(data.date)}</p>
    `;

    if (data.mode === "computer") {
        content += `
            <p><b>Diagnosis:</b> ${safe(data.diagnosis)}</p>
            <p><b>Assessment:</b> ${safe(data.assessment)}</p>
            <p><b>Investigation:</b> ${safe(data.investigation)}</p>
            <p><b>Medicines:</b><br>${safe(data.medicines).replace(/\n/g, "<br>")}</p>
            <p><b>Instructions:</b> ${safe(data.instructions)}</p>
            ${data.hasAntibiotic
                ? `<p><b>Antibiotic:</b> ${safe(data.antibioticName)} (${safe(data.antibioticDuration)})</p>`
                : ""}
        `;
    } else if (data.mode === "pad") {
        content += `<p>${safe(data.text).replace(/\n/g, "<br>")}</p>`;
    } else {
        content += `
            <p>${safe(data.description)}</p>
            ${data.imageData ? `<img src="${data.imageData}" style="max-width:100%;max-height:500px">` : ""}
        `;
    }

    el("rxPreview").innerHTML = content;
}

function printPrescription() {
    if (!selectedPatient) {
        alert("প্রথমে রোগী নির্বাচন করুন।");
        return;
    }

    window.print();
}

// ==========================================
// Antibiotic History
// ==========================================

async function renderAntibiotics() {
    if (!selectedPatient) return;

    try {
        const snapshot = await db.collection("patients")
            .doc(selectedPatient.uid)
            .collection("prescriptions")
            .where("hasAntibiotic", "==", true)
            .get();

        const list = snapshot.docs.map(d => d.data());

        el("antibioticRecords").innerHTML = list.length
            ? list.map(rx => `
                <div class="record">
                    <b>Antibiotic:</b> ${safe(rx.antibioticName || "নাম উল্লেখ নেই")}
                    <p><b>প্রেসক্রিপশনের তারিখ:</b> ${formatDate(rx.date)}</p>
                    <p><b>নির্ধারিত কোর্স:</b> ${safe(rx.antibioticDuration || "উল্লেখ নেই")}</p>
                    <p class="muted">প্রকৃতপক্ষে রোগী কতদিন ওষুধটি গ্রহণ করেছেন, তা আলাদাভাবে যাচাই করতে হবে।</p>
                </div>
            `).join("")
            : '<p class="muted">কোনো Antibiotic তথ্য পাওয়া যায়নি।</p>';

    } catch (error) {
        console.error(error);
        el("antibioticRecords").textContent =
            "Antibiotic History লোড করা যায়নি।";
    }
}

// ==========================================
// Dashboard Counts
// ==========================================

async function updateDashboard() {
    try {
        const patients = await db.collection("patients").get();
        el("patientCount").textContent = patients.size;

        let rxCount = 0;
        let abCount = 0;

        for (const patient of patients.docs) {
            const snapshot = await db.collection("patients")
                .doc(patient.id)
                .collection("prescriptions")
                .get();

            rxCount += snapshot.size;

            snapshot.forEach(doc => {
                if (doc.data().hasAntibiotic) abCount++;
            });
        }

        el("rxCount").textContent = rxCount;
        el("abCount").textContent = abCount;

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

// ==========================================
// Automatic Login Session
// ==========================================

auth.onAuthStateChanged(async user => {
    if (!user) return;

    try {
        const doc = await db.collection("doctors")
            .doc(user.uid)
            .get();

        if (!doc.exists || doc.data().role !== "doctor") return;

        currentDoctor = doc.data();
        openPortal();

    } catch (error) {
        console.error("Doctor session error:", error);
    }
});
