
/* MediSafe BD - Homepage AI Health Assistant */
(() => {
  "use strict";

  const patterns = [
    {
      specialist: "Cardiologist (হৃদরোগ বিশেষজ্ঞ)",
      tests: [
        /বুক.{0,12}(ধড়ফড়|ধড়ফড়|ব্যথা|চাপ|ভারী)|হৃদস্পন্দন|palpitation|chest.{0,18}(pain|pressure|tight)|heart.{0,12}(racing|beat)/i,
        /(হাঁটলে|পরিশ্রমে|সিঁড়ি|সিঁড়ি).{0,30}(শ্বাসকষ্ট|দম বন্ধ|হাঁপাই)|shortness of breath.{0,25}(exertion|walking)/i
      ],
      min: 1
    },
    {
      specialist: "Neurologist (স্নায়ুরোগ বিশেষজ্ঞ)",
      tests: [
        /(হাত|পা|মুখ).{0,15}(অবশ|ঝিনঝিনি|দুর্বল)|অবশ.{0,20}(হাত|পা)|numbness|tingling|weakness.{0,20}(arm|leg)/i,
        /(মাথাব্যথা|মাইগ্রেন|খিঁচুনি|মাথা ঘোরা)|headache|migraine|seizure|dizziness/i
      ],
      min: 2
    },
    {
      specialist: "Orthopedic Specialist (হাড় ও জয়েন্ট বিশেষজ্ঞ)",
      tests: [
        /(মেরুদণ্ড|কোমর|ঘাড়|ঘাড়|হাঁটু|জয়েন্ট|জয়েন্ট|হাড়|হাড়).{0,30}(ব্যথা|যন্ত্রণা)|back pain|spine pain|neck pain|knee pain|joint pain/i,
        /(হাঁটাচলা|নড়াচড়া|নড়াচড়া|বাঁকাতে).{0,25}(কষ্ট|ব্যথা)|difficulty walking|movement.{0,15}pain/i
      ],
      min: 1
    },
    {
      specialist: "Gastroenterologist (পরিপাকতন্ত্র বিশেষজ্ঞ)",
      tests: [
        /(পেট|পাকস্থলী|পায়খানা|পায়খানা|মলত্যাগ).{0,25}(ব্যথা|জ্বালা|সমস্যা|পাতলা|কোষ্ঠকাঠিন্য)|abdominal pain|stomach pain|bowel problem/i,
        /(বমি|বমি বমি|অম্বল|গ্যাস|ক্ষুধা কম)|vomit|nausea|acidity|bloating|loss of appetite/i
      ],
      min: 1
    },
    {
      specialist: "Respiratory Medicine Specialist (বক্ষব্যাধি বিশেষজ্ঞ)",
      tests: [
        /(কাশি|কফ|শ্বাসকষ্ট|হাঁপানি|বুকে কফ)|cough|phlegm|breathing difficulty|asthma/i,
        /(দীর্ঘদিন|অনেক দিন|২ সপ্তাহ|দুই সপ্তাহ|জ্বর).{0,25}(কাশি|কফ)|persistent cough|fever.{0,20}cough/i
      ],
      min: 1
    },
    {
      specialist: "Psychiatrist (মানসিক রোগ বিশেষজ্ঞ)",
      tests: [
        /(দুশ্চিন্তা|উদ্বেগ|মন খারাপ|হতাশা|আগ্রহ কম|ঘুম হয় না|ঘুম হয় না)|anxiety|depression|low mood|insomnia/i,
        /(দৈনন্দিন কাজ|কাজে|পড়াশোনা|পড়াশোনা).{0,25}(মনোযোগ|আগ্রহ|সমস্যা)|concentration|daily activities/i
      ],
      min: 1
    },
    {
      specialist: "ENT Specialist (নাক-কান-গলা বিশেষজ্ঞ)",
      tests: [
        /(কান|গলা|নাক).{0,25}(ব্যথা|বন্ধ|কম শুনি|শুনতে সমস্যা|ইনফেকশন)|ear pain|hearing loss|sore throat|nasal blockage/i,
        /(কণ্ঠস্বর|গিলতে|টনসিল).{0,20}(সমস্যা|ব্যথা|কষ্ট)|voice problem|difficulty swallowing/i
      ],
      min: 1
    },
    {
      specialist: "Urologist (মূত্ররোগ বিশেষজ্ঞ)",
      tests: [
        /(প্রস্রাব|মূত্র).{0,25}(জ্বালা|জ্বালাপোড়া|ঘন ঘন|রক্ত|কষ্ট)|urine.{0,20}(burning|frequent|blood)|urinary problem/i,
        /(তলপেট|কোমরের নিচে).{0,20}ব্যথা|lower abdominal pain/i
      ],
      min: 1
    },
    {
      specialist: "Ophthalmologist (চক্ষু বিশেষজ্ঞ)",
      tests: [
        /(চোখ).{0,25}(ব্যথা|লাল|ঝাপসা|কম দেখি|পানি পড়ে|পানি পড়ে)|eye pain|red eye|blurred vision|vision problem/i
      ],
      min: 1
    },
    {
      specialist: "Dermatologist (চর্মরোগ বিশেষজ্ঞ)",
      tests: [
        /(ত্বক|চামড়া|চামড়া).{0,30}(চুলকানি|র‍্যাশ|ফুসকুড়ি|ফুসকুড়ি|দাগ)|skin.{0,20}(rash|itch|lesion)|itchy skin/i
      ],
      min: 1
    },
    {
      specialist: "Medicine Specialist (মেডিসিন বিশেষজ্ঞ)",
      tests: [
        /(দুর্বল|ওজন কম|জ্বর|ক্ষুধা কম|শরীরের বিভিন্ন জায়গায় ব্যথা|সারা শরীরে ব্যথা)|weakness|weight loss|fever|generalized body pain/i
      ],
      min: 1
    }
  ];

  const emergency = /(বুকে.{0,15}(তীব্র ব্যথা|চাপ|ব্যথা)|chest pain).{0,60}(শ্বাসকষ্ট|দম নিতে পারি না|ঘাম|অজ্ঞান|মাথা ঘোরা|shortness of breath|sweating|faint)|শ্বাস নিতে পারছি না|তীব্র শ্বাসকষ্ট|অজ্ঞান হয়ে|অজ্ঞান হয়ে|মুখ বেঁকে|কথা জড়িয়ে|কথা জড়িয়ে|হঠাৎ এক পাশ অবশ|sudden.{0,20}(face droop|slurred speech|one-sided weakness)/i;

  function addStyles() {
    if (document.getElementById("msbd-ai-style")) return;

    const style = document.createElement("style");
    style.id = "msbd-ai-style";

    style.textContent = `
      #msbd-ai-section {
        max-width: 900px;
        width: calc(100% - 36px);
        margin: 38px auto;
        padding: 24px 26px;
        box-sizing: border-box;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid #e1ebe5;
        box-shadow: 0 8px 28px rgba(20, 70, 42, 0.09);
      }

      #msbd-ai-section .msbd-ai-heading {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
        margin-bottom: 10px;
      }

      #msbd-ai-section .msbd-ai-icon {
        width: 54px;
        height: 54px;
        flex-shrink: 0;
        padding: 10px;
        box-sizing: border-box;
        border-radius: 50%;
        background: #eaf7ef;
      }

      #msbd-ai-section h2 {
        margin: 0;
        color: #075b35;
        font-size: 27px;
        font-weight: 700;
      }

      #msbd-ai-section .msbd-ai-intro {
        text-align: center;
        margin: 8px auto 20px;
        color: #52645a;
        font-size: 16px;
      }

      .msbd-ai-input-wrap {
        position: relative;
        width: 100%;
      }

      #msbd-ai-input {
        display: block;
        width: 100%;
        min-height: 145px;
        resize: vertical;
        box-sizing: border-box;
        padding: 18px 165px 65px 18px;
        border: 1.5px solid #b8dfcb;
        border-radius: 17px;
        outline: none;
        font: inherit;
        font-size: 16px;
        line-height: 1.7;
        background: #ffffff;
        color: #183522;
        transition: border-color 0.2s, box-shadow 0.2s;
      }

      #msbd-ai-input:focus {
        border-color: #198447;
        box-shadow: 0 0 0 3px rgba(25, 132, 71, 0.09);
      }

      #msbd-ai-input::placeholder {
        color: #87928b;
      }

      #msbd-ai-submit {
        position: absolute;
        right: 12px;
        bottom: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        padding: 11px 20px;
        border: none;
        border-radius: 12px;
        background: #075b35;
        color: #ffffff;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.2s, transform 0.2s;
      }

      #msbd-ai-submit:hover {
        background: #064728;
        transform: translateY(-1px);
      }

      #msbd-ai-submit svg {
        width: 19px;
        height: 19px;
      }

      #msbd-ai-result {
        display: none;
        margin: 16px 0 0;
        padding: 15px 17px;
        border-radius: 12px;
        background: #f0f8f3;
        border-left: 4px solid #198447;
        color: #183522;
        line-height: 1.7;
      }

      #msbd-ai-result.msbd-emergency {
        border-left-color: #c62828;
        background: #fff1f1;
        color: #8c1717;
      }

      @media (max-width: 600px) {
        #msbd-ai-section {
          width: calc(100% - 24px);
          margin: 24px auto;
          padding: 20px 14px;
          border-radius: 16px;
        }

        #msbd-ai-section .msbd-ai-heading {
          gap: 10px;
        }

        #msbd-ai-section .msbd-ai-icon {
          width: 43px;
          height: 43px;
        }

        #msbd-ai-section h2 {
          font-size: 21px;
        }

        #msbd-ai-section .msbd-ai-intro {
          font-size: 14px;
        }

        #msbd-ai-input {
          min-height: 150px;
          padding: 14px 14px 65px;
          font-size: 14px;
        }

        #msbd-ai-submit {
          right: 9px;
          bottom: 9px;
          padding: 10px 15px;
          font-size: 14px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function buildSection() {
    if (document.getElementById("msbd-ai-section")) return;

    const section = document.createElement("section");
    section.id = "msbd-ai-section";

    section.innerHTML = `
      <div class="msbd-ai-heading">
        <svg class="msbd-ai-icon"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true">
          <path d="M17 8V22C17 34 25 41 32 41C39 41 47 34 47 22V8"
            stroke="#075B35" stroke-width="5"
            stroke-linecap="round"/>
          <path d="M17 8C17 3 9 3 9 9C9 14 17 15 17 8Z"
            fill="#075B35"/>
          <path d="M47 8C47 3 55 3 55 9C55 14 47 15 47 8Z"
            fill="#075B35"/>
          <path d="M32 41V49C32 56 38 59 44 59C51 59 55 54 55 48"
            stroke="#075B35" stroke-width="5"
            stroke-linecap="round"/>
          <circle cx="55" cy="45" r="6"
            stroke="#075B35" stroke-width="4"/>
        </svg>
        <h2>AI Health Assistant</h2>
      </div>

      <p class="msbd-ai-intro">
        আপনার স্বাস্থ্য সমস্যা বিস্তারিত লিখুন।
      </p>

      <div class="msbd-ai-input-wrap">
        <textarea
          id="msbd-ai-input"
          maxlength="2500"
          placeholder="আপনার সব সমস্যা, কতদিন ধরে হচ্ছে এবং অন্য কোনো উপসর্গ থাকলে বিস্তারিত লিখুন..."
          aria-label="আপনার স্বাস্থ্য সমস্যার বিবরণ">
        </textarea>

        <button id="msbd-ai-submit" type="button">
          <svg viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true">
            <path d="M22 2L11 13"
              stroke="white" stroke-width="2"
              stroke-linecap="round"/>
            <path d="M22 2L15 22L11 13L2 9L22 2Z"
              stroke="white" stroke-width="2"
              stroke-linejoin="round"/>
          </svg>
          জিজ্ঞাসা করুন
        </button>
      </div>

      <div id="msbd-ai-result"
        role="status"
        aria-live="polite">
      </div>
    `;

    const footer = document.querySelector("footer");
    const main = document.querySelector("main");

    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(section, footer);
    } else if (main) {
      main.appendChild(section);
    } else {
      document.body.appendChild(section);
    }
  }

  function recommend(text) {
    if (emergency.test(text)) {
      return {
        emergency: true,
        message: "জরুরি সতর্কতা: আপনার বর্ণিত লক্ষণগুলো জরুরি অবস্থার ইঙ্গিত হতে পারে। এখনই নিকটস্থ হাসপাতালের জরুরি বিভাগে যান বা জরুরি সহায়তা নিন। AI উত্তরের জন্য অপেক্ষা করবেন না।"
      };
    }

    let best = null;
    let bestScore = 0;

    patterns.forEach(item => {
      const score = item.tests.reduce(
        (sum, regex) => sum + (regex.test(text) ? 1 : 0),
        0
      );

      if (score >= item.min && score > bestScore) {
        best = item.specialist;
        bestScore = score;
      }
    });

    return {
      emergency: false,
      message: best
        ? `আপনার বর্ণিত সমস্যার জন্য প্রথমে একজন ${best} দেখাতে পারেন।`
        : "আপনার একাধিক/সাধারণ সমস্যার প্রাথমিক মূল্যায়নের জন্য প্রথমে একজন Medicine Specialist (মেডিসিন বিশেষজ্ঞ) দেখাতে পারেন।"
    };
  }

  function run() {
    const input = document.getElementById("msbd-ai-input");
    const result = document.getElementById("msbd-ai-result");

    const value = input.value.trim();

    if (value.length < 12) {
      result.className = "";
      result.style.display = "block";
      result.textContent =
        "অনুগ্রহ করে আপনার সমস্যাগুলো একটু বিস্তারিত লিখুন।";
      return;
    }

    const answer = recommend(value);

    result.className = answer.emergency ? "msbd-emergency" : "";
    result.style.display = "block";
    result.textContent = answer.message;
  }

  function init() {
    addStyles();
    buildSection();

    const submit = document.getElementById("msbd-ai-submit");

    if (submit && !submit.dataset.listenerAdded) {
      submit.addEventListener("click", run);
      submit.dataset.listenerAdded = "true";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
