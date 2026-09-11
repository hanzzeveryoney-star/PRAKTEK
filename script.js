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
const texts = document.querySelectorAll('.uang p');
const author = document.querySelector('.raihan');
const motivasi = document.querySelector('.uang');
const textContents = [...texts].map((element) => element.textContent);
const authorText = author.textContent;
texts.forEach((element) => {

    element.textContent = "";

});
author.textContent = "";
const motivasiObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            startTyping();

            motivasiObserver.unobserve(entry.target);

        }

    });

});
motivasiObserver.observe(motivasi);
function typeText(element, text, speed) {
    return new Promise((resolve) => {

        let i = 0;

        const timer = setInterval(() => {

            element.textContent += text[i];

            i++;

            if (i >= text.length) {

                clearInterval(timer);

                resolve();

            }

        }, speed);

    });

}
async function startTyping() {

    for (let i = 0; i < texts.length; i++) {

        await typeText(texts[i], textContents[i], 20);

    }

    await typeText(author, authorText, 20);

}

const kotakk = document.querySelector('.kotak');

const kotakkObserver = new IntersectionObserver ((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('showw');
        }
    });
});
kotakkObserver.observe(kotakk)