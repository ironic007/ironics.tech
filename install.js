// Tombol instal Ruang Agent: Android/desktop pakai beforeinstallprompt,
// iPhone/iPad tampilkan petunjuk Bagikan -> Tambah ke Layar Utama.
(function () {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
  var btn = document.getElementById("install-btn");
  if (!btn) return;
  var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  if (standalone) { btn.remove(); return; }
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e; btn.hidden = false;
  });
  window.addEventListener("appinstalled", function () { btn.remove(); });
  if (isIOS) btn.hidden = false;
  btn.addEventListener("click", function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; btn.hidden = true; });
    } else if (isIOS) {
      var tip = document.getElementById("install-tip");
      if (tip) tip.hidden = !tip.hidden;
    }
  });
})();
