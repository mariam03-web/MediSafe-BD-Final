const HOSPITALS = [
  {
    "id": 1,
    "name": "Shaheed Tajuddin Ahmad Medical College & Hospital",
    "type": "সরকারি",
    "city": "গাজীপুর",
    "address": "ফকিরাল–জয়দেবপুর রোড, জয়দেবপুর, গাজীপুর",
    "kind": "General & teaching hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "আছে",
        "fee": 500
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "আছে",
        "fee": 900
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "আছে",
        "fee": 250
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "আছে",
        "fee": 500
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "আছে",
        "fee": 7000
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "নেই"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "আছে"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "নেই"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "নেই"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "আছে"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "নেই"
      }
    ]
  },
  {
    "id": 2,
    "name": "Kurmitola General Hospital",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "নিউ এয়ারপোর্ট রোড, কুর্মিটোলা, ঢাকা",
    "kind": "General hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "আছে",
        "fee": 200
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "আছে",
        "fee": 850
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "আছে",
        "fee": 350
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "আছে",
        "fee": 1250
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "আছে",
        "fee": 650
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "নেই",
        "fee": null
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "নেই"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "আছে"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "নেই"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "নেই"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "আছে"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "নেই"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "আছে"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "বর্তমানে স্থগিত"
      }
    ]
  },
  {
    "id": 3,
    "name": "Dhaka Medical College Hospital",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "সেক্রেটারিয়েট রোড, ঢাকা",
    "kind": "Medical college hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "আছে",
        "fee": 800
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "আছে",
        "fee": 500
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "আছে",
        "fee": 1900
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "আছে",
        "fee": 3600
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "আছে",
        "fee": 800
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "নেই"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "আছে"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "নেই"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "নেই"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "আছে"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "নেই"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "আছে"
      }
    ]
  },
  {
    "id": 4,
    "name": "Sir Salimullah Medical College Mitford Hospital",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "মিটফোর্ড রোড, ঢাকা",
    "kind": "Medical college hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "আছে",
        "fee": 650
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "আছে",
        "fee": 1050
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "আছে",
        "fee": 400
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "আছে",
        "fee": 650
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "আছে",
        "fee": 7150
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "নেই"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "আছে"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "নেই"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "নেই"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "আছে"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "নেই"
      }
    ]
  },
  {
    "id": 5,
    "name": "Mugda Medical College Hospital",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "মুগদা, ঢাকা",
    "kind": "Medical college hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "আছে",
        "fee": 350
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "আছে",
        "fee": 1000
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "আছে",
        "fee": 500
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "আছে",
        "fee": 1400
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "আছে",
        "fee": 800
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "নেই",
        "fee": null
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "নেই"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "আছে"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "নেই"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "নেই"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "আছে"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "নেই"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "আছে"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "বর্তমানে স্থগিত"
      }
    ]
  },
  {
    "id": 6,
    "name": "National Institute of Neurosciences & Hospital",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "আগারগাঁও, শেরেবাংলা নগর, ঢাকা",
    "kind": "Specialized hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "আছে",
        "fee": 950
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "আছে",
        "fee": 650
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "আছে",
        "fee": 2050
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "আছে",
        "fee": 3750
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "আছে",
        "fee": 7250
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "আছে",
        "fee": 950
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "নেই"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "আছে"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "নেই"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "আছে"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "আছে"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "নেই"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "আছে"
      }
    ]
  },
  {
    "id": 7,
    "name": "National Institute of Cardiovascular Diseases",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "শেরেবাংলা নগর, ঢাকা",
    "kind": "Specialized hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "আছে",
        "fee": 800
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "আছে",
        "fee": 1200
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "আছে",
        "fee": 550
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "আছে",
        "fee": 600
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "আছে",
        "fee": 2100
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "আছে",
        "fee": 800
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "আছে",
        "fee": 7300
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "নেই"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "আছে"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "নেই"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "আছে"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "আছে"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "নেই"
      }
    ]
  },
  {
    "id": 8,
    "name": "National Institute of Ophthalmology & Hospital",
    "type": "সরকারি",
    "city": "ঢাকা",
    "address": "আগারগাঁও, ঢাকা",
    "kind": "Specialized hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "বর্তমানে স্থগিত",
        "doctor": "সেবা বর্তমানে স্থগিত"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "আছে",
        "fee": 500
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "আছে",
        "fee": 1150
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "আছে",
        "fee": 650
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "বর্তমানে স্থগিত",
        "fee": null
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "আছে",
        "fee": 1550
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "নেই",
        "fee": null
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "আছে",
        "fee": 950
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "নেই",
        "fee": null
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "আছে"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "নেই"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "নেই"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "নেই"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "নেই"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "নেই"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "আছে"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "বর্তমানে স্থগিত"
      }
    ]
  },
  {
    "id": 9,
    "name": "Evercare Hospital Dhaka",
    "type": "বেসরকারি",
    "city": "ঢাকা",
    "address": "প্লট ৮১, ব্লক-ই, বসুন্ধরা আবাসিক এলাকা, ঢাকা",
    "kind": "Private tertiary hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "আছে",
        "fee": 900
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "আছে",
        "fee": 550
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "আছে",
        "fee": 1100
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "আছে",
        "fee": 1300
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "আছে",
        "fee": 1200
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "আছে",
        "fee": 800
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "আছে",
        "fee": 650
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "আছে",
        "fee": 700
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "আছে",
        "fee": 2200
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "আছে",
        "fee": 900
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "আছে",
        "fee": 1600
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "আছে",
        "fee": 3900
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "আছে",
        "fee": 7400
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "আছে",
        "fee": 1000
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "আছে",
        "fee": 1100
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "নেই"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "আছে"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "আছে"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "আছে"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "আছে"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "আছে"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "নেই"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "আছে"
      }
    ]
  },
  {
    "id": 10,
    "name": "Square Hospitals Ltd",
    "type": "বেসরকারি",
    "city": "ঢাকা",
    "address": "পান্থপথ, ঢাকা",
    "kind": "Private tertiary hospital",
    "departments": [
      {
        "name": "মেডিসিন",
        "description": "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ মেডিসিন",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "চক্ষু বিভাগ",
        "description": "চোখের রোগ, দৃষ্টিশক্তি ও চোখের পরীক্ষা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নাক-কান-গলা",
        "description": "কান, নাক, গলা ও সাইনাসের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "হৃদরোগ বিভাগ",
        "description": "হৃদ্‌যন্ত্র ও রক্তনালির রোগ",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "নিউরোলজি",
        "description": "মস্তিষ্ক, স্নায়ু ও খিঁচুনির সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "অর্থোপেডিকস",
        "description": "হাড়, জোড়া ও মেরুদণ্ডের সমস্যা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "গাইনি ও প্রসূতি",
        "description": "নারীস্বাস্থ্য ও গর্ভকালীন সেবা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "শিশু বিভাগ",
        "description": "শিশু ও নবজাতকের চিকিৎসা",
        "status": "আছে",
        "doctor": "বিশেষজ্ঞ চিকিৎসক/বিভাগীয় দল"
      },
      {
        "name": "সার্জারি",
        "description": "সাধারণ ও অপারেশন-সংক্রান্ত চিকিৎসা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      },
      {
        "name": "চর্ম ও যৌনরোগ",
        "description": "ত্বক, চুল ও নখের সমস্যা",
        "status": "নেই",
        "doctor": "এই বিভাগে চিকিৎসক সেবা নেই"
      }
    ],
    "tests": [
      {
        "name": "CBC",
        "description": "রক্তের পূর্ণাঙ্গ পরীক্ষা",
        "status": "আছে",
        "fee": 950
      },
      {
        "name": "Blood Glucose",
        "description": "রক্তে গ্লুকোজ",
        "status": "আছে",
        "fee": 600
      },
      {
        "name": "HbA1c",
        "description": "গত তিন মাসের গড় রক্তে শর্করা",
        "status": "আছে",
        "fee": 1150
      },
      {
        "name": "Lipid Profile",
        "description": "রক্তের চর্বি পরীক্ষা",
        "status": "আছে",
        "fee": 1350
      },
      {
        "name": "LFT",
        "description": "লিভারের কার্যকারিতা",
        "status": "আছে",
        "fee": 1250
      },
      {
        "name": "Serum Creatinine",
        "description": "কিডনির কার্যকারিতা",
        "status": "আছে",
        "fee": 850
      },
      {
        "name": "Urine R/E",
        "description": "প্রস্রাবের সাধারণ পরীক্ষা",
        "status": "আছে",
        "fee": 700
      },
      {
        "name": "ECG",
        "description": "হৃদ্‌যন্ত্রের বৈদ্যুতিক কার্যক্রম",
        "status": "আছে",
        "fee": 750
      },
      {
        "name": "Echocardiogram",
        "description": "হৃদ্‌যন্ত্রের আল্ট্রাসাউন্ড",
        "status": "আছে",
        "fee": 2250
      },
      {
        "name": "Chest X-ray",
        "description": "বুকের এক্স-রে",
        "status": "আছে",
        "fee": 950
      },
      {
        "name": "Ultrasonography",
        "description": "আল্ট্রাসনোগ্রাফি",
        "status": "আছে",
        "fee": 1650
      },
      {
        "name": "CT Scan Brain",
        "description": "মস্তিষ্কের সিটি স্ক্যান",
        "status": "আছে",
        "fee": 3950
      },
      {
        "name": "MRI Brain",
        "description": "মস্তিষ্কের এমআরআই",
        "status": "আছে",
        "fee": 7450
      },
      {
        "name": "TSH",
        "description": "থাইরয়েড হরমোন পরীক্ষা",
        "status": "আছে",
        "fee": 1050
      },
      {
        "name": "Electrolytes",
        "description": "রক্তের সোডিয়াম-পটাশিয়াম",
        "status": "আছে",
        "fee": 1150
      }
    ],
    "operations": [
      {
        "name": "ছানি অপারেশন",
        "description": "চোখের ছানি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "LASIK",
        "description": "চোখের পাওয়ার সংশোধনের লেজার পদ্ধতি",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "অ্যাপেন্ডিক্স অপারেশন",
        "description": "অ্যাপেন্ডিক্স অপসারণ",
        "status": "আছে"
      },
      {
        "name": "হার্নিয়া অপারেশন",
        "description": "হার্নিয়া মেরামত",
        "status": "আছে"
      },
      {
        "name": "পিত্তথলির পাথর অপারেশন",
        "description": "পিত্তথলি অপসারণ",
        "status": "আছে"
      },
      {
        "name": "সিজারিয়ান অপারেশন",
        "description": "প্রসবের অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "জরায়ুর অপারেশন",
        "description": "জরায়ু-সংক্রান্ত অস্ত্রোপচার",
        "status": "আছে"
      },
      {
        "name": "ব্রেন টিউমার অপারেশন",
        "description": "মস্তিষ্কের টিউমার অপসারণ",
        "status": "আছে"
      },
      {
        "name": "বাইপাস সার্জারি",
        "description": "করোনারি আর্টারি বাইপাস",
        "status": "আছে"
      },
      {
        "name": "হাঁটু প্রতিস্থাপন",
        "description": "জয়েন্ট রিপ্লেসমেন্ট",
        "status": "আছে"
      },
      {
        "name": "কিডনির পাথর অপারেশন",
        "description": "কিডনির পাথর অপসারণ",
        "status": "বর্তমানে স্থগিত"
      },
      {
        "name": "টনসিল অপারেশন",
        "description": "টনসিল অপসারণ",
        "status": "নেই"
      }
    ]
  }
];

const $ = (id) => document.getElementById(id);
const searchForm = $("hospitalSearchForm");
const searchInput = $("hospitalSearchInput");
const cityFilter = $("hsCityFilter");
const typeFilter = $("hsTypeFilter");
const cardsBox = $("hospitalCards");
const summary = $("hsResultSummary");
const emptyState = $("hsEmptyState");
const detail = $("hospitalDetail");
let activeHospital = null;
let activeTab = "departments";

function norm(value) {
  return String(value ?? "").toLocaleLowerCase("bn").normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[.,;:()[\]{}\-_/\\]+/g, " ")
    .replace(/\s+/g, " ").trim();
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function statusClass(status) {
  return status === "আছে" ? "have" : status === "নেই" ? "no" : "pause";
}
function hospitalSearchText(h) {
  return norm([
    h.name,h.type,h.city,h.address,h.kind,
    ...h.departments.flatMap(x=>[x.name,x.description,x.status,x.doctor]),
    ...h.tests.flatMap(x=>[x.name,x.description,x.status]),
    ...h.operations.flatMap(x=>[x.name,x.description,x.status])
  ].join(" "));
}
function filteredHospitals() {
  const q=norm(searchInput.value);
  return HOSPITALS.filter(h=>(!q||hospitalSearchText(h).includes(q))&&(!cityFilter.value||h.city===cityFilter.value)&&(!typeFilter.value||h.type===typeFilter.value));
}
function renderCards() {
  const list=filteredHospitals();
  cardsBox.innerHTML=list.map(h=>`
    <article class="hospital-card">
      <h3>${esc(h.name)}</h3>
      <div class="hospital-meta"><span class="pill ${h.type==="বেসরকারি"?"private":""}">${esc(h.type)}</span><span class="pill">${esc(h.city)}</span></div>
      <p class="hospital-address">⌖ ${esc(h.address)}</p>
      <p class="card-summary">${h.departments.filter(x=>x.status==="আছে").length}টি বিভাগে সেবা · ${h.tests.filter(x=>x.status==="আছে").length}টি পরীক্ষা তালিকাভুক্ত · ${h.operations.filter(x=>x.status==="আছে").length}টি অপারেশন তালিকাভুক্ত</p>
      <button class="open-detail" type="button" data-hospital-id="${h.id}">বিস্তারিত দেখুন</button>
    </article>`).join("");
  summary.textContent=`মোট ${list.length}টি হাসপাতাল পাওয়া গেছে · তালিকায় ${HOSPITALS.length}টি হাসপাতাল`;
  emptyState.hidden=list.length!==0;
}
function itemMarkup(item, kind) {
  const fee = kind==="tests" ? (item.status==="আছে" ? `<div class="fee">ফি: ৳${Number(item.fee).toLocaleString("en-US")}</div>` : `<div class="fee">ফি: প্রযোজ্য নয়</div>`) : "";
  const extra = kind==="departments" ? `<p>${esc(item.doctor)}</p>` : "";
  return `<article class="info-item"><h4>${esc(item.name)}</h4><p>${esc(item.description)}</p>${extra}<span class="status ${statusClass(item.status)}">${esc(item.status)}</span>${fee}</article>`;
}
function renderDetailTab() {
  if(!activeHospital) return;
  const items=activeHospital[activeTab];
  $("detailContent").innerHTML=`<div class="info-grid">${items.map(x=>itemMarkup(x,activeTab)).join("")}</div>`;
  document.querySelectorAll(".detail-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===activeTab));
}
function openHospital(id) {
  activeHospital=HOSPITALS.find(h=>h.id===Number(id));
  if(!activeHospital) return;
  $("detailHospitalName").textContent=activeHospital.name;
  $("detailHospitalMeta").textContent=`${activeHospital.type} · ${activeHospital.city} · ${activeHospital.kind}`;
  $("detailHospitalAddress").textContent=activeHospital.address;
  activeTab="departments";
  renderDetailTab();
  detail.hidden=false;
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}
searchForm.addEventListener("submit",e=>{e.preventDefault();renderCards();});
searchInput.addEventListener("input",renderCards);
$("clearHospitalSearch").addEventListener("click",()=>{searchInput.value="";renderCards();searchInput.focus();});
cityFilter.addEventListener("change",renderCards);
typeFilter.addEventListener("change",renderCards);
$("resetHospitalFilters").addEventListener("click",()=>{searchInput.value="";cityFilter.value="";typeFilter.value="";renderCards();});
$("hospitalCards").addEventListener("click",e=>{const b=e.target.closest("[data-hospital-id]");if(b)openHospital(b.dataset.hospitalId);});
document.querySelectorAll(".detail-tab").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;renderDetailTab();}));
$("closeHospitalDetail").addEventListener("click",()=>{detail.hidden=true;document.querySelector(".hs-results").scrollIntoView({behavior:"smooth",block:"start"});});
renderCards();
