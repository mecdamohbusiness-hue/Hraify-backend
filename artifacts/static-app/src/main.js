const API_BASE = "/api";

// ── i18n ──────────────────────────────────────────────────────────────────────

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
    admin_title: "لوحة الأدمن",
    admin_pass_placeholder: "كلمة السر...",
    admin_login_btn: "دخول",
    admin_wrong_pass: "❌ كلمة السر غلط",
    admin_requests_title: "طلبات التوثيق",
    view_logs_btn: "📋 السجل",
    admin_logs_title: "سجل الإجراءات",
    tab_search: "🔍 قلب", tab_register: "➕ تسجل", tab_admin: "🔐 أدمن",
    verified: "✅ موثوق", trusted: "حرفي موثوق",
    call: "📞 اتصال", whatsapp: "💬 واتساب",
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
    uploading: "جاري الضغط والرفع...",
    compressing: "جاري ضغط الصورة...",
    photo_added: "تزادت الصورة!", video_added: "تزاد الفيديو!",
    invalid_video: "الرابط ما صحيحش",
    media_section_title: "🖼️ زيد صور وفيديوهات لمعرضك",
    gps_required_msg: "موقعك ضروري لإتمام التسجيل",
    gps_request_btn: "📍 السماح بالموقع",
    gps_getting: "جاري تحديد موقعك...",
    gps_got: "✅ تم تحديد الموقع",
    gps_denied: "❌ ما أعطيتيش الإذن للموقع. الموقع ضروري للتسجيل.",
    gps_search_getting: "📍 جاري تحديد موقعك...",
    km_away: "كم",
    no_gps: "الموقع غير محدد",
    rate_title: "كيف كانت الخدمة؟",
    review_placeholder: "رأيك (اختياري)...",
    submit_rating: "إرسال التقييم",
    rating_thanks: "شكرا على تقييمك!",
    already_rated: "سبق وقيمت هذا الحرفي",
    must_contact: "خاصك تتصل أولا بالحرفي قبل التقييم",
    no_stars: "اختر عدد النجوم",
    reviews_count: "تقييم",
    privacy_title: "🔒 سياسة الخصوصية",
    privacy_link: "🔒 الخصوصية",
    delete_data_title: "حذف بياناتي",
    delete_data_desc: "حذف جميع تقييماتك وسجل اتصالاتك بشكل نهائي",
    delete_data_btn: "🗑️ حذف نهائي",
    delete_data_confirm: "هل أنت متأكد؟ ستحذف جميع بياناتك بشكل لا رجعة فيه.",
    delete_data_done: "✅ تم حذف جميع بياناتك.",
    rate_limit_reg: "تجاوزت الحد المسموح به للتسجيل. حاول غداً.",
    load_more: "تحميل المزيد",
    page_info: "صفحة {page} من {total}",
    showing: "عرض {count} من {total} حرفي",
    available_only: "متاح الآن فقط",
    my_status_title: "📶 حالتي",
    status_available: "🟢 متاح",
    status_busy: "🟡 مشغول",
    status_offline: "⚫ غير متاح",
    status_updated: "✅ تم تحديث حالتك",
    status_available_label: "متاح",
    status_busy_label: "مشغول",
    status_offline_label: "غير متاح",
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
    admin_title: "Panneau Admin",
    admin_pass_placeholder: "Mot de passe...",
    admin_login_btn: "Connexion",
    admin_wrong_pass: "❌ Mot de passe incorrect",
    admin_requests_title: "Demandes de vérification",
    view_logs_btn: "📋 Journal",
    admin_logs_title: "Journal des actions",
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
    video_caption_placeholder: "Description (optionnel)",
    upload_photo_btn: "Uploader", add_video_btn: "Ajouter vidéo",
    uploading: "Compression et envoi...",
    compressing: "Compression en cours...",
    photo_added: "Photo ajoutée!", video_added: "Vidéo ajoutée!",
    invalid_video: "Lien invalide",
    media_section_title: "🖼️ Ajoutez photos & vidéos",
    gps_required_msg: "Votre localisation est requise",
    gps_request_btn: "📍 Autoriser la localisation",
    gps_getting: "Localisation en cours...",
    gps_got: "✅ Localisation obtenue",
    gps_denied: "❌ Localisation refusée. Obligatoire pour s'inscrire.",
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
    privacy_title: "🔒 Politique de confidentialité",
    privacy_link: "🔒 Confidentialité",
    delete_data_title: "Supprimer mes données",
    delete_data_desc: "Supprimer définitivement vos avis et l'historique",
    delete_data_btn: "🗑️ Supprimer définitivement",
    delete_data_confirm: "Êtes-vous sûr? Toutes vos données seront supprimées.",
    delete_data_done: "✅ Toutes vos données ont été supprimées.",
    rate_limit_reg: "Limite d'inscription atteinte. Réessayez demain.",
    load_more: "Charger plus",
    page_info: "Page {page} sur {total}",
    showing: "{count} sur {total} artisans",
    available_only: "Disponibles maintenant seulement",
    my_status_title: "📶 Mon statut",
    status_available: "🟢 Disponible",
    status_busy: "🟡 Occupé",
    status_offline: "⚫ Indisponible",
    status_updated: "✅ Statut mis à jour",
    status_available_label: "Disponible",
    status_busy_label: "Occupé",
    status_offline_label: "Indisponible",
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
    admin_title: "Admin Panel",
    admin_pass_placeholder: "Password...",
    admin_login_btn: "Login",
    admin_wrong_pass: "❌ Wrong password",
    admin_requests_title: "Verification Requests",
    view_logs_btn: "📋 Audit Log",
    admin_logs_title: "Action Log",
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
    uploading: "Compressing & uploading...",
    compressing: "Compressing image...",
    photo_added: "Photo added!", video_added: "Video added!",
    invalid_video: "Invalid link",
    media_section_title: "🖼️ Add photos & videos to your gallery",
    gps_required_msg: "Your location is required to register",
    gps_request_btn: "📍 Allow Location",
    gps_getting: "Getting your location...",
    gps_got: "✅ Location captured",
    gps_denied: "❌ Location denied. Required to register.",
    gps_search_getting: "📍 Getting your location...",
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
    privacy_title: "🔒 Privacy Policy",
    privacy_link: "🔒 Privacy",
    delete_data_title: "Delete My Data",
    delete_data_desc: "Permanently delete all your ratings and contact history",
    delete_data_btn: "🗑️ Delete Permanently",
    delete_data_confirm: "Are you sure? All your data will be permanently deleted.",
    delete_data_done: "✅ All your data has been deleted.",
    rate_limit_reg: "Registration limit reached. Try again tomorrow.",
    load_more: "Load More",
    page_info: "Page {page} of {total}",
    showing: "Showing {count} of {total} craftsmen",
    available_only: "Available now only",
    my_status_title: "📶 My Status",
    status_available: "🟢 Available",
    status_busy: "🟡 Busy",
    status_offline: "⚫ Offline",
    status_updated: "✅ Status updated",
    status_available_label: "Available",
    status_busy_label: "Busy",
    status_offline_label: "Offline",
  },
};

const privacyText = {
  ar: `<p><strong>Hrafi</strong> يحترم خصوصيتك.</p><ul>
    <li>📵 <strong>أرقام الهاتف مخفية</strong> — لا تظهر للعموم.</li>
    <li>📍 <strong>موقعك مدوّر</strong> — بدقة ~1كم فقط.</li>
    <li>🚫 <strong>لا نبيع بياناتك</strong> أبداً.</li>
    <li>🔒 <strong>البيانات مشفرة</strong> عبر HTTPS.</li>
    <li>🗑️ يمكنك <strong>حذف بياناتك</strong> في أي وقت.</li>
    <li>📋 جميع إجراءات الإدارة <strong>مسجلة</strong>.</li></ul>`,
  fr: `<p><strong>Hrafi</strong> respecte votre vie privée.</p><ul>
    <li>📵 <strong>Numéros masqués</strong> — jamais affichés publiquement.</li>
    <li>📍 <strong>Position arrondie</strong> à ~1km.</li>
    <li>🚫 <strong>Nous ne vendons jamais vos données</strong>.</li>
    <li>🔒 Données chiffrées via <strong>HTTPS</strong>.</li>
    <li>🗑️ <strong>Supprimez vos données</strong> à tout moment.</li>
    <li>📋 Actions admin <strong>journalisées</strong>.</li></ul>`,
  en: `<p><strong>Hrafi</strong> respects your privacy.</p><ul>
    <li>📵 <strong>Phone numbers hidden</strong> — never shown publicly.</li>
    <li>📍 <strong>Location rounded</strong> to ~1km precision.</li>
    <li>🚫 <strong>We never sell your data</strong>.</li>
    <li>🔒 All data encrypted via <strong>HTTPS</strong>.</li>
    <li>🗑️ <strong>Delete all your data</strong> at any time.</li>
    <li>📋 All admin actions <strong>logged</strong>.</li></ul>`,
};

// ── State ─────────────────────────────────────────────────────────────────────

let currentLang = localStorage.getItem("lang") || "ar";

let customerId = localStorage.getItem("customerId");
if (!customerId) {
  customerId = crypto.randomUUID();
  localStorage.setItem("customerId", customerId);
}

let userLat = null;
let userLng = null;
let craftsmanRegLat = null;
let craftsmanRegLng = null;
let currentSort = "default";

// Pagination state
let allCraftsmen = [];      // accumulated across pages (for client-side sort)
let currentPage = 1;
let totalPages = 1;
let totalCount = 0;
const PAGE_LIMIT = 20;

let selectedStars = 0;
let adminToken = sessionStorage.getItem("adminToken");

// Intersection Observer for lazy gallery loading
let galleryObserver = null;

function t(key) { return translations[currentLang]?.[key] ?? key; }

function tFmt(key, vars) {
  let s = t(key);
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}

// ── Language ──────────────────────────────────────────────────────────────────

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
  resetAndSearch();
  if (adminToken) showPending();
}
window.changeLang = changeLang;

function showPage(pageId, btn) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".tab").forEach((tb) => tb.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  btn.classList.add("active");
  if (pageId === "searchPage") resetAndSearch();
  if (pageId === "adminPage" && adminToken) showPending();
}
window.showPage = showPage;

// ── Admin Auth ────────────────────────────────────────────────────────────────

async function verifyAdmin() {
  const pass = document.getElementById("adminPassInput").value;
  const errEl = document.getElementById("adminPassError");
  errEl.style.display = "none";

  const res = await fetch(`${API_BASE}/admin/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: pass }),
  });

  if (!res.ok) { errEl.style.display = "block"; return; }

  adminToken = pass;
  sessionStorage.setItem("adminToken", pass);
  document.getElementById("adminGate").style.display = "none";
  document.getElementById("adminPanel").style.display = "block";
  showPending();
}
window.verifyAdmin = verifyAdmin;

async function showAdminLogs() {
  const card = document.getElementById("adminLogsCard");
  const list = document.getElementById("adminLogsList");
  card.style.display = "block";
  list.innerHTML = `<p class="loading">${t("loading")}</p>`;
  const res = await fetch(`${API_BASE}/admin/logs?password=${encodeURIComponent(adminToken)}`);
  if (!res.ok) { list.innerHTML = `<p class="error-msg">${t("error")}</p>`; return; }
  const logs = await res.json();
  list.innerHTML = logs.length
    ? logs.map((l) => `
        <div class="log-entry">
          <span class="log-action log-action--${l.action}">${l.action.toUpperCase()}</span>
          <span class="log-detail">${l.details ?? ""}</span>
          <span class="log-time">${new Date(l.createdAt).toLocaleString()}</span>
          <span class="log-ip">${l.adminIp}</span>
        </div>`).join("")
    : `<p style="color:#888;font-size:14px">${t("no_requests")}</p>`;
}
window.showAdminLogs = showAdminLogs;

// ── GPS ───────────────────────────────────────────────────────────────────────

function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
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
    const pos = await new Promise((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true, timeout: 15000, maximumAge: 0,
      })
    );
    craftsmanRegLat = pos.coords.latitude;
    craftsmanRegLng = pos.coords.longitude;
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
    const pos = await new Promise((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: false, timeout: 8000, maximumAge: 60000,
      })
    );
    userLat = pos.coords.latitude;
    userLng = pos.coords.longitude;
    statusEl.style.display = "none";
    return true;
  } catch {
    statusEl.style.display = "none";
    return false;
  }
}

// ── Sort ──────────────────────────────────────────────────────────────────────

function setSort(mode, btn) {
  currentSort = mode;
  document.querySelectorAll(".btn-sort").forEach((b) => b.classList.remove("btn-sort--active"));
  btn.classList.add("btn-sort--active");
  renderCards(allCraftsmen);
}
window.setSort = setSort;

async function applySortToList(craftsmen) {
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
  return [...craftsmen].sort((a, b) => Number(b.verified) - Number(a.verified));
}

// ── Status badge ──────────────────────────────────────────────────────────────

function renderStatusBadge(status) {
  const labels = {
    available: t("status_available_label"),
    busy: t("status_busy_label"),
    offline: t("status_offline_label"),
  };
  const label = labels[status] ?? labels.available;
  return `<span class="status-dot status-dot--${status}"></span><span class="status-label status-label--${status}">${label}</span>`;
}

// ── Stars ─────────────────────────────────────────────────────────────────────

function renderStars(avg, count) {
  if (!count || Number(count) === 0) return "";
  const n = Math.round(Number(avg) || 0);
  return `<span class="rating-display">${"★".repeat(n)}${"☆".repeat(5 - n)} <small>${Number(avg).toFixed(1)} (${count} ${t("reviews_count")})</small></span>`;
}

// ── Craftsmen list with pagination ────────────────────────────────────────────

function resetAndSearch() {
  currentPage = 1;
  allCraftsmen = [];
  displayCraftsmen(1, false);
}
window.searchCraftsmen = resetAndSearch;

async function displayCraftsmen(page = 1, append = false) {
  const list = document.getElementById("craftsmenList");
  const search = document.getElementById("searchInput").value;
  const city = document.getElementById("cityFilter").value;
  const availableOnly = document.getElementById("availableOnlyCheck")?.checked ?? false;

  if (!append) list.innerHTML = `<p class="loading">${t("loading")}</p>`;

  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (city) params.set("city", city);
  if (availableOnly) params.set("availableOnly", "true");
  params.set("page", String(page));
  params.set("limit", String(PAGE_LIMIT));

  const res = await fetch(`${API_BASE}/craftsmen?${params}`);
  if (!res.ok) { list.innerHTML = `<p class="error-msg">${t("error")}</p>`; return; }

  const json = await res.json();
  const incoming = json.data ?? json;  // backward-compat if data isn't wrapped
  const pagination = json.pagination ?? { page: 1, totalPages: 1, total: incoming.length };

  currentPage = pagination.page;
  totalPages = pagination.totalPages;
  totalCount = pagination.total;

  if (append) {
    allCraftsmen = [...allCraftsmen, ...incoming];
  } else {
    allCraftsmen = incoming;
  }

  if (currentSort === "nearest" && userLat === null) await tryGetUserGPS();
  renderCards(allCraftsmen);
}

async function renderCards(craftsmen) {
  const list = document.getElementById("craftsmenList");
  const sorted = await applySortToList(craftsmen);

  const cardsHtml = sorted.map((c) => {
    const hasContacted = localStorage.getItem(`contacted_${c.id}`) === "true";
    const hasRated = localStorage.getItem(`rated_${c.id}`) === "true";
    const distHtml = (userLat !== null && c.lat != null && c.lng != null)
      ? `<span class="distance-badge">📍 ${formatDistance(haversine(userLat, userLng, c.lat, c.lng))}</span>`
      : (c.lat != null ? `<span class="distance-badge">📍 ${t("no_gps")}</span>` : "");

    const statusHtml = renderStatusBadge(c.status ?? "available");

    return `
      <div class="card craftsman-card" data-id="${c.id}">
        <div class="craftsman">
          <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=random" alt="" loading="lazy">
          <div class="craftsman-info">
            <h4>${c.name} ${c.verified ? `<span class="verified">${t("verified")}</span>` : ""} ${statusHtml}</h4>
            <p>${c.job} - ${c.city} ${distHtml}</p>
            ${renderStars(c.avgRating, Number(c.reviewCount))}
            ${c.verified ? `<span class="badge">${t("trusted")}</span>` : ""}
            <div class="craftsman-actions">
              <button class="btn-call btn-inline" onclick="contactCraftsman(${c.id},'call')">${t("call")}</button>
              <button class="btn-whatsapp btn-inline" onclick="contactCraftsman(${c.id},'whatsapp')">${t("whatsapp")}</button>
              <button class="btn-gallery btn-inline" id="gallery-btn-${c.id}" onclick="toggleGallery(${c.id},this)">${t("view_gallery")}</button>
              ${hasContacted && !hasRated
                ? `<button class="btn-jobdone btn-inline" onclick="openRatingModal(${c.id})">${t("job_done")}</button>`
                : ""}
            </div>
          </div>
        </div>
        <div id="gallery-${c.id}" class="gallery-section" style="display:none"></div>
      </div>`;
  }).join("") || `<p style="text-align:center;padding:20px">${t("no_craftsmen")}</p>`;

  // Pagination footer
  const showLoadMore = currentPage < totalPages;
  const paginationHtml = totalCount > 0 ? `
    <div class="pagination-bar">
      <p class="pagination-info">${tFmt("showing", { count: allCraftsmen.length, total: totalCount })}</p>
      ${showLoadMore ? `<button class="btn-load-more" onclick="loadMore()">${t("load_more")}</button>` : ""}
    </div>` : "";

  list.innerHTML = cardsHtml + paginationHtml;

  // Attach IntersectionObserver to gallery sections for lazy loading
  attachGalleryObserver();
}

async function loadMore() {
  await displayCraftsmen(currentPage + 1, true);
}
window.loadMore = loadMore;

// ── Lazy gallery loading via IntersectionObserver ─────────────────────────────

function attachGalleryObserver() {
  if (galleryObserver) galleryObserver.disconnect();

  galleryObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const img = entry.target;
      if (img.dataset.lazySrc) {
        img.src = img.dataset.lazySrc;
        delete img.dataset.lazySrc;
        galleryObserver.unobserve(img);
      }
    }
  }, { rootMargin: "200px" });
}

// ── Contact (phone hidden, revealed on demand) ────────────────────────────────

async function contactCraftsman(craftsmanId, type) {
  localStorage.setItem(`contacted_${craftsmanId}`, "true");

  const res = await fetch(`${API_BASE}/craftsmen/${craftsmanId}/contact-info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId, contactType: type }),
  });

  if (!res.ok) { alert(t("error")); return; }
  const { phone } = await res.json();

  if (type === "call") {
    window.location.href = `tel:${phone}`;
  } else {
    const intl = phone.startsWith("0") ? `212${phone.substring(1)}` : phone;
    window.open(`https://wa.me/${intl}`, "_blank");
  }

  setTimeout(() => renderCards(allCraftsmen), 400);
}
window.contactCraftsman = contactCraftsman;

// ── Rating modal ──────────────────────────────────────────────────────────────

function openRatingModal(craftsmanId) {
  selectedStars = 0;
  document.getElementById("ratingCraftsmanId").value = craftsmanId;
  document.getElementById("ratingReview").value = "";
  document.querySelectorAll(".star").forEach((s) => s.classList.remove("star--active"));
  document.getElementById("ratingModal").style.display = "flex";
}
window.openRatingModal = openRatingModal;

function closeRatingModal() { document.getElementById("ratingModal").style.display = "none"; }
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
  resetAndSearch();
}
window.submitRating = submitRating;

// ── Privacy modal ─────────────────────────────────────────────────────────────

function openPrivacyModal() {
  document.getElementById("privacyContent").innerHTML = privacyText[currentLang] || privacyText.en;
  document.getElementById("privacyModal").style.display = "flex";
}
window.openPrivacyModal = openPrivacyModal;

function closePrivacyModal() { document.getElementById("privacyModal").style.display = "none"; }
window.closePrivacyModal = closePrivacyModal;

async function deleteMyData() {
  if (!confirm(t("delete_data_confirm"))) return;
  const res = await fetch(`${API_BASE}/my-data`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId }),
  });
  if (!res.ok) { alert(t("error")); return; }
  Object.keys(localStorage)
    .filter((k) => k.startsWith("contacted_") || k.startsWith("rated_"))
    .forEach((k) => localStorage.removeItem(k));
  localStorage.removeItem("customerId");
  alert(t("delete_data_done"));
  closePrivacyModal();
  location.reload();
}
window.deleteMyData = deleteMyData;

// ── Image compression (client-side, Canvas → WebP 800px 80%) ─────────────────

async function compressImage(file, maxWidth = 800, quality = 0.80) {
  return new Promise((resolve) => {
    // If already small, skip compression
    if (file.size < 100_000 && file.type === "image/webp") { resolve(file); return; }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        canvas.toBlob(
          (blob) => resolve(blob ?? file),
          "image/webp",
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = /** @type {string} */ (e.target.result);
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

// ── Photo upload with compression ────────────────────────────────────────────

async function uploadWorkPhoto() {
  const craftsmanId = document.getElementById("mediaCraftsmanId").value;
  const fileInput = document.getElementById("workPhotoInput");
  const caption = document.getElementById("workPhotoCaption").value;
  const file = fileInput.files[0];
  const btn = document.getElementById("uploadPhotoBtn");
  if (!file || !craftsmanId) return;

  btn.disabled = true;
  btn.textContent = t("compressing");

  const compressed = await compressImage(file);
  const uploadName = file.name.replace(/\.[^.]+$/, ".webp");
  const uploadType = "image/webp";

  btn.textContent = t("uploading");

  const urlRes = await fetch(`${API_BASE}/storage/uploads/request-url`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: uploadName, size: compressed.size, contentType: uploadType }),
  });
  if (!urlRes.ok) { btn.disabled = false; btn.textContent = t("upload_photo_btn"); alert(t("error")); return; }
  const { uploadURL, objectPath } = await urlRes.json();

  const putRes = await fetch(uploadURL, {
    method: "PUT", headers: { "Content-Type": uploadType }, body: compressed,
  });
  if (!putRes.ok) { btn.disabled = false; btn.textContent = t("upload_photo_btn"); alert(t("error")); return; }

  await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media/photo`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ objectPath, caption: caption || null }),
  });

  btn.disabled = false;
  btn.textContent = t("upload_photo_btn");
  fileInput.value = "";
  document.getElementById("workPhotoCaption").value = "";
  refreshMediaPreview(craftsmanId);
  alert(t("photo_added"));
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
  refreshMediaPreview(craftsmanId);
  alert(t("video_added"));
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

// ── Gallery ───────────────────────────────────────────────────────────────────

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
      <img src="https://img.youtube.com/vi/${ytId}/mqdefault.jpg" alt="" loading="lazy">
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
  el.style.display = "block";
  btn.textContent = t("hide_gallery");
  btn.disabled = false;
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

// ── Register ──────────────────────────────────────────────────────────────────

async function registerCraftsman() {
  const name = document.getElementById("regName").value.trim();
  const job = document.getElementById("regJob").value;
  const city = document.getElementById("regCity").value;
  const phone = document.getElementById("regPhone").value.trim();
  if (!name || !job || !city || !phone) { alert(t("fill_all")); return; }
  if (craftsmanRegLat == null) { alert(t("gps_denied")); return; }
  const btn = document.getElementById("registerBtn");
  btn.disabled = true;
  const res = await fetch(`${API_BASE}/craftsmen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, job, city, phone, lat: craftsmanRegLat, lng: craftsmanRegLng }),
  });
  btn.disabled = false;
  if (res.status === 429) { alert(t("rate_limit_reg")); return; }
  if (!res.ok) { alert(t("error")); return; }
  const craftsman = await res.json();
  // Persist ownership token — used to update availability status later
  localStorage.setItem("myCraftsmanId", String(craftsman.id));
  localStorage.setItem("myCraftsmanToken", craftsman.ownerToken ?? "");
  localStorage.setItem("myCraftsmanName", craftsman.name ?? "");

  document.getElementById("mediaCraftsmanId").value = craftsman.id;
  document.getElementById("mediaSection").style.display = "block";
  document.getElementById("verifySection").style.display = "block";
  initMyStatusPanel();
  alert(t("registered"));
}
window.registerCraftsman = registerCraftsman;

// ── Verification ──────────────────────────────────────────────────────────────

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

// ── Admin ─────────────────────────────────────────────────────────────────────

async function showPending() {
  if (!adminToken) return;
  const list = document.getElementById("pendingList");
  if (!list) return;
  list.innerHTML = `<p class="loading">${t("loading")}</p>`;
  const res = await fetch(`${API_BASE}/craftsmen/pending`, {
    headers: { "x-admin-token": adminToken },
  });
  if (res.status === 401) {
    adminToken = null; sessionStorage.removeItem("adminToken");
    document.getElementById("adminGate").style.display = "block";
    document.getElementById("adminPanel").style.display = "none";
    return;
  }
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
    </div>`).join("") || `<p>${t("no_requests")}</p>`;
}

async function approveCraftsman(id) {
  await fetch(`${API_BASE}/craftsmen/${id}/approve`, { method: "POST", headers: { "x-admin-token": adminToken } });
  alert(t("verify_success")); showPending();
}
async function rejectCraftsman(id) {
  await fetch(`${API_BASE}/craftsmen/${id}/reject`, { method: "POST", headers: { "x-admin-token": adminToken } });
  showPending();
}
window.approveCraftsman = approveCraftsman;
window.rejectCraftsman = rejectCraftsman;

// ── My Availability panel ─────────────────────────────────────────────────────

function initMyStatusPanel() {
  const myId = localStorage.getItem("myCraftsmanId");
  const myToken = localStorage.getItem("myCraftsmanToken");
  const myName = localStorage.getItem("myCraftsmanName");
  const card = document.getElementById("myStatusCard");
  if (!myId || !myToken || !card) return;

  card.style.display = "block";
  const nameEl = document.getElementById("myStatusName");
  if (nameEl && myName) nameEl.textContent = myName;

  // Highlight the active status by fetching current value from API
  fetch(`${API_BASE}/craftsmen?page=1&limit=50`)
    .then((r) => r.json())
    .then((json) => {
      const me = (json.data ?? json).find((c) => String(c.id) === myId);
      if (me) highlightStatusBtn(me.status ?? "available");
    })
    .catch(() => {});
}

function highlightStatusBtn(status) {
  document.querySelectorAll(".status-btn").forEach((b) => b.classList.remove("active"));
  const btn = document.querySelector(`.status-btn--${status}`);
  if (btn) btn.classList.add("active");
}

async function setMyStatus(status) {
  const myId = localStorage.getItem("myCraftsmanId");
  const myToken = localStorage.getItem("myCraftsmanToken");
  if (!myId || !myToken) return;

  const res = await fetch(`${API_BASE}/craftsmen/${myId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ownerToken: myToken, status }),
  });

  const feedback = document.getElementById("statusFeedback");
  if (!res.ok) {
    if (feedback) { feedback.style.color = "#dc2626"; feedback.textContent = t("error"); }
    return;
  }

  highlightStatusBtn(status);
  if (feedback) {
    feedback.style.color = "#16a34a";
    feedback.textContent = t("status_updated");
    setTimeout(() => { feedback.textContent = ""; }, 3000);
  }
}
window.setMyStatus = setMyStatus;

// ── Init ──────────────────────────────────────────────────────────────────────

document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target === document.getElementById("lightbox")) closeLightbox();
});
document.getElementById("ratingModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("ratingModal")) closeRatingModal();
});
document.getElementById("privacyModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("privacyModal")) closePrivacyModal();
});

if (adminToken) {
  document.getElementById("adminGate").style.display = "none";
  document.getElementById("adminPanel").style.display = "block";
}

initMyStatusPanel();
changeLang(currentLang);
