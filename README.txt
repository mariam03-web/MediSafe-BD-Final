MediSafe BD – Blood Donation & Free Vaccination Map Update

FILES INCLUDED
- blood-donation.html / .css / .js
- free-vaccination.html / .css / .js
- script.js (homepage navigation update)

INSTALLATION
1. Extract this ZIP.
2. Copy the six blood/vaccination files into the main MediSafe BD project folder.
3. Replace the existing script.js with the included script.js.
4. Do NOT replace index.html, style.css, firebase-config.js, patient/doctor portal files, ambulance files, doctor-search files, or hospital-search files.
5. Save and refresh the website using Live Server.

HOMEPAGE LINKS
The updated script routes existing homepage links/text for “ব্লাড ডোনার খুঁজুন”, “ব্লাড ডোনেশন”, “ফ্রি টিকা”, and “ফ্রি ভ্যাকসিন” to the new pages. Existing Doctor, Hospital, and Ambulance navigation is preserved. If a homepage card is plain text and not an <a> link, make it a link to blood-donation.html or free-vaccination.html.

MAP AND LOCATION
- Uses free Leaflet + OpenStreetMap tiles; no Google Maps API key.
- Browser geolocation requires permission and works on localhost/HTTPS.
- If location is denied, the maps use Tongi, Gazipur as a presentation fallback.
- Distance is straight-line Haversine distance, not road distance or ETA.
- “রাস্তা দেখুন” opens OpenStreetMap directions.

PRESENTATION DATA
The centre names, coordinates, phone placeholders and schedules are fictional presentation data around Tongi/Gazipur and Uttara. They are visibly identified as project presentation information. Phone placeholders do not dial real numbers. Do not use this data for real-world care or travel.
