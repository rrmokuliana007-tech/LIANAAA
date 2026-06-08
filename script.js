// ============================================
// 🌊 MEMORIES - Beachy Photo Book 🌊
// ============================================

// 📸 YOUR PHOTO ALBUM — ADD MORE SPREADS HERE 📸
// Each spread shows 2 photos (left + right page)
// Just add a new entry below to add more pages!

const SPREADS = [
    {
        left:  { src: "LIANA1.jpg",  caption: "sweet Liana",            page: 1 },
        right: { src: "LIANA2.jpg",  caption: "Liana's smile",          page: 2 },
    },
    {
        left:  { src: "LIANA3.jpg",  caption: "lovely Liana",           page: 3 },
        right: { src: "LIANA3.jpg",  caption: "our favorite girl",      page: 4 },
    },
    // 💖 ADD MORE SPREADS BELOW 💜
    // {
    //     left:  { src: "newphoto1.jpg",  caption: "sweet memory",       page: 5 },
    //     right: { src: "newphoto2.jpg",  caption: "heart full of joy",  page: 6 },
    // },
];

// ---- Book state ----
let currentSpread = 0;
const totalSpreads = SPREADS.length;

// ---- DOM refs ----
const imgLeft      = document.getElementById('imgLeft');
const imgRight     = document.getElementById('imgRight');
const captionLeft  = document.getElementById('captionLeft');
const captionRight = document.getElementById('captionRight');
const pageNumLeft  = document.getElementById('pageNumLeft');
const pageNumRight = document.getElementById('pageNumRight');
const prevBtn      = document.getElementById('prevBtn');
const nextBtn      = document.getElementById('nextBtn');
const indicator    = document.getElementById('pageIndicator');
const theBook      = document.getElementById('theBook');

// ---- Render a spread ----
function renderSpread(index, direction) {
    const spread = SPREADS[index];

    // Update images
    imgLeft.src  = spread.left.src;
    imgRight.src = spread.right.src;

    // Update captions
    captionLeft.innerHTML  = `<span>💖</span> ${spread.left.caption} <span>💜</span>`;
    captionRight.innerHTML = `<span>💖</span> ${spread.right.caption} <span>💜</span>`;

    // Update page numbers
    pageNumLeft.textContent  = spread.left.page;
    pageNumRight.textContent = spread.right.page;

    // Update indicator
    indicator.textContent = `spread ${index + 1} of ${totalSpreads}`;

    // Update buttons
    prevBtn.disabled = (index === 0);
    nextBtn.disabled = (index === totalSpreads - 1);

    // Flip animation
    if (direction) {
        theBook.classList.remove('flip-left', 'flip-right');
        void theBook.offsetWidth; // reflow
        theBook.classList.add(direction === 'next' ? 'flip-left' : 'flip-right');
    }
}

// ---- Navigation ----
function nextPage() {
    if (currentSpread < totalSpreads - 1) {
        currentSpread++;
        renderSpread(currentSpread, 'next');
    }
}

function prevPage() {
    if (currentSpread > 0) {
        currentSpread--;
        renderSpread(currentSpread, 'prev');
    }
}

// ---- Keyboard navigation ----
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextPage();
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   prevPage();
});

// ---- Swipe support (mobile) ----
let touchStartX = 0;
theBook.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
});
theBook.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
        diff > 0 ? nextPage() : prevPage();
    }
});

// ---- Initial render ----
renderSpread(0, null);

console.log('💖 Memories book ready! ' + totalSpreads + ' spreads loaded.');
console.log('📖 Use arrow keys to flip pages, or click/tap the buttons.');
console.log('💜 Add more photos: edit the SPREADS array in script.js');
