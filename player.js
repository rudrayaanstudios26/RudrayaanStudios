/*
 * Rudrayaan Studios — protected video player.
 * RSPlayer.open(list, index): list is an array from window.RS_VIDEOS.
 * Fullscreen is applied to the stage (not the <video>), so the moving
 * watermark stays on screen in fullscreen and in any screen recording.
 */
(() => {
  const formatLabel = { vertical: "Vertical · 9:16", landscape: "Widescreen · 16:9", wide: "Ultra-wide · Stage LED" };
  const dialog = document.createElement("dialog");
  dialog.className = "rs-player";
  dialog.setAttribute("aria-labelledby", "rs-player-title");
  dialog.innerHTML = `
    <button class="rs-player-close" type="button" aria-label="Close video">×</button>
    <div class="rs-player-grid">
      <div class="rs-stage rs-media">
        <video playsinline preload="metadata" controls></video>
        <div class="rs-watermark" aria-hidden="true">RUDRAYAAN STUDIOS · PREVIEW</div>
        <button class="rs-fs" type="button" aria-label="Full screen">⤢</button>
      </div>
      <div class="rs-player-info">
        <p class="eyebrow rs-player-cat"></p>
        <h2 id="rs-player-title"></h2>
        <p class="rs-player-version"></p>
        <p class="rs-player-about"></p>
        <dl>
          <div><dt>Project</dt><dd class="rs-d-project"></dd></div>
          <div><dt>Duration</dt><dd class="rs-d-duration"></dd></div>
          <div><dt>Format</dt><dd class="rs-d-format"></dd></div>
        </dl>
        <p class="rs-player-status" role="status"></p>
        <div class="rs-player-nav">
          <button type="button" class="rs-prev">← Previous</button>
          <span class="rs-count"></span>
          <button type="button" class="rs-next">Next →</button>
        </div>
        <a class="submit rs-player-cta" href="index.html#contact">Discuss a similar project <span>↗</span></a>
      </div>
    </div>`;
  document.body.append(dialog);

  const $ = (s) => dialog.querySelector(s);
  const video = $("video"), stage = $(".rs-stage"), mark = $(".rs-watermark"), status = $(".rs-player-status");
  let list = [], current = 0, markTimer = 0;

  const stamp = () => {
    const d = new Date();
    return "RUDRAYAAN STUDIOS · PREVIEW · " + d.toLocaleDateString("en-IN") + " " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };
  const moveMark = () => {
    mark.textContent = stamp();
    // Keep the mark inside the visible picture (object-fit: contain area).
    const sr = stage.getBoundingClientRect(), vr = video.getBoundingClientRect();
    let x = vr.left - sr.left, y = vr.top - sr.top, w = vr.width, h = vr.height;
    if (video.videoWidth && video.videoHeight) {
      const s = Math.min(w / video.videoWidth, h / video.videoHeight);
      const pw = video.videoWidth * s, ph = video.videoHeight * s;
      x += (w - pw) / 2; y += (h - ph) / 2; w = pw; h = ph;
    }
    mark.style.maxWidth = Math.max(120, w - 16) + "px";
    const mw = mark.offsetWidth, mh = mark.offsetHeight;
    mark.style.left = x + 8 + Math.random() * Math.max(0, w - mw - 16) + "px";
    mark.style.top = y + 8 + Math.random() * Math.max(0, h - mh - 60) + "px";
  };

  function load(i) {
    current = i;
    const v = list[i];
    status.textContent = "";
    video.pause();
    stage.dataset.format = v.format;
    dialog.dataset.format = v.format;
    $(".rs-player-cat").textContent = v.category.index + " / " + v.category.title.toUpperCase();
    $("#rs-player-title").textContent = v.title;
    $(".rs-player-version").textContent = v.version;
    $(".rs-player-about").textContent = v.project.about;
    $(".rs-d-project").textContent = v.project.title;
    $(".rs-d-duration").textContent = v.duration;
    $(".rs-d-format").textContent = formatLabel[v.format] || "";
    $(".rs-count").textContent = String(i + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
    $(".rs-prev").disabled = i === 0;
    $(".rs-next").disabled = i === list.length - 1;
    $(".rs-prev").hidden = $(".rs-next").hidden = $(".rs-count").hidden = list.length < 2;
    video.poster = v.poster;
    video.src = v.src;
    if (!dialog.open) dialog.showModal();
    moveMark();
    video.play().catch(() => {
      if (dialog.open) status.textContent = "Press play to start the film.";
    });
  }

  window.RSPlayer = {
    open(items, index = 0) {
      list = items;
      load(index);
    },
  };

  $(".rs-prev").addEventListener("click", () => current > 0 && load(current - 1));
  $(".rs-next").addEventListener("click", () => current < list.length - 1 && load(current + 1));
  $(".rs-player-close").addEventListener("click", () => dialog.close());
  $(".rs-player-cta").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  video.addEventListener("play", () => {
    clearInterval(markTimer);
    markTimer = setInterval(moveMark, 4000);
  });
  video.addEventListener("pause", () => clearInterval(markTimer));
  video.addEventListener("loadedmetadata", moveMark);
  video.addEventListener("ended", () => {
    if (current < list.length - 1) load(current + 1);
  });
  video.addEventListener("error", () => {
    if (video.getAttribute("src")) status.textContent = "This film could not load. Please check your connection and try again.";
  });
  // Stage fullscreen keeps watermark visible; block native video fullscreen.
  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
    else if (stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
  };
  $(".rs-fs").addEventListener("click", toggleFs);
  video.addEventListener("dblclick", (e) => {
    e.preventDefault();
    toggleFs();
  });
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement === video) document.exitFullscreen().then(() => stage.requestFullscreen()).catch(() => {});
    setTimeout(moveMark, 50);
  });
  video.addEventListener("webkitbeginfullscreen", () => {
    // iOS Safari only supports native fullscreen; the burned-in mark remains.
  });
})();
