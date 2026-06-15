/**
 * Application Controller for Matdar-Abhilekh
 * Manages bilingual translations, UI panel switching, search API coordination,
 * and dynamic dashboard rendering.
 */

// Global State
let currentVoterData = null;
let currentLanguage = 'en'; // 'en', 'te', 'bi'

// Gender Translations Dictionary
const GENDER_TRANSLATIONS = {
  'M': { en: 'Male', te: 'పురుషుడు' },
  'F': { en: 'Female', te: 'స్త్రీ' },
  'O': { en: 'Other', te: 'ఇతరులు' }
};

// Relation Type Translations
const RELATION_TRANSLATIONS = {
  'FATHER': { en: 'Father', te: 'తండ్రి' },
  'HUSBAND': { en: 'Husband', te: 'భర్త' },
  'MOTHER': { en: 'Mother', te: 'తల్లి' },
  'OTHER': { en: 'Guardian', te: 'సంరక్షకుడు' }
};

// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  initLanguage();
});

/**
 * Initialize language from local storage
 */
function initLanguage() {
  const savedLang = localStorage.getItem('voter-portal-lang');
  if (savedLang) {
    currentLanguage = savedLang;
  } else {
    currentLanguage = 'en';
  }
  setLanguage(currentLanguage);
}

/**
 * Setup Navigation Event Listeners
 */
function setupNavigation() {
  const homeLink = document.getElementById("nav-home");
  const verifyLink = document.getElementById("nav-verify");
  const featuresLink = document.getElementById("nav-features");
  const helpLink = document.getElementById("nav-help");

  if (homeLink) {
    homeLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchPanel("landing");
    });
  }

  if (verifyLink) {
    verifyLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchPanel("lookup");
    });
  }

  if (featuresLink) {
    featuresLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchPanel("landing");
      setTimeout(scrollToFeatures, 100);
    });
  }

  if (helpLink) {
    helpLink.addEventListener("click", (e) => {
      e.preventDefault();
      
      const helpMsgEn = "FAQs & Help Desk:\n\n1. Search is purely based on the Voter's Full Name.\n2. You can search in either English (e.g. Badulla) or Telugu (e.g. బాదుల్లా).\n3. If multiple records match, a selection list will appear below the form.\n4. You can download your official Certificate in English, Telugu, or Bilingual layout.";
      const helpMsgTe = "తరచుగా అడిగే ప్రశ్నలు & సహాయ డెస్క్:\n\n1. శోధన పూర్తిగా ఓటరు యొక్క పూర్తి పేరుపై ఆధారపడి ఉంటుంది.\n2. మీరు ఇంగ్లీష్ (ఉదా. Badulla) లేదా తెలుగు (ఉదా. బాదుల్లా) లో శోధించవచ్చు.\n3. బహుళ రికార్డులు సరిపోలితే, ఫారమ్ కింద ఎంపిక జాబితా కనిపిస్తుంది.\n4. మీరు మీ ధృవీకరణ పత్రాన్ని ఇంగ్లీష్, తెలుగు లేదా ద్విభాషా లేఅవుట్‌లో డౌన్‌లోడ్ చేసుకోవచ్చు.";
      
      if (currentLanguage === 'en') {
        alert(helpMsgEn);
      } else if (currentLanguage === 'te') {
        alert(helpMsgTe);
      } else {
        alert(`${helpMsgEn}\n\n========================\n\n${helpMsgTe}`);
      }
    });
  }
}

/**
 * Set Active Language & Translate Interface
 * @param {string} lang - 'en' | 'te' | 'bi'
 */
function setLanguage(lang) {
  currentLanguage = lang;
  
  // Translate standard data-en/data-te elements
  document.querySelectorAll('[data-en]').forEach(el => {
    const enText = el.getAttribute('data-en');
    const teText = el.getAttribute('data-te') || enText;
    
    if (lang === 'en') {
      el.textContent = enText;
    } else if (lang === 'te') {
      el.textContent = teText;
    } else if (lang === 'bi') {
      if (enText === teText) {
        el.textContent = enText;
      } else {
        el.textContent = `${enText} / ${teText}`;
      }
    }
  });

  // Translate input placeholders
  document.querySelectorAll('[data-en-placeholder]').forEach(el => {
    const enPl = el.getAttribute('data-en-placeholder');
    const tePl = el.getAttribute('data-te-placeholder') || enPl;

    if (lang === 'en') {
      el.setAttribute('placeholder', enPl);
    } else if (lang === 'te') {
      el.setAttribute('placeholder', tePl);
    } else if (lang === 'bi') {
      el.setAttribute('placeholder', `${enPl} / ${tePl}`);
    }
  });

  // Toggle button active classes
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`lang-${lang}`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }

  // Persist preference
  localStorage.setItem('voter-portal-lang', lang);

  // If a voter is currently loaded, re-render their details to match the new language
  if (currentVoterData) {
    populateDashboard(currentVoterData);
  }
}

/**
 * Scroll smoothly to the features section
 */
function scrollToFeatures() {
  const element = document.getElementById("features-section");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

/**
 * Page Panel Switching Router
 * @param {string} panelId - ID suffix of the target section (landing, lookup, dashboard)
 */
function switchPanel(panelId) {
  // Hide all panels
  const panels = document.querySelectorAll(".section-panel");
  panels.forEach(panel => panel.classList.remove("active"));

  // Show the requested panel
  const targetPanel = document.getElementById(`panel-landing`);
  const lookupPanel = document.getElementById(`panel-lookup`);
  const dashboardPanel = document.getElementById(`panel-dashboard`);
  
  let activePanel = null;
  if (panelId === "landing") activePanel = targetPanel;
  else if (panelId === "lookup") activePanel = lookupPanel;
  else if (panelId === "dashboard") activePanel = dashboardPanel;

  if (activePanel) {
    activePanel.classList.add("active");
  }

  // Update navigation menu active states
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(link => link.classList.remove("active"));

  if (panelId === "landing") {
    const hLink = document.getElementById("nav-home");
    if (hLink) hLink.classList.add("active");
  } else if (panelId === "lookup") {
    const vLink = document.getElementById("nav-verify");
    if (vLink) vLink.classList.add("active");
  }

  // Scroll to top of window on panel change
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Translate Polling Booth parts dynamically
 * @param {string} boothEn - Booth Name English
 * @returns {string} Translated booth name
 */
function translateBooth(boothEn) {
  if (!boothEn) return '';
  let boothTe = boothEn;
  const mappings = [
    { en: 'Gopayapalli', te: 'గోపాయపల్లి' },
    { en: 'Government School', te: 'ప్రభుత్వ పాఠశాల' },
    { en: 'Govt. School', te: 'ప్రభుత్వ పాఠశాల' },
    { en: 'Govt School', te: 'ప్రభుత్వ పాఠశాల' },
    { en: 'Primary School', te: 'ప్రాథమిక పాఠశాల' },
    { en: 'High School', te: 'ఉన్నత పాఠశాల' },
    { en: 'Girls High School', te: 'బాలికల ఉన్నత పాఠశాల' },
    { en: 'Girls School', te: 'బాలికల పాఠశాల' },
    { en: 'Zilla Parishad', te: 'జిల్లా పరిషత్' },
    { en: 'Z.P.', te: 'జిల్లా పరిషత్' },
    { en: 'Room No.', te: 'గది సంఖ్య.' },
    { en: 'Room No', te: 'గది సంఖ్య' },
    { en: 'Booth', te: 'బూత్' },
    { en: 'Main Building', te: 'ప్రధాన భవనం' },
    { en: 'New Building', te: 'నూతన భవనం' }
  ];

  mappings.forEach(m => {
    const regex = new RegExp(m.en, 'gi');
    boothTe = boothTe.replace(regex, m.te);
  });
  return boothTe;
}

/**
 * Helper to display bilingual values based on language settings
 */
function getBilingualVal(enVal, teVal) {
  if (currentLanguage === 'en') return enVal;
  if (currentLanguage === 'te') return teVal;
  
  if (enVal === teVal) return enVal;
  return `${enVal} / ${teVal}`;
}

/**
 * Form Submit Action Handler
 * Connects to Node Express Server `/api/search`
 */
function handleFormSubmit(event) {
  event.preventDefault();

  const fullname = document.getElementById("input-fullname").value.trim();
  const errorBanner = document.getElementById("error-banner");
  const resultsContainer = document.getElementById("search-results-container");
  
  errorBanner.classList.remove("visible");
  resultsContainer.style.display = "none";

  // Show loader overlay
  const loader = document.getElementById("search-loader");
  loader.classList.add("active");

  // Fetch results from the Node.js Express server
  fetch(`/api/search?name=${encodeURIComponent(fullname)}`)
    .then(res => {
      if (!res.ok) throw new Error('Search failed');
      return res.json();
    })
    .then(data => {
      loader.classList.remove("active");
      
      if (data.results && data.results.length > 0) {
        displaySearchResults(data.results, data.totalMatches);
      } else {
        errorBanner.classList.add("visible");
        window.scrollTo({ top: errorBanner.offsetTop - 120, behavior: "smooth" });
      }
    })
    .catch(err => {
      loader.classList.remove("active");
      console.error(err);
      alert(currentLanguage === 'te' 
        ? "సర్వర్ అనుసంధానంలో లోపం. సర్వర్ నడుస్తోందో లేదో తనిఖీ చేయండి." 
        : "Error connecting to server. Please verify if node server is running.");
    });
}

let currentSearchResults = [];

/**
 * Display the list of matching voters
 */
function displaySearchResults(voters, totalMatches) {
  currentSearchResults = voters;
  const resultsContainer = document.getElementById("search-results-container");
  const resultsCount = document.getElementById("results-count");
  const resultsBody = document.getElementById("search-results-body");

  // Show e.g. "100 / 1113" or just "2"
  resultsCount.textContent = voters.length === totalMatches ? totalMatches : `${voters.length} / ${totalMatches}`;
  resultsBody.innerHTML = "";

  // Update subheading message dynamically
  const subheading = document.getElementById("results-subheading");
  if (subheading) {
    if (totalMatches > voters.length) {
      const msgEn = `Showing the first 100 matches out of ${totalMatches}. Please refine your search query if you cannot find your profile.`;
      const msgTe = `మొత్తం ${totalMatches} రికార్డులలో మొదటి 100 చూపుతోంది. మీ ప్రొఫైల్ కనుగొనలేకపోతే దయచేసి శోధనను స్పష్టం చేయండి.`;
      subheading.textContent = getBilingualVal(msgEn, msgTe);
      subheading.style.color = "var(--color-saffron-hover)";
    } else {
      const msgEn = "Please select your profile from the list below to view voter details.";
      const msgTe = "ఓటరు వివరాలను వీక్షించడానికి దయచేసి క్రింది జాబితా నుండి మీ ప్రొఫైల్‌ను ఎంచుకోండి.";
      subheading.textContent = getBilingualVal(msgEn, msgTe);
      subheading.style.color = "var(--color-text-secondary)";
    }
  }

  voters.forEach((voter, index) => {
    // Determine gender translation
    const genderObj = GENDER_TRANSLATIONS[voter.gender] || { en: voter.gender, te: voter.gender };
    const relationObj = RELATION_TRANSLATIONS[voter.relationType] || { en: voter.relationType, te: voter.relationType };

    // Format fields based on active language
    const nameText = getBilingualVal(voter.fullName, voter.fullNameTel);
    const relText = `${getBilingualVal(relationObj.en, relationObj.te)}: ${getBilingualVal(voter.relationName, voter.relationNameTel)}`;
    const ageGenderText = `${voter.age} Y / ${getBilingualVal(genderObj.en, genderObj.te)}`;
    const epicText = voter.voterId;
    const pollingText = getBilingualVal(voter.pollingStation, translateBooth(voter.pollingStation));

    const card = document.createElement("div");
    card.className = "voter-result-card";
    card.setAttribute("onclick", `selectVoterByIndex(${index})`);
    
    card.innerHTML = `
      <div class="voter-card-main">
        <h4 class="voter-card-name">${nameText}</h4>
        <p class="voter-card-relation">${relText}</p>
        <p class="voter-card-polling">📍 ${pollingText}</p>
      </div>
      <div class="voter-card-side">
        <span class="voter-card-epic">${epicText}</span>
        <span class="voter-card-age-gender">${ageGenderText}</span>
        <button class="btn-select-card">${currentLanguage === 'te' ? 'ఎంచుకోండి' : 'Select'}</button>
      </div>
    `;
    resultsBody.appendChild(card);
  });

  resultsContainer.style.display = "block";
  window.scrollTo({ top: resultsContainer.offsetTop - 100, behavior: "smooth" });
}

/**
 * Handle selection of a voter by search index
 */
function selectVoterByIndex(index) {
  const voter = currentSearchResults[index];
  if (voter) {
    selectVoter(voter);
  }
}

/**
 * Handle selection of a voter from list
 */
function selectVoter(voter) {
  currentVoterData = voter;
  populateDashboard(voter);
  switchPanel("dashboard");
}

/**
 * Populate Voter Details Card with matched voter record
 * @param {Object} voter - Voter object
 */
function populateDashboard(voter) {
  // Translatable gender and relation
  const genderObj = GENDER_TRANSLATIONS[voter.gender] || { en: voter.gender, te: voter.gender };

  // Set Profile Name & EPIC
  document.getElementById("display-name").textContent = getBilingualVal(voter.fullName, voter.fullNameTel);
  document.getElementById("display-epic").textContent = voter.voterId;
  
  // Set Relation Label & Name
  const relType = (voter.relationType || '').toUpperCase();
  let relLabelEn = 'Relation Name';
  let relLabelTe = 'సంబంధీకుడి పేరు';
  if (relType === 'FATHER') {
    relLabelEn = "Father's Name";
    relLabelTe = "తండ్రి పేరు";
  } else if (relType === 'HUSBAND') {
    relLabelEn = "Husband's Name";
    relLabelTe = "భర్త పేరు";
  } else if (relType === 'MOTHER') {
    relLabelEn = "Mother's Name";
    relLabelTe = "తల్లి పేరు";
  } else if (relType === 'OTHER') {
    relLabelEn = "Guardian's Name";
    relLabelTe = "సంరక్షకుడి పేరు";
  }
  document.getElementById("display-relation-label").textContent = getBilingualVal(relLabelEn, relLabelTe);
  document.getElementById("display-relation").textContent = getBilingualVal(voter.relationName, voter.relationNameTel);

  // Set Profile details
  document.getElementById("display-gender").textContent = getBilingualVal(genderObj.en, genderObj.te);
  
  const ageValEn = `${voter.age} Years`;
  const ageValTe = `${voter.age} సంవత్సరాలు`;
  document.getElementById("display-age").textContent = getBilingualVal(ageValEn, ageValTe);

  // Polling Station
  document.getElementById("display-polling").textContent = getBilingualVal(
    voter.pollingStation, 
    translateBooth(voter.pollingStation)
  );

  // Geography & Registration Details
  const constValEn = `${voter.constituency || 'Proddaturu'} (${voter.constituencyNo || '157'})`;
  const constValTe = `ప్రొద్దుటూరు (${voter.constituencyNo || '157'})`;
  document.getElementById("display-constituency").textContent = getBilingualVal(constValEn, constValTe);

  const distValEn = `${voter.district || 'Kadapa'}`;
  const distValTe = 'కడప';
  document.getElementById("display-district").textContent = getBilingualVal(distValEn, distValTe);

  document.getElementById("display-state").textContent = getBilingualVal("Andhra Pradesh", "ఆంధ్రప్రదేశ్");

  // Part no and other roll numbers
  document.getElementById("display-partno").textContent = voter.partNo;
  document.getElementById("display-serialinpart").textContent = voter.slNoInPart;
  document.getElementById("display-houseno").textContent = voter.houseNo;
  document.getElementById("display-sectionno").textContent = voter.sectionNo;
  document.getElementById("display-slno").textContent = voter.slNo;

  // Add Live Verified Timestamp
  const now = new Date();
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  };
  const stampEn = `Verified: ${now.toLocaleString('en-US', options)}`;
  const stampTe = `ధృవీకరించబడింది: ${now.toLocaleString('en-US', options)}`;
  document.getElementById("display-timestamp").textContent = getBilingualVal(stampEn, stampTe);
}
