document.querySelector('.footer--text').textContent = `© ${new Date().getFullYear()} Bitewise. All rights reserved.`;
const header = document.querySelector('.header');
const title = document.querySelector('.header--title');
const testimonials = document.querySelectorAll('.testimonial');
const nextBtn = document.querySelector('.button--next');
const prevBtn = document.querySelector('.button--prev');
const form = document.querySelector('form');
let currentTestimonial = 0;

document.addEventListener('scroll', () => {
    if (window.scrollY > 250) {
        header.classList.add('header__collapsed');
        title.classList.add('header--title__collased');
    } else {
        header.classList.remove('header__collapsed');
        title.classList.remove('header--title__collased');
    }
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
});

const nextTestimonial = () => {
    testimonials[currentTestimonial].classList.remove('visible');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    testimonials[currentTestimonial].classList.add('visible');
}

const previousTestimonial = () => {
    testimonials[currentTestimonial].classList.remove('visible');
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    testimonials[currentTestimonial].classList.add('visible');
}

nextBtn.addEventListener('click', nextTestimonial);

prevBtn.addEventListener('click', previousTestimonial);

setInterval(nextTestimonial, 3000);

