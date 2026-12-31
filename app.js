const pages = [
  "pages/01.png",
  "pages/02.png"
  // complétez jusqu'à votre dernière page (ex. 42.png)
];

const bookEl = document.getElementById("book");
const pageInfo = document.getElementById("pageInfo");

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

const updateIndicator = () => {
  const current = pageFlip.getCurrentPageIndex() + 1;
  const total = pageFlip.getPageCount();
  if (pageInfo) pageInfo.textContent = `${current} / ${total}`;
};

const updateBookOffset = () => {
  const index = pageFlip.getCurrentPageIndex();
  const total = pageFlip.getPageCount();

  bookEl.classList.remove("is-cover", "is-open", "is-back");

  if (index === 0) {
    bookEl.classList.add("is-cover");
  } else if (index >= total - 1 && total % 2 === 0) {
    bookEl.classList.add("is-back");
  } else {
    bookEl.classList.add("is-open");
  }
};

pageFlip.on("init", () => {
  updateIndicator();
  updateBookOffset();
});

pageFlip.on("flip", () => {
  updateIndicator();
  updateBookOffset();
});

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
if (prevBtn) prevBtn.addEventListener("click", () => pageFlip.flipPrev("bottom"));
if (nextBtn) nextBtn.addEventListener("click", () => pageFlip.flipNext("bottom"));
