function toggleDark() {
    document.body.classList.toggle("dark-mode");
}

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    let trigger = window.innerHeight * 0.85;

    cards.forEach(card => {
        let top = card.getBoundingClientRect().top;

        if (top < trigger) {
            card.classList.add("show");
        }
    });
});
