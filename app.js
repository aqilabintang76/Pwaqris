// app.js — logika inti aplikasi

// 1. Daftarkan Service Worker (agar bisa offline & "Add to Home Screen")
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => console.log("Service worker terdaftar:", reg.scope))
      .catch((err) => console.error("Gagal mendaftarkan service worker:", err));
  });
}

// 2. Tangkap event "beforeinstallprompt" agar bisa menampilkan
//    tombol instalasi kustom (khusus Android/Desktop Chrome).
let deferredPrompt;
const installBtn = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  installBtn.hidden = true;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  console.log("Aplikasi berhasil dipasang.");
});

// ---- Mulai tulis logika aplikasi Anda di bawah ini ----
