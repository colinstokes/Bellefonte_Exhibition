const ASSET_BASE = "./mindscape_outputs";

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  }
  for (const child of children) node.appendChild(child);
  return node;
}

function card({ title, file }) {
  const src = `${ASSET_BASE}/${file}`;
  const img = el("img", { loading: "lazy", src, alt: title });
  const links = el("div", { class: "card__links" }, [
    el("a", { href: src, target: "_blank", rel: "noreferrer" }, [document.createTextNode("Open")]),
    el("a", { href: src, download: "" }, [document.createTextNode("Download")]),
  ]);
  const caption = el("figcaption", {}, [
    el("div", { class: "card__title" }, [document.createTextNode(title)]),
    links,
  ]);
  return el("figure", { class: "card" }, [img, caption]);
}

function setVideoSources(video, mp4, onFailure) {
  const webm = mp4.replace(/\.mp4$/, ".webm");
  const fallback = el("source", { src: `${ASSET_BASE}/${webm}`, type: 'video/webm; codecs="vp8, vorbis"' });
  if (onFailure) {
    fallback.addEventListener("error", () => {
      if (video.contains(fallback)) onFailure();
    });
  }
  video.replaceChildren(
    el("source", { src: `${ASSET_BASE}/${mp4}`, type: 'video/mp4; codecs="avc1.640028, mp4a.40.2"' }),
    fallback,
  );
}

function panel({ name, mp4, wav, scoreCsv, composer, reference, thumbs = [] }) {
  const actions = el("div", { class: "panel__actions" }, [
    el("a", { href: `${ASSET_BASE}/${mp4}`, download: "" }, [document.createTextNode("MP4")]),
    el("a", { href: `${ASSET_BASE}/${mp4.replace(/\.mp4$/, ".webm")}`, download: "" }, [document.createTextNode("WebM")]),
    el("a", { href: `${ASSET_BASE}/${wav}`, download: "" }, [document.createTextNode("WAV")]),
    el("a", { href: `${ASSET_BASE}/${scoreCsv}`, download: "" }, [document.createTextNode("Score CSV")]),
  ]);

  const head = el("div", { class: "panel__head" }, [
    el("h3", {}, [document.createTextNode(name)]),
    actions,
  ]);

  const video = el("video", { controls: "", preload: "metadata" });
  setVideoSources(video, mp4);
  const fullscreen = el("button", {
    class: "panel__fullscreen",
    type: "button",
    onClick: () => {
      if (video.requestFullscreen) video.requestFullscreen();
    },
  }, [document.createTextNode("Open fullscreen")]);
  const media = el("div", { class: "panel__media" }, [video, fullscreen]);

  const mapping = el("div", { class: "panel__mapping" }, [
    el("div", { class: "panel__mapping-meta" }, [
      document.createTextNode(`${composer} · visual reference: ${reference}`),
    ]),
    el("div", { class: "panel__flow" }, [
      el("span", {}, [document.createTextNode("DATA")]),
      el("span", {}, [document.createTextNode("→ SOUND")]),
      el("span", {}, [document.createTextNode("→ IMAGE")]),
    ]),
    el("div", { class: "panel__rules" }, [
      el("span", {}, [document.createTextNode("Stress → pitch → colour")]),
      el("span", {}, [document.createTextNode("CLI/CENI → amplitude → strokes")]),
      el("span", {}, [document.createTextNode("Burnout → rhythm → nodes")]),
    ]),
  ]);

  const thumbsWrap = el(
    "div",
    { class: "panel__thumbs" },
    thumbs.map((t) => {
      const href = `${ASSET_BASE}/${t}`;
      const im = el("img", { loading: "lazy", src: href, alt: `${name} frame` });
      return el("a", { href, target: "_blank", rel: "noreferrer" }, [im]);
    }),
  );

  return el("article", { class: "panel" }, [head, media, mapping, thumbsWrap]);
}

function dl({ title, file }) {
  const href = `${ASSET_BASE}/${file}`;
  return el("a", { class: "dl", href, download: "" }, [
    el("div", { class: "dl__title" }, [document.createTextNode(title)]),
    el("div", { class: "dl__meta" }, [document.createTextNode(file.endsWith(".gz") ? "CSV.GZ" : "CSV")]),
  ]);
}

const dashboardCards = [
  { title: "Dashboard", file: "mindscape_dashboard.png" },
  { title: "Animation", file: "mindscape_animation.gif" },
  { title: "Heatmap", file: "mindscape_heatmap.png" },
];

const dailyCards = [
  { title: "Campus Stress Map", file: "daily_campus_stress_map.png" },
  { title: "CENI Distribution", file: "daily_ceni_distribution.png" },
  { title: "CENI vs Burnout", file: "daily_ceni_vs_burnout.png" },
  { title: "Monthly Stress", file: "daily_monthly_stress.png" },
  { title: "Correlation Matrix", file: "daily_correlation_matrix.png" },
  { title: "Zone Risk", file: "daily_zone_risk.png" },
];

const expressionism = [
  {
    name: "Rothko",
    mp4: "behavioral_expressionism_rothko.mp4",
    wav: "behavioral_expressionism_rothko.wav",
    scoreCsv: "behavioral_expressionism_rothko_score.csv",
    composer: "Feldman",
    reference: "Animated Geometric Heatmap Mosaic",
    thumbs: ["behavioral_expressionism_rothko_mid.png", "behavioral_expressionism_rothko_end.png"],
  },
  {
    name: "Krasner",
    mp4: "behavioral_expressionism_krasner.mp4",
    wav: "behavioral_expressionism_krasner.wav",
    scoreCsv: "behavioral_expressionism_krasner_score.csv",
    composer: "Glass",
    reference: "Vibrant Geometric Stained Glass Lattice",
    thumbs: ["behavioral_expressionism_krasner_mid.png", "behavioral_expressionism_krasner_end.png"],
  },
  {
    name: "Pollock",
    mp4: "behavioral_expressionism_pollock.mp4",
    wav: "behavioral_expressionism_pollock.wav",
    scoreCsv: "behavioral_expressionism_pollock_score.csv",
    composer: "Cage",
    reference: "Fiery Neural Network Constellation",
    thumbs: ["behavioral_expressionism_pollock_mid.png", "behavioral_expressionism_pollock_end.png"],
  },
];

const downloads = [
  { title: "Twin dataset", file: "mindscape_twin_dataset.csv" },
  { title: "Synthetic dataset", file: "mindscape_synthetic_dataset.csv.gz" },
  { title: "Rothko sections", file: "behavioral_expressionism_rothko_sections.csv" },
  { title: "Krasner sections", file: "behavioral_expressionism_krasner_sections.csv" },
  { title: "Pollock sections", file: "behavioral_expressionism_pollock_sections.csv" },
];

const exhibitionAll = [
  {
    group: "expressionism",
    title: "Rothko",
    subtitle: "Behavioral Expressionism · 5-minute data-sound-image composition",
    series: "ROTHKO · ORIGINAL SYNTHETIC ART",
    file: "behavioral_expressionism_rothko_mid.png",
    mp4: "behavioral_expressionism_rothko.mp4",
    wav: "behavioral_expressionism_rothko.wav",
  },
  {
    group: "expressionism",
    title: "Krasner",
    subtitle: "Behavioral Expressionism · 5-minute data-sound-image composition",
    series: "KRASNER · ORIGINAL SYNTHETIC ART",
    file: "behavioral_expressionism_krasner_mid.png",
    mp4: "behavioral_expressionism_krasner.mp4",
    wav: "behavioral_expressionism_krasner.wav",
  },
  {
    group: "expressionism",
    title: "Pollock",
    subtitle: "Behavioral Expressionism · 5-minute data-sound-image composition",
    series: "POLLOCK · ORIGINAL SYNTHETIC ART",
    file: "behavioral_expressionism_pollock_mid.png",
    mp4: "behavioral_expressionism_pollock.mp4",
    wav: "behavioral_expressionism_pollock.wav",
  },
];

function mmss(totalSeconds) {
  const seconds = Math.floor(totalSeconds);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function initExhibition() {
  const video = document.getElementById("exhibit-video");
  const title = document.getElementById("exhibit-title");
  const sub = document.getElementById("exhibit-subtitle");
  const count = document.getElementById("exhibit-count");
  const series = document.getElementById("exhibit-series");
  const timer = document.getElementById("exhibit-timer");
  const mapping = document.getElementById("exhibit-mapping");
  const status = document.getElementById("exhibit-status");

  const openBtn = document.getElementById("open-exhibition");
  const prevBtn = document.getElementById("exhibit-prev");
  const nextBtn = document.getElementById("exhibit-next");
  const toggleBtn = document.getElementById("exhibit-toggle");
  const muteBtn = document.getElementById("exhibit-mute");
  const fullscreenBtn = document.getElementById("exhibit-fullscreen");
  const autoChk = document.getElementById("exhibit-auto");
  const playlist = document.getElementById("exhibit-playlist");
  if (!video || !playlist) return;

  const items = exhibitionAll;
  let index = 0;
  let selectionVersion = 0;
  let sourceFailed = false;
  const minimumDuration = 300;

  function updateTimer() {
    const duration = Number.isFinite(video.duration) ? video.duration : minimumDuration;
    timer.textContent = `${mmss(video.currentTime)} / ${mmss(duration)}`;
  }

  function play() {
    if (sourceFailed) {
      status.textContent = "This browser could not load the video. Open this page in Microsoft Edge or Chrome.";
      return;
    }
    if (Number.isFinite(video.duration) && video.duration < minimumDuration) {
      status.textContent = "This artwork is shorter than five minutes and cannot be played in the exhibition.";
      return;
    }
    const requestedVersion = selectionVersion;
    video.play().catch((error) => {
      if (selectionVersion !== requestedVersion || error.name === "AbortError") return;
      status.textContent = `Playback could not start: ${error.message}. Press play to try again.`;
    });
  }

  function renderPlaylist() {
    playlist.innerHTML = "";
    items.forEach((it, i) => {
      const node = el(
        "button",
        {
          type: "button",
          class: `item${i === index ? " is-active" : ""}`,
          role: "option",
          "aria-selected": i === index ? "true" : "false",
          onClick: () => {
            index = i;
            show(true);
          },
        },
        [
          el("div", { class: "item__idx" }, [document.createTextNode(String(i + 1).padStart(2, "0"))]),
          el("div", { class: "item__text" }, [
            el("div", { class: "item__title" }, [document.createTextNode(it.title)]),
            el("div", { class: "item__sub" }, [document.createTextNode(it.subtitle)]),
          ]),
        ],
      );
      playlist.appendChild(node);
    });
  }

  function show(shouldPlay) {
    const it = items[index];
    selectionVersion += 1;
    sourceFailed = false;
    video.pause();
    video.poster = `${ASSET_BASE}/${it.file}`;
    setVideoSources(video, it.mp4, () => {
      sourceFailed = true;
      video.pause();
      status.textContent = "This browser could not load the video. Open this page in Microsoft Edge or Chrome.";
    });
    video.load();
    mapping.hidden = false;
    title.textContent = it.title;
    sub.textContent = it.subtitle;
    series.textContent = it.series;
    count.textContent = `${index + 1} / ${items.length}`;
    status.textContent = "Press play to start the artwork with sound.";
    updateTimer();
    renderPlaylist();
    if (shouldPlay) play();
  }

  function next(shouldPlay = true) {
    index = (index + 1) % items.length;
    show(shouldPlay);
  }

  function prev() {
    index = (index - 1 + items.length) % items.length;
    show(true);
  }

  openBtn?.addEventListener("click", () => {
    video.muted = false;
    play();
  });
  prevBtn?.addEventListener("click", prev);
  nextBtn?.addEventListener("click", () => next());
  toggleBtn?.addEventListener("click", () => {
    if (video.paused) play();
    else video.pause();
  });
  muteBtn?.addEventListener("click", () => {
    video.muted = !video.muted;
  });
  fullscreenBtn?.addEventListener("click", () => {
    const stage = document.querySelector(".exhibit__stage");
    if (stage?.requestFullscreen) {
      stage.requestFullscreen().catch((error) => {
        status.textContent = `Fullscreen could not be opened: ${error.message}`;
      });
    } else {
      status.textContent = "Fullscreen is not supported in this browser.";
    }
  });
  video.addEventListener("loadedmetadata", () => {
    updateTimer();
    if (!Number.isFinite(video.duration) || video.duration < minimumDuration) {
      video.pause();
      status.textContent = "This artwork must be at least five minutes long to play in the exhibition.";
    }
  });
  video.addEventListener("timeupdate", updateTimer);
  video.addEventListener("play", () => {
    toggleBtn.textContent = "Ⅱ";
    toggleBtn.setAttribute("aria-label", "Pause artwork");
  });
  video.addEventListener("playing", () => {
    status.textContent = video.muted ? "Playing muted." : "Playing synchronized artwork and sound.";
  });
  video.addEventListener("pause", () => {
    toggleBtn.textContent = "▶";
    toggleBtn.setAttribute("aria-label", "Play artwork");
  });
  video.addEventListener("volumechange", () => {
    muteBtn.textContent = video.muted ? "Sound off" : "Sound on";
    muteBtn.setAttribute("aria-label", video.muted ? "Unmute sound" : "Mute sound");
    if (!video.paused) status.textContent = video.muted ? "Playing muted." : "Playing synchronized artwork and sound.";
  });
  video.addEventListener("ended", () => {
    if (autoChk.checked && Number.isFinite(video.duration) && video.duration >= minimumDuration) next();
    else status.textContent = "Artwork complete. Press play to replay or select another artwork.";
  });
  video.addEventListener("error", () => {
    sourceFailed = true;
    status.textContent = "The artwork could not be loaded. Check that the MP4 or WebM file is available and supported.";
  });

  show(false);
}

// Mount
document.getElementById("grid-dashboard")?.append(...dashboardCards.map(card));
document.getElementById("grid-daily")?.append(...dailyCards.map(card));
document.getElementById("stack-expressionism")?.append(...expressionism.map(panel));
document.getElementById("downloads")?.append(...downloads.map(dl));
document.addEventListener("play", (event) => {
  if (!(event.target instanceof HTMLMediaElement)) return;
  document.querySelectorAll("video, audio").forEach((media) => {
    if (media !== event.target) media.pause();
  });
}, true);
initExhibition();
