// Анимация появления карточек при скролле
const cards = document.querySelectorAll('.course-card');

function showCards() {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect().top;
        const point = window.innerHeight - 120;

        if (rect < point) {
            card.style.animationPlayState = "running";
        }
    });
}

window.addEventListener('scroll', showCards);
showCards();
