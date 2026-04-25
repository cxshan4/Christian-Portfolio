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

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_w4uw7xf",
        "template_vc0l4dc",
        this
    ).then(() => {
        alert("Message sent ✅");
        form.reset();
    }).catch((error) => {
        console.log(error);
        alert("Failed to send ❌");
    });
});