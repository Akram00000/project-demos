import { demos } from "./catalog.js";

const get = (id) => document.getElementById(id);

function node(tag, content, className) {
  const element = document.createElement(tag);
  if (content) element.textContent = content;
  if (className) element.className = className;
  return element;
}

function link(text, href) {
  const item = node("a", text);
  item.href = href;
  return item;
}

function renderCatalog() {
  for (const demo of demos) {
    const card = node("article", null, "card");
    const open = link("Open demo →", `?project=${demo.id}`);
    open.setAttribute("aria-label", `Open demo for ${demo.title}`);
    card.append(
      node("p", demo.kind, "category"),
      node("h2", demo.title),
      node("p", demo.summary),
      open,
    );
    get("demo-cards").append(card);
  }
}

function renderMedia(media) {
  get("media-title").textContent = media.title;
  get("media-description").textContent = media.description;
  if (media.video) {
    const video = node("video");
    video.src = media.video;
    video.controls = true;
    video.preload = "metadata";
    video.muted = media.muted === true;
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-label", media.title);
    video.append(link("Download video", media.video));
    get("media-content").append(video);
  } else {
    const gallery = node("div", null, "prototype");
    for (const [source, label] of media.images) {
      const figure = node("figure");
      const image = node("img");
      image.src = source;
      image.alt = label;
      image.loading = "lazy";
      figure.append(image, node("figcaption", label));
      gallery.append(figure);
    }
    get("media-content").append(gallery);
  }
  get("media").hidden = false;
}

function renderResult(demo) {
  const [heading, ...rows] = demo.run(Number(get("scenario").value));
  const list = node("dl");
  for (const [label, value] of rows) {
    const row = node("div");
    row.append(node("dt", label), node("dd", value));
    list.append(row);
  }
  get("result").replaceChildren(node("h3", heading), list);
}

function renderDemo(demo) {
  get("catalog").hidden = true;
  get("detail").hidden = false;
  document.title = `${demo.title} Demo · Akram Benamrane`;
  get("demo-category").textContent = demo.kind;
  get("demo-title").textContent = demo.title;
  get("demo-description").textContent = demo.summary;
  get("exercise-title").textContent = demo.exercise;
  get("exercise-description").textContent = demo.note;
  get("scenario-label").textContent = demo.label;
  demo.choices.forEach((choice, index) => {
    const entry = node("option", choice);
    entry.value = index;
    get("scenario").append(entry);
  });
  if (demo.repo) {
    get("demo-links").append(link("Source on GitHub", `https://github.com/Akram00000/${demo.repo}`));
  }
  if (demo.live) {
    get("demo-links").append(link(demo.live.label, demo.live.url));
  }
  if (demo.media) renderMedia(demo.media);
  renderResult(demo);
  get("scenario-form").addEventListener("submit", (event) => {
    event.preventDefault();
    renderResult(demo);
  });
}

const slug = new URLSearchParams(location.search).get("project");
const selected = demos.find(({ id }) => id === slug);
if (selected) renderDemo(selected);
else renderCatalog();
