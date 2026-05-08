const API_BASE = "/api";

const translations = {
  ar: {
    title: "🔧 حرفيين المغرب",
    search_placeholder: "شنو خاصك؟ بلومبي، كهربائي...",
    all_cities: "كل المدن",
    search_btn: "قلب",
    register_title: "تسجيل حرفي جديد",
    name_placeholder: "الاسم الكامل",
    choose_job: "اختر المهنة",
    plumber: "بلومبي",
    electrician: "كهربائي",
    carpenter: "نجار",
    painter: "صباغ",
    choose_city: "اختر المدينة",
    phone_placeholder: "رقم الهاتف...",
    register_btn: "تسجل",
    verify_title: "وثق حسابك ✅ و جيب زبناء كثر",
    verify_desc: "صور البطاقة الوطنية + سيلفي مع البطاقة",
    submit_verify: "صيفط للتوثيق",
    admin_title: "طلبات التوثيق",
    tab_search: "🔍 قلب",
    tab_register: "➕ تسجل",
    tab_admin: "🔐 أدمن",
    verified: "✅ موثوق",
    trusted: "حرفي موثوق",
    call: "📞 تصل",
    whatsapp: "💬 واتساب",
    no_craftsmen: "ما كاين حتى حرفي",
    fill_all: "عمر جميع الخانات",
    registered: "تسجلتي بنجاح!",
    upload_both: "حط صورة البطاقة والسيلفي",
    sent_review: "وصلات للمراجعة، شكرا!",
    verify_btn: "✅ وثق",
    reject_btn: "❌ رفض",
    no_requests: "ما كاين طلبات",
    verify_success: "تم التوثيق بنجاح",
    loading: "جاري التحميل...",
    error: "وقع خطأ، عاود المحاولة",
    gallery_title: "معرض الأشغال",
    gallery_empty: "ما كاين صور ولا فيديوهات",
    view_gallery: "📸 شوف الأشغال",
    hide_gallery: "🔼 خبي",
    add_photos_title: "زيد صور ديال الأشغال",
    add_video_title: "زيد فيديو ديال الأشغال",
    photo_caption_placeholder: "وصف الصورة (اختياري)",
    video_url_placeholder: "رابط يوتيوب أو فيديو مباشر...",
    video_caption_placeholder: "وصف الفيديو (اختياري)",
    upload_photo_btn: "رفع الصورة",
    add_video_btn: "زيد الفيديو",
    uploading: "جاري الرفع...",
    photo_added: "تزادت الصورة بنجاح!",
    video_added: "تزاد الفيديو بنجاح!",
    invalid_video: "الرابط ما صحيحش",
    media_section_title: "🖼️ زيد صور وفيديوهات لمعرضك",
    skip_media: "تخطي هذه الخطوة",
  },
  fr: {
    title: "🔧 Artisans du Maroc",
    search_placeholder: "Que cherchez-vous? Plombier, électricien...",
    all_cities: "Toutes les villes",
    search_btn: "Rechercher",
    register_title: "Inscription Artisan",
    name_placeholder: "Nom complet",
    choose_job: "Choisir métier",
    plumber: "Plombier",
    electrician: "Électricien",
    carpenter: "Menuisier",
    painter: "Peintre",
    choose_city: "Choisir ville",
    phone_placeholder: "Téléphone 06...",
    register_btn: "S'inscrire",
    verify_title: "Vérifiez votre compte ✅ pour plus de clients",
    verify_desc: "Photo CIN + selfie avec CIN",
    submit_verify: "Envoyer pour vérification",
    admin_title: "Demandes de vérification",
    tab_search: "🔍 Chercher",
    tab_register: "➕ Inscription",
    tab_admin: "🔐 Admin",
    verified: "✅ Vérifié",
    trusted: "Artisan de confiance",
    call: "📞 Appeler",
    whatsapp: "💬 WhatsApp",
    no_craftsmen: "Aucun artisan trouvé",
    fill_all: "Remplissez tous les champs",
    registered: "Inscription réussie!",
    upload_both: "Téléchargez les deux photos",
    sent_review: "Envoyé pour révision, merci!",
    verify_btn: "✅ Vérifier",
    reject_btn: "❌ Rejeter",
    no_requests: "Aucune demande",
    verify_success: "Vérification effectuée",
    loading: "Chargement...",
    error: "Une erreur s'est produite",
    gallery_title: "Galerie des travaux",
    gallery_empty: "Aucune photo ou vidéo pour le moment",
    view_gallery: "📸 Voir les travaux",
    hide_gallery: "🔼 Masquer",
    add_photos_title: "Ajouter des photos de travaux",
    add_video_title: "Ajouter une vidéo de travaux",
    photo_caption_placeholder: "Description (optionnel)",
    video_url_placeholder: "Lien YouTube ou vidéo directe...",
    video_caption_placeholder: "Description de la vidéo (optionnel)",
    upload_photo_btn: "Uploader la photo",
    add_video_btn: "Ajouter la vidéo",
    uploading: "Téléversement...",
    photo_added: "Photo ajoutée avec succès!",
    video_added: "Vidéo ajoutée avec succès!",
    invalid_video: "Lien invalide",
    media_section_title: "🖼️ Ajoutez des photos et vidéos à votre galerie",
    skip_media: "Passer cette étape",
  },
  en: {
    title: "🔧 Morocco Craftsmen",
    search_placeholder: "What do you need? Plumber, electrician...",
    all_cities: "All Cities",
    search_btn: "Search",
    register_title: "Register as Craftsman",
    name_placeholder: "Full Name",
    choose_job: "Choose Job",
    plumber: "Plumber",
    electrician: "Electrician",
    carpenter: "Carpenter",
    painter: "Painter",
    choose_city: "Choose City",
    phone_placeholder: "Phone 06...",
    register_btn: "Register",
    verify_title: "Verify Account ✅ Get More Clients",
    verify_desc: "Photo of National ID + selfie with ID",
    submit_verify: "Send for Verification",
    admin_title: "Verification Requests",
    tab_search: "🔍 Search",
    tab_register: "➕ Register",
    tab_admin: "🔐 Admin",
    verified: "✅ Verified",
    trusted: "Trusted Craftsman",
    call: "📞 Call",
    whatsapp: "💬 WhatsApp",
    no_craftsmen: "No craftsmen found",
    fill_all: "Please fill all fields",
    registered: "Registered successfully!",
    upload_both: "Please upload both photos",
    sent_review: "Sent for review, thank you!",
    verify_btn: "✅ Verify",
    reject_btn: "❌ Reject",
    no_requests: "No pending requests",
    verify_success: "Verification successful",
    loading: "Loading...",
    error: "An error occurred, please try again",
    gallery_title: "Work Gallery",
    gallery_empty: "No photos or videos yet",
    view_gallery: "📸 View Work",
    hide_gallery: "🔼 Hide",
    add_photos_title: "Add Work Photos",
    add_video_title: "Add Work Video",
    photo_caption_placeholder: "Photo description (optional)",
    video_url_placeholder: "YouTube or direct video link...",
    video_caption_placeholder: "Video description (optional)",
    upload_photo_btn: "Upload Photo",
    add_video_btn: "Add Video",
    uploading: "Uploading...",
    photo_added: "Photo added successfully!",
    video_added: "Video added successfully!",
    invalid_video: "Invalid link",
    media_section_title: "🖼️ Add photos & videos to your gallery",
    skip_media: "Skip this step",
  },
};

let currentLang = localStorage.getItem("lang") || "ar";
let currentUserId = null;

function t(key) {
  return translations[currentLang][key] || key;
}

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

// ── Gallery helpers ───────────────────────────────────────────

function getYoutubeId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

function isVideoUrl(url) {
  return (
    url.match(/youtube\.com|youtu\.be/) ||
    url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)
  );
}

function renderMediaItem(item) {
  if (item.type === "photo" && item.objectPath) {
    const src = `${API_BASE}/storage${item.objectPath}`;
    return `
      <div class="gallery-item" onclick="openLightbox('${src}', 'photo')">
        <img src="${src}" alt="${item.caption || ""}" loading="lazy">
        ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ""}
      </div>`;
  }
  if (item.type === "video" && item.videoUrl) {
    const ytId = getYoutubeId(item.videoUrl);
    if (ytId) {
      return `
        <div class="gallery-item gallery-item--video" onclick="openLightbox('https://www.youtube.com/embed/${ytId}', 'youtube')">
          <img src="https://img.youtube.com/vi/${ytId}/mqdefault.jpg" alt="${item.caption || ""}">
          <div class="play-btn">▶</div>
          ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ""}
        </div>`;
    }
    return `
      <div class="gallery-item gallery-item--video" onclick="openLightbox('${item.videoUrl}', 'video')">
        <div class="video-placeholder">🎬</div>
        ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ""}
      </div>`;
  }
  return "";
}

function openLightbox(src, type) {
  let content = "";
  if (type === "photo") {
    content = `<img src="${src}" style="max-width:90vw;max-height:85vh;border-radius:8px;">`;
  } else if (type === "youtube") {
    content = `<iframe src="${src}?autoplay=1" style="width:min(90vw,800px);aspect-ratio:16/9;border:none;border-radius:8px;" allow="autoplay;fullscreen"></iframe>`;
  } else {
    content = `<video src="${src}" controls autoplay style="max-width:90vw;max-height:85vh;border-radius:8px;"></video>`;
  }
  document.getElementById("lightboxContent").innerHTML = content;
  document.getElementById("lightbox").style.display = "flex";
}
window.openLightbox = openLightbox;

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
  document.getElementById("lightboxContent").innerHTML = "";
}
window.closeLightbox = closeLightbox;

async function toggleGallery(craftsmanId, btn) {
  const galleryEl = document.getElementById(`gallery-${craftsmanId}`);
  if (!galleryEl) return;
  const isOpen = galleryEl.style.display !== "none";
  if (isOpen) {
    galleryEl.style.display = "none";
    btn.textContent = t("view_gallery");
    return;
  }
  btn.textContent = t("loading");
  btn.disabled = true;
  const res = await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media`);
  const media = res.ok ? await res.json() : [];
  galleryEl.innerHTML = media.length
    ? `<div class="gallery-grid">${media.map(renderMediaItem).join("")}</div>`
    : `<p class="gallery-empty">${t("gallery_empty")}</p>`;
  galleryEl.style.display = "block";
  btn.textContent = t("hide_gallery");
  btn.disabled = false;
}
window.toggleGallery = toggleGallery;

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
  const craftsmen = await res.json();

  list.innerHTML =
    craftsmen.map((c) => `
      <div class="card">
        <div class="craftsman">
          <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=random" alt="">
          <div class="craftsman-info">
            <h4>${c.name} ${c.verified ? `<span class="verified">${t("verified")}</span>` : ""}</h4>
            <p>${c.job} - ${c.city}</p>
            ${c.verified ? `<span class="badge">${t("trusted")}</span>` : ""}
            <div class="craftsman-actions">
              <button class="btn-call btn-inline" onclick="window.location.href='tel:${c.phone}'">${t("call")}</button>
              <button class="btn-whatsapp btn-inline" onclick="window.open('https://wa.me/212${c.phone.substring(1)}','_blank')">${t("whatsapp")}</button>
              <button class="btn-gallery btn-inline" id="gallery-btn-${c.id}" onclick="toggleGallery(${c.id}, this)">${t("view_gallery")}</button>
            </div>
          </div>
        </div>
        <div id="gallery-${c.id}" class="gallery-section" style="display:none"></div>
      </div>
    `).join("") || `<p style="text-align:center;padding:20px">${t("no_craftsmen")}</p>`;
}
window.searchCraftsmen = displayCraftsmen;

// ── Register ──────────────────────────────────────────────────

async function registerCraftsman() {
  const name = document.getElementById("regName").value;
  const job = document.getElementById("regJob").value;
  const city = document.getElementById("regCity").value;
  const phone = document.getElementById("regPhone").value;

  if (!name || !job || !city || !phone) { alert(t("fill_all")); return; }

  const btn = document.getElementById("registerBtn");
  btn.disabled = true;

  const res = await fetch(`${API_BASE}/craftsmen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, job, city, phone }),
  });

  btn.disabled = false;
  if (!res.ok) { alert(t("error")); return; }

  const craftsman = await res.json();
  currentUserId = craftsman.id;

  document.getElementById("mediaSection").style.display = "block";
  document.getElementById("verifySection").style.display = "block";
  document.getElementById("mediaCraftsmanId").value = craftsman.id;
  alert(t("registered"));
}
window.registerCraftsman = registerCraftsman;

// ── Photo upload ──────────────────────────────────────────────

async function uploadWorkPhoto() {
  const craftsmanId = document.getElementById("mediaCraftsmanId").value;
  const fileInput = document.getElementById("workPhotoInput");
  const caption = document.getElementById("workPhotoCaption").value;
  const file = fileInput.files[0];
  const btn = document.getElementById("uploadPhotoBtn");

  if (!file) return;
  if (!craftsmanId) { alert(t("fill_all")); return; }

  btn.disabled = true;
  btn.textContent = t("uploading");

  // Step 1: get presigned URL
  const urlRes = await fetch(`${API_BASE}/storage/uploads/request-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
  });
  if (!urlRes.ok) { btn.disabled = false; btn.textContent = t("upload_photo_btn"); alert(t("error")); return; }
  const { uploadURL, objectPath } = await urlRes.json();

  // Step 2: upload directly to GCS
  const putRes = await fetch(uploadURL, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });
  if (!putRes.ok) { btn.disabled = false; btn.textContent = t("upload_photo_btn"); alert(t("error")); return; }

  // Step 3: save to DB
  await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media/photo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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

// ── Video link ────────────────────────────────────────────────

async function addVideoLink() {
  const craftsmanId = document.getElementById("mediaCraftsmanId").value;
  const videoUrl = document.getElementById("videoUrlInput").value.trim();
  const caption = document.getElementById("videoCaptionInput").value;

  if (!videoUrl) return;
  if (!isVideoUrl(videoUrl) && !videoUrl.startsWith("http")) {
    alert(t("invalid_video")); return;
  }

  await fetch(`${API_BASE}/craftsmen/${craftsmanId}/media/video`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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

// ── Verification ──────────────────────────────────────────────

async function submitVerification() {
  if (!currentUserId) return;
  const idCard = document.getElementById("idCard").files[0];
  const selfie = document.getElementById("selfie").files[0];
  if (!idCard || !selfie) { alert(t("upload_both")); return; }

  await fetch(`${API_BASE}/craftsmen/${currentUserId}/verify-request`, { method: "POST" });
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
  alert(t("verify_success"));
  showPending();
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

changeLang(currentLang);
