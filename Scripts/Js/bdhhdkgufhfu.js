/*const btn = document.getElementById("Btn");
const count = document.getElementById("count");
const link = document.getElementById("Page3");
link.style.display = "none";
let N = 0;
const Check = document.getElementById("Check")
const UserResult = document.getElementById("passwordResult")
const A = "Triple Sushi"
const ErrorMsg = document.getElementById("ErrorMessage")
ErrorMsg.style.display="none"

btn.addEventListener("click", () => {
    N++;
    if (N===100) {
        count.textContent = "GG 100 Clicks!!"
    } else {
        if (N===10) {count.textContent = "10 clicks!"}
        else{if(N===50) {link.style.display = "block";count.textContent=50;}
             else{count.textContent = N;}
       
    }
}
});

Check.addEventListener("click", () => {
    if(UserResult.value.trim()===A) {
        window.location.href="Scripts/HTML/Page4.html"
    }
    else{
        ErrorMsg.style.display="block"
    }
})*/
const btn = document.getElementById("Btn");
const count = document.getElementById("count");
const link = document.getElementById("Page3");
link.style.display = "none";
let N = 0;

const Check = document.getElementById("Check");
const UserResult = document.getElementById("passwordResult");
const ErrorMsg = document.getElementById("ErrorMessage");
const AchievementList = document.getElementById("AchievementList");
ErrorMsg.style.display = "none";

// 1. Buat atau ambil UID unik untuk pemain ini
let userUID = localStorage.getItem("arka_user_uid");
if (!userUID) {
  userUID = "UID-" + crypto.randomUUID();
  localStorage.setItem("arka_user_uid", userUID);
}

// 2. Muat achievement tersimpan dari server saat halaman dibuka
async function muatAchievement() {
  try {
    const res = await fetch(`/api/achievement?uid=${encodeURIComponent(userUID)}`);
    const data = await res.json();

    if (data.badges && data.badges.length > 0 && AchievementList) {
      let html = `🏆 Badges (${userUID.slice(0, 8)}): ${data.badges.join(", ")}`;

      // Munculkan link ke Page 4 hanya jika punya badge LOST_PAGE_FOUNDER_:_PAGE4!
      if (data.badges.includes("LOST_PAGE_FOUNDER_:_PAGE4!")) {
        html += ` | <a href="Scripts/HTML/Page4.html">Masuk ke Page 4</a>`;
      }

      // Munculkan link ke Troll.html hanya jika punya badge BRUH!!!
      if (data.badges.includes("BRUH!!!")) {
        html += ` | <a href="Scripts/HTML/Troll.html">Masuk ke Troll Page</a>`;
      }

      AchievementList.innerHTML = html;
    }
  } catch (err) {
    console.error("Gagal memuat achievement:", err);
  }
}

// 3. Fitur tombol Clicks (membuka Page 3 di klik ke-50)
btn.addEventListener("click", () => {
  N++;
  if (N === 100) {
    count.textContent = "GG 100 Clicks!!";
  } else {
    if (N === 10) {
      count.textContent = "10 clicks!";
    } else if (N === 50) {
      link.style.display = "block";
      count.textContent = N;
    } else {
      count.textContent = N;
    }
  }
});

// 4. Cek password ke server saat tombol "Check password" diklik
Check.addEventListener("click", async () => {
  const inputPass = UserResult.value.trim();

  try {
    const res = await fetch("/api/achievement", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uid: userUID,
        password: inputPass
      })
    });

    const hasil = await res.json();

    if (hasil.unlocked) {
      ErrorMsg.style.display = "none";
      await muatAchievement();

      if (hasil.badge === "LOST_PAGE_FOUNDER_:_PAGE4!") {
        window.location.href = "Scripts/HTML/Page4.html";
      } else if (hasil.badge === "MEMORIES_OF_HAPPINESS") {
        alert(`Secret Badge Unlocked: ${hasil.badge}!`);
        window.location.href = "Scripts/HTML/Page5.html";
      } else if (hasil.badge === "BRUH!!!") {
        alert(`Secret Badge Unlocked: ${hasil.badge}!`);
        window.location.href = "Scripts/HTML/Troll.html";
      } else {
        alert(`Secret Badge Unlocked: ${hasil.badge}!`);
      }
    } else {
      ErrorMsg.style.display = "block";
    }
  } catch (err) {
    console.error("Gagal mengecek password:", err);
    ErrorMsg.style.display = "block";
  }
});

// Jalankan otomatis saat halaman selesai dimuat
window.addEventListener("DOMContentLoaded", muatAchievement);
