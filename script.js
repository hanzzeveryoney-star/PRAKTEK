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

        await typeText(texts[i], textContents[i], 50);

    }

    await typeText(author, authorText, 50);

}