/* ==========================================================================
   ROMANTIC PHOTO DATA & CAPTIONS
   ========================================================================== */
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

const letters = {
    "1": "Mi amor, quiero prometerte que voy a cuidarte, escucharte y valorar todo lo que estamos construyendo. No quiero que lo nuestro sea perfecto, quiero que sea sincero, bonito y fuerte. Prometo estar para ti en los días buenos y también en los difíciles, porque tú eres alguien muy especial para mí.",
    "2": "Amo tu forma de ser, tus detalles, tu mirada y esa manera tan tuya de hacer que todo se sienta más bonito. Amo cuando estás conmigo, cuando me hablas, cuando te ríes y cuando simplemente eres tú. Me gustas no solo por cómo te ves, sino por lo que me haces sentir: tranquilidad, emoción y ganas de quererte cada día más.",
    "3": "Me gustaría que sigamos creando recuerdos juntos, paso a paso, sin apurarnos pero con mucho cariño. Imagino un futuro donde podamos apoyarnos, reírnos, cumplir metas y seguir eligiéndonos incluso cuando las cosas no sean fáciles. Si estás conmigo, quiero que lo nuestro sea una historia bonita, de esas que se cuidan con amor."
};

/* ==========================================================================
   AUDIO BACKGROUND PLAYER (HTML5 AUDIO)
   ========================================================================== */
const bgMusic = document.getElementById('bg-music');
let isMuted = false;

// We set initial volume
if (bgMusic) {
    bgMusic.volume = 0.5; // Soft background volume
}

/* ==========================================================================
   LOVE COUNTER CALCULATIONS
   ========================================================================== */
// Default date: October 19, 2025 00:00:00
let loveStartDate;
try {
    loveStartDate = new Date(localStorage.getItem('loveStartDate_v2') || '2025-10-19T00:00:00');
} catch (e) {
    console.warn("localStorage no está disponible en este navegador/protocolo. Usando fecha por defecto.", e);
    loveStartDate = new Date('2025-10-19T00:00:00');
}

function updateCounter() {
    const now = new Date();
    
    let years = now.getFullYear() - loveStartDate.getFullYear();
    let months = now.getMonth() - loveStartDate.getMonth();
    let days = now.getDate() - loveStartDate.getDate();
    let hours = now.getHours() - loveStartDate.getHours();
    let minutes = now.getMinutes() - loveStartDate.getMinutes();
    let seconds = now.getSeconds() - loveStartDate.getSeconds();

    // Adjust negative seconds
    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    // Adjust negative minutes
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    // Adjust negative hours
    if (hours < 0) {
        hours += 24;
        days--;
    }
    // Adjust negative days
    if (days < 0) {
        // Get total days in the previous month
        const prevMonthDate = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonthDate.getDate();
        months--;
    }
    // Adjust negative months
    if (months < 0) {
        months += 12;
        years--;
    }

    // Update DOM
    document.getElementById('years').textContent = String(years).padStart(2, '0');
    document.getElementById('months').textContent = String(months).padStart(2, '0');
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function updateFormattedDateString() {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = loveStartDate.toLocaleDateString('es-ES', options);
    document.getElementById('formatted-start-date').textContent = formattedDate;
}

/* ==========================================================================
   FLOATING HEARTS CANVAS EFFECT
   ========================================================================== */
const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');

let heartsArray = [];

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Heart Object definition
class HeartParticle {
    constructor(isMouseSpawned = false, x = null, y = null) {
        this.x = x !== null ? x : Math.random() * canvas.width;
        this.y = y !== null ? y : (isMouseSpawned ? y : canvas.height + 20);
        this.size = Math.random() * 15 + 8;
        this.speedY = isMouseSpawned ? (Math.random() * -2 - 0.5) : (Math.random() * -1.5 - 0.5);
        this.speedX = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.fadeSpeed = isMouseSpawned ? 0.008 : 0;
        this.swaySpeed = Math.random() * 0.02 + 0.005;
        this.swayOffset = Math.random() * Math.PI * 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.02 - 0.01;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.swayOffset) * 0.3;
        this.swayOffset += this.swaySpeed;
        this.rotation += this.rotationSpeed;
        
        if (this.fadeSpeed > 0) {
            this.opacity -= this.fadeSpeed;
        }

        // Reset floating background hearts if they go off screen
        if (this.y < -30 && this.fadeSpeed === 0) {
            this.y = canvas.height + 30;
            this.x = Math.random() * canvas.width;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        
        // Draw Heart Shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        // Left curve
        ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, this.size / 3, 0, this.size);
        // Right curve
        ctx.bezierCurveTo(this.size, this.size / 3, this.size / 2, -this.size / 2, 0, 0);
        
        // Soft romantic pink/rose colors
        ctx.fillStyle = `rgba(255, 77, 109, ${this.opacity})`;
        ctx.fill();
        ctx.restore();
    }
}

// Populate background hearts
function initBackgroundHearts() {
    const heartCount = Math.min(40, Math.floor(canvas.width / 30));
    for (let i = 0; i < heartCount; i++) {
        const heart = new HeartParticle(false);
        // Distribute vertically at start
        heart.y = Math.random() * canvas.height;
        heartsArray.push(heart);
    }
}

// Animate particles
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = heartsArray.length - 1; i >= 0; i--) {
        heartsArray[i].update();
        heartsArray[i].draw();
        
        // Remove mouse-spawned faded hearts
        if (heartsArray[i].opacity <= 0) {
            heartsArray.splice(i, 1);
        }
    }
    
    requestAnimationFrame(animateParticles);
}

// Mouse trail effect
window.addEventListener('mousemove', (e) => {
    // Limit spawn rate slightly
    if (Math.random() < 0.15) {
        heartsArray.push(new HeartParticle(true, e.clientX, e.clientY));
    }
});

/* ==========================================================================
   DYNAMIC POLAROID GALLERY GENERATION
   ========================================================================== */
function generateGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = ''; // Clear
    
    photos.forEach((photo, index) => {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid scroll-reveal';
        
        // Apply random rotation for realistic physical feel (-4 to +4 deg)
        const rotation = (Math.random() * 8 - 4).toFixed(2);
        polaroid.style.setProperty('--rand-rot', `${rotation}deg`);
        polaroid.style.transform = `rotate(${rotation}deg) translateY(30px)`;
        polaroid.style.opacity = '0';
        
        polaroid.innerHTML = `
            <div class="polaroid-img-container">
                <img src="${photo.filename}" alt="${photo.caption}" loading="lazy">
                <span class="polaroid-date">${photo.date}</span>
            </div>
            <div class="polaroid-caption">${photo.caption}</div>
        `;
        
        // Click to zoom and start slideshow
        polaroid.addEventListener('click', () => openLightbox(index));
        
        grid.appendChild(polaroid);
    });
    
    // Set up Intersection Observer for smooth scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Add a small staggered delay for cards appearing together
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, i * 40);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

/* ==========================================================================
   MODALS (LIGHTBOX & LETTERS)
   ========================================================================== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const closeLightboxBtn = document.querySelector('.close-lightbox');
const prevPhotoBtn = document.getElementById('prev-photo');
const nextPhotoBtn = document.getElementById('next-photo');

let currentPhotoIndex = 0;

function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightboxPhoto();
    lightbox.classList.add('show');
}

function updateLightboxPhoto() {
    const photo = photos[currentPhotoIndex];
    lightboxImg.src = photo.filename;
    lightboxCaption.textContent = photo.caption;
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;
}

function showNextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    updateLightboxPhoto();
}

function showPrevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    updateLightboxPhoto();
}

function closeLightbox() {
    lightbox.classList.remove('show');
}

// Event Listeners for Slideshow
closeLightboxBtn.addEventListener('click', closeLightbox);
prevPhotoBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showPrevPhoto();
});
nextPhotoBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextPhoto();
});

// Click on the image itself to go to the next one
lightboxImg.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextPhoto();
});

lightbox.addEventListener('click', (e) => {
    // Close lightbox only if clicked on the background overlay
    if (e.target === lightbox || e.target === closeLightboxBtn) {
        closeLightbox();
    }
});

// Keyboard navigation
window.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('show')) {
        if (e.key === 'ArrowRight') {
            showNextPhoto();
        } else if (e.key === 'ArrowLeft') {
            showPrevPhoto();
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    }
});

// Letters Modal
const letterModal = document.getElementById('letter-modal');
const letterText = document.getElementById('letter-text');
const closeLetterModalBtn = document.querySelector('.close-letter-modal');

function openLetter(id) {
    letterText.textContent = letters[id] || "Te amo.";
    letterModal.classList.add('show');
}

function closeLetterModal() {
    letterModal.classList.remove('show');
}

closeLetterModalBtn.addEventListener('click', closeLetterModal);
letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) {
        closeLetterModal();
    }
});

// Attach event listeners to envelopes
document.querySelectorAll('.envelope-wrapper').forEach(wrapper => {
    wrapper.addEventListener('click', () => {
        const letterId = wrapper.getAttribute('data-letter');
        openLetter(letterId);
    });
});

/* ==========================================================================
   INTERACTIVE USER CONTROLS (DATE PICKER & ENTER BUTTON)
   ========================================================================== */
const enterBtn = document.getElementById('enter-btn');
const introScreen = document.getElementById('intro-screen');
const mainContent = document.getElementById('main-content');
const musicWidget = document.getElementById('music-widget');
const gameLinkWidget = document.getElementById('game-link-widget');

enterBtn.addEventListener('click', () => {
    // 1. Play Background Music (HTML5 Audio)
    if (bgMusic) {
        bgMusic.play().catch(err => {
            console.log("Audio playback failed or was blocked:", err);
        });
    }
    
    // 2. Transition Screens
    introScreen.classList.add('fade-out');
    mainContent.classList.remove('hidden-content');
    
    // Smooth reveal
    setTimeout(() => {
        mainContent.classList.add('reveal');
        musicWidget.classList.remove('hidden');
        musicWidget.classList.add('playing');
        if (gameLinkWidget) {
            gameLinkWidget.classList.remove('hidden');
        }
    }, 100);
});

// Change Date Feature
const changeDateBtn = document.getElementById('change-date-btn');
const datePicker = document.getElementById('date-picker');

changeDateBtn.addEventListener('click', () => {
    // Toggle visibility or trigger click
    datePicker.classList.toggle('hidden');
    // Set picker value to current love start date (YYYY-MM-DD)
    const year = loveStartDate.getFullYear();
    const month = String(loveStartDate.getMonth() + 1).padStart(2, '0');
    const day = String(loveStartDate.getDate()).padStart(2, '0');
    datePicker.value = `${year}-${month}-${day}`;
});

datePicker.addEventListener('change', (e) => {
    if (e.target.value) {
        // Set new date (start of day)
        loveStartDate = new Date(e.target.value + 'T00:00:00');
        try {
            localStorage.setItem('loveStartDate_v2', loveStartDate.toISOString());
        } catch (err) {
            console.warn("No se pudo guardar la fecha en localStorage:", err);
        }
        updateFormattedDateString();
        updateCounter();
        datePicker.classList.add('hidden');
    }
});

// Music Widget Controls
const playBtn = document.getElementById('play-btn');
const muteBtn = document.getElementById('mute-btn');

playBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    
    const playBtnIcon = document.querySelector('#play-btn i');
    if (bgMusic.paused) {
        bgMusic.play().catch(err => console.log(err));
        musicWidget.classList.add('playing');
        playBtnIcon.className = 'fa-solid fa-pause';
    } else {
        bgMusic.pause();
        musicWidget.classList.remove('playing');
        playBtnIcon.className = 'fa-solid fa-play';
    }
});

muteBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    
    const muteIcon = document.querySelector('#mute-btn i');
    if (bgMusic.muted) {
        bgMusic.muted = false;
        muteIcon.className = 'fa-solid fa-volume-high';
    } else {
        bgMusic.muted = true;
        muteIcon.className = 'fa-solid fa-volume-xmark';
    }
});

function updateProgressBar() {
    const now = new Date();
    
    // Calculate the last month-versary and the next month-versary
    let lastMonthVersary = new Date(now.getFullYear(), now.getMonth(), loveStartDate.getDate());
    if (lastMonthVersary > now) {
        // The month-versary for this month hasn't happened yet, so the last one was last month
        lastMonthVersary = new Date(now.getFullYear(), now.getMonth() - 1, loveStartDate.getDate());
    }
    
    let nextMonthVersary = new Date(lastMonthVersary.getFullYear(), lastMonthVersary.getMonth() + 1, loveStartDate.getDate());
    
    const totalMs = nextMonthVersary - lastMonthVersary;
    const elapsedMs = now - lastMonthVersary;
    let percent = (elapsedMs / totalMs) * 100;
    
    // Clamp between 0 and 100
    percent = Math.max(0, Math.min(100, percent));
    
    // Update DOM
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    if (progressFill && progressText) {
        progressFill.style.width = `${percent}%`;
        
        // Calculate days remaining
        const msPerDay = 24 * 60 * 60 * 1000;
        const daysLeft = Math.ceil((nextMonthVersary - now) / msPerDay);
        
        if (daysLeft === 0 || daysLeft === 30) {
            progressText.textContent = `🎉 ¡Feliz Cumplemes! Hoy cumplimos un mes más ❤️`;
        } else {
            progressText.textContent = `Faltan ${daysLeft} días para nuestro cumplemes (${percent.toFixed(0)}%)`;
        }
    }
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    initBackgroundHearts();
    animateParticles();
    generateGallery();
    
    // Dynamically add 3D wax seals to envelopes
    document.querySelectorAll('.envelope').forEach(env => {
        const waxSeal = document.createElement('div');
        waxSeal.className = 'wax-seal';
        waxSeal.innerHTML = '<i class="fa-solid fa-heart"></i>';
        env.appendChild(waxSeal);
    });
    
    updateFormattedDateString();
    updateCounter();
    updateProgressBar();
    
    // Live update counter & progress bar
    setInterval(() => {
        updateCounter();
        updateProgressBar();
    }, 1000);
});
