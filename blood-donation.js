(() => {
  const centers = [
    {id:1,name:'Green Life Blood Donation Centre',address:'College Gate, Tongi, Gazipur',phone:'01XXXXXXXX1',lat:23.8967,lng:90.4058,hours:'প্রতিদিন সকাল ৯টা–রাত ৮টা',note:'রক্তের গ্রুপ অনুযায়ী ডোনেশন সেবা'},
    {id:2,name:'Hope Blood Care Centre',address:'Cherag Ali, Tongi, Gazipur',phone:'01XXXXXXXX2',lat:23.8895,lng:90.3982,hours:'শনিবার–বৃহস্পতিবার, সকাল ১০টা–সন্ধ্যা ৭টা',note:'রক্তদাতা সমন্বয় ও রক্ত সংগ্রহ'},
    {id:3,name:'Life Drop Donation Point',address:'Board Bazar, Gazipur',phone:'01XXXXXXXX3',lat:23.9182,lng:90.3910,hours:'প্রতিদিন সকাল ৯টা–সন্ধ্যা ৬টা',note:'স্বেচ্ছায় রক্তদানের তথ্যকেন্দ্র'}
  ];
  const fallback={lat:23.8967,lng:90.4058}; let user=fallback; let userMarker=null;
  const map=L.map('map').setView([user.lat,user.lng],13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
  const markers=L.featureGroup().addTo(map);
  const $=id=>document.getElementById(id);
  const distance=(a,b)=>{const R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLon=(b.lng-a.lng)*Math.PI/180;const x=Math.sin(dLat/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(x));};
  const routeUrl=c=>`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${user.lat}%2C${user.lng}%3B${c.lat}%2C${c.lng}`;
  function render(){markers.clearLayers();if(userMarker)userMarker.addTo(markers);centers.forEach(c=>{L.marker([c.lat,c.lng]).bindPopup(`<b>${c.name}</b><br>${c.address}`).addTo(markers);});$('center-list').innerHTML=centers.map(c=>`<article class="center-card"><h3>🩸 ${c.name}</h3><span class="distance">আপনার কাছ থেকে ${distance(user,c).toFixed(1)} কিমি</span><p>📍 ${c.address}</p><p>🕒 ${c.hours}</p><p>☎ ${c.phone} <small>(প্রদর্শনীর জন্য কাল্পনিক)</small></p><p>${c.note}</p><div class="actions"><a class="route-btn" href="${routeUrl(c)}" target="_blank" rel="noopener">রাস্তা দেখুন</a><button class="call-btn" type="button" data-name="${c.name}">যোগাযোগের তথ্য</button></div></article>`).join('');$('result-count').textContent=`${centers.length}টি কেন্দ্র`;$('center-list').querySelectorAll('.call-btn').forEach(b=>b.addEventListener('click',()=>alert('এটি প্রজেক্ট প্রদর্শনীর কাল্পনিক যোগাযোগ নম্বর। বাস্তবে কল করা যাবে না।')));}
  $('locate-btn').addEventListener('click',()=>{if(!navigator.geolocation){$('location-status').textContent='এই ব্রাউজারে লোকেশন সুবিধা নেই।';return;}$('location-status').textContent='আপনার লোকেশন নেওয়া হচ্ছে…';navigator.geolocation.getCurrentPosition(pos=>{user={lat:pos.coords.latitude,lng:pos.coords.longitude};if(userMarker)markers.removeLayer(userMarker);userMarker=L.marker([user.lat,user.lng]).bindPopup('আপনার বর্তমান অবস্থান');map.setView([user.lat,user.lng],13);$('location-status').textContent='আপনার বর্তমান অবস্থান পাওয়া গেছে।';render();},()=>{$('location-status').textContent='লোকেশন পাওয়া যায়নি। Tongi, Gazipur-এর প্রদর্শনী লোকেশন দেখানো হচ্ছে।';},{enableHighAccuracy:true,timeout:12000});});
  render();
})();
