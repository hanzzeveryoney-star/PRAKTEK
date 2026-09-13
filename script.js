const card = document.querySelectorAll('.info-card');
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

const scroll = document.querySelectorAll('nav a')
scroll.forEach((element) => {
        element.addEventListener("click", (event) => {
        event.preventDefault()
        const target = event.currentTarget.getAttribute("href")
        const targetElement = document.querySelector(target)
        const targetPosition = targetElement.getBoundingClientRect().top
const currentPosition = window.scrollY

if (target === "#hero") {
    smoothScroll(0)
    return
}

const finalPosition = Math.max(0, targetPosition + currentPosition - navHeight)
smoothScroll(finalPosition)
   });
});

const nav = document.querySelector('.navbar');
const navHeight = nav.offsetHeight

function smoothScroll(targetY) {
    const startY = window.scrollY
    const duration = 600
    const startTime = performance.now()
    function animation(currentTime) {
        const elapsed = currentTime - startTime
        let progress = elapsed / duration
        progress = Math.min(progress, 1)
        const easedProgress = easeOutQuart(progress)
        const currentY = startY + (targetY - startY) * easedProgress
        window.scrollTo({ top : currentY})
        if (progress < 1) {
            requestAnimationFrame(animation)
        }
    }
    requestAnimationFrame(animation)
}

function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4)
}

const sections = document.querySelectorAll(".hero, .information, .motivasi, .action");

function updateActiveNav() {
    let closestSection = null;
    let closestDistance = Infinity;

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        const sectionCenter = rect.top + rect.height / 2;
        const screenCenter = window.innerHeight / 2;

        const distance = Math.abs(sectionCenter - screenCenter);

        if (distance < closestDistance) {
            closestDistance = distance;
            closestSection = section;
        }
    });

    const links = document.querySelectorAll("nav a");

    links.forEach((link) => {
        link.classList.remove("active");
    });

    const activeLink = document.querySelector(
        `nav a[href="#${closestSection.id}"]`
    );

    activeLink.classList.add("active");
}

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();