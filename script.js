let currentIdx = 0;

function updateSlider() {
    const slider = document.getElementById('sliderContent');
    const totalSlides = document.querySelectorAll('.slide-group').length;

    // Reset ke awal jika melebihi jumlah slide
    if (currentIdx >= totalSlides) currentIdx = 0;
    if (currentIdx < 0) currentIdx = totalSlides - 1;

    slider.style.transform = `translateX(-${currentIdx * 100}%)`;
}

function nextSlide() {
    currentIdx++;
    updateSlider();
}

function prevSlide() {
    currentIdx--;
    updateSlider();
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
}