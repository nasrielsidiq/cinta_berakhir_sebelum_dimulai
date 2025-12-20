// Theme Configuration
const themes = {
    bunny: {
        title: '🐰 Bunny Cute Love Story',
        emoji: '🐰💕',
        mainTitle: 'Bunny Love Story',
        subtitle: 'Kisah cinta kelinci yang menggemaskan...',
        description: '🌸 Cerita manis tentang cinta yang tak terucap 🌸',
        closing: '🐰 Seperti kelinci yang melompat di padang bunga 🌺',
        copyright: '🐰 Copyright © 2025 by Muca 💕',
        music: 'bunny-music.mp3',
        images: ['bunny1.jpg', 'bunny2.jpg', 'bunny3.jpg'],
        imagePrefix: 'bunny'
    },
    hippo: {
        title: '🦛 Hippo Water Adventure',
        emoji: '🦛💧',
        mainTitle: 'Hippo Love Story',
        subtitle: 'Petualangan kuda nil di sungai yang tenang...',
        description: '💧 Kisah manis tentang kehidupan di tepi sungai 🌊',
        closing: '🦛 Seperti kuda nil yang berenang dengan damai 💧',
        copyright: '🦛 Copyright © 2025 by Muca 💧',
        music: 'hippo-music.mp3',
        images: ['hippo1.jpg', 'hippo2.jpg', 'hippo3.jpg'],
        imagePrefix: 'hippo'
    }
};

// Get theme from URL parameter
function getTheme() {
    const urlParams = new URLSearchParams(window.location.search);
    const theme = urlParams.get('theme');
    return themes[theme] || themes.bunny;
}

// Apply theme
function applyTheme() {
    const currentTheme = getTheme();
    const themeName = Object.keys(themes).find(key => themes[key] === currentTheme);
    
    document.body.className = themeName;
    document.getElementById('pageTitle').textContent = currentTheme.title;
    document.getElementById('themeEmoji').textContent = currentTheme.emoji;
    document.getElementById('themeTitle').textContent = currentTheme.mainTitle;
    document.getElementById('themeSubtitle').textContent = currentTheme.subtitle;
    document.getElementById('themeDescription').textContent = currentTheme.description;
    document.getElementById('themeClosing').textContent = currentTheme.closing;
    document.getElementById('themeCopyright').textContent = currentTheme.copyright;
    document.getElementById('musicSource').src = currentTheme.music;
    
    // Update images
    document.getElementById('img1').src = currentTheme.images[0];
    document.getElementById('img1').alt = `${themeName} 1`;
    document.getElementById('img2').src = currentTheme.images[1];
    document.getElementById('img2').alt = `${themeName} 2`;
    document.getElementById('img3').src = currentTheme.images[2];
    document.getElementById('img3').alt = `${themeName} 3`;
    
    bgMusic.load();
}

// Slideshow variables
let currentSlide = 0;
let slides = document.querySelectorAll('.slide');
let slideInterval;
let imageCounter = 4;

// Auto-play music on first user interaction
let hasInteracted = false;

function enableAutoplay() {
    if (!hasInteracted) {
        bgMusic.muted = false;
        bgMusic.play().then(() => {
            isPlaying = true;
            musicBtn.textContent = '🎵';
        }).catch(() => {
            console.log('Autoplay still blocked');
        });
        hasInteracted = true;
    }
}

// Add event listeners for first user interaction
['click', 'touchstart', 'keydown'].forEach(event => {
    document.addEventListener(event, enableAutoplay, { once: true });
});

// Music control
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.textContent = '🔇';
        isPlaying = false;
    } else {
        bgMusic.muted = false;
        bgMusic.play().then(() => {
            musicBtn.textContent = '🎵';
            isPlaying = true;
        }).catch(() => {
            alert('Tidak bisa memutar musik. Silakan coba lagi.');
        });
    }
});

// Slideshow functions
function showSlide(n) {
    slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function changeSlide(n) {
    currentSlide += n;
    showSlide(currentSlide);
    resetInterval();
}

function resetInterval() {
    clearInterval(slideInterval);
    startSlideshow();
}

function startSlideshow() {
    slideInterval = setInterval(nextSlide, 3000);
}

function addSlide() {
    const currentTheme = getTheme();
    const slideContainer = document.querySelector('.slideshow-container');
    
    const newSlide = document.createElement('div');
    newSlide.className = 'slide';
    newSlide.innerHTML = `<img src="${currentTheme.imagePrefix}${imageCounter}.jpg" alt="${currentTheme.imagePrefix} ${imageCounter}">`;
    
    slideContainer.insertBefore(newSlide, slideContainer.querySelector('.prev'));
    slides = document.querySelectorAll('.slide');
    imageCounter++;
}

function removeSlide() {
    slides = document.querySelectorAll('.slide');
    if (slides.length <= 1) {
        const currentTheme = getTheme();
        const emoji = currentTheme.emoji.split('')[0];
        alert(`${emoji} Minimal harus ada 1 foto!`);
        return;
    }
    
    const lastSlide = slides[slides.length - 1];
    lastSlide.remove();
    
    slides = document.querySelectorAll('.slide');
    if (currentSlide >= slides.length) {
        currentSlide = slides.length - 1;
    }
    showSlide(currentSlide);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    slides = document.querySelectorAll('.slide');
    showSlide(0);
    startSlideshow();
    
    // Start muted autoplay
    bgMusic.play().catch(() => {
        console.log('Muted autoplay blocked');
    });
});