const bouton = document.querySelector('.cv__bouton-theme');

if (localStorage.getItem('theme') === 'sombre') {
    document.body.classList.add('cv--sombre');
}

bouton.addEventListener('click', function () {
    document.body.classList.toggle('cv--sombre');

    if (document.body.classList.contains('cv--sombre')) {
        localStorage.setItem('theme', 'sombre');
    } else {
        localStorage.setItem('theme', 'clair');
    }
});