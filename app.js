const stageEl = document.querySelector(".stage");
const bookEl = document.getElementById("book");
const pageInfo = document.getElementById("pageInfo");

const pages = [
  "pages/1.png",
  "pages/2.png",
  "pages/3.png",
  "pages/4.png",
  "pages/5.png",
  "pages/6.png",
  "pages/7.png",
  "pages/8.png",
  "pages/9.png",
  "pages/10.png",
  "pages/11.png",
  "pages/12.png",
  "pages/13.png",
  "pages/14.png",
  "pages/15.png",
  "pages/16.png",
  "pages/17.png",
  "pages/18.png",
  "pages/19.png",
  "pages/20.png",
  "pages/21.png",
  "pages/22.png",
  "pages/23.png",
  "pages/24.png",
  "pages/25.png",
  "pages/26.png",
  "pages/27.png",
  "pages/28.png",
  "pages/29.png",
  "pages/30.png",
  "pages/31.png",
  "pages/32.png",
  "pages/33.png",
  "pages/34.png",
  "pages/35.png",
  "pages/36.png",
  "pages/37.png",
  "pages/38.png",
  "pages/39.png",
  "pages/40.png",
  "pages/41.png",
  "pages/42.png"
];

const pageFlip = new St.PageFlip(bookEl, {
  width: 450,
  height: 640,
  size: "stretch",
  minWidth: 280,
  maxWidth: 900,
  minHeight: 380,
  maxHeight: 1200,
  showCover: true,
  drawShadow: true,
  maxShadowOpacity: 0.5,
  flippingTime: 800,
  useMouseEvents: true,
  mobileScrollSupport: true
});

pageFlip.loadFromImages(pages);
if (bookEl) bookEl.classList.add("is-cover");
if (stageEl) stageEl.classList.add("is-cover-stage");

const updateIndicator = () => {
  const current = pageFlip.getCurrentPageIndex() + 1;
  const total = pageFlip.getPageCount();
  if (pageInfo) pageInfo.textContent = `${current} / ${total}`;
};

const updateBookOffset = () => {
  const index = pageFlip.getCurrentPageIndex();
  const total = pageFlip.getPageCount();

  if (bookEl) bookEl.classList.remove("is-cover", "is-open", "is-back");
  if (stageEl) stageEl.classList.remove("is-cover-stage", "is-open-stage", "is-back-stage");

  if (index === 0) {
    if (bookEl) bookEl.classList.add("is-cover");
    if (stageEl) stageEl.classList.add("is-cover-stage");
  } else if (total > 0 && index >= total - 1 && total % 2 === 0) {
    if (bookEl) bookEl.classList.add("is-back");
    if (stageEl) stageEl.classList.add("is-back-stage");
  } else {
    if (bookEl) bookEl.classList.add("is-open");
    if (stageEl) stageEl.classList.add("is-open-stage");
  }
};

pageFlip.on("init", () => {
  updateIndicator();
  updateBookOffset();
  requestAnimationFrame(updateBookOffset);
});

pageFlip.on("flip", () => {
  updateIndicator();
  updateBookOffset();
});

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
if (prevBtn) prevBtn.addEventListener("click", () => pageFlip.flipPrev("bottom"));
if (nextBtn) nextBtn.addEventListener("click", () => pageFlip.flipNext("bottom"));
