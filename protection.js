/*
 * Rudrayaan Studios — content protection layer.
 *
 * Layers (all pages):
 *  1. No right-click / drag / long-press save / text-copy on media.
 *  2. Blocks save, view-source, print and developer-tool shortcuts.
 *  3. Screenshot deterrent: PrintScreen, Win+Shift+S and Cmd+Shift+3/4/5
 *     black out the page and wipe the clipboard.
 *  4. Screen-recording deterrent: when the page loses focus or the tab is
 *     hidden, all videos pause and every image/video is blacked out.
 *  5. Videos never expose a download, cast or picture-in-picture control,
 *     and carry a moving on-screen watermark (see work.js).
 *
 * Browsers do not let a website fully block operating-system screenshots,
 * screen recorders or a phone camera. These layers make casual copying hard
 * and every copy traceable through the burned-in + moving watermark.
 */
(() => {
  const root = document.documentElement;
  root.classList.add("rs-protected");

  // Viewing pass checked by .htaccess: MP4s only stream to visitors who
  // opened a page of this site (direct links / other websites get 403).
  try {
    document.cookie =
      "rs_view=1; path=/; max-age=86400; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
  } catch (_) {}

  /* ---------- shield overlay ---------- */
  const shield = document.createElement("div");
  shield.className = "rs-shield";
  shield.setAttribute("aria-hidden", "true");
  shield.innerHTML =
    '<div><strong>RUDRAYAAN STUDIOS</strong><span>Protected portfolio content</span><small>Click anywhere to continue viewing</small></div>';
  const mountShield = () => document.body && document.body.append(shield);
  if (document.body) mountShield();
  else document.addEventListener("DOMContentLoaded", mountShield);

  const pauseAll = () =>
    document.querySelectorAll("video").forEach((v) => v.pause());
  let hideTimer = 0;
  const showShield = (ms) => {
    pauseAll();
    root.classList.add("rs-shielded");
    clearTimeout(hideTimer);
    if (ms) hideTimer = setTimeout(hideShield, ms);
  };
  const hideShield = () => {
    clearTimeout(hideTimer);
    root.classList.remove("rs-shielded");
  };
  shield.addEventListener("click", hideShield);
  window.rsShield = { show: showShield, hide: hideShield };

  const wipeClipboard = () => {
    try {
      navigator.clipboard &&
        navigator.clipboard
          .writeText("© Rudrayaan Studios — protected content.")
          .catch(() => {});
    } catch (_) {}
  };

  /* ---------- 1. media interactions ---------- */
  const media = "video, img, picture, canvas, .rs-media, .film-card, .cat-card, .client-artwork";
  document.addEventListener("contextmenu", (e) => {
    // Allow the menu in form fields only.
    if (!e.target.closest("input, textarea, select")) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => {
    if (e.target.closest(media)) e.preventDefault();
  });
  document.addEventListener("selectstart", (e) => {
    if (e.target.closest && e.target.closest(media)) e.preventDefault();
  });
  const lockImages = () =>
    document.querySelectorAll("img").forEach((img) => {
      img.draggable = false;
      img.setAttribute("draggable", "false");
    });
  document.addEventListener("DOMContentLoaded", lockImages);
  new MutationObserver(lockImages).observe(root, {
    childList: true,
    subtree: true,
  });

  /* ---------- 2 & 3. keyboard ---------- */
  document.addEventListener(
    "keydown",
    (e) => {
      const k = (e.key || "").toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      // Screenshot chords: Cmd+Shift (macOS 3/4/5), Win+Shift+S, Ctrl+PrtSc …
      if (k === "printscreen" || (e.metaKey && e.shiftKey) || (e.metaKey && k === "shift") || (e.shiftKey && k === "meta")) {
        wipeClipboard();
        showShield(2500);
        if (k === "printscreen") e.preventDefault();
        return;
      }
      const blocked =
        k === "f12" ||
        (mod && ["s", "u", "p"].includes(k)) ||
        (mod && e.shiftKey && ["i", "j", "c"].includes(k)) ||
        (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(k));
      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  document.addEventListener("keyup", (e) => {
    if ((e.key || "").toLowerCase() === "printscreen") {
      wipeClipboard();
      showShield(2500);
    }
  });

  /* ---------- 4. focus / visibility ---------- */
  // Snipping tools, recorders and app switches take focus from the page.
  window.addEventListener("blur", () => showShield());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) showShield();
  });
  window.addEventListener("focus", () => setTimeout(hideShield, 350));

  /* ---------- printing ---------- */
  window.addEventListener("beforeprint", () => showShield());
  window.addEventListener("afterprint", hideShield);

  /* ---------- 5. video hardening ---------- */
  const hardenVideo = (v) => {
    if (v.dataset.rsHardened) return;
    v.dataset.rsHardened = "1";
    v.setAttribute("controlslist", "nodownload noremoteplayback noplaybackrate nofullscreen");
    v.setAttribute("disablepictureinpicture", "");
    v.setAttribute("disableremoteplayback", "");
    v.disablePictureInPicture = true;
    v.addEventListener("enterpictureinpicture", () => {
      document.exitPictureInPicture && document.exitPictureInPicture().catch(() => {});
    });
  };
  const hardenAll = () => document.querySelectorAll("video").forEach(hardenVideo);
  document.addEventListener("DOMContentLoaded", hardenAll);
  new MutationObserver(hardenAll).observe(root, { childList: true, subtree: true });
})();
