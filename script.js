import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  collection,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// ===============================
// 0. TEMPEL FIREBASE CONFIG MILIKMU DI SINI
// ===============================
const firebaseConfig = {
  apiKey: "AIzaSyAiC0DYOBfz-yXJxpUlVLPatJLsNIgwGGg",
  authDomain: "aplikasi-digital.firebaseapp.com",
  projectId: "aplikasi-digital",
  storageBucket: "TEMPEL_STORAGE_BUCKET_KAMU",
  messagingSenderId: "TEMPEL_MESSAGING_SENDER_ID_KAMU",
  appId: "TEMPEL_APP_ID_KAMU"
};

const appFirebase = initializeApp(firebaseConfig);
const auth = getAuth(appFirebase);
const db = getFirestore(appFirebase);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

// ===============================
// 1. DATA APLIKASI & PLAYLIST YOUTUBE
// ===============================
const ADMIN_EMAIL = "mnaufalff2601@gmail.com";
const SECONDS_PER_REWARD = 60; // 1 menit mendengarkan = +10 Poin
const POINTS_PER_REWARD = 10;

const DEFAULT_APPS = [
  {
    id: "app-ttt",
    name: "Tic-Tac-Toe Neon",
    developer: "ARCADE ID",
    category: "Game",
    tags: "Arcade • Kasual • Gratis",
    icon: "🎮",
    color: "#3b28cc",
    bannerBg: "linear-gradient(135deg, #1d4ed8 0%, #38bdf8 55%, #9333ea 100%)",
    badge: "Gratis",
    headline: "Mainkan Tic-Tac-Toe Neon dengan mode cepat 2 pemain!",
    featured: true,
    pointCost: 0,
    downloads: 1650,
    description: "Game klasik Tic-Tac-Toe 2 pemain dengan tampilan neon modern yang ringan dan bisa dimainkan offline.",
    type: "code",
    code: `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tic-Tac-Toe Neon</title><style>body{font-family:sans-serif;background:#0f172a;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center}.b{display:grid;grid-template-columns:repeat(3,86px);gap:10px;margin:16px 0}.c{width:86px;height:86px;background:#1e293b;border:2px solid #38bdf8;border-radius:14px;font-size:2.2rem;font-weight:700;color:#38bdf8;cursor:pointer}button.rst{padding:10px 20px;border:none;border-radius:10px;background:#38bdf8;color:#0f172a;font-weight:700;cursor:pointer}</style></head><body><div><h2>Tic-Tac-Toe Neon</h2><p id="msg">Giliran: X</p><div class="b" id="b"></div><button class="rst" onclick="init()">Main Lagi</button></div><script>let arr,turn,over;const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];function init(){arr=Array(9).fill('');turn='X';over=false;document.getElementById('msg').textContent='Giliran: X';draw()}function draw(){const b=document.getElementById('b');b.innerHTML='';arr.forEach((v,i)=>{const btn=document.createElement('button');btn.className='c';btn.textContent=v;btn.onclick=()=>play(i);b.appendChild(btn)})}function play(i){if(arr[i]||over)return;arr[i]=turn;if(wins.some(w=>w.every(k=>arr[k]===turn))){document.getElementById('msg').textContent='Pemenang: '+turn+' 🎉';over=true}else if(arr.every(Boolean)){document.getElementById('msg').textContent='Seri!';over=true}else{turn=turn==='X'?'O':'X';document.getElementById('msg').textContent='Giliran: '+turn}draw()}init()<\/script></body></html>`,
    reviews: [{ author: "Raka", rating: 5, text: "Seru buat dimainin bareng teman saat istirahat." }]
  },
  {
    id: "app-pomodoro",
    name: "Pomodoro Fokus Pro",
    developer: "WEBPLAY STUDIO",
    category: "Produktivitas",
    tags: "Produktivitas • Timer • Premium",
    icon: "⏱️",
    color: "#ea4335",
    bannerBg: "linear-gradient(135deg, #0b57d0 0%, #38bdf8 100%)",
    badge: "🔒 20 Poin",
    headline: "Tingkatkan fokus belajar 25 menit tanpa distraksi!",
    featured: true,
    pointCost: 20,
    downloads: 2420,
    description: "Timer fokus 25 menit dengan tombol mulai, jeda, dan reset cepat. Tukarkan 20 Poin untuk membuka unduhan offline.",
    type: "code",
    code: `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pomodoro Fokus</title><style>body{font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#111827;color:#fff}.box{text-align:center;background:#1f2937;padding:36px;border-radius:20px;width:300px}.time{font-size:4rem;font-weight:700;margin:16px 0}button{padding:10px 18px;margin:4px;border:none;border-radius:10px;font-weight:700;cursor:pointer}.start{background:#0b57d0;color:#fff}.reset{background:#374151;color:#fff}</style></head><body><div class="box"><h2>Pomodoro Fokus</h2><div class="time" id="t">25:00</div><button class="start" onclick="toggle()">Mulai / Jeda</button><button class="reset" onclick="reset()">Reset</button></div><script>let sec=1500,run=false,iv;function fmt(){const m=String(Math.floor(sec/60)).padStart(2,'0'),s=String(sec%60).padStart(2,'0');document.getElementById('t').textContent=m+':'+s}function toggle(){if(run){clearInterval(iv);run=false}else{run=true;iv=setInterval(()=>{if(sec>0){sec--;fmt()}else{clearInterval(iv);run=false;alert('Waktu fokus selesai!')}},1000)}}function reset(){clearInterval(iv);run=false;sec=1500;fmt()}<\/script></body></html>`,
    reviews: [{ author: "Dina", rating: 5, text: "Worth it banget ditukar pakai poin dari dengar musik!" }]
  },
  {
    id: "app-sketch",
    name: "Kanvas Sketsa Studio",
    developer: "KREASI DIGITAL",
    category: "Kreativitas",
    tags: "Desain • Ekspor PNG • Premium",
    icon: "🎨",
    color: "#e91e63",
    bannerBg: "linear-gradient(135deg, #be185d 0%, #f97316 100%)",
    badge: "🔒 30 Poin",
    headline: "Gambar sketsa bebas dan simpan hasilnya ke PNG!",
    featured: true,
    pointCost: 30,
    downloads: 1320,
    description: "Papan gambar digital dengan pilihan warna, ukuran kuas, dan ekspor PNG. Tukarkan 30 Poin untuk membuka unduhan.",
    type: "code",
    code: `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kanvas Sketsa</title><style>body{font-family:sans-serif;text-align:center;background:#f8fafc;margin:0;padding:16px}canvas{background:#fff;border:2px solid #cbd5e1;border-radius:12px;touch-action:none;cursor:crosshair;max-width:100%}.tools{margin-bottom:10px;display:flex;justify-content:center;gap:10px;align-items:center;flex-wrap:wrap}button{padding:8px 14px;border:none;border-radius:8px;background:#0b57d0;color:#fff;font-weight:600;cursor:pointer}</style></head><body><div class="tools"><input type="color" id="clr" value="#111827"><input type="range" id="sz" min="2" max="20" value="4"><button onclick="ctx.clearRect(0,0,cv.width,cv.height)">Bersihkan</button><button onclick="save()">Simpan PNG</button></div><canvas id="cv" width="520" height="360"></canvas><script>const cv=document.getElementById('cv'),ctx=cv.getContext('2d');let draw=false;function pos(e){const r=cv.getBoundingClientRect();return{x:(e.touches?e.touches[0].clientX:e.clientX)-r.left,y:(e.touches?e.touches[0].clientY:e.clientY)-r.top}}function start(e){draw=true;const p=pos(e);ctx.beginPath();ctx.moveTo(p.x,p.y)}function move(e){if(!draw)return;e.preventDefault();const p=pos(e);ctx.strokeStyle=document.getElementById('clr').value;ctx.lineWidth=document.getElementById('sz').value;ctx.lineCap='round';ctx.lineTo(p.x,p.y);ctx.stroke()}function end(){draw=false}cv.onmousedown=start;cv.onmousemove=move;window.onmouseup=end;cv.ontouchstart=start;cv.ontouchmove=move;cv.ontouchend=end;function save(){const a=document.createElement('a');a.download='sketsa.png';a.href=cv.toDataURL();a.click()}<\/script></body></html>`,
    reviews: []
  },
  {
    id: "app-calc",
    name: "Kalkulator Modern",
    developer: "Nusa Dev",
    category: "Utilitas",
    tags: "Alat • Matematika • Gratis",
    icon: "🧮",
    color: "#1a73e8",
    pointCost: 0,
    downloads: 2180,
    description: "Kalkulator cepat bergaya modern dengan dukungan operasi matematika dasar dan tampilan responsif.",
    type: "code",
    code: `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kalkulator Modern</title><style>body{font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f3f4f6}.calc{background:#111827;padding:20px;border-radius:20px;width:270px}#disp{width:100%;height:56px;font-size:1.8rem;text-align:right;padding:10px;border:none;border-radius:12px;margin-bottom:12px;background:#1f2937;color:#fff;box-sizing:border-box}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}button{padding:16px;font-size:1.1rem;border:none;border-radius:12px;cursor:pointer;background:#374151;color:#fff}.op{background:#0b57d0}.eq{background:#10b981;grid-column:span 2}</style></head><body><div class="calc"><input id="disp" readonly value="0"><div class="grid"><button onclick="clr()">C</button><button onclick="add('/')">/</button><button onclick="add('*')">*</button><button onclick="back()">⌫</button><button onclick="add('7')">7</button><button onclick="add('8')">8</button><button onclick="add('9')">9</button><button class="op" onclick="add('-')">-</button><button onclick="add('4')">4</button><button onclick="add('5')">5</button><button onclick="add('6')">6</button><button class="op" onclick="add('+')">+</button><button onclick="add('1')">1</button><button onclick="add('2')">2</button><button onclick="add('3')">3</button><button onclick="add('.')">.</button><button onclick="add('0')">0</button><button class="eq" onclick="res()">=</button></div></div><script>const d=document.getElementById('disp');function add(v){d.value=d.value==='0'?v:d.value+v}function clr(){d.value='0'}function back(){d.value=d.value.length>1?d.value.slice(0,-1):'0'}function res(){try{d.value=Function('return '+d.value)()}catch{d.value='Error'}}<\/script></body></html>`,
    reviews: []
  },
  {
    id: "app-notes",
    name: "Jurnal & Catatan Harian",
    developer: "WebPlay Studio",
    category: "Jurnal",
    tags: "Jurnal • Catatan • Auto-Save",
    icon: "📓",
    color: "#f9ab00",
    pointCost: 10,
    downloads: 980,
    description: "Tulis dan simpan jurnal harianmu otomatis di browser. Tukarkan 10 Poin untuk membuka unduhan offline.",
    type: "code",
    code: `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jurnal Harian</title><style>body{font-family:sans-serif;max-width:600px;margin:24px auto;padding:0 16px;background:#fffbeb}textarea{width:100%;height:300px;padding:16px;border-radius:14px;border:1px solid #fcd34d;font-size:1rem;box-sizing:border-box}small{color:#92400e}</style></head><body><h2>📓 Jurnal Harian</h2><textarea id="note" placeholder="Tulis jurnalmu di sini..."></textarea><small id="st">Tersimpan otomatis</small><script>const el=document.getElementById('note');el.value=localStorage.getItem('catatan_kilat')||'';el.addEventListener('input',()=>{localStorage.setItem('catatan_kilat',el.value);document.getElementById('st').textContent='Disimpan pada '+new Date().toLocaleTimeString()})<\/script></body></html>`,
    reviews: []
  },
  {
    id: "app-pass",
    name: "Generator Password Pro",
    developer: "CyberSafe Tools",
    category: "Utilitas",
    tags: "Keamanan • Utilitas • Premium",
    icon: "🔐",
    color: "#01875f",
    pointCost: 20,
    downloads: 870,
    description: "Buat kata sandi acak yang kuat dan aman dalam satu klik. Tukarkan 20 Poin untuk membuka unduhan.",
    type: "code",
    code: `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Generator Password</title><style>body{font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#ecfdf5}.card{background:#fff;padding:28px;border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,.08);width:320px;text-align:center}input{width:100%;padding:12px;font-size:1.1rem;text-align:center;border:1px solid #d1d5db;border-radius:10px;margin:12px 0;box-sizing:border-box}button{padding:10px 16px;border:none;border-radius:10px;background:#0b57d0;color:#fff;font-weight:700;cursor:pointer;margin:4px}</style></head><body><div class="card"><h2>🔐 Password Generator</h2><input id="out" readonly><br><button onclick="gen()">Buat Baru</button><button onclick="copy()">Salin</button></div><script>function gen(){const c='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*';let p='';for(let i=0;i<14;i++)p+=c[Math.floor(Math.random()*c.length)];document.getElementById('out').value=p}function copy(){navigator.clipboard.writeText(document.getElementById('out').value);alert('Password disalin!')}gen()<\/script></body></html>`,
    reviews: []
  }
];

const YT_PLAYLIST = [
  { id: "yKNxeF4KMsY", title: "Yellow", artist: "Coldplay", genre: "Chill", duration: 272 },
  { id: "dvgZkm1xWPE", title: "Viva La Vida", artist: "Coldplay", genre: "Upbeat", duration: 242 },
  { id: "4NRXx6U8ABQ", title: "Blinding Lights", artist: "The Weeknd", genre: "Upbeat", duration: 202 },
  { id: "2Vv-BfVoq4g", title: "Perfect", artist: "Ed Sheeran", genre: "Chill", duration: 280 },
  { id: "LjhCEhWiKXk", title: "Just The Way You Are", artist: "Bruno Mars", genre: "Pop", duration: 236 },
  { id: "hT_nvWreIhg", title: "Counting Stars", artist: "OneRepublic", genre: "Pop", duration: 284 },
  { id: "60ItHLz5WEA", title: "Faded", artist: "Alan Walker", genre: "EDM", duration: 212 },
  { id: "OPf0YbXqDm0", title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", genre: "Upbeat", duration: 270 },
  { id: "lp-EO5I60KA", title: "Thinking Out Loud", artist: "Ed Sheeran", genre: "Chill", duration: 296 },
  { id: "RgKAFK5djSk", title: "See You Again", artist: "Wiz Khalifa ft. Charlie Puth", genre: "Pop", duration: 237 }
].map((t) => ({
  ...t,
  cover: `https://i.ytimg.com/vi/${t.id}/hqdefault.jpg`
}));

// ===============================
// 2. STATE & CLOUD SYNC (FIRESTORE)
// ===============================
let currentUser = null;
let unsubscribeSnapshot = null;
let apps = JSON.parse(JSON.stringify(DEFAULT_APPS));
let publicApps = [];
let savedIds = [];
let userPoints = 0; // Mulai dari 0
let unlockedIds = [];
let notifications = [];

let activeTab = "aplikasi";
let currentCategory = "Semua";
let searchQuery = "";
let sortByPopular = false;
let activeAppId = null;
let selectedRating = 5;
let selectedSourceType = "file";
let uploadedFileContent = "";
let uploadedIconDataUrl = "";

// State Musik
let playlist = [];
let currentTrackIndex = -1;
let listenedSeconds = 0;
let musicInterval = null;
let ytPlayer = null;
let ytApiReady = false;
let isYtPlaying = false;
let pendingVideoId = null;
let ytErrorStreak = 0;

function isAppLocked(app) {
  return Number(app.pointCost || 0) > 0 && !unlockedIds.includes(app.id);
}

function updatePointsUI() {
  const el = document.getElementById("pointsCount");
  if (el) el.textContent = userPoints.toLocaleString("id-ID");
}

function loadGuestData() {
  const rawSaved = localStorage.getItem("webplay_saved_guest");
  const rawPoints = localStorage.getItem("webplay_points_guest");
  const rawUnlocked = localStorage.getItem("webplay_unlocked_guest");
  const rawNotifs = localStorage.getItem("webplay_notifs_guest");

  savedIds = rawSaved ? JSON.parse(rawSaved) : [];
  userPoints = rawPoints ? Number(rawPoints) : 0;
  unlockedIds = rawUnlocked ? JSON.parse(rawUnlocked) : [];
  notifications = rawNotifs ? JSON.parse(rawNotifs) : [];
  updateNotifUI();
  updatePointsUI();
}

async function persistData() {
  updatePointsUI();
  if (!currentUser) {
    localStorage.setItem("webplay_saved_guest", JSON.stringify(savedIds));
    localStorage.setItem("webplay_points_guest", String(userPoints));
    localStorage.setItem("webplay_unlocked_guest", JSON.stringify(unlockedIds));
    localStorage.setItem("webplay_notifs_guest", JSON.stringify(notifications));
    return;
  }

  try {
    await setDoc(
      doc(db, "users", currentUser.uid),
      {
        name: currentUser.displayName || "Pengguna",
        email: currentUser.email,
        photoURL: currentUser.photoURL || "",
        savedIds,
        points: userPoints,
        unlockedIds,
        notifications,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.error("Firestore save error:", err);
  }
}

function subscribeUserCloudData(user) {
  if (unsubscribeSnapshot) unsubscribeSnapshot();

  const userRef = doc(db, "users", user.uid);
  unsubscribeSnapshot = onSnapshot(
    userRef,
    async (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        savedIds = Array.isArray(data.savedIds) ? data.savedIds : [];
        userPoints = typeof data.points === "number" ? data.points : 0;
        unlockedIds = Array.isArray(data.unlockedIds) ? data.unlockedIds : [];
        notifications = Array.isArray(data.notifications) ? data.notifications : [];
      } else {
        savedIds = [];
        userPoints = 0;
        unlockedIds = [];
        notifications = [];
        await persistData();
      }
      updatePointsUI();
      updateNotifUI();
      renderAll();
    },
    (err) => {
      console.error("Firestore listener error:", err);
      showToast("Gagal menyinkronkan data cloud.");
    }
  );
}

function syncMergedApps() {
  const sortedPublic = [...publicApps].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const publicIds = new Set(sortedPublic.map((a) => a.id));
  apps = [...sortedPublic, ...DEFAULT_APPS.filter((d) => !publicIds.has(d.id))];
  renderAll();
}

function subscribePublicApps() {
  onSnapshot(
    collection(db, "public_apps"),
    (snapshot) => {
      publicApps = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      syncMergedApps();
    },
    (err) => {
      console.error("Gagal memuat public_apps:", err);
    }
  );
}

async function updatePublicAppStats(app) {
  const isPublic = publicApps.some((p) => p.id === app.id);
  if (!isPublic) return;
  try {
    await setDoc(
      doc(db, "public_apps", app.id),
      { downloads: app.downloads, reviews: app.reviews || [] },
      { merge: true }
    );
  } catch (err) {
    console.error("Gagal update stats public_apps:", err);
  }
}

// ===============================
// 3. HELPER & AUTH UI
// ===============================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sanitizeUrl(url) {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

function getInitials(name) {
  const parts = String(name || "G").trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

function getAverageRating(app) {
  if (!app.reviews || app.reviews.length === 0) return "4,8";
  const sum = app.reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return (sum / app.reviews.length).toFixed(1).replace(".", ",");
}

function getAppSizeKB(app) {
  if (app.type === "url") return "Web Link";
  const bytes = new Blob([app.code || ""]).size;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function formatSec(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add("hidden"), 2800);
}

function formatRelativeTime(timestamp) {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return "Baru saja";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay} hari lalu`;
}

function addNotification(icon, title, message) {
  notifications.unshift({
    id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    icon,
    title,
    message,
    time: Date.now(),
    read: false
  });
  if (notifications.length > 30) notifications = notifications.slice(0, 30);
  updateNotifUI();
  persistData();
}

function updateNotifUI() {
  const badge = document.getElementById("notifBadge");
  if (!badge) return;
  const unreadCount = notifications.filter((n) => !n.read).length;

  if (unreadCount > 0) {
    badge.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  const modal = document.getElementById("notifModal");
  if (modal && !modal.classList.contains("hidden")) {
    renderNotifications();
  }
}

function renderNotifications() {
  const list = document.getElementById("notifList");
  if (!list) return;

  if (notifications.length === 0) {
    list.innerHTML = `<div class="notif-empty">🔔 Belum ada pembaruan aktivitas.</div>`;
    return;
  }

  list.innerHTML = notifications
    .map(
      (n) => `
      <div class="notif-item ${n.read ? "" : "unread"}" data-notif-id="${escapeHtml(n.id)}">
        <div class="notif-ico">${escapeHtml(n.icon || "🔔")}</div>
        <div class="notif-body">
          <strong>${escapeHtml(n.title)}</strong>
          <p>${escapeHtml(n.message)}</p>
          <span class="notif-time">${formatRelativeTime(n.time)}</span>
        </div>
        ${n.read ? "" : `<span class="notif-dot"></span>`}
      </div>
    `
    )
    .join("");

  list.querySelectorAll("[data-notif-id]").forEach((item) => {
    item.addEventListener("click", () => {
      const target = notifications.find((n) => n.id === item.dataset.notifId);
      if (target && !target.read) {
        target.read = true;
        updateNotifUI();
        persistData();
      }
    });
  });
}

function openNotifModal() {
  renderNotifications();
  document.getElementById("notifModal").classList.remove("hidden");
}

function randomAccent() {
  const colors = ["#0b57d0", "#01875f", "#ea4335", "#9334e6", "#e91e63", "#f9ab00"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function isAdmin() {
  return Boolean(
    currentUser &&
    currentUser.email &&
    currentUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
}

function isImageIcon(icon) {
  return typeof icon === "string" && (icon.startsWith("data:image/") || icon.startsWith("http"));
}

function renderIconHtml(icon, isSmallRunner = false) {
  if (isImageIcon(icon)) {
    return `<img class="${isSmallRunner ? "runner-icon-img" : "app-icon-img"}" src="${escapeHtml(icon)}" alt="App Icon" />`;
  }
  return escapeHtml(icon || "🌐");
}

const GOOGLE_G_SVG = `
  <svg viewBox="0 0 24 24" width="18" height="18">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
`;

function renderAvatar(el, user) {
  if (!el) return;
  if (!user) {
    el.classList.remove("logged-in");
    el.innerHTML = GOOGLE_G_SVG;
    return;
  }
  el.classList.add("logged-in");
  if (user.photoURL) {
    el.innerHTML = `<img src="${escapeHtml(user.photoURL)}" alt="${escapeHtml(user.displayName)}" referrerpolicy="no-referrer" />`;
  } else {
    el.textContent = getInitials(user.displayName);
  }
}

function updateAuthUI() {
  renderAvatar(document.getElementById("headerAvatar"), currentUser);
  renderAvatar(document.getElementById("youAvatar"), currentUser);
  const profileBtn = document.getElementById("profileBtn");
  profileBtn.title = currentUser
    ? `${currentUser.displayName} (${currentUser.email})`
    : "Masuk dengan Akun Google";

  // Fitur unggah hanya tampil untuk email admin
  const admin = isAdmin();
  ["openUploadBtn", "emptyUploadBtn", "youUploadBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", !admin);
  });
}

function openAuthModal() {
  const activeBox = document.getElementById("activeAccountBox");
  const signInBox = document.getElementById("googleSignInBox");
  const subtitle = document.getElementById("authSubtitle");

  if (currentUser) {
    subtitle.textContent = "Poin, aplikasi, dan koleksimu tersinkronisasi otomatis ke cloud.";
    activeBox.classList.remove("hidden");
    signInBox.classList.add("hidden");
    renderAvatar(document.getElementById("modalUserAvatar"), currentUser);
    document.getElementById("modalUserName").textContent = currentUser.displayName;
    document.getElementById("modalUserEmail").textContent = currentUser.email;
  } else {
    subtitle.textContent = "Masuk dengan akun Google untuk menyimpan poin dan perubahan di cloud.";
    activeBox.classList.add("hidden");
    signInBox.classList.remove("hidden");
  }
  document.getElementById("authModal").classList.remove("hidden");
}

async function handleGoogleLogin() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    document.getElementById("authModal").classList.add("hidden");
    showToast(`Selamat datang, ${result.user.displayName}!`);
  } catch (err) {
    if (err.code === "auth/unauthorized-domain") {
      showToast("Domain belum terdaftar di Firebase Authorized Domains!");
    } else if (err.code !== "auth/popup-closed-by-user") {
      showToast("Login gagal. Pastikan firebaseConfig sudah lengkap.");
    }
  }
}

async function handleLogout() {
  await signOut(auth);
  document.getElementById("authModal").classList.add("hidden");
  showToast("Berhasil keluar. Kembali ke Mode Tamu.");
}

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  updateAuthUI();
  if (user) {
    subscribeUserCloudData(user);
  } else {
    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }
    loadGuestData();
    renderAll();
  }
});

// ===============================
// 4. PEMUTAR MUSIK (YOUTUBE IFRAME + EARN POINTS)
// ===============================
function loadYouTubeIframeAPI() {
  if (window.YT && window.YT.Player) {
    ytApiReady = true;
    return;
  }
  if (document.getElementById("yt-iframe-api")) return;

  window.onYouTubeIframeAPIReady = () => {
    ytApiReady = true;
    if (pendingVideoId) {
      createOrLoadYTPlayer(pendingVideoId);
      pendingVideoId = null;
    }
  };

  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
}

function createOrLoadYTPlayer(videoId) {
  const host = document.getElementById("ytPlayerHost");
  if (host) host.classList.remove("inactive");

  if (!ytApiReady) {
    pendingVideoId = videoId;
    loadYouTubeIframeAPI();
    return;
  }

  if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
    ytPlayer.loadVideoById(videoId);
    return;
  }

  ytPlayer = new window.YT.Player("ytPlayerHost", {
    host: "https://www.youtube.com",
    height: "135",
    width: "240",
    videoId,
    playerVars: {
      autoplay: 1,
      controls: 1,
      playsinline: 1,
      rel: 0,
      origin: window.location.origin
    },
    events: {
      onReady: (e) => {
        e.target.playVideo();
      },
      onStateChange: (e) => {
        const state = e.data;
        if (state === window.YT.PlayerState.PLAYING) {
          ytErrorStreak = 0;
          isYtPlaying = true;
          document.getElementById("mpPlayBtn").textContent = "⏸";
          startPointTimer();
        } else if (state === window.YT.PlayerState.ENDED) {
          isYtPlaying = false;
          playNextTrack();
        } else {
          isYtPlaying = false;
          document.getElementById("mpPlayBtn").textContent = "▶";
        }
        updateEarnProgressUI();
        renderTrackList();
      },
      onError: (e) => {
        console.warn("YouTube Player Error Code:", e.data);
        isYtPlaying = false;
        ytErrorStreak += 1;
        if (ytErrorStreak < 4) {
          showToast(`Lagu ini dibatasi label (kode ${e.data}), lanjut ke lagu berikutnya...`);
          playNextTrack();
        } else {
          ytErrorStreak = 0;
          showToast("Beberapa video dibatasi embed. Coba pilih versi Lyric Video atau lagu lain.");
        }
      }
    }
  });
}

function extractYouTubeId(input) {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) return url.pathname.slice(1, 12);
    if (url.searchParams.get("v")) return url.searchParams.get("v").slice(0, 11);
    const match = url.pathname.match(/\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (match) return match[2];
  } catch {
    return null;
  }
  return null;
}

function decodeHtmlEntities(str) {
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

async function fetchRealMusic(query = "Semua") {
  loadYouTubeIframeAPI();
  const listEl = document.getElementById("trackList");

  const ytId = extractYouTubeId(query);
  if (ytId) {
    const customTrack = {
      id: ytId,
      title: `Lagu YouTube (${ytId})`,
      artist: "YouTube Custom",
      genre: "Custom",
      duration: 0,
      cover: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
    };
    playlist = [customTrack, ...YT_PLAYLIST];
    playTrack(0);
    showToast("Memutar lagu dari link YouTube!");
    return;
  }

  if (query === "Semua" || !query) {
    playlist = [...YT_PLAYLIST];
    renderTrackList();
    return;
  }

  listEl.innerHTML = `<p style="color:#5e5e5e;font-size:0.9rem;">Mencari "${escapeHtml(query)}" di YouTube...</p>`;

  try {
    const url =
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video` +
      `&videoCategoryId=10&videoEmbeddable=true&maxResults=10` +
      `&q=${encodeURIComponent(query + " lyric video")}` +
      `&key=${firebaseConfig.apiKey}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok || data.error) {
      throw new Error(data.error?.message || "YouTube API error");
    }

    const results = (data.items || [])
      .filter((item) => item.id?.videoId && !item.snippet.channelTitle.endsWith("- Topic"))
      .map((item) => ({
        id: item.id.videoId,
        title: decodeHtmlEntities(item.snippet.title),
        artist: decodeHtmlEntities(item.snippet.channelTitle),
        genre: "YouTube",
        duration: 0,
        cover:
          item.snippet.thumbnails?.high?.url ||
          item.snippet.thumbnails?.medium?.url ||
          `https://i.ytimg.com/vi/${item.id.videoId}/hqdefault.jpg`
      }));

    if (results.length > 0) {
      playlist = results;
      renderTrackList();
      return;
    }
    showToast(`Lagu "${query}" tidak ditemukan.`);
  } catch (err) {
    console.error("YouTube Search Error:", err);
    showToast("Aktifkan YouTube Data API v3 di Google Cloud Console dulu.");
  }

  const q = query.toLowerCase();
  const localMatch = YT_PLAYLIST.filter(
    (t) =>
      t.genre.toLowerCase() === q ||
      t.title.toLowerCase().includes(q) ||
      t.artist.toLowerCase().includes(q)
  );
  playlist = localMatch.length ? localMatch : [...YT_PLAYLIST];
  renderTrackList();
}

function renderTrackList() {
  const listEl = document.getElementById("trackList");
  const currentTrack = playlist[currentTrackIndex];

  listEl.innerHTML = playlist
    .map((track, idx) => {
      const isActive = currentTrack && currentTrack.id === track.id;
      const playingNow = isActive && isYtPlaying;
      const durText = track.duration ? ` • ${formatSec(track.duration)}` : "";
      return `
        <div class="track-item ${isActive ? "playing" : ""}" data-track-idx="${idx}">
          <img class="track-cover" src="${escapeHtml(track.cover)}" alt="" />
          <div class="track-meta">
            <strong>${escapeHtml(track.title)}</strong>
            <span>${escapeHtml(track.artist)}${durText}</span>
          </div>
          <button type="button" class="track-play-btn">${playingNow ? "⏸" : "▶"}</button>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-track-idx]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = Number(el.dataset.trackIdx);
      if (idx === currentTrackIndex && ytPlayer) {
        togglePlayPause();
      } else {
        playTrack(idx);
      }
    });
  });
}

function playTrack(idx) {
  if (!playlist[idx]) return;
  currentTrackIndex = idx;
  const track = playlist[idx];

  document.getElementById("miniPlayer").classList.remove("hidden");
  document.getElementById("mpCover").src = track.cover;
  document.getElementById("mpTitle").textContent = track.title;
  document.getElementById("mpArtist").textContent = track.artist;
  document.getElementById("mpPlayBtn").textContent = "⏳";

  createOrLoadYTPlayer(track.id);
  renderTrackList();
}

function togglePlayPause() {
  if (!ytPlayer || typeof ytPlayer.getPlayerState !== "function") return;
  if (isYtPlaying) {
    ytPlayer.pauseVideo();
  } else {
    ytPlayer.playVideo();
  }
}

function playNextTrack() {
  if (!playlist.length) return;
  const next = (currentTrackIndex + 1) % playlist.length;
  playTrack(next);
}

function playPrevTrack() {
  if (!playlist.length) return;
  const prev = (currentTrackIndex - 1 + playlist.length) % playlist.length;
  playTrack(prev);
}

function updateEarnProgressUI() {
  const pct = Math.min(100, (listenedSeconds / SECONDS_PER_REWARD) * 100);
  const formatted = `${formatSec(listenedSeconds)} / ${formatSec(SECONDS_PER_REWARD)}`;

  const timerText = document.getElementById("earnTimerText");
  const fill = document.getElementById("earnFill");
  const mpPill = document.getElementById("mpEarnPill");
  const statusEl = document.getElementById("earnStatusText");

  if (timerText) timerText.textContent = formatted;
  if (fill) fill.style.width = `${pct}%`;
  if (mpPill) mpPill.textContent = `◆ ${formatSec(listenedSeconds)}`;
  if (statusEl) {
    statusEl.textContent = isYtPlaying
      ? `Sedang memutar... (+${POINTS_PER_REWARD} ◆ setiap 1 menit)`
      : `Dijeda — Putar musik untuk melanjutkan poin`;
  }
}

function startPointTimer() {
  if (musicInterval) return;
  musicInterval = setInterval(() => {
    if (ytPlayer && typeof ytPlayer.getCurrentTime === "function" && typeof ytPlayer.getDuration === "function") {
      const dur = ytPlayer.getDuration();
      const cur = ytPlayer.getCurrentTime();
      if (dur > 0) {
        document.getElementById("mpProgressFill").style.width = `${Math.min(100, (cur / dur) * 100)}%`;
      }
    }

    if (!isYtPlaying) {
      updateEarnProgressUI();
      return;
    }

    listenedSeconds += 1;
    if (listenedSeconds >= SECONDS_PER_REWARD) {
      listenedSeconds = 0;
      userPoints += POINTS_PER_REWARD;
      persistData();
      addNotification("🎧", "Poin Musik Bertambah", `Anda mendapatkan +${POINTS_PER_REWARD} Poin. Total: ${userPoints} ◆.`);
      showToast(`🎉 +${POINTS_PER_REWARD} Poin dari mendengarkan musik!`);
    }
    updateEarnProgressUI();
  }, 1000);
}

// ===============================
// 5. RENDER APLIKASI
// ===============================
function renderAll() {
  const featuredSection = document.getElementById("featuredSection");
  const recommendedSection = document.getElementById("recommendedSection");
  const chipsBar = document.getElementById("chipsBar");
  const musicSection = document.getElementById("musicSection");
  const youSection = document.getElementById("youSection");

  const isMusicTab = activeTab === "musik";
  const isAplikasiTab = activeTab === "aplikasi";

  youSection.classList.add("hidden");
  musicSection.classList.toggle("hidden", !isMusicTab);
  recommendedSection.classList.toggle("hidden", isMusicTab);
  chipsBar.classList.toggle("hidden", !isAplikasiTab);

  const showFeatured = isAplikasiTab && searchQuery.length === 0;
  featuredSection.classList.toggle("hidden", !showFeatured);

  if (isMusicTab) {
    if (playlist.length === 0) fetchRealMusic("Semua");
    updateEarnProgressUI();
    return;
  }

  if (showFeatured) renderFeatured();
  renderRecommended();
}

function renderFeatured() {
  const track = document.getElementById("featuredTrack");
  const featuredApps = apps.filter((a) => a.featured).slice(0, 3);
  const list = featuredApps.length ? featuredApps : apps.slice(0, 3);

  track.innerHTML = list
    .map((app) => {
      const locked = isAppLocked(app);
      return `
        <article class="featured-card" data-open-id="${app.id}">
          <div class="featured-banner" style="background:${app.bannerBg || `linear-gradient(135deg, ${app.color || "#0b57d0"}, #1e293b)`}">
            <span class="featured-badge">${locked ? `🔒 ${app.pointCost} Poin` : escapeHtml(app.badge || "Gratis")}</span>
            ${isImageIcon(app.icon) ? "" : `<span class="featured-emoji-bg">${escapeHtml(app.icon || "🚀")}</span>`}
            <div class="featured-headline">${escapeHtml(app.headline || app.description)}</div>
          </div>
          <div class="featured-footer">
            <div class="featured-app-icon" style="background:${isImageIcon(app.icon) ? "transparent" : (app.color || "#0b57d0")}">${renderIconHtml(app.icon)}</div>
            <div class="featured-app-meta">
              <h3>${escapeHtml(app.name)}</h3>
              <div class="featured-app-sub">
                <span>${escapeHtml(app.developer)}</span>
                <span>•</span>
                <span class="rating-chip-inline">${getAverageRating(app)} ★</span>
              </div>
            </div>
            <div class="featured-cta">
              <button class="btn-instal-pill ${locked ? "locked" : ""}" data-quick-install="${app.id}">
                ${locked ? `🔒 ${app.pointCost} ◆` : "Instal"}
              </button>
              <span class="cta-note">${locked ? "Tukar Poin" : "Gratis • Web"}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  track.querySelectorAll("[data-open-id]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-quick-install]")) return;
      openDetailModal(card.dataset.openId);
    });
  });

  track.querySelectorAll("[data-quick-install]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeAppId = btn.dataset.quickInstall;
      openDetailModal(activeAppId);
      handleDownloadApp();
    });
  });
}

function renderRecommended() {
  const wrap = document.getElementById("appColumnsWrap");
  const emptyState = document.getElementById("emptyState");
  const titleEl = document.getElementById("sectionTitle");
  const sponsorTag = document.getElementById("sponsorTag");

  if (activeTab === "koleksi") {
    sponsorTag.classList.add("hidden");
    titleEl.textContent = currentUser ? `Koleksi ${currentUser.displayName}` : "Koleksi Tersimpan";
  } else if (activeTab === "jurnal") {
    sponsorTag.classList.add("hidden");
    titleEl.textContent = "Jurnal & Catatan";
  } else if (searchQuery) {
    sponsorTag.classList.add("hidden");
    titleEl.textContent = `Hasil untuk "${searchQuery}"`;
  } else {
    sponsorTag.classList.remove("hidden");
    titleEl.textContent = "Disarankan untuk Anda";
  }

  let filtered = apps.filter((app) => {
    let matchTab = true;
    if (activeTab === "koleksi") matchTab = savedIds.includes(app.id);
    else if (activeTab === "jurnal") matchTab = app.category === "Jurnal";

    const matchCat = activeTab !== "aplikasi" || currentCategory === "Semua" || app.category === currentCategory;
    const q = searchQuery.toLowerCase();
    const matchQ =
      app.name.toLowerCase().includes(q) ||
      app.developer.toLowerCase().includes(q) ||
      app.category.toLowerCase().includes(q) ||
      app.description.toLowerCase().includes(q);
    return matchTab && matchCat && matchQ;
  });

  if (sortByPopular) {
    filtered = [...filtered].sort((a, b) => b.downloads - a.downloads);
  }

  wrap.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  for (let i = 0; i < filtered.length; i += 3) {
    const chunk = filtered.slice(i, i + 3);
    const col = document.createElement("div");
    col.className = "app-col";

    chunk.forEach((app) => {
      const locked = isAppLocked(app);
      const row = document.createElement("div");
      row.className = "app-row";
      row.innerHTML = `
        <div class="app-row-icon" style="background:${isImageIcon(app.icon) ? "transparent" : (app.color || "#0b57d0")}">${renderIconHtml(app.icon)}</div>
        <div class="app-row-info">
          <h3>${escapeHtml(app.name)}</h3>
          <div class="app-row-cats">${escapeHtml(app.tags || `${app.category} • ${app.developer}`)}</div>
          <div class="app-row-meta">
            <span class="rating-pill">${getAverageRating(app)} <span class="star">★</span></span>
            <span>${getAppSizeKB(app)}</span>
            ${locked ? `<span class="lock-pill">🔒 ${app.pointCost} Poin</span>` : ""}
          </div>
        </div>
      `;
      row.addEventListener("click", () => openDetailModal(app.id));
      col.appendChild(row);
    });

    wrap.appendChild(col);
  }
}

// ===============================
// 6. MODAL DETAIL, UNLOCK POIN & INSTAL
// ===============================
function openDetailModal(appId) {
  const app = apps.find((a) => a.id === appId);
  if (!app) return;
  activeAppId = appId;

  const iconEl = document.getElementById("detailIcon");
  iconEl.innerHTML = renderIconHtml(app.icon);
  iconEl.style.background = isImageIcon(app.icon) ? "transparent" : (app.color || "#0b57d0");

  document.getElementById("detailName").textContent = app.name;
  document.getElementById("detailDev").textContent = app.developer;
  document.getElementById("detailRating").textContent = `${getAverageRating(app)} ★`;
  document.getElementById("detailSize").textContent = getAppSizeKB(app);
  document.getElementById("detailDownloads").textContent = app.downloads;
  document.getElementById("detailDesc").textContent = app.description;

  const locked = isAppLocked(app);
  const btnDownload = document.getElementById("btnDownloadApp");
  btnDownload.classList.toggle("locked", locked);
  btnDownload.textContent = locked ? `🔒 Buka Unduhan (${app.pointCost} Poin)` : "Instal";

  const btnSave = document.getElementById("btnSaveApp");
  btnSave.classList.toggle("saved", savedIds.includes(app.id));

  const isCustom = !DEFAULT_APPS.some((d) => d.id === app.id);
  document.getElementById("btnDeleteApp").classList.toggle("hidden", !(isCustom && isAdmin()));

  document.getElementById("detailTags").innerHTML = `
    <span class="tag-pill">${escapeHtml(app.category)}</span>
    <span class="tag-pill">${locked ? `Terkunci • ${app.pointCost} Poin` : "Siap Diunduh"}</span>
  `;

  const authorInput = document.getElementById("reviewAuthor");
  if (currentUser && !authorInput.value) {
    authorInput.value = currentUser.displayName;
  }

  document.getElementById("downloadProgressWrap").classList.add("hidden");
  renderReviews(app);
  document.getElementById("detailModal").classList.remove("hidden");
}

function renderReviews(app) {
  const list = document.getElementById("reviewList");
  if (!app.reviews || app.reviews.length === 0) {
    list.innerHTML = `<p style="font-size:0.84rem;color:#5e5e5e;">Belum ada ulasan.</p>`;
    return;
  }
  list.innerHTML = app.reviews
    .map(
      (r) => `
      <div class="review-item">
        <div class="review-top">
          <strong>${escapeHtml(r.author || "Pengguna")}</strong>
          <span style="color:#0b57d0;">${"★".repeat(r.rating)}</span>
        </div>
        <p>${escapeHtml(r.text)}</p>
      </div>
    `
    )
    .join("");
}

function openInstallGuideModal(app, safeUrl) {
  const iconEl = document.getElementById("installAppIcon");
  iconEl.innerHTML = renderIconHtml(app.icon);
  iconEl.style.background = isImageIcon(app.icon) ? "transparent" : (app.color || "#0b57d0");

  document.getElementById("installAppName").textContent = `Instal ${app.name}`;
  document.getElementById("btnLaunchInstallUrl").href = safeUrl;
  document.getElementById("installGuideModal").classList.remove("hidden");
}

function handleDownloadApp() {
  const app = apps.find((a) => a.id === activeAppId);
  if (!app) return;

  if (isAppLocked(app)) {
    const cost = Number(app.pointCost);
    if (userPoints < cost) {
      const kurang = cost - userPoints;
      showToast(`Poin kurang ${kurang} ◆! Dengarkan musik di tab Musik untuk kumpulkan poin.`);
      document.getElementById("detailModal").classList.add("hidden");
      switchTab("musik");
      return;
    }

    if (!confirm(`Tukarkan ${cost} Poin untuk membuka instalasi "${app.name}" secara permanen?`)) {
      return;
    }

    userPoints -= cost;
    unlockedIds.push(app.id);
    persistData();
    openDetailModal(app.id);
    renderAll();
    addNotification("🔓", "Instalasi Terbuka", `Menukar ${cost} Poin untuk membuka "${app.name}".`);
    showToast(`🔓 Berhasil! ${app.name} kini siap diinstal.`);
    return;
  }

  let safeUrl = null;
  if (app.type === "url") {
    safeUrl = sanitizeUrl(app.url);
    if (!safeUrl) return showToast("URL aplikasi tidak valid.");
  }

  const wrap = document.getElementById("downloadProgressWrap");
  const fill = document.getElementById("downloadProgressFill");
  const pctText = document.getElementById("downloadPercent");
  const statusText = document.getElementById("downloadStatusText");

  wrap.classList.remove("hidden");
  statusText.textContent = "Menyiapkan instalasi...";
  let progress = 0;

  const timer = setInterval(() => {
    progress += 25;
    fill.style.width = `${progress}%`;
    pctText.textContent = `${progress}%`;

    if (progress >= 100) {
      clearInterval(timer);
      statusText.textContent = "Siap dipasang!";

      app.downloads += 1;
      updatePublicAppStats(app);
      persistData();
      renderAll();
      document.getElementById("detailDownloads").textContent = app.downloads;

      if (app.type === "url") {
        addNotification("📲", "Siap Diinstal", `"${app.name}" siap dipasang ke layar utama perangkat Anda.`);
        openInstallGuideModal(app, safeUrl);
      } else {
        const blob = new Blob([app.code], { type: "text/html;charset=utf-8" });
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = `${app.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);

        addNotification("⬇️", "Aplikasi Diinstal", `"${app.name}" berhasil diunduh ke perangkat Anda.`);
        showToast(`${app.name} berhasil diinstal!`);
      }
    }
  }, 100);
}

function openRunnerModal() {
  const app = apps.find((a) => a.id === activeAppId);
  if (!app) return;

  document.getElementById("runnerIcon").innerHTML = renderIconHtml(app.icon, true);
  document.getElementById("runnerName").textContent = app.name;

  const frame = document.getElementById("runnerFrame");
  if (app.type === "url") {
    const safeUrl = sanitizeUrl(app.url);
    if (!safeUrl) return showToast("URL tidak valid.");
    frame.removeAttribute("srcdoc");
    frame.src = safeUrl;
  } else {
    frame.removeAttribute("src");
    frame.srcdoc = app.code;
  }
  document.getElementById("runnerModal").classList.remove("hidden");
}

function openAppInNewTab() {
  const app = apps.find((a) => a.id === activeAppId);
  if (!app) return;
  if (app.type === "url") {
    const safeUrl = sanitizeUrl(app.url);
    if (safeUrl) window.open(safeUrl, "_blank", "noopener,noreferrer");
    return;
  }
  const blob = new Blob([app.code], { type: "text/html;charset=utf-8" });
  window.open(URL.createObjectURL(blob), "_blank", "noopener,noreferrer");
}

// ===============================
// 7. TAB SWITCHING & EVENTS
// ===============================
function switchTab(tab) {
  activeTab = tab;
  const searchWrap = document.getElementById("searchWrap");

  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.classList.toggle("active", el.dataset.tab === tab);
  });

  if (tab === "telusuri") {
    searchWrap.classList.add("mobile-open");
    document.getElementById("searchInput").focus();
  } else {
    searchWrap.classList.remove("mobile-open");
  }

  if (tab === "aplikasi") {
    currentCategory = "Semua";
    syncCategoryChips();
  }

  renderAll();
}

function syncCategoryChips() {
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === currentCategory);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadGuestData();
  subscribePublicApps();
  updateAuthUI();
  renderAll();

  // Mini Player Controls
  document.getElementById("mpPlayBtn").addEventListener("click", togglePlayPause);
  document.getElementById("mpNextBtn").addEventListener("click", playNextTrack);
  document.getElementById("mpPrevBtn").addEventListener("click", playPrevTrack);

  // Klik pil poin -> langsung ke tab Musik
  document.getElementById("pointsBtn").addEventListener("click", () => {
    switchTab("musik");
    showToast(`Poin Anda: ${userPoints} ◆. Putar musik 1 menit = +10 Poin!`);
  });

  // Pencarian & Quick Tags Musik
  document.getElementById("musicSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("musicSearchInput").value.trim();
    if (!q) return;
    document.querySelectorAll(".mtag").forEach((t) => t.classList.remove("active"));
    fetchRealMusic(q);
  });

  document.querySelectorAll(".mtag").forEach((tag) => {
    tag.addEventListener("click", () => {
      document.querySelectorAll(".mtag").forEach((t) => t.classList.remove("active"));
      tag.classList.add("active");
      fetchRealMusic(tag.dataset.q);
    });
  });

  // Auth Buttons
  document.getElementById("profileBtn").addEventListener("click", openAuthModal);
  document.getElementById("btnGoogleSignIn").addEventListener("click", handleGoogleLogin);
  document.getElementById("btnSwitchAccount").addEventListener("click", handleGoogleLogin);
  document.getElementById("btnLogout").addEventListener("click", handleLogout);

  // Navigasi PC & Mobile
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("logoHome").addEventListener("click", () => {
    searchQuery = "";
    document.getElementById("searchInput").value = "";
    document.getElementById("clearSearchBtn").classList.add("hidden");
    switchTab("aplikasi");
  });

  // Notifikasi Real-time
  document.getElementById("notifBtn").addEventListener("click", openNotifModal);

  document.getElementById("btnMarkAllRead").addEventListener("click", () => {
    notifications.forEach((n) => (n.read = true));
    updateNotifUI();
    persistData();
    showToast("Semua notifikasi ditandai sudah dibaca");
  });

  document.getElementById("btnClearNotifs").addEventListener("click", () => {
    if (!notifications.length) return;
    notifications = [];
    updateNotifUI();
    persistData();
    showToast("Semua notifikasi dihapus");
  });

  // Search Input
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    clearBtn.classList.toggle("hidden", !searchQuery);
    if (activeTab === "musik") switchTab("aplikasi");
    renderAll();
  });

  clearBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearBtn.classList.add("hidden");
    document.getElementById("searchWrap").classList.remove("mobile-open");
    renderAll();
  });

  // Category Chips
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentCategory = chip.dataset.category;
      syncCategoryChips();
      renderAll();
    });
  });

  // Sort toggle
  document.getElementById("sortToggleBtn").addEventListener("click", () => {
    sortByPopular = !sortByPopular;
    renderRecommended();
    showToast(sortByPopular ? "Diurutkan: Paling banyak diunduh" : "Urutan default");
  });

  // Modal Close
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.close;
      document.getElementById(id).classList.add("hidden");
      if (id === "runnerModal") {
        const frame = document.getElementById("runnerFrame");
        frame.src = "about:blank";
        frame.removeAttribute("srcdoc");
      }
    });
  });

  // Detail Buttons
  document.getElementById("btnDownloadApp").addEventListener("click", handleDownloadApp);
  document.getElementById("btnOpenNewTab").addEventListener("click", openAppInNewTab);

  document.getElementById("btnSaveApp").addEventListener("click", () => {
    if (!activeAppId) return;
    if (savedIds.includes(activeAppId)) {
      savedIds = savedIds.filter((id) => id !== activeAppId);
      showToast("Dihapus dari Koleksi");
    } else {
      savedIds.push(activeAppId);
      const savedApp = apps.find((a) => a.id === activeAppId);
      addNotification("🔖", "Disimpan ke Koleksi", `"${savedApp?.name || "Aplikasi"}" ditambahkan ke Koleksi.`);
      showToast("Disimpan ke Koleksi");
    }
    persistData();
    document.getElementById("btnSaveApp").classList.toggle("saved", savedIds.includes(activeAppId));
    renderAll();
  });

  document.getElementById("btnDeleteApp").addEventListener("click", async () => {
    if (!activeAppId || !isAdmin() || !confirm("Hapus aplikasi ini untuk semua pengguna?")) return;
    try {
      await deleteDoc(doc(db, "public_apps", activeAppId));
      savedIds = savedIds.filter((id) => id !== activeAppId);
      persistData();
      document.getElementById("detailModal").classList.add("hidden");
      addNotification("🗑️", "Aplikasi Dihapus", "Aplikasi telah dihapus dari katalog publik.");
      showToast("Aplikasi dihapus");
    } catch (err) {
      console.error("Gagal hapus:", err);
      showToast("Gagal menghapus aplikasi.");
    }
  });

  // Star Rating
  const starBtns = document.querySelectorAll("#starPicker button");
  function updateStars(val) {
    selectedRating = val;
    starBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.star) <= val));
  }
  updateStars(5);
  starBtns.forEach((b) => b.addEventListener("click", () => updateStars(Number(b.dataset.star))));

  // Submit Review
  document.getElementById("reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const app = apps.find((a) => a.id === activeAppId);
    if (!app) return;
    const author =
      document.getElementById("reviewAuthor").value.trim() ||
      (currentUser ? currentUser.displayName : "Pengguna");
    const text = document.getElementById("reviewText").value.trim();
    if (!text) return;

    app.reviews = app.reviews || [];
    app.reviews.unshift({ author, rating: selectedRating, text });
    updatePublicAppStats(app);
    persistData();
    renderReviews(app);
    document.getElementById("detailRating").textContent = `${getAverageRating(app)} ★`;
    renderAll();
    e.target.reset();
    updateStars(5);
    addNotification("⭐", "Ulasan Terkirim", `Memberi rating ${selectedRating}★ untuk "${app.name}".`);
    showToast("Ulasan tersimpan!");
  });

  // Upload Modal
  const openUpload = () => {
    if (!isAdmin()) {
      showToast("Fitur unggah khusus untuk akun admin.");
      return;
    }
    document.getElementById("appDevInput").value = currentUser.displayName || "Naufal Fawwazi";
    document.getElementById("uploadModal").classList.remove("hidden");
  };
  document.getElementById("openUploadBtn").addEventListener("click", openUpload);
  document.getElementById("emptyUploadBtn").addEventListener("click", openUpload);
  document.getElementById("youUploadBtn").addEventListener("click", openUpload);

  document.querySelectorAll(".source-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedSourceType = tab.dataset.source;
      document.querySelectorAll(".source-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("panelFile").classList.toggle("hidden", selectedSourceType !== "file");
      document.getElementById("panelCode").classList.toggle("hidden", selectedSourceType !== "code");
      document.getElementById("panelUrl").classList.toggle("hidden", selectedSourceType !== "url");
    });
  });

  // File .html Reader
  document.getElementById("appFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 200 * 1024) {
      showToast("Ukuran file maksimal 200 KB agar aman disimpan di Firestore.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => (uploadedFileContent = reader.result);
    reader.readAsText(file);
  });

  // File .png Icon Reader
  document.getElementById("appIconFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    const previewBox = document.getElementById("iconPreviewBox");
    if (!file) {
      uploadedIconDataUrl = "";
      previewBox.innerHTML = "<span>PNG</span>";
      return;
    }
    if (file.type !== "image/png") {
      showToast("Format ikon wajib berupa file gambar .png");
      e.target.value = "";
      uploadedIconDataUrl = "";
      previewBox.innerHTML = "<span>PNG</span>";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, size, size);
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        uploadedIconDataUrl = canvas.toDataURL("image/png");
        previewBox.innerHTML = `<img src="${uploadedIconDataUrl}" alt="Preview" />`;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  // Submit Upload ke public_apps (tampil untuk semua akun)
  document.getElementById("uploadForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) {
      showToast("Akses ditolak. Hanya admin yang dapat mengunggah.");
      return;
    }
    if (!uploadedIconDataUrl) {
      showToast("Silakan unggah ikon aplikasi (.png) terlebih dahulu.");
      return;
    }

    const name = document.getElementById("appNameInput").value.trim();
    const developer = document.getElementById("appDevInput").value.trim();
    const category = document.getElementById("appCategoryInput").value;
    const icon = uploadedIconDataUrl;
    const description = document.getElementById("appDescInput").value.trim();

    const newApp = {
      id: `app-${Date.now()}`,
      name,
      developer,
      category,
      tags: `${category} • ${developer}`,
      icon,
      color: randomAccent(),
      pointCost: 0,
      downloads: 0,
      description,
      reviews: [],
      createdAt: Date.now()
    };

    if (selectedSourceType === "file") {
      if (!uploadedFileContent) return showToast("Pilih file .html terlebih dahulu.");
      newApp.type = "code";
      newApp.code = uploadedFileContent;
    } else if (selectedSourceType === "code") {
      const code = document.getElementById("appCodeInput").value.trim();
      if (!code) return showToast("Kode HTML tidak boleh kosong.");
      newApp.type = "code";
      newApp.code = code;
    } else {
      const safeUrl = sanitizeUrl(document.getElementById("appUrlInput").value);
      if (!safeUrl) return showToast("URL harus diawali https:// atau http://");
      newApp.type = "url";
      newApp.url = safeUrl;
    }

    setDoc(doc(db, "public_apps", newApp.id), newApp)
      .then(() => {
        e.target.reset();
        uploadedFileContent = "";
        uploadedIconDataUrl = "";
        document.getElementById("iconPreviewBox").innerHTML = "<span>PNG</span>";
        document.getElementById("uploadModal").classList.add("hidden");
        switchTab("aplikasi");
        addNotification("🚀", "Aplikasi Baru Dipublikasikan", `"${name}" (${category}) kini tampil untuk semua akun.`);
        showToast(`${name} berhasil dipublikasikan ke semua akun!`);
      })
      .catch((err) => {
        console.error("Gagal publikasi:", err);
        showToast("Gagal mengunggah ke Cloud. Pastikan Firestore Rules sudah di-Publish.");
      });
  });
});