// Init AOS
AOS.init({ duration: 1000, once: true });

// Cursor Glow
document.addEventListener('mousemove', (e) => {
    const glow = document.getElementById('cursor-glow');
    if(glow) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }
});

// Scroll Progress
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    const progress = document.getElementById("scroll-progress");
    if(progress) progress.style.height = scrolled + "%";
};

// Live Clock
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const clock = document.getElementById('nav-clock');
    if(clock) clock.innerText = `HQ TIME: ${timeString}`;
}
setInterval(updateClock, 1000);
updateClock();

// Slideshow
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

if(slides.length > 0) {
    function showSlides() {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        setTimeout(showSlides, 6000);
    }
    setTimeout(showSlides, 6000);
}