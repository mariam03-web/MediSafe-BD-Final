(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  let currentUser=null, watchId=null, latestPosition=null, saveTimer=null;
  const setMessage=(id,msg)=>$(id).textContent=msg;
  const stopWatch=()=>{if(watchId!==null){navigator.geolocation.clearWatch(watchId);watchId=null;}};
  const driverRef=uid=>db.collection("ambulances").doc(uid);
  function showLoggedIn(user){
    currentUser=user;$("authPanel").hidden=true;$("driverPanel").hidden=false;
    driverRef(user.uid).get().then(doc=>{
      if(!doc.exists)return;
      const d=doc.data();
      $("driverName").value=d.ambulanceName||"";
      $("vehicleNumber").value=d.vehicleNumber||"";
      $("phone").value=d.phone||"";
      $("status").value=d.status||"Offline";
      if(d.status!=="Offline") startLocationWatch();
    }).catch(e=>setMessage("driverMessage","তথ্য লোড হয়নি: "+e.message));
  }
  $("registerBtn").addEventListener("click",async()=>{
    try{
      const email=$("email").value.trim(),pass=$("password").value;
      if(!email||pass.length<6)throw new Error("সঠিক ইমেইল ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।");
      const cred=await auth.createUserWithEmailAndPassword(email,pass);
      showLoggedIn(cred.user);
    }catch(e){setMessage("authMessage",e.message);}
  });
  $("loginBtn").addEventListener("click",async()=>{
    try{const cred=await auth.signInWithEmailAndPassword($("email").value.trim(),$("password").value);showLoggedIn(cred.user);}
    catch(e){setMessage("authMessage",e.message);}
  });
  $("logoutBtn").addEventListener("click",async()=>{stopWatch();await auth.signOut();});
  auth.onAuthStateChanged(user=>{
    if(user && !user.isAnonymous) showLoggedIn(user);
    else {currentUser=null;stopWatch();$("authPanel").hidden=false;$("driverPanel").hidden=true;}
  });
  function getFormData(){
    return {ambulanceName:$("driverName").value.trim(),vehicleNumber:$("vehicleNumber").value.trim(),phone:$("phone").value.trim(),status:$("status").value,updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
  }
  async function saveDetails(){
    if(!currentUser)throw new Error("আগে লগইন করুন।");
    const data=getFormData();
    if(!data.ambulanceName||!data.vehicleNumber||!data.phone)throw new Error("নাম, গাড়ির নম্বর ও ফোন নম্বর পূরণ করুন।");
    await driverRef(currentUser.uid).set({...data,driverUid:currentUser.uid},{merge:true});
    if(data.status==="Offline"){stopWatch();setMessage("driverMessage","তথ্য সংরক্ষিত। Offline থাকায় রোগীর ম্যাপে দেখা যাবে না।");}
    else {startLocationWatch();setMessage("driverMessage","তথ্য সংরক্ষিত। লোকেশন শেয়ার চালু হচ্ছে…");}
  }
  $("saveBtn").addEventListener("click",()=>saveDetails().catch(e=>setMessage("driverMessage",e.message)));
  $("status").addEventListener("change",()=>{if($("status").value==="Offline")stopWatch();});
  $("shareBtn").addEventListener("click",async()=>{
    try{await saveDetails();if($("status").value!=="Offline")startLocationWatch();}
    catch(e){setMessage("driverMessage",e.message);}
  });
  function startLocationWatch(){
    if(!currentUser||$("status").value==="Offline"||watchId!==null)return;
    if(!navigator.geolocation){setMessage("driverMessage","এই ব্রাউজারে GPS/লোকেশন সুবিধা নেই।");return;}
    setMessage("driverMessage","লোকেশনের অনুমতি দিন। অবস্থান আপডেট করা হচ্ছে…");
    watchId=navigator.geolocation.watchPosition(async pos=>{
      latestPosition={lat:pos.coords.latitude,lng:pos.coords.longitude};
      if(saveTimer)clearTimeout(saveTimer);
      saveTimer=setTimeout(async()=>{
        try{
          await driverRef(currentUser.uid).set({lat:latestPosition.lat,lng:latestPosition.lng,locationUpdatedAt:firebase.firestore.FieldValue.serverTimestamp(),...getFormData()},{merge:true});
          setMessage("driverMessage","আপনার বর্তমান লোকেশন Firebase-এ আপডেট হয়েছে। এই পেজ খোলা রাখুন।");
        }catch(e){setMessage("driverMessage","লোকেশন সংরক্ষণ হয়নি: "+e.message);}
      },1200);
    },err=>{
      const m={1:"লোকেশন অনুমতি দেওয়া হয়নি। ব্রাউজারের Location Allow করুন।",2:"বর্তমান লোকেশন পাওয়া যাচ্ছে না।",3:"লোকেশন পেতে সময় শেষ হয়েছে।"};
      setMessage("driverMessage",m[err.code]||"লোকেশন পাওয়া যায়নি।");
      stopWatch();
    },{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
  }
})();
