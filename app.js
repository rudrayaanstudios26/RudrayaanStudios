/* Rudrayaan Studios — homepage behaviour. */
const menu = document.querySelector("#menu"),
  nav = document.querySelector("#nav");
menu.onclick = () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
nav.querySelectorAll("a").forEach(
  (a) =>
    (a.onclick = () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }),
);

/* ---------- portfolio categories + featured films ---------- */
(() => {
  const cats = window.RS_PORTFOLIO, all = window.RS_VIDEOS;
  if (!cats) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmt = { vertical: "9:16", landscape: "16:9", wide: "LED" };
  document.querySelector("[data-stat=videos]").textContent = all.length;
  document.querySelector("[data-stat=projects]").textContent = cats.reduce((n, c) => n + c.projects.length, 0);

  document.querySelector("#cat-cards").innerHTML = cats
    .map((c) => {
      const vids = all.filter((v) => v.category === c);
      // one poster per project for the collage (max 3)
      const posters = c.projects.slice(0, 3).map((p) => vids.find((v) => v.project === p).poster);
      return `
      <a class="cat-card" href="work.html#${c.id}" style="--accent:${c.accent}">
        <span class="cat-card-media rs-media" data-n="${posters.length}">${posters.map((src) => `<img src="${esc(src)}" alt="" loading="lazy" decoding="async" />`).join("")}</span>
        <span class="cat-card-top"><span>${c.index} / CATEGORY</span><b>${vids.length} FILMS</b></span>
        <div class="cat-card-body">
          <h3>${esc(c.title)}<em>${esc(c.tagline)}</em></h3>
          <p>${esc(c.projects.map((p) => p.title.split(" — ")[0]).join(" · "))}</p>
          <span class="cat-card-foot"><span>${esc(c.services.slice(0, 2).join(" / "))}</span><span>Explore ↗</span></span>
        </div>
      </a>`;
    })
    .join("");

  const featured = ["cfca-trailer-2025", "lord-of-the-western-sea-english", "ghar-shop-krishna"].map((f) => all.find((v) => v.file === f)).filter(Boolean);
  const grid = document.querySelector("#featured-films");
  grid.innerHTML = featured
    .map(
      (v) => `
    <button type="button" class="film-card" data-format="${v.format}" data-src="${esc(v.src)}" style="--accent:${v.category.accent}" aria-haspopup="dialog" aria-label="Play ${esc(v.title)} — ${esc(v.version)}">
      <span class="film-poster rs-media">
        <img src="${esc(v.poster)}" alt="" loading="lazy" decoding="async" />
        <span class="film-tag">${esc(v.category.short)}</span>
        <span class="film-time">${esc(v.duration)} · ${fmt[v.format]}</span>
        <span class="film-play" aria-hidden="true"><i>▶</i></span>
      </span>
      <span class="film-caption"><strong>${esc(v.title)}</strong><small>${esc(v.version)}</small></span>
    </button>`,
    )
    .join("");
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".film-card");
    if (!b) return;
    window.RSPlayer.open(featured, featured.findIndex((v) => v.src === b.dataset.src));
  });
})();

/* ---------- motion ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
window.motionPaused = reduce.matches;
const motion = document.querySelector("#motion");
function syncMotion() {
  document.body.classList.toggle("paused", window.motionPaused);
  motion.textContent = window.motionPaused ? "Play motion ▷" : "Pause motion Ⅱ";
  motion.setAttribute("aria-pressed", window.motionPaused);
}
syncMotion();
motion.onclick = () => {
  window.motionPaused = !window.motionPaused;
  syncMotion();
};
reduce.addEventListener("change", (e) => {
  window.motionPaused = e.matches;
  syncMotion();
});

/* ---------- project brief ---------- */
document.querySelector("#brief").onsubmit = (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text =
    "RUDRAYAAN STUDIOS — PROJECT BRIEF\n\n" +
    [...d].map(([k, v]) => k.toUpperCase() + ": " + (v || "To be discussed")).join("\n\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "Rudrayaan-Project-Brief.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector("#status").textContent =
    "Your brief is ready. Share the downloaded file with the studio. It has not been submitted online.";
};

/* ---------- reveal ---------- */
const reveals = document.querySelectorAll(".section h2,.cat-card,.steps article,.client-logo");
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        if (!window.motionPaused)
          e.target.animate(
            [
              { opacity: 0.15, transform: "translateY(25px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 750, easing: "cubic-bezier(.2,.7,.2,1)" },
          );
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
reveals.forEach((el) => observer.observe(el));
