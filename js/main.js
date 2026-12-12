const button = document.querySelector('.menu'),
    nav = document.querySelector('#nav');
if (button && nav) {
    button.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false')
    }))
}
const y = document.querySelector('#year');
if (y) y.textContent = new Date().getFullYear();

const hdr = document.querySelector('.header');
if (hdr) {
    let ticking = false;
    const update = () => {
        hdr.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false
    };
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update)
        }
    }, { passive: true });
    update()
}