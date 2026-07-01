const gifField = document.getElementById("gifField");

const gifs = [
  "media/cat1.gif",
  "media/cat2.gif",
  "media/cat3.gif",
  "media/cat4.gif"
];

const GIF_COUNT = 14;
const GIF_SIZE = 210;
const PADDING = 30;
const TITLE_SAFE_ZONE = 130;
const MIN_GAP = 25;

const placed = [];

function overlaps(x, y) {
  return placed.some((item) => {
    return !(
      x + GIF_SIZE + MIN_GAP < item.x ||
      x > item.x + GIF_SIZE + MIN_GAP ||
      y + GIF_SIZE + MIN_GAP < item.y ||
      y > item.y + GIF_SIZE + MIN_GAP
    );
  });
}

for (let i = 0; i < GIF_COUNT; i++) {
  let x, y;
  let attempts = 0;

  do {
    x = Math.random() * (window.innerWidth - GIF_SIZE - PADDING * 2) + PADDING;
    y =
      Math.random() *
        (window.innerHeight - GIF_SIZE - TITLE_SAFE_ZONE - PADDING) +
      TITLE_SAFE_ZONE;

    attempts++;
  } while (overlaps(x, y) && attempts < 1000);

  placed.push({ x, y });

  const img = document.createElement("img");
  img.src = gifs[i % gifs.length];
  img.className = "random-cat-gif";
  img.style.left = `${x}px`;
  img.style.top = `${y}px`;

  gifField.appendChild(img);
}