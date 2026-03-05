// ─── Theme Toggle ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.theme-toggle');
    var root = document.documentElement;

    var saved = localStorage.getItem('theme');
    if (saved) {
        root.setAttribute('data-theme', saved);
    }

    toggle.addEventListener('click', function (e) {
        e.preventDefault();
        var current = root.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });
});

// ─── Background Switcher ─────────────────────────────────────────────────────
const backgrounds = [
    "url('./backgrounds/light2.avif')",
    "url('./backgrounds/light3.avif')",
    "url('./backgrounds/light1.avif')",
    // add as many as you like
];

let bgIndex = 0;

function applyBackground(index) {
    document.body.style.setProperty('--current-bg', backgrounds[index]);
}

document.getElementById('bg-prev').addEventListener('click', function () {
    bgIndex = (bgIndex - 1 + backgrounds.length) % backgrounds.length;
    applyBackground(bgIndex);
});

document.getElementById('bg-next').addEventListener('click', function () {
    bgIndex = (bgIndex + 1) % backgrounds.length;
    applyBackground(bgIndex);
});

applyBackground(0);