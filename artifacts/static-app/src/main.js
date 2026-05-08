const API_BASE = "/api";

// ── i18n ──────────────────────────────────────────────────────

const translations = {
  ar: {
    title: "🔧 حرفيين المغرب",
    search_placeholder: "شنو خاصك؟ بلومبي، كهربائي...",
    search_btn: "قلب",
    sort_default: "الافتراضي", sort_nearest: "📍 الأقرب", sort_rating: "⭐ الأعلى تقييم",
    register_title: "تسجيل حرفي جديد",
    name_placeholder: "الاسم الكامل",
    phone_placeholder: "رقم الهاتف...",
    register_btn: "تسجل",
    verify_title: "وثق حسابك ✅ و جيب زبناء كثر",
    verify_desc: "صور البطاقة الوطنية + سيلفي مع البطاقة",
    submit_verify: "صيفط للتوثيق",
    admin_title: "طلبات التوثيق",
    tab_search: "🔍 قلب", tab_register: "➕ تسجل", tab_admin: "🔐 أدمن",
    verified: "✅ موثوق", trusted: "حرفي موثوق",
    call: "📞 تصل", whatsapp: "💬 واتساب",
    view_gallery: "📸 الأشغال", hide_gallery: "🔼 خبي",
    job_done: "✅ خلصت الخدمة",
    no_craftsmen: "ما كاين حتى حرفي",
    fill_all: "عمر جميع الخانات",
    registered: "تسجلتي بنجاح!",
    upload_both: "حط صورة البطاقة والسيلفي",
    sent_review: "وصلات للمراجعة، شكرا!",
    verify_btn: "✅ وثق", reject_btn: "❌ رفض",
    no_requests: "ما كاين طلبات",
    verify_success: "تم التوثيق بنجاح",
    loading: "جاري التحميل...", error: "وقع خطأ، عاود المحاولة",
    gallery_empty: "ما كاين صور ولا فيديوهات",
    add_photos_title: "زيد صور ديال الأشغال",
    add_video_title: "زيد فيديو ديال الأشغال",
    photo_caption_placeholder: "وصف الصورة (اختياري)",
    video_url_placeholder: "رابط يوتيوب أو فيديو مباشر...",
    video_caption_placeholder: "وصف الفيديو (اختياري)",
    upload_photo_btn: "رفع الصورة", add_video_btn: "زيد الفيديو",
    uploading: "جاري الرفع...",
    photo_added: "تزادت الصورة!", video_added: "تزاد الفيديو!",
    invalid_video: "الرابط ما صحيحش",
    media_section_title: "🖼️ زيد صور وفيديوهات لمعرضك",
    // GPS
    gps_required_msg: "موقعك ضروري لإتمام التسجيل",
    gps_request_btn: "📍 السماح بالموقع",
    gps_getting: "جاري تحديد موقعك...",
    gps_got: "✅ تم تحديد الموقع",
    gps_denied: "❌ ما أعطيتيش الإذن للموقع. الموقع ضروري للتسجيل.",
    gps_error: "❌ مشكل في تحديد الموقع، عاود المحاولة",
    gps_search_getting: "📍 جاري تحديد موقعك لحساب المسافات...",
    km_away: "كم",
    no_gps: "الموقع غير محدد",
    // Ratings
    rate_title: "كيف كانت الخدمة؟",
    review_placeholder: "رأيك (اختياري)...",
    submit_rating: "إرسال التقييم",
    rating_thanks: "شكرا على تقييمك!",
    already_rated: "سبق وقيمت هذا الحرفي",
    must_contact: "خاصك تتصل أولا بالحرفي قبل التقييم",
    no_stars: "اختر عدد النجوم",
    reviews_count: "تقييم",
  },
  fr: {
    title: "🔧 Artisans du Maroc",
    search_placeholder: "Que cherchez-vous? Plombier, électricien...",
    search_btn: "Rechercher",
    sort_default: "Par défaut", sort_nearest: "📍 Plus proche", sort_rating: "⭐ Mieux noté",
    register_title: "Inscription Artisan",
    name_placeholder: "Nom complet",
    phone_placeholder: "Téléphone 06...",
    register_btn: "S'inscrire",
    verify_title: "Vérifiez votre compte ✅",
    verify_desc: "Photo CIN + selfie avec CIN",
    submit_verify: "Envoyer pour vérification",
    admin_title: "Demandes de vérification",
    tab_search: "🔍 Chercher", tab_register: "➕ Inscription", tab_admin: "🔐 Admin",
    verified: "✅ Vérifié", trusted: "Artisan de confiance",
    call: "📞 Appeler", whatsapp: "💬 WhatsApp",
    view_gallery: "📸 Travaux", hide_gallery: "🔼 Masquer",
    job_done: "✅ Travail terminé",
    no_craftsmen: "Aucun artisan trouvé",
    fill_all: "Remplissez tous les champs",
    registered: "Inscription réussie!",
    upload_both: "Téléchargez les deux photos",
    sent_review: "Envoyé pour révision, merci!",
    verify_btn: "✅ Vérifier", reject_btn: "❌ Rejeter",
    no_requests: "Aucune demande",
    verify_success: "Vérification effectuée",
    loading: "Chargement...", error: "Une erreur s'est produite",
    gallery_empty: "Aucune photo ou vidéo",
    add_photos_title: "Ajouter des photos",
    add_video_title: "Ajouter une vidéo",
    photo_caption_placeholder: "Description (optionnel)",
    video_url_placeholder: "Lien YouTube ou vidéo...",
    video_caption_placeholder: "Description vidéo (optionnel)",
    upload_photo_btn: "Uploader", add_video_btn: "Ajouter vidéo",
    uploading: "Téléversement...",
    photo_added: "Photo ajoutée!", video_added: "Vidéo ajoutée!",
    invalid_video: "Lien invalide",
    media_section_title: "🖼️ Ajoutez photos & vidéos",
    gps_required_msg: "Votre localisation est requise pour l'inscription",
    gps_request_btn: "📍 Autoriser la localisation",
    gps_getting: "Localisation en cours...",
    gps_got: "✅ Localisation obtenue",
    gps_denied: "❌ Localisation refusée. Elle est obligatoire pour s'inscrire.",
    gps_error: "❌ Erreur de localisation, réessayez",
    gps_search_getting: "📍 Localisation en cours...",
    km_away: "km",
    no_gps: "Position inconnue",
    rate_title: "Comment était le service?",
    review_placeholder: "Votre avis (optionnel)...",
    submit_rating: "Envoyer l'avis",
    rating_thanks: "Merci pour votre avis!",
    already_rated: "Vous avez déjà noté cet artisan",
    must_contact: "Vous devez d'abord contacter l'artisan",
    no_stars: "Sélectionnez une note",
    reviews_count: "avis",
  },
  en: {
    title: "🔧 Morocco Craftsmen",
    search_placeholder: "What do you need? Plumber, electrician...",
    search_btn: "Search",
    sort_default: "Default", sort_nearest: "📍 Nearest", sort_rating: "⭐ Top Rated",
    register_title: "Register as Craftsman",
    name_placeholder: "Full Name",
    phone_placeholder: "Phone 06...",
    register_btn: "Register",
    verify_title: "Verify Account ✅ Get More Clients",
    verify_desc: "Photo of National ID + selfie with ID",
    submit_verify: "Send for Verification",
    admin_title: "Verification Requests",
    tab_search: "🔍 Search", tab_register: "➕ Register", tab_admin: "🔐 Admin",
    verified: "✅ Verified", trusted: "Trusted Craftsman",
    call: "📞 Call", whatsapp: "💬 WhatsApp",
    view_gallery: "📸 Work", hide_gallery: "🔼 Hide",
    job_done: "✅ Job Done",
    no_craftsmen: "No craftsmen found",
    fill_all: "Please fill all fields",
    registered: "Registered successfully!",
    upload_both: "Please upload both photos",
    sent_review: "Sent for review, thank you!",
    verify_btn: "✅ Verify", reject_btn: "❌ Reject",
    no_requests: "No pending requests",
    verify_success: "Verification successful",
    loading: "Loading...", error: "An error occurred",
    gallery_empty: "No photos or videos yet",
    add_photos_title: "Add Work Photos",
    add_video_title: "Add Work Video",
    photo_caption_placeholder: "Photo description (optional)",
    video_url_placeholder: "YouTube or direct video link...",
    video_caption_placeholder: "Video description (optional)",
    upload_photo_btn: "Upload Photo", add_video_btn: "Add Video",
    uploading: "Uploading...",
    photo_added: "Photo added!", video_added: "Video added!",
    invalid_video: "Invalid link",
    media_section_title: "🖼️ Add photos & videos to your gallery",
    gps_required_msg: "Your location is required to complete registration",
    gps_request_btn: "📍 Allow Location",
    gps_getting: "Getting your location...",
    gps_got: "✅ Location captured",
    gps_denied: "❌ Location denied. It is required to register.",
    gps_error: "❌ Location error, please try again",
    gps_search_getting: "📍 Getting your location to calculate distances...",
    km_away: "km away",
    no_gps: "Location unknown",
    rate_title: "How was the service?",
    review_placeholder: "Your review (optional)...",
    submit_rating: "Submit Rating",
    rating_thanks: "Thank you for your rating!",
    already_rated: "You already rated this craftsman",
    must_contact: "You must contact the craftsman first before rating",
    no_stars: "Please select a star rating",
    reviews_count: "reviews",
  },
};

// ── State ─────────────────────────────────────────────────────

let currentLang = localStorage.getItem("lang") || "ar";

// Customer UUID (persisted, no-auth identity)
let customerId = localStorage.getItem("customerId");
if (!customerId) {
  customerId = crypto.randomUUID();
  localStorage.setItem("customerId", customerId);
}

// GPS state
let userLat = null;
let userLng = null;
let craftsmanRegLat = null;
let craftsmanRegLng = null;

// Sort state
let currentSort = "default";
let lastCraftsmenData = [];

// Rating state
let selectedStars = 0;

function t(key) { return translations[currentLang][key] || key; }

// ── Language ──────────────────────────────────────────────────

function changeLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-translate]").forEach((el) => {
    el.textContent = t(el.dataset.translate);
  });
  document.querySelectorAll("[data-translate-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.translatePlaceholder);
  });
  document.getElementById("langSelect").value = lang;
  displayCraftsmen();
  showPending();
}
window.changeLang = changeLang;

function showPage(pageId, btn) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".tab").forEach((tb) => tb.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  btn.classList.add("active");
  if (pageId === "searchPage") displayCraftsmen();
  if (pageId === "adminPage") showPending();
}
window.showPage = showPage;

// ── GPS ───────────────────────────────────────────────────────

function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} ${t("km_away")}`;
}

async function requestRegistrationGPS() {
  const statusEl = document.getElementById("gpsRegStatus");
  const btn = document.getElementById("gpsRequestBtn");
  statusEl.textContent = t("gps_getting");
  statusEl.className = "gps-status gps-status--loading";
  btn.disabled = true;

  try {
    await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true, timeout: 15000, maximumAge: 0
      });
    }).then((pos) => {
      craftsmanRegLat = pos.coords.latitude;
      craftsmanRegLng = pos.coords.longitude;
    });
    statusEl.textContent = t("gps_got");
    statusEl.className = "gps-status gps-status--success";
    document.getElementById("gpsBlock").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
  } catch {
    statusEl.textContent = t("gps_denied");
    statusEl.className = "gps-status gps-status--error";
    btn.disabled = false;
  }
}
window.requestRegistrationGPS = requestRegistrationGPS;

async function tryGetUserGPS() {
  if (userLat !== null) return true;
  const statusEl = document.getElementById("gpsSearchStatus");
  if (!navigator.geolocation) return false;
  statusEl.style.display = "block";
  statusEl.textContent = t("gps_search_getting");
  statusEl.className = "gps-status gps-status--loading";
  try {
    await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: false, timeout: 8000, maximumAge: 60000
      });
    }).then((pos) => {
      userLat = pos.coords.latitude;
      userLng = pos.coords.longitude;
    });
    statusEl.style.display = "none";
    return true;
  } catch {
    statusEl.style.display = "none";
    return false;
  }
}

// ── Sort ──────────────────────────────────────────────────────

function setSort(mode, btn) {
  currentSort = mode;
  document.querySelectorAll(".btn-sort").forEach((b) => b.classList.remove("btn-sort--active"));
  btn.classList.add("btn-sort--active");
  renderCraftsmen(lastCraftsmenData);
}
window.setSort = setSort;

async function sortAndRender(craftsmen) {
  if (currentSort === "rating") {
    return [...craftsmen].sort((a, b) => (Number(b.avgRating) || 0) - (Number(a.avgRating) || 0));
  }
  if (currentSort === "nearest") {
    if (userLat === null) await tryGetUserGPS();
    if (userLat === null) return craftsmen;
    return [...craftsmen]
      .filter((c) => c.lat != null && c.lng != null)
      .sort((a, b) =>
        haversine(userLat, userLng, a.lat, a.lng) -
        haversine(userLat, userLng, b.lat, b.lng)
      );
  }
  // default: verified first
  return [...craftsmen].sort((a, b) => Number(b.verified) - Number(a.verified));
}

// ── Stars helpers ─────────────────────────────────────────────

function renderStars(avg, count) {
  if (!count || count === 0) return "";
  const full = Math.round(Number(avg) || 0);
  const stars = "★".repeat(full) + "☆".repeat(5 - full);
  return `<span class="rating-display">${stars} <small>${Number(avg).toFixed(1)} (${count} ${t("reviews_count")})</small></span>`;
}

// ── Craftsmen list ────────────────────────────────────────────

async function displayCraftsmen() {
  const list = document.getElementById("craftsmenList");
  const search = document.getElementById("searchInput").value;
  const city = document.getElementById("cityFilter").value;

  list.innerHTML = `<p class="loading">${t("loading")}</p>`;

  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (city) params.set("city", city);

  const res = await fetch(`${API_BASE}/craftsmen?${params}`);
  if (!res.ok) { list.innerHTML = `<p class="error-msg">${t("error")}</p>`; return; }
  lastCraftsmenData = await res.json();

  if (currentSort === "nearest" && userLat === null) {
    await tryGetUserGPS();
  }
  renderCraftsmen(lastCraftsmenData);
}
window.searchCraftsmen = displayCraftsmen;

async function renderCraftsmen(craftsmen) {
  const list = document.getElementById("craftsmenList");
  const sorted = await sortAndRender(craftsmen);

  list.innerHTML = sorted.map((c) => {
    const hasContacted = localStorage.getItem(`contacted_${c.id}`) === "true";
    const hasRated = localStorage.getItem(`rated_${c.id}`) === "true";
    const distHtml = (userLat !== null && c.lat != null && c.lng != null)
      ? `<span class="distance-badge">📍 ${formatDistance(haversine(userLat, userLng, c.lat, c.lng))}</span>`
      : (c.lat != null ? `<span class="distance-badge">📍 ${t("no_gps")}</span>` : "");

    return `
      <div class="card">
        <div class="craftsman">
          <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=random" alt="">
          <div class="craftsman-info">
            <h4>${c.name} ${c.verified ? `<span class="verified">${t("verified")}</span>` : ""}</h4>
            <p>${c.job} - ${c.city} ${distHtml}</p>
            ${renderStars(c.avgRating, Number(c.reviewCount))}
            ${c.verified ? `<span class="badge">${t("trusted")}</span>` : ""}
            <div class="craftsman-actions">
              <button class="btn-call btn-inline" onclick="trackContact(${c.id},'call','tel:${c.phone}')">${t("call")}</button>
              <button class="btn-whatsapp btn-inline" onclick="trackContact(${c.id},'whatsapp','https://wa.me/212${c.phone.substring(1)}')">${t("whatsapp")}</button>
              <button class="btn-gallery btn-inline" id="gallery-btn-${c.id}" onclick="toggleGallery(${c.id}, this)">${t("view_gallery")}</button>
              ${hasContacted && !hasRated
                ? `<button class="btn-jobdone btn-inline" onclick="openRatingModal(${c.id},'${encodeURIComponent(c.name)}')">${t("job_done")}</button>`
                : ""}
            </div>
          </div>
        </div>
        <div id="gallery-${c.id}" class="gallery-section" style="display:none"></div>
      </div>
    `;
  }).join("") || `<p style="text-align:center;padding:20px">${t("no_craftsmen")}</p>`;
}

// ── Contact tracking ──────────────────────────────────────────

async function trackContact(craftsmanId, type, url) {
  localStorage.setItem(`contacted_${craftsmanId}`, "true");
  fetch(`${API_BASE}/craftsmen/${craftsmanId}/contacts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId, contactType: type }),
  }).catch(() => {});
  if (type === "call") {
    window.location.href = url;
  } else {
    window.open(url, "_blank");
  }
  // Re-render to show Job Done button
  setTimeout(() => renderCraftsmen(lastCraftsmenData), 300);
}
window.trackContact = trackContact;

// ── Rating modal ──────────────────────────────────────────────

function openRatingModal(craftsmanId, encodedName) {
  selectedStars = 0;
  document.getElementById("ratingCraftsmanId").value = craftsmanId;
  document.getElementById("ratingModalTitle").textContent = t("rate_title");
  document.getElementById("ratingReview").value = "";
  document.querySelectorAll(".star").forEach((s) => s.classList.remove("star--active"));
  document.getElementById("ratingModal").style.display = "flex";
}
window.openRatingModal = openRatingModal;

function closeRatingModal() {
  document.getElementById("ratingModal").style.display = "none";
}
window.closeRatingModal = closeRatingModal;

function selectStar(n) {
  selectedStars = n;
  document.querySelectorAll(".star").forEach((s) => {
    s.classList.toggle("star--active", Number(s.dataset.v) <= n);
  });
}
window.selectStar = selectStar;

async function submitRating() {
  if (!selectedStars) { alert(t("no_stars")); return; }
  const craftsmanId = document.getElementById("ratingCraftsmanId").value;
  const review = document.getElementById("ratingReview").value.trim();
  const btn = document.getElementById("submitRatingBtn");
  btn.disabled = true;

  const res = await fetch(`${API_BASE}/craftsmen/${craftsmanId}/ratings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId, stars: selectedStars, review: review || null }),
  });

  btn.disabled = false;

  if (res.status === 409) { alert(t("already_rated")); closeRatingModal(); return; }
  if (res.status === 403) { alert(t("must_contact")); closeRatingModal(); return; }
  if (!res.ok) { alert(t("error")); return; }

  localStorage.setItem(`rated_${craftsmanId}`, "true");
  alert(t("rating_thanks"));
  closeRatingModal();

  // Refresh list to update stars
  const params = new URLSearchParams();
  const res2 = await fetch(`${API_BASE}/craftsmen?${params}`);
  if (res2.ok) { lastCraftsmenData = await res2.json(); renderCraftsmen(lastCraftsmenData); }
}
window.submitRating = submitRating;

// ── Gallery ───────────────────────────────────────────────────

function getYoutubeId(url) {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return m ? m[1] : null;
}

function renderMediaItem(item) {
  if (item.type === "photo" && item.objectPath) {
    const src = `${API_BASE}/storage${item.objectPath}`;
    return `<div class="gallery-item" onclick="openLightbox('${src}','photo')">
      <img src="${src}" alt="${item.caption || ""}" loading="lazy">
      ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ""}
    </div>`;
  }
  if (item.type === "video" && item.videoUrl) {
    const ytId = getYoutubeId(item.videoUrl);
    if (ytId) return `<div class="gallery-item gallery-item--video" onclick="openLightbox('https://www.youtube.com/embed/${ytId}','youtube')">
      <img src="https://img.youtube.com/vi/${ytId}/mqdefault.jpg" alt="">
      <div class="play-btn">▶</div>
      ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ""}
    </div>`;
    return `<div class="gallery-item gallery-item--video" onclick="openLightbox('${item.videoUrl}','video')">
      <div class="video-placeholder">🎬</div>
      ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ""}
    </div>`;
  }
  return "";
}

async function toggleGallery(craftsmanId, btn) {
  const el = document.getElementById(`gallery-${craftsmanId}`);
  if (!el) return;
  if (el.style.display !== "none") {
    el.style.display = "none"; btn.textContent = t("view_gallery"); return;
  }
  btn.textContent = t("loading"); btn.disabled = true;
  const res = await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media`);
  const media = res.ok ? await res.json() : [];
  el.innerHTML = media.length
    ? `<div class="gallery-grid">${media.map(renderMediaItem).join("")}</div>`
    : `<p class="gallery-empty">${t("gallery_empty")}</p>`;
  el.style.display = "block"; btn.textContent = t("hide_gallery"); btn.disabled = false;
}
window.toggleGallery = toggleGallery;

function openLightbox(src, type) {
  let content = "";
  if (type === "photo") content = `<img src="${src}" style="max-width:90vw;max-height:85vh;border-radius:8px;">`;
  else if (type === "youtube") content = `<iframe src="${src}?autoplay=1" style="width:min(90vw,800px);aspect-ratio:16/9;border:none;border-radius:8px;" allow="autoplay;fullscreen"></iframe>`;
  else content = `<video src="${src}" controls autoplay style="max-width:90vw;max-height:85vh;border-radius:8px;"></video>`;
  document.getElementById("lightboxContent").innerHTML = content + `<button class="lightbox-close" onclick="closeLightbox()">✕</button>`;
  document.getElementById("lightbox").style.display = "flex";
}
window.openLightbox = openLightbox;

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
  document.getElementById("lightboxContent").innerHTML = "";
}
window.closeLightbox = closeLightbox;

// ── Register ──────────────────────────────────────────────────

async function registerCraftsman() {
  const name = document.getElementById("regName").value;
  const job = document.getElementById("regJob").value;
  const city = document.getElementById("regCity").value;
  const phone = document.getElementById("regPhone").value;

  if (!name || !job || !city || !phone) { alert(t("fill_all")); return; }
  if (craftsmanRegLat == null || craftsmanRegLng == null) {
    alert(t("gps_denied")); return;
  }

  const btn = document.getElementById("registerBtn");
  btn.disabled = true;

  const res = await fetch(`${API_BASE}/craftsmen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, job, city, phone, lat: craftsmanRegLat, lng: craftsmanRegLng }),
  });

  btn.disabled = false;
  if (!res.ok) { alert(t("error")); return; }

  const craftsman = await res.json();
  document.getElementById("mediaCraftsmanId").value = craftsman.id;
  document.getElementById("mediaSection").style.display = "block";
  document.getElementById("verifySection").style.display = "block";
  alert(t("registered"));
}
window.registerCraftsman = registerCraftsman;

// ── Photo/video upload ────────────────────────────────────────

async function uploadWorkPhoto() {
  const craftsmanId = document.getElementById("mediaCraftsmanId").value;
  const fileInput = document.getElementById("workPhotoInput");
  const caption = document.getElementById("workPhotoCaption").value;
  const file = fileInput.files[0];
  const btn = document.getElementById("uploadPhotoBtn");
  if (!file || !craftsmanId) return;
  btn.disabled = true; btn.textContent = t("uploading");
  const urlRes = await fetch(`${API_BASE}/storage/uploads/request-url`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
  });
  if (!urlRes.ok) { btn.disabled = false; btn.textContent = t("upload_photo_btn"); alert(t("error")); return; }
  const { uploadURL, objectPath } = await urlRes.json();
  const putRes = await fetch(uploadURL, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
  if (!putRes.ok) { btn.disabled = false; btn.textContent = t("upload_photo_btn"); alert(t("error")); return; }
  await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media/photo`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ objectPath, caption: caption || null }),
  });
  btn.disabled = false; btn.textContent = t("upload_photo_btn");
  fileInput.value = ""; document.getElementById("workPhotoCaption").value = "";
  refreshMediaPreview(craftsmanId); alert(t("photo_added"));
}
window.uploadWorkPhoto = uploadWorkPhoto;

async function addVideoLink() {
  const craftsmanId = document.getElementById("mediaCraftsmanId").value;
  const videoUrl = document.getElementById("videoUrlInput").value.trim();
  const caption = document.getElementById("videoCaptionInput").value;
  if (!videoUrl || !videoUrl.startsWith("http")) { alert(t("invalid_video")); return; }
  await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media/video`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoUrl, caption: caption || null }),
  });
  document.getElementById("videoUrlInput").value = "";
  document.getElementById("videoCaptionInput").value = "";
  refreshMediaPreview(craftsmanId); alert(t("video_added"));
}
window.addVideoLink = addVideoLink;

async function refreshMediaPreview(craftsmanId) {
  const preview = document.getElementById("mediaPreview");
  if (!preview) return;
  const res = await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media`);
  const media = res.ok ? await res.json() : [];
  preview.innerHTML = media.length
    ? `<div class="gallery-grid">${media.map(renderMediaItem).join("")}</div>`
    : `<p class="gallery-empty">${t("gallery_empty")}</p>`;
}

// ── Verification ──────────────────────────────────────────────

async function submitVerification() {
  const craftsmanId = document.getElementById("mediaCraftsmanId").value;
  if (!craftsmanId) return;
  const idCard = document.getElementById("idCard").files[0];
  const selfie = document.getElementById("selfie").files[0];
  if (!idCard || !selfie) { alert(t("upload_both")); return; }
  await fetch(`${API_BASE}/craftsmen/${craftsmanId}/verify-request`, { method: "POST" });
  alert(t("sent_review"));
  document.getElementById("verifySection").style.display = "none";
  document.getElementById("mediaSection").style.display = "none";
  showPage("searchPage", document.querySelector(".tab"));
}
window.submitVerification = submitVerification;

// ── Admin ─────────────────────────────────────────────────────

async function showPending() {
  const list = document.getElementById("pendingList");
  list.innerHTML = `<p class="loading">${t("loading")}</p>`;
  const res = await fetch(`${API_BASE}/craftsmen/pending`);
  if (!res.ok) { list.innerHTML = `<p class="error-msg">${t("error")}</p>`; return; }
  const pending = await res.json();
  list.innerHTML = pending.map((c) => `
    <div class="card">
      <h4>${c.name} - ${c.job}</h4>
      <p>${c.city} - ${c.phone}</p>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn-inline" onclick="approveCraftsman(${c.id})">${t("verify_btn")}</button>
        <button class="btn-inline" style="background:#dc2626" onclick="rejectCraftsman(${c.id})">${t("reject_btn")}</button>
      </div>
    </div>
  `).join("") || `<p>${t("no_requests")}</p>`;
}

async function approveCraftsman(id) {
  await fetch(`${API_BASE}/craftsmen/${id}/approve`, { method: "POST" });
  alert(t("verify_success")); showPending();
}
async function rejectCraftsman(id) {
  await fetch(`${API_BASE}/craftsmen/${id}/reject`, { method: "POST" });
  showPending();
}
window.approveCraftsman = approveCraftsman;
window.rejectCraftsman = rejectCraftsman;

// ── Init ──────────────────────────────────────────────────────

document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target === document.getElementById("lightbox")) closeLightbox();
});
document.getElementById("ratingModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("ratingModal")) closeRatingModal();
});

changeLang(currentLang);
