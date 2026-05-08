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

async function displayCraftsmen() {
  const list = document.getElementById("craftsmenList");
  const search = document.getElementById("searchInput").value;
  const city = document.getElementById("cityFilter").value;

  list.innerHTML = `<p class="loading">${t("loading")}</p>`;

  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (city) params.set("city", city);

  const res = await fetch(`${API_BASE}/craftsmen?${params}`);
  if (!res.ok) {
    list.innerHTML = `<p class="error-msg">${t("error")}</p>`;
    return;
  }
  const craftsmen = await res.json();

  list.innerHTML =
    craftsmen
      .map(
        (c) => `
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
          </div>
        </div>
      </div>
    </div>
  `
      )
      .join("") || `<p style="text-align:center;padding:20px">${t("no_craftsmen")}</p>`;
}

window.searchCraftsmen = displayCraftsmen;

async function registerCraftsman() {
  const name = document.getElementById("regName").value;
  const job = document.getElementById("regJob").value;
  const city = document.getElementById("regCity").value;
  const phone = document.getElementById("regPhone").value;

  if (!name || !job || !city || !phone) {
    alert(t("fill_all"));
    return;
  }

  const btn = document.querySelector("#registerPage button");
  btn.disabled = true;

  const res = await fetch(`${API_BASE}/craftsmen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, job, city, phone }),
  });

  btn.disabled = false;

  if (!res.ok) {
    alert(t("error"));
    return;
  }

  const craftsman = await res.json();
  currentUserId = craftsman.id;
  document.getElementById("verifySection").style.display = "block";
  alert(t("registered"));
}

window.registerCraftsman = registerCraftsman;

async function submitVerification() {
  if (!currentUserId) return;
  const idCard = document.getElementById("idCard").files[0];
  const selfie = document.getElementById("selfie").files[0];
  if (!idCard || !selfie) {
    alert(t("upload_both"));
    return;
  }

  await fetch(`${API_BASE}/craftsmen/${currentUserId}/verify-request`, {
    method: "POST",
  });

  alert(t("sent_review"));
  document.getElementById("verifySection").style.display = "none";
  showPage("searchPage", document.querySelector(".tab"));
}

window.submitVerification = submitVerification;

async function showPending() {
  const list = document.getElementById("pendingList");
  list.innerHTML = `<p class="loading">${t("loading")}</p>`;

  const res = await fetch(`${API_BASE}/craftsmen/pending`);
  if (!res.ok) {
    list.innerHTML = `<p class="error-msg">${t("error")}</p>`;
    return;
  }
  const pending = await res.json();

  list.innerHTML =
    pending
      .map(
        (c) => `
    <div class="card">
      <h4>${c.name} - ${c.job}</h4>
      <p>${c.city} - ${c.phone}</p>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn-inline" onclick="approveCraftsman(${c.id})">${t("verify_btn")}</button>
        <button class="btn-inline" style="background:#dc2626" onclick="rejectCraftsman(${c.id})">${t("reject_btn")}</button>
      </div>
    </div>
  `
      )
      .join("") || `<p>${t("no_requests")}</p>`;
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

changeLang(currentLang);
