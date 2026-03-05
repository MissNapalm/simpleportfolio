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