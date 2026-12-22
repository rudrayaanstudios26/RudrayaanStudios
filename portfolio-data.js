/*
 * Rudrayaan Studios — portfolio catalogue (single source of truth).
 *
 * Structure:  CATEGORY  →  PROJECT  →  VIDEOS
 * Files:      assets/videos/<category-id>/<file>.mp4
 *             assets/posters/<category-id>/<file>.jpg
 *
 * To add a video: drop the web MP4 + poster JPG into the category folders
 * and add one entry below. Both the homepage and work.html update themselves.
 * format: "vertical" (9:16) | "landscape" (16:9) | "wide" (LED / ultra-wide)
 */
window.RS_PORTFOLIO = [
  {
    id: "ai-visual-worlds",
    index: "01",
    title: "AI Films & Visual Worlds",
    short: "AI Films",
    tagline: "Imagination, brought to life.",
    lede:
      "Cinematic stories built with AI — historical epics, forest legends and worlds that feel beyond the ordinary. Each project is directed with a clear visual language and a consistent story.",
    services: ["AI video", "Visual development", "Bilingual versions", "Sound & edit"],
    accent: "#7fa58a",
    projects: [
      {
        title: "Lord of the Western Sea",
        about:
          "An AI historical film set in the age of sail and empire — produced in English and Kannada versions.",
        videos: [
          { file: "lord-of-the-western-sea-english", title: "Lord of the Western Sea", version: "English", duration: "1:56", format: "landscape" },
          { file: "lord-of-the-western-sea-kannada", title: "Lord of the Western Sea", version: "Kannada", duration: "1:56", format: "landscape" },
        ],
      },
      {
        title: "Vikruta Veerappan",
        about:
          "A vertical AI series exploring forest shadows, pursuit and suspense — a cinematic trailer followed by four selected videos.",
        videos: [
          { file: "vikruta-veerappan-trailer", poster: "vikruta-veerappan", title: "Vikruta Veerappan", version: "Trailer", duration: "0:49", format: "vertical" },
          { file: "veerappan-1", title: "Vikruta Veerappan", version: "Video 01", duration: "1:56", format: "vertical" },
          { file: "veerappan-5", title: "Vikruta Veerappan", version: "Video 05", duration: "1:54", format: "vertical" },
          { file: "veerappan-18", title: "Vikruta Veerappan", version: "Video 18", duration: "1:35", format: "vertical" },
          { file: "veerappan-19", title: "Vikruta Veerappan", version: "Video 19", duration: "1:39", format: "vertical" },
        ],
      },
    ],
  },
  {
    id: "celebration-ai",
    index: "02",
    title: "Celebration AI Videos",
    short: "Celebrations",
    tagline: "Moments, made mythic.",
    lede:
      "Personalised AI films for celebrations and devotion — divine imagery, cosmic scale and a story written around the people at the heart of the occasion.",
    services: ["Personalised AI film", "Devotional visuals", "Music & narration", "Event screening"],
    accent: "#d08a4a",
    projects: [
      {
        title: "Ekasmai",
        about: "A devotional celebration film where divine imagery and a personal tribute come together in one cinematic piece.",
        videos: [{ file: "ekasmai", title: "Ekasmai", version: "Celebration film", duration: "1:52", format: "landscape" }],
      },
      {
        title: "Vishvak CK",
        about: "A cosmic celebration film that weaves mythology and the planets into a one-of-a-kind personal story.",
        videos: [{ file: "vishvak-ck", title: "Vishvak CK", version: "Celebration film", duration: "3:05", format: "landscape" }],
      },
    ],
  },
  {
    id: "award-shows",
    index: "03",
    title: "Award Shows & Events",
    short: "Award Shows",
    tagline: "The night, the stage, the story.",
    lede:
      "Trailers, nomination films, stage LED content and promos for award ceremonies — including the Chandanavana Film Critics Academy Awards.",
    services: ["Show trailers", "Nomination AVs", "Stage LED content", "Social promos"],
    accent: "#c8ad72",
    projects: [
      {
        title: "Chandanavana Film Critics Awards 2025",
        about: "The official trailer for the Chandanavana Film Critics Academy Awards — stars, winners and the moments of the night.",
        videos: [{ file: "cfca-trailer-2025", title: "CFCA Awards 2025", version: "Official trailer", duration: "4:00", format: "landscape" }],
      },
      {
        title: "Best Debut Producer — ಅತ್ಯುತ್ತಮ ಚೊಚ್ಚಲ ನಿರ್ಮಾಪಕ",
        about: "A nomination film for the Chandanavana Film Critics Awards 2026, presenting each nominee on the show’s signature frame.",
        videos: [{ file: "best-debut-producer", title: "Best Debut Producer", version: "Nomination film", duration: "1:32", format: "landscape" }],
      },
      {
        title: "Best Minister — Leader Awards 2025",
        about: "Ultra-wide stage LED content designed for the Leader Awards 2025 ceremony.",
        videos: [{ file: "best-minister", title: "Best Minister", version: "Stage LED · Leader Awards 2025", duration: "0:44", format: "wide" }],
      },
      {
        title: "Award Promo — ಭಾಗ 1 & 2",
        about: "A tight 10-second social promo in two parts, built to announce the show.",
        videos: [{ file: "promo-part-1-2", title: "Award Promo", version: "10-sec promo · Part 1 & 2", duration: "0:15", format: "landscape" }],
      },
    ],
  },
  {
    id: "ugc",
    index: "04",
    title: "UGC & Brand Content",
    short: "UGC & Brands",
    tagline: "Built for the scroll. Made to stay.",
    lede:
      "Creator-led vertical ads with a strong hook, real voices and Kannada-first storytelling — made for Reels, Shorts and performance campaigns.",
    services: ["Scripts & hooks", "Creator casting", "UGC shoot", "Vertical edit & captions"],
    accent: "#9d7be0",
    projects: [
      {
        title: "Ghar Soaps",
        about: "Ayurveda + science, told by real creators — two UGC ads for Ghar Soaps.",
        videos: [
          { file: "ghar-shop-krishna", title: "Ghar Soaps", version: "Ad 05 · Krishna", duration: "0:59", format: "vertical" },
          { file: "ghar-soap-gautham", title: "Ghar Soaps", version: "Ad 03 · Gautham", duration: "0:58", format: "vertical" },
        ],
      },
      {
        title: "Sanfe",
        about: "A personal-care UGC ad that opens with a scroll-stopping hook and lands the product benefit.",
        videos: [{ file: "sanfe-gautham", title: "Sanfe", version: "Script 02 · Gautham", duration: "1:18", format: "vertical" }],
      },
      {
        title: "Super Nova",
        about: "A classroom-to-confidence story told in a creator-style vertical format.",
        videos: [{ file: "super-nova", title: "Super Nova", version: "Ad 01", duration: "1:06", format: "vertical" }],
      },
    ],
  },
];

/* Flattened helpers used by both pages. */
window.RS_VIDEOS = window.RS_PORTFOLIO.flatMap((cat) =>
  cat.projects.flatMap((project) =>
    project.videos.map((v) => ({
      ...v,
      category: cat,
      project,
      src: "assets/videos/" + cat.id + "/" + v.file + ".mp4",
      poster: "assets/posters/" + cat.id + "/" + (v.poster || v.file) + ".jpg",
    })),
  ),
);
