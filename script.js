const card = document.querySelectorAll('.info-card');
console.log(card);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

card.forEach((c) => {
observer.observe(c);
});