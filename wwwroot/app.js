// ================== الإعدادات ==================
const PHONE_NUMBER = "01006981090";
const WHATSAPP_INTL = "201006981090";
const OWNER_NAME = "مصطفى خطاب";
const COMPANY_NAME = "شركة باركيه خطاب الأصلي";
const ADDRESS = "45 ش النصر، ميدان الجزائر، المعادي الجديدة";
const LOCATION_URL = "https://maps.google.com/maps?q=%D9%A4%D9%A5%2B%D8%B4%D8%A7%D8%B1%D8%B9%2B%D8%A7%D9%84%D9%86%D8%B5%D8%B1%D8%8C%2B%D8%A7%D9%84%D8%A8%D8%B3%D8%A7%D8%AA%D9%8A%D9%86%2B%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D9%8A%D8%A9%D8%8C%2B%D9%82%D8%B3%D9%85%2B%D8%A7%D9%84%D8%A8%D8%B3%D8%A7%D8%AA%D9%8A%D9%86%D8%8C%2B%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9%2B%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%E2%80%AC%2B4234205%D8%8C%2B%D9%85%D8%B5%D8%B1&sll=29.97424876611351,31.27579227089882";
const FACEBOOK_URL = "#";

// ================== التصنيفات ==================
const categories = [
    { key: "All", label: "الكل" },
    { key: "herringbone", label: "هيرنجبون" },
    { key: "chevron", label: "شيفرون" },
    { key: "mosaic", label: "مربعات وموساييك" },
    { key: "borders", label: "بوردات وتفريز" },
    { key: "decorative", label: "نقشات وألواح فنية" },
    { key: "planks", label: "ألواح عادية" },
    { key: "colored", label: "ألوان ودهانات" },
];

// ================== أنواع الباركيه وصورها ==================
const typeMeta = {
    herringbone: { key: "herringbone", label: "هيرنجبون", note: "تعشيق عظم السمكة", prefix: "HR" },
    chevron: { key: "chevron", label: "شيفرون", note: "تعشيق سهمي مستقيم", prefix: "CH" },
    mosaic: { key: "mosaic", label: "مربعات وموساييك", note: "مربعات ومكعبات باركيه", prefix: "MS" },
    borders: { key: "borders", label: "بوردات وتفريز", note: "إطار وتفريز حول الأرضية", prefix: "BD" },
    decorative: { key: "decorative", label: "نقشات وألواح فنية", note: "نقشات ورسومات على الخشب", prefix: "DC" },
    planks: { key: "planks", label: "ألواح عادية", note: "شرائح وألواح مستقيمة", prefix: "PL" },
    colored: { key: "colored", label: "ألوان ودهانات", note: "درجات غامقة ومدهونة", prefix: "CL" },
};

const galleryTypes = [
    { key: "herringbone", label: "هيرنجبون", note: "تعشيق عظم السمكة", images: ["images/herringbone/herringbone-01.jpg", "images/herringbone/herringbone-02.jpg", "images/herringbone/herringbone-03.jpg", "images/herringbone/herringbone-04.jpg", "images/herringbone/herringbone-05.jpg", "images/herringbone/herringbone-09.jpg", "images/herringbone/herringbone-11.jpg"] },
    { key: "chevron", label: "شيفرون", note: "تعشيق سهمي مستقيم", images: ["images/chevron/chevron-01.jpg", "images/chevron/chevron-02.jpg", "images/chevron/chevron-03.jpg", "images/chevron/chevron-04.jpg", "images/chevron/chevron-05.jpg", "images/chevron/chevron-06.jpg", "images/chevron/chevron-07.jpg"] },
    { key: "mosaic", label: "مربعات وموساييك", note: "مربعات ومكعبات باركيه", images: ["images/mosaic/mosaic-01.jpg", "images/mosaic/mosaic-02.jpg", "images/mosaic/mosaic-03.jpg", "images/mosaic/mosaic-04.jpg", "images/mosaic/mosaic-05.jpg", "images/mosaic/mosaic-06.jpg", "images/mosaic/mosaic-07.jpg", "images/mosaic/mosaic-08.jpg", "images/mosaic/mosaic-09.jpg", "images/mosaic/mosaic-10.jpg", "images/mosaic/mosaic-11.jpg", "images/mosaic/mosaic-12.jpg", "images/mosaic/mosaic-13.jpg", "images/mosaic/mosaic-14.jpg", "images/mosaic/mosaic-15.jpg", "images/mosaic/mosaic-16.jpg", "images/mosaic/mosaic-17.jpg", "images/mosaic/mosaic-18.jpg"] },
    { key: "borders", label: "بوردات وتفريز", note: "إطار وتفريز حول الأرضية", images: ["images/borders/borders-01.jpg", "images/borders/borders-02.jpg", "images/borders/borders-03.jpg", "images/borders/borders-04.jpg", "images/borders/borders-05.jpg", "images/borders/borders-06.jpg"] },
    { key: "decorative", label: "نقشات وألواح فنية", note: "نقشات ورسومات على الخشب", images: ["images/decorative/decorative-01.jpg", "images/decorative/decorative-02.jpg", "images/decorative/decorative-03.jpg", "images/decorative/decorative-04.jpg", "images/decorative/decorative-05.jpg", "images/decorative/decorative-06.jpg", "images/decorative/decorative-07.jpg", "images/decorative/decorative-08.jpg", "images/decorative/decorative-09.jpg", "images/decorative/decorative-10.jpg"] },
    { key: "planks", label: "ألواح عادية", note: "شرائح وألواح مستقيمة", images: ["images/planks/planks-01.jpg", "images/planks/planks-02.jpg", "images/planks/planks-03.jpg", "images/planks/planks-04.jpg", "images/planks/planks-05.jpg", "images/planks/planks-06.jpg", "images/planks/planks-07.jpg", "images/planks/planks-08.jpg", "images/planks/planks-09.jpg", "images/planks/planks-10.jpg", "images/planks/planks-11.jpg", "images/planks/planks-12.jpg", "images/planks/planks-13.jpg", "images/planks/planks-14.jpg"] },
    { key: "colored", label: "ألوان ودهانات", note: "درجات غامقة ومدهونة", images: ["images/colored/colored-01.jpg", "images/colored/colored-02.jpg", "images/colored/colored-03.jpg", "images/colored/colored-04.jpg", "images/colored/colored-05.jpg", "images/colored/colored-06.jpg", "images/colored/colored-07.jpg", "images/colored/colored-08.jpg", "images/colored/colored-09.jpg", "images/colored/colored-10.jpg"] },
];

// ================== المنتجات ==================
const products = [];
galleryTypes.forEach(t => {
    const meta = typeMeta[t.key];
    t.images.forEach((src, i) => {
        const n = i + 1;
        products.push({
            id: products.length + 1,
            code: `${meta.prefix}-${String(n).padStart(2, "0")}`,
            name: `${meta.label} ${n}`,
            category: t.key,
            material: meta.note,
            image: src,
            description: `${meta.note} — صورة ${n} من ${t.images.length}`,
            options: []
        });
    });
});

const faqs = [
    { q: "إيه الفرق بين الأنواع؟", a: "الهيرنجبون والشيفرون أشكال تعشيق مميزة، المربعات والموساييك شكل كلاسيك، البوردات والتفريز بتعمل إطار حول الأرضية، الألواح العادية أوفر وأسهل في التركيب، والنقشات والألوان للتصاميم الخاصة. كل الأنواع دي بنركبها." },
    { q: "إزاي أعرف سعر المنتج؟", a: "الأسعار تختلف حسب الكود والمساحة والكمية. تواصل معنا على واتساب 01006981090 وهنبعتلك عرض سعر فوري." },
    { q: "التركيب بياخد وقت قد إيه؟", a: "من يوم لـ 3 أيام حسب المساحة ونوع الباركيه." },
    { q: "في ضمان؟", a: "أيوه، ضمان من 5 لـ 10 سنوات حسب النوع." },
    { q: "أزوركم فين؟", a: "45 ش النصر، ميدان الجزائر، المعادي الجديدة – يومياً من 10 صباحاً حتى 10 مساءً." }
];

// ================== الحالة ==================
let activeCategory = "All";
let lightboxIndex = 0;
let currentLightboxProduct = null;
let favorites = JSON.parse(localStorage.getItem("khattab_favs") || "[]");
let compareList = JSON.parse(localStorage.getItem("khattab_compare") || "[]");

// ================== الوظائف ==================
function callPhone() { window.location.href = `tel:${PHONE_NUMBER}`; }
function openWhatsApp(msg) {
    const text = encodeURIComponent(msg || `مرحباً، عايز أستفسر عن منتجات ${COMPANY_NAME}.`);
    window.open(`https://wa.me/${WHATSAPP_INTL}?text=${text}`, "_blank");
}
function openLocation() { window.open(LOCATION_URL, "_blank"); }
function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
function scrollToId(id) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }
function shareSite() {
    if (navigator.share) navigator.share({ title: COMPANY_NAME, url: location.href });
    else { navigator.clipboard.writeText(location.href); alert("تم نسخ رابط الموقع ✅"); }
}

// ================== الفلترة ==================
function getFilteredProducts() {
    const q = (document.getElementById("search-code")?.value || "").toLowerCase().trim();
    return products.filter(p => {
        const matchCat = activeCategory === "All" || p.category === activeCategory;
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.material.toLowerCase().includes(q);
        return matchCat && matchQ;
    });
}

function renderMenu() {
    const tabsEl = document.getElementById("category-tabs");
    if (tabsEl) {
        tabsEl.innerHTML = categories.map(c => `
      <button class="tab ${activeCategory === c.key ? "active" : ""}" onclick="selectCategory('${c.key}')">${c.label}</button>
    `).join("");
    }


    const filtered = getFilteredProducts();
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = filtered.length ? filtered.map(p => {
        const idx = products.findIndex(x => x.id === p.id);
        const isFav = favorites.includes(p.id);
        return `
      <div class="card">
        <img src="${p.image}" alt="${p.name}" onclick="openLightbox(${idx})" />
        <div class="card-body">
          <h4>${p.name}</h4>
          <div class="card-code">كود: ${p.code}</div>
          <div class="card-desc">${p.material}</div>
          <div class="product-opts">${(p.options || []).map(o => `<span class="opt-tag">${o}</span>`).join("")}</div>
          <div class="card-actions">
            <button class="btn-inquire" onclick="inquireProduct(${p.id})">استفسار 💬</button>
            <button class="btn-fav ${isFav ? "active" : ""}" onclick="toggleFav(${p.id})">${isFav ? "★" : "☆"}</button>
            <button class="btn-compare" onclick="toggleCompare(${p.id})">⚖️</button>
          </div>
        </div>
      </div>
    `;
    }).join("") : `<p style="grid-column:1/-1;text-align:center;color:#777;">لا توجد منتجات مطابقة للبحث.</p>`;
}

function selectCategory(key) { activeCategory = key; renderMenu(); }

function inquireProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    openWhatsApp(`مرحباً، عايز أستفسر عن: ${p.name} (كود ${p.code}) - ${p.material}`);
}
function inquiryCurrent() { if (currentLightboxProduct) inquireProduct(currentLightboxProduct.id); }
function copyCurrentCode() {
    if (!currentLightboxProduct) return;
    navigator.clipboard.writeText(currentLightboxProduct.code);
    alert("تم نسخ الكود: " + currentLightboxProduct.code);
}

// ================== Lightbox ==================
function openLightbox(idx) {
    lightboxIndex = idx;
    currentLightboxProduct = products[idx];
    updateLightbox();
    document.getElementById("lightbox").classList.add("open");
}
function updateLightbox() {
    const p = products[lightboxIndex];
    if (!p) return;
    currentLightboxProduct = p;
    document.getElementById("lb-img").src = p.image;
    document.getElementById("lb-title").innerText = `${p.name} (كود ${p.code})`;
    document.getElementById("lb-desc").innerText = `${p.material} — ${p.description}`;
}
function closeLightbox(e) { if (e) e.stopPropagation(); document.getElementById("lightbox").classList.remove("open"); }
function nextImage(e) { e.stopPropagation(); lightboxIndex = (lightboxIndex + 1) % products.length; updateLightbox(); }
function prevImage(e) { e.stopPropagation(); lightboxIndex = (lightboxIndex - 1 + products.length) % products.length; updateLightbox(); }

// ================== المفضلة ==================
function toggleFav(id) {
    if (favorites.includes(id)) favorites = favorites.filter(x => x !== id);
    else favorites.push(id);
    localStorage.setItem("khattab_favs", JSON.stringify(favorites));
    updateFavCount();
    renderMenu();
}
function updateFavCount() { const el = document.getElementById("fav-count"); if (el) el.innerText = favorites.length; }
function openFavModal() {
    const list = document.getElementById("fav-list");
    const items = products.filter(p => favorites.includes(p.id));
    list.innerHTML = items.length ? items.map(p => `
    <div class="compare-col">
      <b>${p.name}</b> (كود ${p.code}) — ${p.material}
      <button class="btn-primary" style="margin-top:8px;" onclick="inquireProduct(${p.id})">استفسار 💬</button>
    </div>
  `).join("") : `<p>لسه مضفتش حاجة للمفضلة.</p>`;
    document.getElementById("fav-modal").classList.add("open");
}
function closeFavModal(e) { if (e) e.stopPropagation(); document.getElementById("fav-modal").classList.remove("open"); }

// ================== المقارنة ==================
function toggleCompare(id) {
    if (compareList.includes(id)) compareList = compareList.filter(x => x !== id);
    else {
        if (compareList.length >= 3) { alert("تقدر تقارن لحد 3 منتجات."); return; }
        compareList.push(id);
    }
    localStorage.setItem("khattab_compare", JSON.stringify(compareList));
    updateCompareBar();
}
function toggleCompareCurrent() { if (currentLightboxProduct) toggleCompare(currentLightboxProduct.id); }
function updateCompareBar() {
    const bar = document.getElementById("compare-bar");
    const count = document.getElementById("compare-count");
    if (!bar) return;
    bar.style.display = compareList.length ? "flex" : "none";
    if (count) count.innerText = compareList.length;
}
function clearCompare() { compareList = []; localStorage.setItem("khattab_compare", "[]"); updateCompareBar(); }
function openCompareModal() {
    const wrap = document.getElementById("compare-table-wrap");
    const items = products.filter(p => compareList.includes(p.id));
    wrap.innerHTML = items.map(p => `
    <div class="compare-col">
      <h4>${p.name} (كود ${p.code})</h4>
      <p><b>التصنيف:</b> ${p.category}</p>
      <p><b>الخامة:</b> ${p.material}</p>
      <p><b>الوصف:</b> ${p.description}</p>
      <p><b>المميزات:</b> ${(p.options || []).join(" - ")}</p>
    </div>
  `).join("");
    document.getElementById("compare-modal").classList.add("open");
}
function closeCompareModal(e) { if (e) e.stopPropagation(); document.getElementById("compare-modal").classList.remove("open"); }

// ================== من أعمالنا ==================
// حط هنا مسار فيديو الشغل بعد ما ترفعه، مثال: "videos/work.mp4"
const WORKS_VIDEO = "videos/work.mp4";

function renderWorks() {
    const wrap = document.getElementById("works-video-wrap");
    const src = document.getElementById("works-video-src");
    if (!wrap || !src) return;

    if (WORKS_VIDEO) {
        src.src = WORKS_VIDEO;
        wrap.style.display = "flex";
        const vid = document.getElementById("works-video");
        if (vid) vid.load();
    } else {
        wrap.style.display = "none";
    }
}

// ================== المحاكي والمساعد ==================
const VIZ_ROOMS = [
    { src: "images/rooms/room-1.jpg", label: "غرفة نوم" },
    { src: "images/rooms/room-2.jpg", label: "صالة" }
];
let vizType = null;
let vizProductId = null;
let vizRoom = 0;

function initVisualizer() {
    const sel = document.getElementById("visualizer-type");
    if (!sel) return;
    sel.innerHTML = galleryTypes.map(t => `<option value="${t.key}">${t.label} (${t.images.length} صورة)</option>`).join("");
    vizType = galleryTypes[0].key;
    renderRoomTabs();
    renderVizThumbs();
}

function renderRoomTabs() {
    const wrap = document.getElementById("room-tabs");
    if (!wrap) return;
    wrap.innerHTML = VIZ_ROOMS.map((r, i) => `
      <button class="room-tab ${i === vizRoom ? "active" : ""}" onclick="selectVizRoom(${i})">${r.label}</button>
    `).join("");
}

function selectVizRoom(i) {
    vizRoom = i;
    const img = document.getElementById("room-preview");
    if (img) img.src = VIZ_ROOMS[i].src;
    renderRoomTabs();
}

function onVisualizerTypeChange() {
    const sel = document.getElementById("visualizer-type");
    vizType = sel ? sel.value : vizType;
    vizProductId = null;
    renderVizThumbs();
}

function renderVizThumbs() {
    const wrap = document.getElementById("viz-thumbs");
    if (!wrap) return;
    const items = products.filter(p => p.category === vizType);
    wrap.innerHTML = items.map(p => `
      <img src="${p.image}" alt="${p.name}" data-id="${p.id}" title="${p.name}" onclick="pickVizProduct(${p.id})" loading="lazy" />
    `).join("");
    if (items.length) pickVizProduct(items[0].id);
}

function pickVizProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    vizProductId = id;
    const overlay = document.getElementById("floor-overlay");
    if (overlay) overlay.style.backgroundImage = `url('${p.image}')`;
    document.querySelectorAll("#viz-thumbs img").forEach(el => {
        el.classList.toggle("active", Number(el.getAttribute("data-id")) === id);
    });
    const cur = document.getElementById("viz-current");
    if (cur) cur.innerHTML = `<b>${p.name}</b> · كود ${p.code} · ${p.material}`;
}

function inquireVisualizer() {
    const p = products.find(x => x.id === vizProductId);
    if (p) inquireProduct(p.id);
}

function runMatcher() {
    const place = document.getElementById("m-place")?.value;
    const look = document.getElementById("m-look")?.value;
    const box = document.getElementById("matcher-result");
    if (!box) return;

    let recKey = "planks";
    if (place === "kitchen") recKey = "mosaic";
    else if (place === "outdoor") recKey = "colored";
    else if (place === "wall") recKey = "decorative";
    else if (look === "pattern") recKey = "herringbone";
    else if (look === "modern") recKey = "mosaic";
    else if (look === "light") recKey = "planks";

    const rec = typeMeta[recKey];
    const matches = products.filter(p => p.category === recKey).slice(0, 3);

    box.style.display = "block";
    box.innerHTML = `
    <p><b>أنسب نوع لمكانك:</b> ${rec.label} — ${rec.note}</p>
    <p style="margin-top:8px;">نماذج من النوع ده:</p>
    <ul style="margin:8px 18px;">
      ${matches.map(p => `<li><b>${p.name}</b> — ${p.material}</li>`).join("")}
    </ul>
    <button class="btn-primary" onclick="openWhatsApp('عايز أستفسر عن ${rec.label} من ${COMPANY_NAME}')">اطلب استشارة على واتساب 💬</button>
  `;
}

// ================== الأسئلة الشائعة ==================
function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" onclick="toggleFaq(${i})">
      <div class="faq-question">${f.q} <span>+</span></div>
      <div class="faq-answer">${f.a}</div>
    </div>
  `).join("");
}
function toggleFaq(i) { document.querySelectorAll(".faq-item")[i]?.classList.toggle("open"); }

// ================== التشغيل ==================
document.getElementById("year").innerText = new Date().getFullYear();
renderMenu();
renderWorks();
renderFaqs();
initVisualizer();
updateFavCount();
updateCompareBar();