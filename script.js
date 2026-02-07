/*
    elbi.fun - analog video art

    HOW TO ADD CONTENT:
    1. Drop gifs into backgrounds/ and gifs/ folders
    2. Run: node generate.js
    3. Done — filelist.js gets updated automatically
*/

// backgrounds[] and artGifs[] are loaded from filelist.js

// ── state ──
let currentGifIndex = 0;

// ── DOM ──
const bgA = document.getElementById('bg-a');
const bgB = document.getElementById('bg-b');
const tvGif = document.getElementById('tv-gif');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// ── BACKGROUND CROSSFADE ──
let currentBg = bgA;
let nextBg = bgB;
let lastBgIndex = -1;

function pickRandomBg() {
    let pick;
    do {
        pick = Math.floor(Math.random() * backgrounds.length);
    } while (pick === lastBgIndex && backgrounds.length > 1);
    lastBgIndex = pick;
    return backgrounds[pick];
}

function crossfade() {
    if (backgrounds.length === 0) return;
    nextBg.style.backgroundImage = `url('backgrounds/${pickRandomBg()}')`;
    nextBg.style.opacity = '1';
    currentBg.style.opacity = '0';

    const temp = currentBg;
    currentBg = nextBg;
    nextBg = temp;
}

function startBackgroundRotation() {
    if (backgrounds.length === 0) return;
    bgA.style.backgroundImage = `url('backgrounds/${pickRandomBg()}')`;
    bgA.style.opacity = '1';
    setInterval(crossfade, 60000);
}

// ── GIF DISPLAY IN TV ──
function showGif(index) {
    if (artGifs.length === 0) {
        tvGif.style.display = 'none';
        return;
    }
    if (index >= artGifs.length) index = 0;
    if (index < 0) index = artGifs.length - 1;
    currentGifIndex = index;

    tvGif.src = `gifs/${artGifs[currentGifIndex]}?t=${Date.now()}`;
    tvGif.style.display = 'block';
}

// ── NAV ──
prevBtn.addEventListener('click', () => showGif(currentGifIndex - 1));
nextBtn.addEventListener('click', () => showGif(currentGifIndex + 1));

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showGif(currentGifIndex - 1);
    if (e.key === 'ArrowRight') showGif(currentGifIndex + 1);
});

// ── INIT ──
startBackgroundRotation();
showGif(0);
