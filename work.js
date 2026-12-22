/* Rudrayaan Studios — portfolio page renderer (work.html). */
(() => {
  const cats = window.RS_PORTFOLIO, all = window.RS_VIDEOS;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmt = { vertical: "9:16", landscape: "16:9", wide: "LED" };

  /* menu */
  const menu = document.querySelector("#menu"), nav = document.querySelector("#nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

  /* stats */
  document.querySelector("[data-stat=videos]").textContent = all.length;
  document.querySelector("[data-stat=projects]").textContent = cats.reduce((n, c) => n + c.projects.length, 0);
  document.querySelector("[data-stat=categories]").textContent = cats.length;

  /* tabs */
  const tabs = document.querySelector(".work-tabs");
  tabs.innerHTML =
    `<button type="button" data-tab="all" aria-pressed="true">All work <span>${all.length}</span></button>` +
    cats
      .map((c) => {
        const n = all.filter((v) => v.category === c).length;
        return `<button type="button" data-tab="${c.id}" aria-pressed="false">${esc(c.short)} <span>${n}</span></button>`;
      })
      .join("");

  /* sections */
  const card = (v) => `
    <button type="button" class="film-card" data-format="${v.format}" data-src="${esc(v.src)}" aria-haspopup="dialog"
      aria-label="Play ${esc(v.title)} — ${esc(v.version)}">
      <span class="film-poster rs-media">
        <img src="${esc(v.poster)}" alt="" loading="lazy" decoding="async" />
        <span class="film-tag">${esc(v.version)}</span>
        <span class="film-time">${esc(v.duration)} · ${fmt[v.format]}</span>
        <span class="film-play" aria-hidden="true"><i>▶</i></span>
      </span>
      <span class="film-caption"><strong>${esc(v.title)}</strong><small>${esc(v.version)}</small></span>
    </button>`;

  const wrap = document.querySelector("#collection");
  wrap.innerHTML = cats
    .map((c) => {
      const vids = all.filter((v) => v.category === c);
      return `
      <section class="work-cat" id="${c.id}" data-cat="${c.id}" style="--accent:${c.accent}" aria-labelledby="t-${c.id}">
        <div class="work-cat-head">
          <div class="work-cat-index">${c.index}</div>
          <div>
            <p class="eyebrow">${esc(c.tagline.toUpperCase())}</p>
            <h2 id="t-${c.id}">${esc(c.title)}</h2>
          </div>
          <div class="work-cat-side">
            <p>${esc(c.lede)}</p>
            <ul class="work-cat-services">${c.services.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <span class="work-cat-count">${c.projects.length} project${c.projects.length > 1 ? "s" : ""} · ${vids.length} film${vids.length > 1 ? "s" : ""}</span>
          </div>
        </div>
        ${c.projects
          .map(
            (p, pi) => `
          <article class="work-project">
            <div class="work-project-head">
              <span>${c.index}.${String(pi + 1).padStart(2, "0")}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.about)}</p>
            </div>
            <div class="film-grid" data-formats="${[...new Set(p.videos.map((v) => v.format))].join(" ")}">
              ${all.filter((v) => v.project === p).map(card).join("")}
            </div>
          </article>`,
          )
          .join("")}
      </section>`;
    })
    .join("");

  /* playback: playlist = the category the card belongs to */
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".film-card");
    if (!btn) return;
    const v = all.find((x) => x.src === btn.dataset.src);
    const list = all.filter((x) => x.category === v.category);
    window.RSPlayer.open(list, list.indexOf(v));
  });
  document.querySelector("[data-play-featured]").addEventListener("click", () => {
    const list = all.filter((x) => x.category.id === "award-shows");
    window.RSPlayer.open(list, 0);
  });

  /* tab filtering */
  const sections = [...document.querySelectorAll(".work-cat")];
  const select = (id, scroll) => {
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tab === id)));
    sections.forEach((s) => (s.hidden = id !== "all" && s.dataset.cat !== id));
    if (scroll) document.querySelector("#collection-top").scrollIntoView({ behavior: "smooth" });
  };
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    select(b.dataset.tab, true);
    history.replaceState(null, "", b.dataset.tab === "all" ? "work.html" : "#" + b.dataset.tab);
  });
  const fromHash = () => {
    const id = location.hash.slice(1);
    if (cats.some((c) => c.id === id)) select(id, true);
  };
  fromHash();
  window.addEventListener("hashchange", fromHash);

  /* reveal */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], {
            duration: 700,
            easing: "cubic-bezier(.2,.7,.2,1)",
          });
          io.unobserve(en.target);
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".work-project, .work-cat-head").forEach((el) => io.observe(el));
  }
})();
