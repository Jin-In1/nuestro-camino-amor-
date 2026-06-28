/* ==========================================================================
   RETRO 8-BIT GAME ENGINE (juego.js)
   ========================================================================== */

// Sprite Image Loading with automatic fallback (Jacket Sharing Feature)
const imgIngridJacket = new Image();
imgIngridJacket.src = 'ingrid_jacket.png';
let ingridJacketLoaded = false;
imgIngridJacket.onload = () => { ingridJacketLoaded = true; };

// New 9-Frame Smooth Animation Sheets for Ingrid (Jacket version)
const imgIngridDown9 = new Image();
imgIngridDown9.src = 'ingrid_caminando_abajo_9frames.png';
let ingridDown9Loaded = false;
imgIngridDown9.onload = () => { ingridDown9Loaded = true; };

const imgIngridUp9 = new Image();
imgIngridUp9.src = 'ingrid_caminando_arriba_9frames.png';
let ingridUp9Loaded = false;
imgIngridUp9.onload = () => { ingridUp9Loaded = true; };

const imgIngridLeft9 = new Image();
imgIngridLeft9.src = 'ingrid_caminando_izquierda_9frames.png';
let ingridLeft9Loaded = false;
imgIngridLeft9.onload = () => { ingridLeft9Loaded = true; };

const imgIngridRight9 = new Image();
imgIngridRight9.src = 'ingrid_caminando_derecha_9frames.png';
let ingridRight9Loaded = false;
imgIngridRight9.onload = () => { ingridRight9Loaded = true; };

const imgIngridShirt = new Image();
imgIngridShirt.src = 'ingrid_sin_chaqueta_derecha_9frames.png'; // Updated to new 9-frame version
let ingridShirtLoaded = false;
imgIngridShirt.onload = () => { ingridShirtLoaded = true; };

// Jairo 9-frame smooth walking sheets (Black polo version)
const imgJairoDown9 = new Image();
imgJairoDown9.src = 'jairo_sin_chaqueta_abajo_9frames.png'; // Updated to new 9-frame version
let jairoDown9Loaded = false;
imgJairoDown9.onload = () => { jairoDown9Loaded = true; };

const imgJairoJacket = new Image();
imgJairoJacket.src = 'jairo_chaqueta_izquierda_9frames.png'; // Updated to new 9-frame version
let jairoJacketLoaded = false;
imgJairoJacket.onload = () => { jairoJacketLoaded = true; };

// New Hugging and Kissing 9-frame animation sheet
const imgAbrazoBeso = new Image();
imgAbrazoBeso.src = 'jairo_ingrid_abrazo_beso_9frames.png';
let abrazoBesoLoaded = false;
imgAbrazoBeso.onload = () => { abrazoBesoLoaded = true; };

const imgJairoShirt = new Image();
imgJairoShirt.src = 'jairo_black.png'; // Replaced with black polo/jeans version
let jairoShirtLoaded = false;
imgJairoShirt.onload = () => { jairoShirtLoaded = true; };

const imgArbol = new Image();
imgArbol.src = 'arbol.png';
let arbolLoaded = false;
imgArbol.onload = () => { arbolLoaded = true; };

const imgCorazon = new Image();
imgCorazon.src = 'corazon.png';
let corazonLoaded = false;
imgCorazon.onload = () => { corazonLoaded = true; };

const imgRosa = new Image();
imgRosa.src = 'rosa.png';
let rosaLoaded = false;
imgRosa.onload = () => { rosaLoaded = true; };

const imgPasto = new Image();
imgPasto.src = 'pasto.png';
let pastoLoaded = false;
imgPasto.onload = () => { pastoLoaded = true; };

// Active sprite references (swapped during final cutscene)
let currentIngridImg = imgIngridJacket;
let currentJairoImg = imgJairoShirt;

// Photo database (same 17 photos from the main page)
const photos = [
    { filename: 'IMG_20250525_154516.jpg', date: '25 de Mayo, 2025', caption: '' },
    { filename: 'IMG_20250525_154527.jpg', date: '25 de Mayo, 2025', caption: '' },
    { filename: 'IMG_20250525_164436.jpg', date: '25 de Mayo, 2025', caption: '' },
    { filename: 'IMG_20250606_234152.jpg', date: '6 de Junio, 2025', caption: '' },
    { filename: 'IMG_20250606_234242.jpg', date: '6 de Junio, 2025', caption: '' },
    { filename: 'IMG_20250919_172653174_HDR.jpg', date: '19 de Septiembre, 2025', caption: '' },
    { filename: 'IMG_20250919_210341412_HDR.jpg', date: '19 de Septiembre, 2025', caption: '' },
    { filename: 'IMG_20251113_234411917.jpg', date: '13 de Noviembre, 2025', caption: '' },
    { filename: 'IMG_20251211_222635274.jpg', date: '11 de Diciembre, 2025', caption: '' },
    { filename: 'IMG_20251211_222720132.jpg', date: '11 de Diciembre, 2025', caption: '' },
    { filename: 'IMG_20251211_223649578.jpg', date: '11 de Diciembre, 2025', caption: '' },
    { filename: 'IMG_20260130_221102543.png', date: '30 de Enero, 2026', caption: '' },
    { filename: 'IMG_20260201_213020864_HDR.jpg', date: '1 de Febrero, 2026', caption: '' },
    { filename: 'IMG_20260325_172353222_HDR.jpg', date: '25 de Marzo, 2026', caption: '' },
    { filename: 'IMG_20260326_221102543.jpg', date: '26 de Marzo, 2026', caption: '' },
    { filename: 'IMG_20260401_111431337_HDR.jpg', date: '1 de Abril, 2026', caption: '' },
    { filename: 'IMG_20260419_203137098_HDR.jpg', date: '19 de Abril, 2026', caption: '6 meses junto a ti fue lo mas hermoso que pude vivir, te amo mucho Ingrid ❤️' }
];

/* ==========================================================================
   WEB AUDIO API - SYNTHESIZER FOR 8-BIT SOUNDS
   ========================================================================== */
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Play simple retro beep
function playBeep(freq, duration, type = 'square', volume = 0.1) {
    if (!audioCtx) return;
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

// Sound when collecting a memory (Arpeggio)
function playHeartSound() {
    initAudio();
    if (!audioCtx) return;
    
    const now = audioCtx.currentTime;
    const notes = [330, 440, 660, 880]; // E4, A4, E5, A5
    notes.forEach((freq, i) => {
        setTimeout(() => {
            playBeep(freq, 0.15, 'triangle', 0.15);
        }, i * 70);
    });
}

// Sound for A button (magical chime)
function playMagicSound() {
    initAudio();
    if (!audioCtx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
        setTimeout(() => {
            playBeep(freq, 0.25, 'sine', 0.1);
        }, i * 60);
    });
}

// Retro melody at the end (Chorus of "Pasilyo" in 8-bits)
function playWinMelody() {
    initAudio();
    if (!audioCtx) return;
    
    const tempo = 130; // BPM
    const beat = 60 / tempo;
    
    // Simplified melody of Pasilyo chorus
    // G4, A4, B4, D5, B4, A4, G4...
    const melody = [
        { note: 392.00, dur: 1 },    // G4 (Ikaw)
        { note: 440.00, dur: 1 },    // A4 (at)
        { note: 493.88, dur: 2 },    // B4 (a-)
        { note: 587.33, dur: 2 },    // D5 (ko)
        
        { note: 493.88, dur: 1 },    // B4 (sa)
        { note: 440.00, dur: 1 },    // A4 (mun-)
        { note: 392.00, dur: 2 },    // G4 (dong)
        { note: 392.00, dur: 2 },    // G4 (ma-)
        { note: 349.23, dur: 2 },    // F4 (gu-)
        { note: 392.00, dur: 2 },    // G4 (lo)
        
        { note: 392.00, dur: 1 },    // G4 (Gag-
        { note: 440.00, dur: 1 },    // A4 (a-
        { note: 493.88, dur: 2 },    // B4 (win
        { note: 587.33, dur: 2 },    // D5 (ang
        { note: 659.25, dur: 2 },    // E5 (la-
        { note: 587.33, dur: 2 },    // D5 (hat)
        
        { note: 493.88, dur: 1 },    // B4 (u-
        { note: 440.00, dur: 1 },    // A4 (pang)
        { note: 392.00, dur: 2 },    // G4 (ma-
        { note: 440.00, dur: 2 },    // A4 (kap-
        { note: 392.00, dur: 4 },    // G4 (tango)
    ];
    
    let time = audioCtx.currentTime;
    melody.forEach(item => {
        const durSeconds = item.dur * beat * 0.8;
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(item.note, time);
        
        gainNode.gain.setValueAtTime(0.12, time);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, time + durSeconds);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start(time);
        osc.stop(time + durSeconds);
        
        time += item.dur * beat;
    });
}

/* ==========================================================================
   PIXEL ART SPRITE SHEETS (16x16 Matrices)
   ========================================================================== */
// Colors mapping
const colors = {
    '.': null,                  // Transparent
    'H': '#3a2312',              // Hair (Dark Brown)
    'S': '#ffd8b3',              // Skin (Peach)
    'E': '#121212',              // Eyes (Black)
    'D': '#ff4d6d',              // Dress Ingrid (Pink/Rose)
    'J': '#0077b6',              // Jeans Boy (Blue)
    'W': '#f8f9fa',              // Shirt Boy (White)
    'B': '#222222',              // Shoes (Dark Grey)
    'R': '#ff0a54',              // Red Flower/Rose
    'G': '#38b000',              // Green leaves/grass
    'Y': '#ffcc00',              // Yellow details
    'w': '#808080',              // Wall stone
    'p': '#ddb892'               // Path dirt
};

// Ingrid walking sprite sheets (Down, Up, Left, Right)
const sprites = {
    ingrid: {
        down: [
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHSSSSSSHHH..",
            "..HHSSEESSESSH..",
            "..HHSSSSSSSSHH..",
            "...HSSSSSSSSH...",
            "....SSSSSSSS....",
            "....DDDDDDDD....",
            "...DDDDDDDDDD...",
            "..DDDDDDDDDDDD..",
            "..DDDDDDDDDDDD..",
            "..DDDDDDDDDDDD..",
            "...DDDDDDDDDD...",
            "....DD....DD....",
            "....BB....BB....",
            "....BB....BB...."
        ],
        up: [
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHHHHHHHHHH..",
            "..HHHHHHHHHHHH..",
            "..HHHHHHHHHHHH..",
            "...HHHHHHHHHH...",
            "....HHHHHHHH....",
            "....DDDDDDDD....",
            "...DDDDDDDDDD...",
            "..DDDDDDDDDDDD..",
            "..DDDDDDDDDDDD..",
            "..DDDDDDDDDDDD..",
            "...DDDDDDDDDD...",
            "....DD....DD....",
            "....BB....BB....",
            "....BB....BB...."
        ],
        left: [
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHSSSSSSHH...",
            "..HHSSEESSSHH...",
            "..HHSSSSSSSHH...",
            "...HSSSSSSSH....",
            "....SSSSSSS.....",
            "....DDDDDDD.....",
            "...DDDDDDDDD....",
            "..DDDDDDDDDD....",
            "..DDDDDDDDDD....",
            "..DDDDDDDDDD....",
            "...DDDDDDDD.....",
            "....DD...DD.....",
            "....BB...BB.....",
            "....BB...BB....."
        ],
        right: [
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHSSSSSSHHH...",
            "..HHSSEESSSHH...",
            "..HHSSSSSSSHH...",
            "...HSSSSSSSH....",
            ".....SSSSSSS....",
            ".....DDDDDDD....",
            "....DDDDDDDDD...",
            "....DDDDDDDDDD..",
            "....DDDDDDDDDD..",
            "....DDDDDDDDDD..",
            ".....DDDDDDDD...",
            ".....DD...DD....",
            ".....BB...BB....",
            ".....BB...BB...."
        ]
    },
    boy: {
        down: [
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHSSSSSSHHH..",
            "..HHSSEESSESSH..",
            "..HHSSSSSSSSHH..",
            "...HSSSSSSSSH...",
            "....SSSSSSSS....",
            "....WWWWWWWW....",
            "...WWWWWWWWWW...",
            "..WWWWWWWWWWWW..",
            "..WWWWWWWWWWWW..",
            "...JJJJ..JJJJ...",
            "...JJJJ..JJJJ...",
            "...JJJJ..JJJJ...",
            "....BB....BB....",
            "....BB....BB...."
        ]
    },
    tiles: {
        tree: [
            "...GGGGGGGGGG...",
            "..GGGGGGGGGGGG..",
            ".GGGGGGGGGGGGGG.",
            "GGGGGGGGGGGGGGGG",
            "GGGGGGGGGGGGGGGG",
            "GGGGGGGGGGGGGGGG",
            ".GGGGGGGGGGGGGG.",
            "..GGGGGGGGGGGG..",
            "...GGGGGGGGGG...",
            ".....HHHHHH.....",
            ".....HHHHHH.....",
            ".....HHHHHH.....",
            ".....HHHHHH.....",
            ".....HHHHHH.....",
            ".....HHHHHH.....",
            ".....HHHHHH....."
        ],
        rose: [
            "......RRRR......",
            "....RRRRRRRR....",
            "...RRRRRRRRRR...",
            "...RRRRYYRRRR...",
            "....RRRRRRRR....",
            "......RRRR......",
            ".......GG.......",
            "......GGGG......",
            "....GGGGGGGG....",
            "...GGGGGGGGGG...",
            "..GGGGGGGGGGGG..",
            "..GGGGGGGGGGGG..",
            "...GGGGGGGGGG...",
            "....GGGGGGGG....",
            "......GGGG......",
            "................"
        ],
        heart: [
            "................",
            "...RRRR...RRRR..",
            "..RRRRRR.RRRRRR.",
            ".RRRRRRRRRRRRRRR",
            ".RRRRRRRRRRRRRRR",
            ".RRRRRRRRRRRRRRR",
            "..RRRRRRRRRRRRR.",
            "...RRRRRRRRRRR..",
            "....RRRRRRRRR...",
            ".....RRRRRRR....",
            "......RRRRR.....",
            ".......RRR......",
            "........R.......",
            "................",
            "................",
            "................"
        ]
    }
};

// Draw sprite pixel by pixel on canvas
function drawSprite(ctx, spriteMatrix, pixelX, pixelY, width, height) {
    const pixelSizeX = width / 16;
    const pixelSizeY = height / 16;
    
    for (let row = 0; row < 16; row++) {
        for (let col = 0; col < 16; col++) {
            const char = spriteMatrix[row][col];
            const color = colors[char];
            if (color) {
                ctx.fillStyle = color;
                ctx.fillRect(
                    Math.floor(pixelX + col * pixelSizeX),
                    Math.floor(pixelY + row * pixelSizeY),
                    Math.ceil(pixelSizeX),
                    Math.ceil(pixelSizeY)
                );
            }
        }
    }
}

/* ==========================================================================
   2D TILEMAP & CAMERA CONFIGURATION
   ========================================================================== */
const TILE_SIZE = 48;
const MAP_COLS = 30;
const MAP_ROWS = 20;

// Tile types
// 0 = Grass (walkable)
// 1 = Tree (obstacle)
// 2 = Rose bush (obstacle)
// 3 = Dirt path (walkable)
// 4 = Stone Wall / Gate (obstacle)

// Define map layout (30x20)
const tileMap = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,1,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,2,1],
    [1,0,3,3,0,1,0,3,3,3,3,0,0,0,0,1,0,3,3,3,3,3,3,3,3,3,0,0,2,1],
    [1,0,3,3,0,0,0,3,0,0,3,3,3,3,0,1,0,3,0,0,0,0,0,0,0,3,0,5,0,1], // Col 27 is Water (5), Col 28 is Grass (0), Col 29 is Tree (1)
    [1,0,0,3,3,3,3,3,0,0,0,0,0,3,0,1,0,3,0,2,2,2,2,2,0,3,0,5,0,0], // Expanded Island: Col 28-29 are Grass (0)
    [1,1,0,0,0,0,0,0,0,1,1,1,0,3,0,0,0,3,0,2,2,2,2,2,0,3,0,5,0,0],
    [1,1,1,1,1,0,1,1,1,1,1,1,0,3,3,3,3,3,0,2,2,0,2,2,0,3,0,5,0,0],
    [1,0,0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,0,0,2,2,0,2,2,0,3,3,5,0,0],
    [1,0,3,0,1,0,1,0,3,3,0,1,1,1,1,1,1,1,0,2,2,2,2,2,0,0,0,5,0,0],
    [1,0,3,0,0,0,0,0,3,3,0,0,0,0,0,0,0,1,0,2,2,2,2,2,0,1,1,5,0,0],
    [1,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,0,1,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,3,3,0,0,0,0,0,3,0,1,1,1,1,1,1,1,0,1,1,1,1,1],
    [1,1,0,0,1,1,0,0,0,3,0,1,1,1,0,3,0,0,0,0,0,0,0,1,0,1,1,1,1,1], // Opened path at cols 2 and 3 (changed 1 to 0)
    [1,0,0,0,0,1,1,1,0,3,0,1,1,1,0,3,3,3,3,3,3,3,0,1,0,1,1,1,1,1],
    [1,0,3,3,0,0,0,1,0,3,0,0,0,1,0,0,0,0,0,0,0,3,0,1,0,1,1,1,1,1],
    [1,0,3,3,3,3,0,1,0,3,3,3,0,1,1,1,1,1,1,1,0,3,0,1,0,1,1,1,1,1],
    [1,0,0,0,0,3,0,1,0,0,0,3,0,0,0,0,0,0,0,1,0,3,0,0,0,1,1,1,1,1],
    [1,0,3,3,3,3,0,1,1,1,0,3,3,3,3,3,3,3,0,1,0,3,3,3,3,1,1,1,1,1],
    [1,0,3,3,0,0,0,0,0,1,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Position of the 17 memories (hearts) in grid coordinates [col, row]
const heartPositions = [
    { col: 2, row: 1, photoIndex: 0 },
    { col: 10, row: 2, photoIndex: 1 },
    { col: 3, row: 4, photoIndex: 2 },
    { col: 7, row: 4, photoIndex: 3 },
    { col: 14, row: 5, photoIndex: 4 },
    { col: 25, row: 2, photoIndex: 5 },
    { col: 20, row: 6, photoIndex: 6 },
    { col: 23, row: 7, photoIndex: 7 },
    { col: 2, row: 8, photoIndex: 8 },
    { col: 9, row: 8, photoIndex: 9 },
    { col: 15, row: 12, photoIndex: 10 },
    { col: 2, row: 14, photoIndex: 11 },
    { col: 10, row: 15, photoIndex: 12 },
    { col: 21, row: 14, photoIndex: 13 },
    { col: 2, row: 18, photoIndex: 14 },
    { col: 10, row: 18, photoIndex: 15 },
    { col: 23, row: 18, photoIndex: 16 }
];

let activeHearts = [];

// Game state variables
let gameState = 'locked'; // 'locked', 'start', 'play', 'modal', 'victory'
let keys = {};
let collectedCount = 0;
let currentModalPhoto = null;
let activeDpadDir = null; // Mobile D-pad active direction
let showHuggingAnimation = false;
let cutsceneAnimFrame = 0;

// Camera object for scrolling
const camera = {
    x: 0,
    y: 0,
    width: 800,
    height: 480,
    
    follow(target) {
        // Center camera on target
        this.x = target.x + target.width / 2 - this.width / 2;
        this.y = target.y + target.height / 2 - this.height / 2;
        
        // Clamp to map boundaries
        this.x = Math.max(0, Math.min(this.x, MAP_COLS * TILE_SIZE - this.width));
        this.y = Math.max(0, Math.min(this.y, MAP_ROWS * TILE_SIZE - this.height));
    }
};

/* ==========================================================================
   GAME OBJECTS
   ========================================================================== */
// Player (Ingrid)
const player = {
    x: 2 * TILE_SIZE, // Start position
    y: 2 * TILE_SIZE,
    width: 44,
    height: 66, // Taller size to match 112x168px aspect ratio
    speed: 3.2,
    direction: 'down',
    isMoving: false,
    animFrame: 0,
    
    update() {
        let dx = 0;
        let dy = 0;
        
        // Handle keyboard input
        if (keys['ArrowUp'] || keys['w'] || keys['W']) {
            dy = -this.speed;
            this.direction = 'up';
            this.isMoving = true;
        } else if (keys['ArrowDown'] || keys['s'] || keys['S']) {
            dy = this.speed;
            this.direction = 'down';
            this.isMoving = true;
        }
        
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
            dx = -this.speed;
            this.direction = 'left';
            this.isMoving = true;
        } else if (keys['ArrowRight'] || keys['d'] || keys['D']) {
            dx = this.speed;
            this.direction = 'right';
            this.isMoving = true;
        }
        
        // Mobile D-pad override
        if (activeDpadDir) {
            this.isMoving = true;
            this.direction = activeDpadDir;
            if (activeDpadDir === 'up') dy = -this.speed;
            else if (activeDpadDir === 'down') dy = this.speed;
            else if (activeDpadDir === 'left') dx = -this.speed;
            else if (activeDpadDir === 'right') dx = this.speed;
        }
        
        if (dx === 0 && dy === 0) this.isMoving = false;
        
        if (this.isMoving) {
            this.animFrame += 0.15;
            
            // Check collision with horizontal movement
            let nextX = this.x + dx;
            if (!this.isColliding(nextX, this.y)) {
                this.x = nextX;
            }
            
            // Check collision with vertical movement
            let nextY = this.y + dy;
            if (!this.isColliding(this.x, nextY)) {
                this.y = nextY;
            }
        } else {
            this.animFrame = 0;
        }
        
        // Clamp to map boundaries
        this.x = Math.max(0, Math.min(this.x, MAP_COLS * TILE_SIZE - this.width));
        this.y = Math.max(0, Math.min(this.y, MAP_ROWS * TILE_SIZE - this.height));
        
        // Check collision with memories (hearts)
        this.checkHeartCollisions();
        
        // Check collision with Boy (victory trigger)
        this.checkBoyCollision();
    },
    
    isColliding(x, y) {
        // Collision bounding box (shrink slightly for better gameplay feel)
        const marginX = 10;
        const marginY = 46; // Taller character, only collide at bottom 20px
        const box = {
            left: x + marginX,
            right: x + this.width - marginX,
            top: y + marginY,
            bottom: y + this.height - 2
        };
        
        const leftTile = Math.floor(box.left / TILE_SIZE);
        const rightTile = Math.floor(box.right / TILE_SIZE);
        const topTile = Math.floor(box.top / TILE_SIZE);
        const bottomTile = Math.floor(box.bottom / TILE_SIZE);
        
        for (let r = topTile; r <= bottomTile; r++) {
            for (let c = leftTile; c <= rightTile; c++) {
                if (r >= 0 && r < MAP_ROWS && c >= 0 && c < MAP_COLS) {
                    const tileType = tileMap[r][c];
                    // Obstacles: 1=Tree, 4=Stone wall, 5=Water
                    if (tileType === 1 || tileType === 4 || tileType === 5) {
                        // Exception: completed bridge at row 7 and 8, col 27 (aligned with path end)
                        if (tileType === 5 && (r === 7 || r === 8) && c === 27 && collectedCount >= 17) {
                            continue; // Walkable!
                        }
                        return true;
                    }
                } else {
                    // Out of bounds is collision
                    return true;
                }
            }
        }
        return false;
    },
    
    checkHeartCollisions() {
        const playerCenterX = this.x + this.width / 2;
        const playerCenterY = this.y + this.height / 2;
        
        for (let i = activeHearts.length - 1; i >= 0; i--) {
            const heart = activeHearts[i];
            const heartX = heart.col * TILE_SIZE + TILE_SIZE / 2;
            const heartY = heart.row * TILE_SIZE + TILE_SIZE / 2;
            
            // Distance check
            const dist = Math.hypot(playerCenterX - heartX, playerCenterY - heartY);
            if (dist < 30) {
                // Collect memory!
                activeHearts.splice(i, 1);
                collectedCount++;
                
                // Play arcade beep
                playHeartSound();
                
                // Trigger retro photo popup
                triggerPhotoModal(heart.photoIndex);
                break;
            }
        }
    },
    
    checkBoyCollision() {
        if (collectedCount < 17) return; // Must collect all first
        
        const playerCenterX = this.x + this.width / 2;
        const playerCenterY = this.y + this.height / 2;
        const boyCenterX = boy.x + boy.width / 2;
        const boyCenterY = boy.y + boy.height / 2;
        
        const dist = Math.hypot(playerCenterX - boyCenterX, playerCenterY - boyCenterY);
        if (dist < 35 && gameState === 'play') {
            startEndingCutscene();
        }
    },
    
    draw(ctx) {
        // Check if we are in the final cutscene and she has shared the jacket (showing her shirt)
        const hasSharedJacket = (currentIngridImg === imgIngridShirt);
        
        if (hasSharedJacket) {
            // Draw using the new 9-frame sheet (standing still, frame 0 facing right)
            if (ingridShirtLoaded) {
                const colsCount = 9;
                const frameWidth = imgIngridShirt.width / colsCount;
                const frameHeight = imgIngridShirt.height;
                ctx.drawImage(
                    imgIngridShirt,
                    0 * frameWidth, 0, frameWidth, frameHeight, // Frame 0 (idle facing right)
                    this.x - camera.x, this.y - camera.y, this.width, this.height
                );
            } else {
                drawSprite(ctx, sprites.ingrid[this.direction], this.x - camera.x, this.y - camera.y, this.width, this.height);
            }
        } else {
            // Draw using the new 9-frame smooth walking sheets
            let activeImg = null;
            let isLoaded = false;
            let dw = this.width;
            let dh = this.height;
            let dx_offset = 0;
            let dy_offset = 0;
            
            if (this.direction === 'down') {
                activeImg = imgIngridDown9;
                isLoaded = ingridDown9Loaded;
                // Normalize: scale sheet to 85px height and offset -18px to align feet and match 59px character height
                dw = 56;
                dh = 85;
                dx_offset = -6;
                dy_offset = -18;
            } else if (this.direction === 'up') {
                activeImg = imgIngridUp9;
                isLoaded = ingridUp9Loaded;
                // Normalize: scale sheet to 95px height and offset -28px to align feet and match 59px character height
                dw = 64;
                dh = 95;
                dx_offset = -10;
                dy_offset = -28;
            } else if (this.direction === 'left') {
                activeImg = imgIngridRight9; // Swapped to face left
                isLoaded = ingridRight9Loaded;
                dw = 44;
                dh = 66;
                dx_offset = 0;
                dy_offset = 0;
            } else if (this.direction === 'right') {
                activeImg = imgIngridLeft9; // Swapped to face right
                isLoaded = ingridLeft9Loaded;
                dw = 44;
                dh = 66;
                dx_offset = 0;
                dy_offset = 0;
            }
            
            if (isLoaded && activeImg) {
                const colsCount = 9;
                const frameWidth = activeImg.width / colsCount;
                const frameHeight = activeImg.height; // Single row in separate sheets
                
                // Use Frame 0 when idle, cycle through 9 frames when moving
                const frameIndex = this.isMoving ? (Math.floor(this.animFrame) % colsCount) : 0;
                const sx = frameIndex * frameWidth;
                
                ctx.drawImage(
                    activeImg,
                    sx, 0, frameWidth, frameHeight,
                    this.x - camera.x + dx_offset, this.y - camera.y + dy_offset, dw, dh
                );
            } else {
                // Fallback to 8-bit matrix drawing
                let matrix = sprites.ingrid[this.direction];
                drawSprite(ctx, matrix, this.x - camera.x, this.y - camera.y, this.width, this.height);
            }
        }
    }
};

// Boy (waiting in the garden)
const boy = {
    x: 28 * TILE_SIZE + 2,
    y: 7 * TILE_SIZE - 18, // Moved down to Row 7 to align with the end of the path
    width: 44, 
    height: 66, // Increased height to match Ingrid's 66px proportions
    
    draw(ctx) {
        const hasJacket = (currentJairoImg === imgJairoJacket);
        
        if (hasJacket) {
            // Jairo in jacket (uses the new 9-frame sheet facing left)
            if (jairoJacketLoaded) {
                const colsCount = 9;
                const frameWidth = imgJairoJacket.width / colsCount;
                const frameHeight = imgJairoJacket.height;
                ctx.drawImage(
                    imgJairoJacket,
                    0 * frameWidth, 0, frameWidth, frameHeight, // Frame 0 (idle facing left)
                    this.x - camera.x, this.y - camera.y, this.width, this.height
                );
            } else {
                drawSprite(ctx, sprites.boy.down, this.x - camera.x, this.y - camera.y, this.width, this.height);
            }
        } else {
            // Jairo in black polo (uses the new 9-frame smooth sheet)
            if (jairoDown9Loaded) {
                const colsCount = 9;
                const frameWidth = imgJairoDown9.width / colsCount;
                const frameHeight = imgJairoDown9.height;
                
                // Normalize Jairo's size: 46x68 px (offsets to align feet and match proportions)
                const dw = 46;
                const dh = 68;
                const dx_offset = -1;
                const dy_offset = -4;
                
                ctx.drawImage(
                    imgJairoDown9,
                    0 * frameWidth, 0, frameWidth, frameHeight, // Frame 0 (idle)
                    this.x - camera.x + dx_offset, this.y - camera.y + dy_offset, dw, dh
                );
            } else {
                drawSprite(ctx, sprites.boy.down, this.x - camera.x, this.y - camera.y, this.width, this.height);
            }
        }
    }
};

// Heart particles for final cutscene
let victoryHearts = [];
class VictoryHeart {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 6;
        this.speedY = Math.random() * -1.5 - 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.opacity = 1;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.opacity -= 0.01;
    }
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x - camera.x, this.y - camera.y);
        ctx.globalAlpha = this.opacity;
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, this.size/3, 0, this.size);
        ctx.bezierCurveTo(this.size, this.size/3, this.size/2, -this.size/2, 0, 0);
        ctx.fillStyle = '#ff4d6d';
        ctx.fill();
        
        ctx.restore();
    }
}

/* ==========================================================================
   GAME LOOP & RENDERING
   ========================================================================== */
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

function update() {
    if (gameState === 'play') {
        player.update();
        camera.follow(player);
    } else if (gameState === 'cutscene') {
        // Animate final victory hearts
        victoryHearts.forEach((vh, i) => {
            vh.update();
            if (vh.opacity <= 0) victoryHearts.splice(i, 1);
        });
        
        // Randomly spawn more hearts above the hugging couple
        if (Math.random() < 0.18) {
            victoryHearts.push(new VictoryHeart(boy.x + 8 + (Math.random() * 24 - 12), boy.y - 15));
        }
        
        // Animate the hug/kiss
        if (showHuggingAnimation) {
            cutsceneAnimFrame += 0.12;
        }
    }
}

function draw() {
    // Clear Screen
    ctx.fillStyle = '#1a1c1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw Map Tiles in camera view
    const startCol = Math.floor(camera.x / TILE_SIZE);
    const endCol = Math.ceil((camera.x + camera.width) / TILE_SIZE);
    const startRow = Math.floor(camera.y / TILE_SIZE);
    const endRow = Math.ceil((camera.y + camera.height) / TILE_SIZE);
    
    for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
            if (r >= 0 && r < MAP_ROWS && c >= 0 && c < MAP_COLS) {
                const tileType = tileMap[r][c];
                const drawX = c * TILE_SIZE - camera.x;
                const drawY = r * TILE_SIZE - camera.y;
                
                // Draw base grass or path
                if (tileType === 3) {
                    // Dirt path
                    ctx.fillStyle = '#dfc2a5';
                    ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    // Subtle path border/dots
                    ctx.fillStyle = '#d4ae89';
                    ctx.fillRect(drawX + 4, drawY + 8, 3, 3);
                    ctx.fillRect(drawX + 24, drawY + 32, 3, 3);
                } else if (tileType === 4) {
                    // Wall
                    ctx.fillStyle = '#666';
                    ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    ctx.strokeStyle = '#000';
                    ctx.lineWidth = 3;
                    ctx.strokeRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    // Brick line
                    ctx.beginPath();
                    ctx.moveTo(drawX, drawY + TILE_SIZE/2);
                    ctx.lineTo(drawX + TILE_SIZE, drawY + TILE_SIZE/2);
                    ctx.stroke();
                } else if (tileType === 5) {
                    // Water
                    ctx.fillStyle = '#3a86c8'; // Beautiful deep retro blue water
                    ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    
                    // Draw some retro waves
                    ctx.strokeStyle = '#6ab0ec';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(drawX + 8, drawY + 16);
                    ctx.quadraticCurveTo(drawX + 16, drawY + 12, drawX + 24, drawY + 16);
                    ctx.quadraticCurveTo(drawX + 32, drawY + 20, drawX + 40, drawY + 16);
                    
                    ctx.moveTo(drawX + 16, drawY + 32);
                    ctx.quadraticCurveTo(drawX + 24, drawY + 28, drawX + 32, drawY + 32);
                    ctx.quadraticCurveTo(drawX + 40, drawY + 36, drawX + 48, drawY + 32);
                    ctx.stroke();
                    
                    // Draw the bridge on top if it's the bridge tile (Col 27, Row 7 only)
                    if (r === 7 && c === 27 && collectedCount >= 5) {
                        ctx.fillStyle = '#b79a72'; // Wood color
                        ctx.strokeStyle = '#8c6239'; // Dark wood border
                        ctx.lineWidth = 2;
                        
                        // Calculate bridge width based on progress
                        let progress = 0;
                        if (collectedCount >= 17) progress = 1.0;
                        else if (collectedCount >= 14) progress = 0.9;
                        else if (collectedCount >= 10) progress = 0.66;
                        else if (collectedCount >= 5) progress = 0.33;
                        
                        const bridgeWidth = TILE_SIZE * progress;
                        
                        // Draw planks
                        ctx.fillRect(drawX, drawY + 6, bridgeWidth, TILE_SIZE - 12);
                        ctx.strokeRect(drawX, drawY + 6, bridgeWidth, TILE_SIZE - 12);
                        
                        // Draw horizontal plank lines
                        ctx.beginPath();
                        for (let px = 6; px < bridgeWidth; px += 8) {
                            ctx.moveTo(drawX + px, drawY + 6);
                            ctx.lineTo(drawX + px, drawY + TILE_SIZE - 6);
                        }
                        ctx.stroke();
                    }
                } else {
                    // Grass base
                    // Always draw the solid green grass color first to avoid black gaps
                    ctx.fillStyle = '#4f772d';
                    ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    
                    if (pastoLoaded) {
                        // Draw with 2px overlap to eliminate any seams between tiles
                        ctx.drawImage(imgPasto, drawX - 1, drawY - 1, TILE_SIZE + 2, TILE_SIZE + 2);
                    } else {
                        // Draw flowers
                        if (tileType === 0 && (c + r) % 7 === 0) {
                            ctx.fillStyle = '#ecf39e';
                            ctx.fillRect(drawX + 16, drawY + 16, 4, 4);
                            ctx.fillRect(drawX + 24, drawY + 20, 4, 4);
                        }
                    }
                }
                
                // Draw obstacles on top
                if (tileType === 1) {
                    // Draw Tree (Taller and wider, offset to align base)
                    if (arbolLoaded) {
                        ctx.drawImage(imgArbol, drawX - 4, drawY - 24, 56, 72);
                    } else {
                        drawSprite(ctx, sprites.tiles.tree, drawX, drawY, TILE_SIZE, TILE_SIZE);
                    }
                } else if (tileType === 2) {
                    // Draw Rose Bush (Slightly larger and centered)
                    if (rosaLoaded) {
                        ctx.drawImage(imgRosa, drawX - 2, drawY - 4, 52, 52);
                    } else {
                        drawSprite(ctx, sprites.tiles.rose, drawX, drawY, TILE_SIZE, TILE_SIZE);
                    }
                }
            }
        }
    }
    
    // Draw Memories (Hearts)
    activeHearts.forEach(heart => {
        const drawX = heart.col * TILE_SIZE - camera.x;
        const drawY = heart.row * TILE_SIZE - camera.y;
        
        // Floating animation effect
        const floatOffset = Math.sin(Date.now() * 0.006 + heart.col) * 5;
        
        if (corazonLoaded) {
            ctx.drawImage(imgCorazon, drawX + 8, drawY + 8 + floatOffset, 32, 32);
        } else {
            drawSprite(ctx, sprites.tiles.heart, drawX + 8, drawY + 8 + floatOffset, 32, 32);
        }
    });
    
    // Draw Characters
    if (gameState === 'cutscene' && showHuggingAnimation) {
        // Draw the hugging/kissing animation
        if (abrazoBesoLoaded) {
            const colsCount = 9;
            const frameWidth = imgAbrazoBeso.width / colsCount;
            const frameHeight = imgAbrazoBeso.height;
            
            const frameIndex = Math.floor(cutsceneAnimFrame) % colsCount;
            const sx = frameIndex * frameWidth;
            
            // Draw at 48x72 to maintain the exact 112:168 aspect ratio (prevents distortion)
            const dw = 48;
            const dh = 72;
            const drawX = boy.x - camera.x + (boy.width / 2) - (dw / 2);
            const drawY = boy.y - camera.y + boy.height - dh;
            
            ctx.drawImage(
                imgAbrazoBeso,
                sx, 0, frameWidth, frameHeight,
                drawX, drawY, dw, dh
            );
        } else {
            // Fallback to drawing both next to each other
            boy.draw(ctx);
            player.draw(ctx);
        }
    } else {
        // Normal rendering
        boy.draw(ctx);
        player.draw(ctx);
    }
    
    // Draw Victory Hearts
    if (gameState === 'cutscene') {
        victoryHearts.forEach(vh => vh.draw(ctx));
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

/* ==========================================================================
   GAME CONTROL ACTIONS
   ========================================================================== */
function resetGame() {
    collectedCount = 0;
    player.x = 2 * TILE_SIZE;
    player.y = 2 * TILE_SIZE;
    player.direction = 'down';
    player.isMoving = false;
    
    // Reset active character sprites
    currentIngridImg = imgIngridJacket;
    currentJairoImg = imgJairoShirt;
    
    showHuggingAnimation = false;
    cutsceneAnimFrame = 0;
    
    // Reset active hearts
    activeHearts = [...heartPositions];
    
    document.getElementById('collected-counter').textContent = `00 / 17`;
    document.getElementById('objective-text').textContent = `EXPLORA`;
    
    victoryHearts = [];
    
    // Reset HUD/Overlays
    document.getElementById('victory-screen').classList.add('hidden');
    document.getElementById('retro-photo-modal').classList.add('hidden');
}

function triggerPhotoModal(photoIndex) {
    gameState = 'modal';
    currentModalPhoto = photos[photoIndex];
    
    // Pop up retro modal (only show the image)
    document.getElementById('retro-photo-img').src = currentModalPhoto.filename;
    
    document.getElementById('retro-photo-modal').classList.remove('hidden');
    
    // Update HUD
    const paddedCount = String(collectedCount).padStart(2, '0');
    document.getElementById('collected-counter').textContent = `${paddedCount} / 17`;
    
    // If all collected, update objective
    if (collectedCount === 17) {
        document.getElementById('objective-text').textContent = `BUSCA A TU CHICO`;
        
        // Play special unlock sound
        setTimeout(() => {
            playMagicSound();
        }, 600);
    }
}

function closePhotoModal() {
    document.getElementById('retro-photo-modal').classList.add('hidden');
    gameState = 'play';
}

function startEndingCutscene() {
    gameState = 'cutscene';
    player.isMoving = false;
    activeDpadDir = null;
    
    // Disable background music and play retro victory tune
    const bgMusic = document.getElementById('game-bg-music');
    if (bgMusic) bgMusic.pause();
    
    playWinMelody();
    
    // Animate characters moving close together
    let cutsceneTimer = 0;
    showHuggingAnimation = false;
    cutsceneAnimFrame = 0;
    
    function cutsceneAnimate() {
        if (cutsceneTimer < 40) {
            // Move Ingrid right next to the Boy (Jairo)
            const targetX = boy.x - 30; // Closer for the hug!
            const targetY = boy.y;
            
            if (player.x < targetX) player.x += 1.5;
            if (player.x > targetX) player.x -= 1.5;
            if (player.y < targetY) player.y += 1.5;
            if (player.y > targetY) player.y -= 1.5;
            
            player.direction = 'right';
            player.isMoving = true; // Play walking animation
            player.animFrame += 0.2;
            
            cutsceneTimer++;
            setTimeout(cutsceneAnimate, 30);
        } else {
            player.isMoving = false;
            
            // Trigger the hugging/kissing animation!
            showHuggingAnimation = true;
            
            // Play magic chiptune sound effect
            playMagicSound();
            
            // Show victory screen after 2.5 seconds of hugging animation
            setTimeout(() => {
                document.getElementById('victory-screen').classList.remove('hidden');
                gameState = 'victory';
            }, 2500);
        }
    }
    cutsceneAnimate();
}

/* ==========================================================================
   INPUT EVENT LISTENERS (KEYBOARD & MOBILE DPAD)
   ========================================================================== */
let cheatBuffer = "";

// Keyboard
window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    // Cheat code: type "191025" to instantly get all 17 hearts and complete the bridge
    if (e.key >= '0' && e.key <= '9') {
        cheatBuffer += e.key;
        if (cheatBuffer.length > 6) {
            cheatBuffer = cheatBuffer.substring(cheatBuffer.length - 6);
        }
        if (cheatBuffer === "191025" && gameState === 'play') {
            collectedCount = 17;
            activeHearts = [];
            document.getElementById('collected-counter').textContent = `17 / 17`;
            document.getElementById('objective-text').textContent = `BUSCA A TU CHICO`;
            playMagicSound();
            cheatBuffer = "";
        }
    }
    
    // Allow closing modal with Enter or Space
    if (gameState === 'modal' && (e.key === 'Enter' || e.key === ' ')) {
        closePhotoModal();
    }
    
    // Prevent scrolling with arrow keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].indexOf(e.key) > -1) {
        e.preventDefault();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Mobile D-Pad

function setupDpadButton(btnId, direction) {
    const btn = document.getElementById(btnId);
    
    const startHandler = (e) => {
        e.preventDefault();
        initAudio(); // Initialize audio context on touch
        activeDpadDir = direction;
    };
    
    const endHandler = (e) => {
        e.preventDefault();
        if (activeDpadDir === direction) {
            activeDpadDir = null;
        }
    };
    
    btn.addEventListener('mousedown', startHandler);
    btn.addEventListener('mouseup', endHandler);
    btn.addEventListener('mouseleave', endHandler);
    
    btn.addEventListener('touchstart', startHandler, { passive: false });
    btn.addEventListener('touchend', endHandler, { passive: false });
}

setupDpadButton('btn-up', 'up');
setupDpadButton('btn-down', 'down');
setupDpadButton('btn-left', 'left');
setupDpadButton('btn-right', 'right');

// Global input release listeners to prevent stuck movement bug
window.addEventListener('mouseup', () => {
    activeDpadDir = null;
});
window.addEventListener('touchend', () => {
    activeDpadDir = null;
});

// Action Buttons
const btnActionA = document.getElementById('btn-action-a');
const btnActionB = document.getElementById('btn-action-b');

btnActionA.addEventListener('click', () => {
    playMagicSound();
});

btnActionB.addEventListener('click', () => {
    // Mute/Unmute local background music
    const bgMusic = document.getElementById('game-bg-music');
    if (bgMusic) {
        bgMusic.muted = !bgMusic.muted;
        btnActionB.classList.toggle('active-mute');
    }
});

// Modal Buttons
document.getElementById('close-retro-modal').addEventListener('click', closePhotoModal);
document.getElementById('ok-retro-modal').addEventListener('click', closePhotoModal);

// Password Lock Screen Event Listeners
const lockScreen = document.getElementById('game-lock-screen');
const startScreen = document.getElementById('game-start-screen');
const passInput = document.getElementById('game-pass-input');
const unlockBtn = document.getElementById('unlock-game-btn');
const lockError = document.getElementById('lock-error-msg');

function checkPassword() {
    if (passInput.value === '3001') {
        playMagicSound();
        lockScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
        gameState = 'start';
    } else {
        playHeartSound(); // Buzz sound
        lockError.classList.remove('hidden');
        passInput.value = '';
        passInput.focus();
        
        // Shake effect
        const lockCard = document.querySelector('.lock-card');
        if (lockCard) {
            lockCard.classList.add('shake');
            setTimeout(() => lockCard.classList.remove('shake'), 500);
        }
    }
}

unlockBtn.addEventListener('click', checkPassword);
passInput.addEventListener('keydown', (e) => {
    e.stopPropagation(); // Prevent game keys from firing
    if (e.key === 'Enter') {
        checkPassword();
    }
});

// Start / Restart Buttons
document.getElementById('start-game-btn').addEventListener('click', () => {
    initAudio();
    
    // Play background music
    const bgMusic = document.getElementById('game-bg-music');
    if (bgMusic) {
        bgMusic.play().catch(err => console.log("Audio blocked:", err));
    }
    
    document.getElementById('game-start-screen').classList.add('hidden');
    gameState = 'play';
});

document.getElementById('restart-game-btn').addEventListener('click', () => {
    resetGame();
    gameState = 'play';
    
    // Play background music again
    const bgMusic = document.getElementById('game-bg-music');
    if (bgMusic) {
        bgMusic.currentTime = 0;
        bgMusic.play().catch(err => console.log(err));
    }
});

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    resetGame();
    gameLoop();
});
