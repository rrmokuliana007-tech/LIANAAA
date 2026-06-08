// ============================================
// 💖 MEMORIES - Pink & Purple Photo Book 💜
// ============================================

// 📸 YOUR PHOTO ALBUM
// Each spread shows 2 photos (left + right page)

const BASE_SPREADS = [
    {
        left:  { src: "LIANA1.jpg",  caption: "sweet Liana",            page: 1 },
        right: { src: "LIANA2.jpg",  caption: "Liana's smile",          page: 2 },
    },
    {
        left:  { src: "LIANA3.jpg",  caption: "lovely Liana",           page: 3 },
        right: { src: "LIANA3.jpg",  caption: "our favorite girl",      page: 4 },
    },
];

// ---- Load custom memories from localStorage ----
function loadCustomMemories() {
    const raw = localStorage.getItem('custom_memories');
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch(e) {
        return [];
    }
}

// ---- Build full spreads array (base + custom) ----
function buildSpreads() {
    const customs = loadCustomMemories();
    let allSpreads = [...BASE_SPREADS];
    let pageNum = BASE_SPREADS.reduce((max, s) => Math.max(max, s.right.page), 0);

    // Add custom memories as new spreads (2 per spread)
    for (let i = 0; i < customs.length; i += 2) {
        pageNum++;
        const leftMem = customs[i];
        const rightMem = customs[i + 1];
        allSpreads.push({
            left: {
                src: leftMem.photo,
                caption: leftMem.caption,
                page: pageNum
            },
            right: rightMem ? {
                src: rightMem.photo,
                caption: rightMem.caption,
                page: pageNum + 1
            } : {
                src: leftMem.photo,  // duplicate if odd number
                caption: "add more soon! 💖",
                page: pageNum + 1
            }
        });
        if (rightMem) pageNum++;
    }
    return allSpreads;
}

let SPREADS = buildSpreads();
let totalSpreads = SPREADS.length;

// ---- Book state ----
let currentSpread = 0;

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
