document.addEventListener("DOMContentLoaded", () => {

    // --- КНОПКИ КУРСОВ ---
    const courseButtons = document.querySelectorAll('.btn-card');
    courseButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            window.location.href = `course${index + 1}.html`;
        });
    });


    // --- КНОПКА "НАЧАТЬ ОБУЧЕНИЕ" ---
    const startBtn = document.querySelector('.btn-main');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            window.location.href = "courses.html";
        });
    }


    // --- АНИМАЦИЯ КАРТОЧЕК ---
    const cards = document.querySelectorAll('.course-card');

    function showCards() {
        cards.forEach(card => {
            const pos = card.getBoundingClientRect().top;
            const screenPos = window.innerHeight - 100;

            if (pos < screenPos) {
                card.style.animationPlayState = "running";
                card.style.opacity = "1";
            }
        });
    }

    showCards();
    window.addEventListener("scroll", showCards);

});
