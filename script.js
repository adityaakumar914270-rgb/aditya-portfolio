

// Typing Animation
(function () {
    const element = document.getElementById("typing-text");

    if (!element || element.dataset.started) return;

    element.dataset.started = "true";

    const words = [
        "Data Analyst",
        "Python Developer",
        "Web Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const word = words[wordIndex];

        element.textContent = word.substring(0, charIndex);

        if (!deleting && charIndex < word.length) {
            charIndex++;
            setTimeout(type, 120);
        } else if (!deleting) {
            deleting = true;
            setTimeout(type, 1200);
        } else if (charIndex > 0) {
            charIndex--;
            setTimeout(type, 60);
        } else {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 300);
        }
    }

    type();
})();


// Animated Skill Percentage Counter
document.querySelectorAll('.skill-percent').forEach(function(item) {
    let target = parseInt(item.getAttribute('data-target'));
    let current = 0;

    let timer = setInterval(function() {
        current++;
        item.textContent = current + "%";

        if (current >= target) {
            clearInterval(timer);
        }
    }, 20);
});


// Scroll Reveal Animation
document.addEventListener("DOMContentLoaded", function() {

    const cards = document.querySelectorAll(
        ".skill-card, .project-card"
    );

    cards.forEach(function(card) {
        card.classList.add("reveal-card");
    });

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    cards.forEach(function(card) {
        observer.observe(card);
    });

});
