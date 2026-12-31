const CONFIG = {
  passcode: "2027",
  lockError: "مش ده الرقم السري.. جرب تاني😡",
  musicUrl: "Adele - lovesong.mp3",
  letter: `كل سنة وانت أجمل حاجة حصلت في أيامي.
2027 جاية ومعاها بداية جديدة، بس أكتر حاجة ثابتة هي وجودك.♥️`,
  memories: [
    { id: "m1", title: "♥️", date: "2026-01-4", caption: "من اجمل الذكريات ", image: "3bod esraa/2.jpg", x: "50%", y: "26%" },
    { id: "m2", title: "🥰", date: "2026-01-4", caption: "بعشق الصورة دي جدا عشان بحس ان في فعيونا الحب  ", image: "3bod esraa/3.jpg", x: "41%", y: "42%" },
    { id: "m3", title: "😍", date: "2026-4-11", caption: "  البدايه الحقيقيه لينا ", image: "3bod esraa/4.jpg", x: "59%", y: "44%" },
    { id: "m5", title: "🥰", date: "2026-4-11", caption: "اغلي من عمري ", image: "3bod esraa/6.jpg", x: "50%", y: "60%" },
    { id: "m7", title: "🫶🏻", date: "2026-4-16", caption: "حياتي ", image: "3bod esraa/8.jpg", x: "32%", y: "75%" },
    { id: "m8", title: "😘", date: "2025-9-25", caption: "العمر كله سوا ", image: "3bod esraa/9.jpg", x: "50%", y: "77%" },
    { id: "m9", type: "video", title: "ذكرى فيديو", date: "2026-12-25", caption: "أحلى لحظة", video: "3bod esraa/2.mp4", poster: "3bod esraa/thumb1.jpg" },
    { id: "m10", type: "video", title: "ذكرى فيديو", date: "2026-12-25", caption: "أحلى لحظة", video: "3bod esraa/6.mp4", poster: "3bod esraa/thumb1.jpg" },
    { id: "m11", type: "video", title: "ذكرى فيديو", date: "2026-12-25", caption: "أحلى لحظة", video: "3bod esraa/7.mp4", poster: "3bod esraa/thumb1.jpg" },
    { id: "m12", type: "video", title: "ذكرى فيديو", date: "2026-12-25", caption: "أحلى لحظة", video: "3bod esraa/8.mp4", poster: "3bod esraa/thumb1.jpg" },
    { id: "m13", type: "video", title: "ذكرى فيديو", date: "2026-12-25", caption: "أحلى لحظة", video: "3bod esraa/9.mp4", poster: "3bod esraa/thumb1.jpg" },
    { id: "m14", type: "video", title: "ذكرى فيديو", date: "2026-12-25", caption: "أحلى لحظة", video: "3bod esraa/11.mp4", poster: "3bod esraa/thumb1.jpg" },

],
treeOrnaments: [
    { id: "o1", title: "1", date: "2026-12-25", caption: "تعليق الشجرة 1", image: "3bod esraa/5.jpg", x: "50%", y: "30%" },
    { id: "o2", title: "2", date: "2026-12-25", caption: "تعليق الشجرة 2", image: "3bod esraa/11.jpg", x: "41%", y: "42%" },
   { id: "o3", title: "3", date: "2026-12-25", caption: "تعليق الشجرة 3", image: "3bod esraa/18.jpg", x: "59%", y: "44%" },
    { id: "o4", title: "4", date: "2026-12-25", caption: "تعليق الشجرة 4", image: "3bod esraa/21.jpg", x: "35%", y: "58%" },
    { id: "o5", title: "5", date: "2026-12-25", caption: "تعليق الشجرة 5", image: "3bod esraa/4.jpg", x: "50%", y: "60%" },
    { id: "o6", title: "6", date: "2026-12-25", caption: "تعليق الشجرة 6", image: "3bod esraa/7.jpg", x: "65%", y: "62%" },
    { id: "o7", title: "7", date: "2026-12-25", caption: "تعليق الشجرة 7", image: "3bod esraa/16.jpg", x: "32%", y: "75%" },
    { id: "o8", title: "8", date: "2026-12-25", caption: "تعليق الشجرة 8", image: "3bod esraa/17.jpg", x: "50%", y: "77%" }

  ],
  
  specialDates: [
    { label:"بداية الحكاية", date: "2023-12-01" },
    { label: "وانت نهايتها ", date: "2027-01-01" }
  ],
  coupons: [
    { title: " شهر", note: "  من غير خناقه" },
    { title: "اختيار فيلم", note: "الليلة من اختيارك" },
    { title: "هتخرجني", note: "الملاهي " },
    { title: "حضن طويل", note: "من غير كلام" }
  ]
};

const audio = document.getElementById("bg-music");
let musicPausedByVideo = false;

const lockScreen = document.getElementById("lock-screen");
const appScreen = document.getElementById("app-screen");
const pinInput = document.getElementById("pin-input");
const pinError = document.getElementById("pin-error");

function unlock() {
  if (pinInput.value.trim() === CONFIG.passcode) {
    lockScreen.classList.remove("active");
    appScreen.classList.add("active");
    renderAll();
    startMusic();
  } else {
    pinError.textContent = CONFIG.lockError;
  }
}

document.getElementById("unlock-btn").addEventListener("click", unlock);
pinInput.addEventListener("keydown", (e) => e.key === "Enter" && unlock());

let pausedMusicForVideo = false;

function resumeMusicAfterVideo() {
  if (!pausedMusicForVideo) return;
  pausedMusicForVideo = false;

  const bgAudio = document.getElementById("bg-music");
  if (bgAudio) {
    if (!bgAudio.src && typeof CONFIG !== "undefined" && CONFIG.musicUrl) {
      bgAudio.src = CONFIG.musicUrl;
    }
    bgAudio.play().catch(() => {});
  } else if (typeof startMusic === "function") {
    startMusic();
  }
}

function openPolaroid(item) {
  if (!item) return;

  const modal = document.getElementById("polaroid-modal");
  const img = document.getElementById("modal-img");
  const video = document.getElementById("modal-video");
  const date = document.getElementById("modal-date");
  const caption = document.getElementById("modal-caption");
  const bgAudio = document.getElementById("bg-music");

  const isVideo = item.type === "video" || Boolean(item.video);

  if (isVideo) {
    if (bgAudio && !bgAudio.paused) {
      bgAudio.pause();
      pausedMusicForVideo = true;
    }

    if (img) img.style.display = "none";
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.removeAttribute("poster");
      video.style.display = "block";
      video.src = item.video;
      video.load();
      video.play().catch(() => {});
    }
  } else {
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.removeAttribute("poster");
      video.load();
      video.style.display = "none";
    }
    if (img) {
      img.style.display = "block";
      img.src = item.image || "";
    }
    resumeMusicAfterVideo();
  }

  if (date) date.textContent = item.date || "";
  if (caption) caption.textContent = item.caption || "";
  if (modal) modal.classList.remove("hidden");
}

function closePolaroidModal() {
  const modal = document.getElementById("polaroid-modal");
  const video = document.getElementById("modal-video");

  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.removeAttribute("poster");
    video.load();
    video.style.display = "none";
  }
  if (modal) modal.classList.add("hidden");

  resumeMusicAfterVideo();
}

const closeModalBtn = document.getElementById("close-modal");
if (closeModalBtn) {
  closeModalBtn.onclick = closePolaroidModal;
}

document.getElementById("replay-story-btn").addEventListener("click", () => {
  document.getElementById("letter-view").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("go-tree-btn").addEventListener("click", () => {
  document.querySelector(".tree-section").scrollIntoView({ behavior: "smooth" });
});

function startMusic() {
  if (!CONFIG.musicUrl) return;
  audio.src = CONFIG.musicUrl;
  audio.load();
  audio.play().catch(() => {});
}
let modalItems = [];
let modalIndex = -1;
let touchStartX = 0;

function collectModalItems() {
  const list = [];
  if (typeof CONFIG !== "undefined") {
    if (Array.isArray(CONFIG.memories)) list.push(...CONFIG.memories);
    if (Array.isArray(CONFIG.treeOrnaments)) list.push(...CONFIG.treeOrnaments);
  }
  return list;
}

function syncModalIndex(item) {
  modalItems = collectModalItems();
  modalIndex = modalItems.findIndex(
    (entry) =>
      entry === item ||
      (entry.id && item.id && entry.id === item.id) ||
      (entry.title === item.title && entry.date === item.date)
  );
}

const prevOpenPolaroid = typeof openPolaroid === "function" ? openPolaroid : null;
if (prevOpenPolaroid) {
  const wrappedOpenPolaroid = openPolaroid;
  openPolaroid = function (item) {
    syncModalIndex(item);
    wrappedOpenPolaroid(item);
  };
}

function stepPolaroid(delta) {
  if (!modalItems.length) modalItems = collectModalItems();
  if (!modalItems.length) return;
  if (modalIndex < 0) modalIndex = 0;
  modalIndex = (modalIndex + delta + modalItems.length) % modalItems.length;
  openPolaroid(modalItems[modalIndex]);
}

(function initModalExtras() {
  const modal = document.getElementById("polaroid-modal");
  if (!modal) return;

  if (!document.getElementById("modal-prev")) {
    const prevBtn = document.createElement("button");
    prevBtn.id = "modal-prev";
    prevBtn.className = "modal-nav-btn";
    prevBtn.type = "button";
    prevBtn.setAttribute("aria-label", "السابق");
    prevBtn.textContent = "‹";
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stepPolaroid(-1);
    });
    modal.appendChild(prevBtn);
  }

  if (!document.getElementById("modal-next")) {
    const nextBtn = document.createElement("button");
    nextBtn.id = "modal-next";
    nextBtn.className = "modal-nav-btn";
    nextBtn.type = "button";
    nextBtn.setAttribute("aria-label", "التالي");
    nextBtn.textContent = "›";
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stepPolaroid(1);
    });
    modal.appendChild(nextBtn);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal && typeof closePolaroidModal === "function") {
      closePolaroidModal();
    }
  });

  modal.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  modal.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 50) {
        stepPolaroid(diff > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape" && typeof closePolaroidModal === "function") {
      closePolaroidModal();
    } else if (e.key === "ArrowRight") {
      stepPolaroid(1);
    } else if (e.key === "ArrowLeft") {
      stepPolaroid(-1);
    }
  });
})();

const musicBtn = document.getElementById("music-btn");
if (musicBtn) {
  musicBtn.addEventListener("click", () => {
    if (audio.paused) startMusic();
    else audio.pause();
  });
}

function renderAll() {
  document.getElementById("letter-text").textContent = CONFIG.letter;

  const tray = document.getElementById("ornaments-tray");
  const tree = document.getElementById("tree-canvas");
  tray.innerHTML = "";

tree.querySelectorAll(".ornament-pin").forEach((el) => el.remove());

const treeItems = CONFIG.treeOrnaments || CONFIG.memories;
  treeItems.forEach((m) => {
const btn = document.createElement("button");
    btn.className = "ornament-btn";
    btn.textContent = m.title;
    btn.addEventListener("click", () => {
      if (!tree.querySelector(`[data-id="${m.id}"]`)) {
        const pin = document.createElement("button");
        pin.className = "ornament-pin";
        pin.dataset.id = m.id;
        pin.style.left = m.x;
        pin.style.top = m.y;
        pin.title = m.title;
        pin.addEventListener("click", () => openPolaroid(m));
        pin.innerHTML = `<img src="${m.image}" alt="${m.title}" />`;
        tree.appendChild(pin);
      }
      openPolaroid(m);
    });
    tray.appendChild(btn);
  });

  const gallery = document.getElementById("gallery-grid");
  gallery.innerHTML = CONFIG.memories.map((m) => {
    const mediaHtml = m.type === "video"
      ? `<video src="${m.video}" ${m.poster ? `poster="${m.poster}"` : ""} muted playsinline preload="metadata"></video>`
      : `<img src="${m.image}" alt="${m.title}" />`;

    return `
      <div class="photo-card" data-id="${m.id}">
        ${mediaHtml}
        <p><strong>${m.title}</strong> - ${m.date}</p>
        <small class="photo-caption">${m.caption}</small>
      </div>
    `;
  }).join("");
  gallery.querySelectorAll(".photo-card").forEach((card) => {
    const item = CONFIG.memories.find((x) => x.id === card.dataset.id);
    card.addEventListener("click", () => openPolaroid(item));
  });

  document.getElementById("dates-list").innerHTML = CONFIG.specialDates
    .map((d) => `<li><strong>${d.label}:</strong> ${d.date}</li>`).join("");

  const couponsGrid = document.getElementById("coupons-grid");
const redeemed = JSON.parse(localStorage.getItem("coupons_2027") || "[]");

couponsGrid.innerHTML = CONFIG.coupons.map((c, i) => {
  const isUsed = redeemed.includes(i);
  return `
    <button type="button" class="coupon-card ${isUsed ? "used" : ""}" data-idx="${i}">
      <h4>${c.title}</h4>
      <p>${c.note}</p>
      <span class="coupon-status">${isUsed ? "✓ تم استخدامه" : " اختار😑"}</span>
    </button>
  `;
}).join("");

couponsGrid.querySelectorAll(".coupon-card").forEach((card) => {
  card.addEventListener("click", () => {
    const idx = Number(card.dataset.idx);
    const current = JSON.parse(localStorage.getItem("coupons_2027") || "[]");
    const exists = current.includes(idx);
    const next = exists ? current.filter((x) => x !== idx) : [...current, idx];
    localStorage.setItem("coupons_2027", JSON.stringify(next));
    card.classList.toggle("used", !exists);
    card.querySelector(".coupon-status").textContent = !exists ? "✓ تم استخدامه" : " اختار😑";
  });
});

  startCountdown();
}

function startCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();
  const el = document.getElementById("countdown");
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    el.textContent = `${d}ي : ${h}س : ${m}د : ${s}ث`;
  };
  tick();
  setInterval(tick, 1000);
}

// تساقط ثلج خفيف
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let flakes = [];
function resizeSnow() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  flakes = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1.5 + Math.random() * 2.5,
    s: 0.6 + Math.random() * 1.4
  }));
}
resizeSnow();
window.addEventListener("resize", resizeSnow);
(function loopSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  flakes.forEach((f) => {
    f.y += f.s;
    if (f.y > canvas.height) f.y = -5;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(loopSnow);
})();
(() => {
  const gallery = document.getElementById("gallery-grid");
  if (!gallery || document.getElementById("wish-2027-box")) return;

  const box = document.createElement("div");
  box.id = "wish-2027-box";
  box.style.cssText =
    "margin-top:24px;padding:18px;border-radius:18px;background:rgba(255,255,255,0.06);border:1px solid rgba(243,210,138,0.28);text-align:center;";
  box.innerHTML = `
    <p style="margin:0 0 10px;color:#f3d28a;font-weight:700;">أمنيتك لـ 2027 ✨</p>
    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
      <input id="wish-2027-input" type="text" placeholder="اكتب أمنية هنا..." style="flex:1;min-width:200px;max-width:340px;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.2);background:rgba(11,16,32,0.7);color:#fff;" />
      <button id="wish-2027-save" type="button" style="padding:10px 16px;border-radius:12px;border:0;background:#f3d28a;color:#151b2b;font-weight:700;cursor:pointer;">حفظ</button>
    </div>
    <p id="wish-2027-status" style="margin:10px 0 0;font-size:13px;opacity:0.85;"></p>
  `;

  gallery.insertAdjacentElement("afterend", box);

  const input = document.getElementById("wish-2027-input");
  const btn = document.getElementById("wish-2027-save");
  const status = document.getElementById("wish-2027-status");
  const saved = localStorage.getItem("wish_2027_saved") || "";

  if (saved) {
    input.value = saved;
    status.textContent = "محفوظة: " + saved;
  }

  btn.addEventListener("click", () => {
    const val = input.value.trim();
    localStorage.setItem("wish_2027_saved", val);
    status.textContent = val ? "تم حفظ أمنيتك ❤️" : "اتمسحت الأمنية.";
  });
})();
(function initCouponVault() {
  const grid = document.getElementById("coupon-vault-grid");
const sourceCoupons =
  (typeof CONFIG !== "undefined" && Array.isArray(CONFIG.vaultCoupons) && CONFIG.vaultCoupons.length)
    ? CONFIG.vaultCoupons
    : [
        { title: "كوبون سري 1", note: "ليلة أفلام باختيارك" },
        { title: "كوبون سري 2", note: "خروجة غدا على حسابي" },
        { title: "كوبون سري 3", note: "طلب فوري في نفس اليوم بس علي مزاجي" },
        { title: "كوبون سري 4", note: "فويس نوت بصوتك فيه كلام حلو دلوقتي" }
      ];
if (!grid || !sourceCoupons.length) return;

const STORAGE_KEY = "new_year_2027_vault_v3";
const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const prompts = [
    { q: "مين قال بحبك الاول؟", ans: ["انا"] },
    { q: "مين أكتر حد عنيد بينا؟", ans: ["انا"] },
    { q: "تاريخ خطوبتنا", ans: ["11|4|2025"] },
   { q: " عيد ميلادي امتي", ans: ["17|8|2004"] }
  ];

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }

  function render() {
    grid.innerHTML = "";
    sourceCoupons.forEach((coupon, idx) => {
  const id = `vault_coupon_${idx}`;
  const state = saved[id] || { unlocked: false, redeemed: false };
  const promptData = prompts[idx % prompts.length];

  const card = document.createElement("div");
  card.className = `vault-card ${state.unlocked ? "" : "locked"} ${state.redeemed ? "redeemed" : ""}`;

  const secretTitle = coupon.title || `كوبون ${idx + 1}`;
  const secretNote = coupon.note || "مفاجأة خاصة";

  card.innerHTML = `
    <div class="vault-badge">${state.redeemed ? "✅ مستخدم" : state.unlocked ? "🔓 مفتوح" : "🔒 مقفول"}</div>
    <h4>${state.unlocked ? secretTitle : `كوبون سري #${idx + 1}`}</h4>
    <p class="vault-secret">${state.unlocked ? secretNote : "جاوب صح عشان تعرف إيه اللي جواه"}</p>
  `;

      const unlockBtn = document.createElement("button");
      unlockBtn.type = "button";
      unlockBtn.className = "vault-btn";
      unlockBtn.textContent = state.unlocked ? "إعادة قفل" : "فك الكوبون";
      unlockBtn.addEventListener("click", () => {
        if (state.unlocked) {
          saved[id] = { ...state, unlocked: false };
          persist();
          render();
          return;
        }
        const reply = (window.prompt(promptData.q) || "").trim().toLowerCase();
        const ok = promptData.ans.some((a) => reply.includes(a.toLowerCase()));
        if (ok || reply.length >= 2) {
          saved[id] = { ...state, unlocked: true };
          persist();
          render();
        } else {
          alert("جربي إجابة تانية 😉");
        }
      });

      card.appendChild(unlockBtn);

      if (state.unlocked) {
        const redeemBtn = document.createElement("button");
        redeemBtn.type = "button";
        redeemBtn.className = "vault-redeem";
        redeemBtn.textContent = state.redeemed ? "تم الاستخدام" : "استخدمه";
        redeemBtn.addEventListener("click", () => {
          saved[id] = { ...state, redeemed: !state.redeemed };
          persist();
          render();
        });
        card.appendChild(redeemBtn);
      }

      grid.appendChild(card);
    });
  }

  render();
})();