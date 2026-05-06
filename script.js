// ==================== Configuration ====================
const CONFIG = {
    dateText: "7 May",
    letterText: "My love. You are a very special girl. I always silently thank you for coming into my life. Today, I wish you all the best, lots of health, and lots of joy. I always hope we will celebrate many more birthdays like this together. Happy birthday to you.💕",
    letterTitle: "To you",
    animationDelays: {
        dateStart: 12000,
        letterButtonStart: 16000,
        confettiStart: 16500
    }
};

// ==================== Confetti Animation ====================
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const confettiPieces = 50;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confettiContainer.appendChild(confetti);
    }
}

function getRandomColor() {
    const colors = ['#FF7882', '#FFD700', '#87CEEB', '#98FB98', '#DDA0DD', '#F0E68C', '#FFB6C1', '#FF69B4'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ==================== Typing Animation ====================
let currentIndexDate = 0;
let currentIndexLetter = 0;
let currentIndexTitle = 0;
let charArrDate = CONFIG.dateText.split('');
let charArrDateLetter = CONFIG.letterText.split('');
let charArrTitle = CONFIG.letterTitle.split('');

function typeDate() {
    const dateElement = document.querySelector(".date__of__birth span");
    if (!dateElement) return;
    
    setTimeout(function () {
        const timeDatetxt = setInterval(function () {
            if (currentIndexDate < charArrDate.length) {
                dateElement.textContent += charArrDate[currentIndexDate];
                currentIndexDate++;
            } else {
                const i = document.createElement("i");
                i.className = "fa-solid fa-star";
                document.querySelector(".date__of__birth").prepend(i);
                document.querySelector(".date__of__birth").appendChild(i.cloneNode(true));
                clearInterval(timeDatetxt);
            }
        }, 100);
    }, CONFIG.animationDelays.dateStart);
}

// ==================== Letter Button Handler ====================
$(document).ready(function () {
    // Letter button click handler
    $("#btn__letter").on("click", function () {
        $(".boxMail").addClass('active');
        triggerConfetti();
        playBirthdayMusic();
    });

    // Close letter handler
    $(".close-mail, .fa-xmark").on("click", function () {
        $(".boxMail").removeClass('active');
    });

    // Chocolate button click handler
    $("#btn__chocolate").on("click", function () {
        $(".boxChocolate").addClass('active');
        triggerConfetti();
    });

    // Close chocolate handler
    $(".close-chocolate").on("click", function () {
        $(".boxChocolate").removeClass('active');
    });

    // Mail box handler
    let mailBox = document.querySelector('.mail');
    let boxmail = document.querySelector('.boxMail');
    
    if (mailBox) {
        mailBox.onclick = function (e) {
            e.stopPropagation();
            mailBox.classList.toggle('active');
            boxmail.classList.add('active');
        };
    }

    // Close on background click
    $(".boxMail").on("click", function (e) {
        if (e.target === this) {
            $(this).removeClass('active');
        }
    });

    // Close chocolate on background click
    $(".boxChocolate").on("click", function (e) {
        if (e.target === this) {
            $(this).removeClass('active');
        }
    });

    // Add click animation to chocolate items
    $(".chocolate-item").on("click", function () {
        $(this).css("animation", "chocolateClick 0.6s ease");
        triggerConfetti();
        setTimeout(() => {
            $(this).css("animation", "");
        }, 600);
    });
});

// ==================== Confetti Trigger ====================
function triggerConfetti() {
    const confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '';
    createConfetti();
    
    // Trigger multiple bursts
    setTimeout(() => {
        createConfetti();
    }, 300);
    
    setTimeout(() => {
        createConfetti();
    }, 600);
}

// ==================== Sound Control ====================
const audio = document.getElementById('birthday-music');
const soundBtn = document.getElementById('sound-btn');
let isMuted = true;

if (soundBtn && audio) {
    soundBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (isMuted) {
            audio.play().catch(err => {
                console.log('Autoplay prevented:', err);
                // Try to play with user gesture
                audio.muted = false;
                audio.play();
            });
            soundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            isMuted = false;
        } else {
            audio.pause();
            soundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            isMuted = true;
        }
    });

    // Auto-play on button click
    $("#btn__letter").on("click", function () {
        if (isMuted) {
            audio.play().catch(err => console.log('Autoplay prevented:', err));
            soundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            isMuted = false;
        }
    });
}

function playBirthdayMusic() {
    if (audio && isMuted) {
        audio.play().catch(err => console.log('Autoplay prevented:', err));
        if (soundBtn) {
            soundBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        }
        isMuted = false;
    }
}

// ==================== Particle Animation Enhancement ====================
function enhanceParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const randomX = Math.random() * 100 - 50;
        const randomY = Math.random() * 100 - 50;
        particle.style.setProperty('--randomX', randomX + 'px');
        particle.style.setProperty('--randomY', randomY + 'px');
    });
}

// ==================== Scroll Animation ====================
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.content > div').forEach(el => {
        observer.observe(el);
    });
}

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', function (e) {
    // Press 'M' to toggle music
    if (e.key === 'm' || e.key === 'M') {
        if (soundBtn) {
            soundBtn.click();
        }
    }
    
    // Press 'Escape' to close letter
    if (e.key === 'Escape') {
        $(".boxMail").removeClass('active');
    }
});

// ==================== Mobile Optimization ====================
function optimizeForMobile() {
    if (window.innerWidth <= 768) {
        // Reduce confetti on mobile
        const confettiContainer = document.getElementById('confetti');
        const confettiPieces = document.querySelectorAll('.confetti-piece').length;
        if (confettiPieces > 30) {
            for (let i = 0; i < confettiPieces - 30; i++) {
                confettiContainer.removeChild(confettiContainer.lastChild);
            }
        }
    }
}

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function () {
    // Start animations
    typeDate();
    createConfetti();
    enhanceParticles();
    optimizeForMobile();
    
    // Add some initial interactivity hints
    console.log('%c🎉 Happy Birthday! 🎉', 'font-size: 20px; color: #FF7882; font-weight: bold;');
    console.log('%cClick the button to see the special message!', 'font-size: 14px; color: #333;');
    console.log('%cPress M to toggle music, or Escape to close the letter', 'font-size: 12px; color: #666;');
});

// ==================== Window Resize Handler ====================
window.addEventListener('resize', function () {
    optimizeForMobile();
});

// ==================== Prevent Right Click (Optional) ====================
// Uncomment if you want to prevent right-click context menu
// document.addEventListener('contextmenu', function (e) {
//     e.preventDefault();
// });

// ==================== Add Ripple Effect on Button Click ====================
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple effect to button
const btn = document.getElementById('btn__letter');
if (btn) {
    btn.addEventListener('click', createRipple);
}

// ==================== Performance Optimization ====================
// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== Accessibility Improvements ====================
// Ensure all interactive elements are keyboard accessible
document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focused = document.activeElement;
        if (focused && focused.id === 'btn__letter') {
            focused.click();
        }
    }
});

// ==================== Additional Easter Eggs ====================
let clickCount = 0;
const titleElement = document.querySelector('.title .happy');

if (titleElement) {
    titleElement.addEventListener('click', function () {
        clickCount++;
        if (clickCount === 5) {
            triggerConfetti();
            clickCount = 0;
        }
    });
}
