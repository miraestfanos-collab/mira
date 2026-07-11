
function openCard(card){
    card.classList.toggle("active");
}
/* ===========================
   TRANSLATIONS & CARDS DATA
=========================== */
const translations = {
  EN: {
    header: "🏛️ Ancient Egypt",
    nav: ["Home", "Pharaohs", "Gods & Religion", "Monuments", "Map"],
    heroTitle: "Ancient <br>Egypt",
    heroSubtitle: "The Cradle of Civilization",
    pharaohSectionTitle: "Pharaohs",
    pharaohSectionText: "Explore the powerful rulers of ancient Egypt and their legacies.",
    pharaohCards: [
      { name: "Ramesses II", desc: "One of Egypt’s most powerful pharaohs. Ruled for 66 years.", img:"ra.jpg" },
      { name: "Cleopatra VII", desc: "The last active ruler of the Ptolemaic Kingdom.", img:"cl.jpg" },
      { name: "Tutankhamun", desc: "Known for his intact tomb and the treasures found within it.", img:"tu.jpg" },
      { name: "Hatshepsut", desc: "One of Egypt's few female pharaohs.", img:"ht.jpg" }
    ],
    godSectionTitle: "Gods & Religion",
    godSectionText: "Discover the rich pantheon of ancient Egyptian deities and their influence on culture and daily life.",
    godCards: [
      { name: "Ra", desc: "The sun god, central to Egyptian mythology and worship.", img:"raa.jpeg" },
      { name: "Isis", desc: "The goddess of magic, motherhood, and fertility.", img:"isi.jpeg" },
      { name: "Osiris", desc: "The god of the afterlife, death, and rebirth.", img:"osi.jpeg" },
      { name: "Anubis", desc: "The jackal-headed god of mummification and the afterlife.", img:"ran.jpeg" }
    ],
    monumentSectionTitle: "Monuments",
    monumentSectionText: "Explore the architectural wonders of ancient Egypt, from pyramids to temples.",
    monumentCards: [
      { name: "Giza Pyramids", desc: "", img:"pyramid.jpeg" },
      { name: "Step Pyramid of Djoser", desc: "", img:"step.jpeg" },
      { name: "Valley of the Kings", desc: "", img:"va.jpeg" },
      { name: "Hatshepsut Temple", desc: "", img:"hat-temple.jpeg" },
      { name: "Karnak Temple", desc: "", img:"karnak.jpeg" },
      { name: "Philae Temple", desc: ".", img:"phi.jpeg" },
      { name: "Grand Egyptian Museum", desc: "", img:"grand.jpeg" }
    ],
    mapTitle: "Map of Egypt",
    mapText: "Explore the geographical context of ancient Egypt including cities and landmarks.",
    footer: "© 2026 Ancient Egypt Project | Web Design Competition"
  },

  FR: {
    header: "🏛️ Égypte Ancienne",
    nav: ["Accueil", "Pharaons", "Dieux & Religion", "Monuments", "Carte"],
    heroTitle: "Égypte <br>Ancienne",
    heroSubtitle: "Le berceau de la civilisation",
    pharaohSectionTitle: "Pharaons",
    pharaohSectionText: "Découvrez les puissants dirigeants de l'Égypte antique et leur héritage.",
    pharaohCards: [
      { name: "Ramsès II", desc: "L'un des pharaons les plus puissants de l'Égypte.", img:"ra.jpg" },
      { name: "Cléopâtre VII", desc: "La dernière souveraine active du royaume ptolémaïque.", img:"cl.jpg" },
      { name: "Toutankhamon", desc: "Connu pour sa tombe intacte et les trésors trouvés à l'intérieur.", img:"tu.jpg" },
      { name: "Hatschepsout", desc: "L'une des rares femmes pharaons de l'Égypte.", img:"ht.jpg" }
    ],
    godSectionTitle: "Dieux & Religion",
    godSectionText: "Découvrez la riche mythologie égyptienne et son influence sur la culture et la vie quotidienne.",
    godCards: [
      { name: "Ra", desc: "Le dieu du soleil, central dans la mythologie égyptienne.", img:"raa.jpeg" },
      { name: "Isis", desc: "La déesse de la magie, de la maternité et de la fertilité.", img:"isi.jpeg" },
      { name: "Osiris", desc: "Le dieu de l'au-delà, de la mort et de la renaissance.", img:"osi.jpeg" },
      { name: "Anubis", desc: "Le dieu à tête de chacal de la momification et de l'au-delà.", img:"ran.jpeg" }
    ],
    monumentSectionTitle: "Monuments",
    monumentSectionText: "Explorez les merveilles architecturales de l'Égypte ancienne.",
    monumentCards: [
      { name: "Pyramides de Gizeh", desc: "", img:"pyramid.jpeg" },
      { name: "Pyramide à degrés de Djéser", desc: "", img:"step.jpeg" },
      { name: "Vallée des Rois", desc: "", img:"va.jpeg" },
      { name: "Temple de Hatshepsout", desc: "", img:"hat-temple.jpeg" },
      { name: "Temple de Karnak", desc: "", img:"karnak.jpeg" },
      { name: "Temple de Philae", desc: "", img:"phi.jpeg" },
      { name: "Grand Musée Égyptien", desc: "", img:"grand.jpeg" }
    ],
    mapTitle: "Carte de l'Égypte",
    mapText: "Explorez le contexte géographique de l'Égypte antique.",
    footer: "© 2026 Projet Égypte Ancienne"
  },

  AR: {
    header: "🏛️ مصر القديمة",
    nav: ["الرئيسية","الفراعنة","الآلهة والديانة","الآثار","الخريطة"],
    heroTitle: "مصر <br>القديمة",
    heroSubtitle: "مهد الحضارة",
    pharaohSectionTitle: "الفراعنة",
    pharaohSectionText: "استكشف حكام مصر القديمة وإرثهم.",
    pharaohCards: [
      { name: "رامسيس الثاني", desc: "أحد أقوى الفراعنة في مصر.", img:"ra.jpg" },
      { name: "كليوباترا السابعة", desc: "آخر حاكم نشط في المملكة البطلمية.", img:"cl.jpg" },
      { name: "توت عنخ آمون", desc: "معروف بمقبرته غير المتضررة والكنوز المكتشفة.", img:"tu.jpg" },
      { name: "حتشبسوت", desc: "إحدى النساء القلائل اللواتي حكمن مصر.", img:"ht.jpg" }
    ],
    godSectionTitle: "الآلهة والديانة",
    godSectionText: "اكتشف آلهة مصر القديمة وتأثيرها على الحياة اليومية.",
    godCards: [
      { name: "رع", desc: "إله الشمس، مركزي في الأساطير المصرية.", img:"raa.jpeg" },
      { name: "إيزيس", desc: "إلهة السحر والأمومة والخصوبة.", img:"isi.jpeg" },
      { name: "أوزيريس", desc: "إله الآخرة والموت والبعث.", img:"osi.jpeg" },
      { name: "أنوبيس", desc: "إله برأس ابن آوى للمومياوات والآخرة.", img:"ran.jpeg" }
    ],
    monumentSectionTitle: "الآثار",
    monumentSectionText: "استكشف روائع العمارة في مصر القديمة.",
    monumentCards: [
      { name: "أهرامات الجيزة", desc: "", img:"pyramid.jpeg" },
      { name: "هرم سقارة", desc: "", img:"step.jpeg" },
      { name: "وادي الملوك", desc: "", img:"va.jpeg" },
      { name: "معبد حتشبسوت", desc: "", img:"hat-temple.jpeg" },
      { name: "معبد الكرنك", desc: "", img:"karnak.jpeg" },
      { name: "معبد فيلة", desc: "", img:"phi.jpeg" },
      { name: "المتحف المصري الكبير", desc: "", img:"grand.jpeg" }
    ],
    mapTitle: "خريطة مصر",
    mapText: "استكشف المواقع الجغرافية لمصر القديمة.",
    footer: "© 2026 مشروع مصر القديمة"
  }
};


/* ===========================
  CARDS FUNCTION
=========================== */
function updateCards(lang) {
    const t = translations[lang];
    if (!t) return;

    const cardSections = [
        { id: "pharaohCards", cards: t.pharaohCards, section: "pharaohs" },
        { id: "godCards", cards: t.godCards, section: "gods" },
        { id: "monumentCards", cards: t.monumentCards, section: "monuments" }
    ];
    
    cardSections.forEach(sec => {
        const container = document.getElementById(sec.id);
        if (!container) return;

        container.innerHTML = "";

        sec.cards.forEach(card => {
            const cardEl = document.createElement("div");
            cardEl.classList.add("card");

            cardEl.innerHTML = `
                <div class="card-image">
                    <img src="${card.img || ''}" alt="${card.name}" />
                </div>
                <div class="card-overlay">
                    <h3>${card.name}</h3>
                    <p>${card.desc}</p>
                </div>
            `;

            // ✅ click event - Navigate to page
            cardEl.addEventListener("click", function () {
                const pageMap = {
                    "pharaohs": "pharaohs.html",
                    "gods": "god.html",
                    "monuments": "temple.html"
                };
                
                if (pageMap[sec.section]) {
                    window.location.href = pageMap[sec.section];
                }
            });

            // ✅ THIS MUST BE INSIDE
            container.appendChild(cardEl);
        });
    });
}
/* ===========================
    LANGUAGE FUNCTION
=========================== */
function updateLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    document.documentElement.dir = lang === "AR";
    document.documentElement.lang = lang.toLowerCase();

    // Header
    const headerH1 = document.querySelector("header h1");
    if(headerH1) headerH1.innerHTML = t.header;

    // Nav
    document.querySelectorAll("nav a").forEach((link,i) => {
        if(t.nav[i]) link.textContent = t.nav[i];
    });

    // Hero
    const heroTitle = document.getElementById("heroTitle");
    if(heroTitle) heroTitle.innerHTML = t.heroTitle;
    const heroSubtitle = document.getElementById("heroSubtitle");
    if(heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;

    // Cards
    updateCards(lang);

    // Section texts
    ["pharaohSectionTitle","pharaohSectionText","godSectionTitle","godSectionText",
     "monumentSectionTitle","monumentSectionText","mapTitle","mapText"].forEach(id=>{
         const el = document.getElementById(id);
         if(el && t[id]) el.textContent = t[id];
     });

    // Footer
    const footer = document.querySelector("footer");
    if(footer) footer.textContent = t.footer;
}

/* ===========================
   LOAD SAVED LANGUAGE
=========================== */
let currentLang = localStorage.getItem("lang") || "EN";
updateLanguage(currentLang);

/* ===========================
   LANGUAGE BUTTON
=========================== */
const langBtn = document.getElementById("langBtn");
const langMenu = document.getElementById("langMenu");

if(langBtn && langMenu){
    langBtn.addEventListener("click", () => {
        langMenu.style.display = langMenu.style.display === "block" ? "none" : "block";
    });

    document.querySelectorAll("#langMenu button").forEach(btn=>{
        btn.addEventListener("click", () => {
            const selectedLang = btn.dataset.lang;
            currentLang = selectedLang;
            localStorage.setItem("lang", selectedLang);
            updateLanguage(selectedLang);
            langMenu.style.display = "none";
        });
    });
}


/* ===========================
   LOADER
=========================== */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if(loader) loader.style.display="none";
});


/* ===========================
   SCROLL FRAME
=========================== */
window.addEventListener("scroll", () => {
    if(window.scrollY > 120) document.body.classList.add("frame-hidden");
    else document.body.classList.remove("frame-hidden");
});


/* ===========================
   SECTION ANIMATION
=========================== */
const sections = document.querySelectorAll(".museum-section");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add("show");
    });
},{threshold:0.1});

sections.forEach(section => observer.observe(section));

// MUSIC BUTTON
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

if (btn && music) {
  btn.addEventListener("click", () => {
    if (music.paused) {
      music.volume = 0.3;
      music.play();
      btn.textContent = "🔇 Stop Music";
    } else {
      music.pause();
      btn.textContent = "🔊 Play Music";
    }
  });
}
function toggleVideo() {
  const video = document.getElementById("pharaohVideo");
  const button = document.querySelector(".watch-btn");

  if (video.classList.contains("show")) {
    video.classList.remove("show");
    if (button) button.textContent = "▶ Watch";
  } else {
    video.classList.add("show");
    if (button) button.textContent = "▶ Hide";
  }
}
