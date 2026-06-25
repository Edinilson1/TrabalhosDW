const btnPT = document.getElementById('pt');
const btnEN = document.getElementById('en');
const hIdioma = document.getElementById('idioma');
const span = document.querySelector('span');

const traducoes = {
    pt: 'Bem-vindo',
    en: 'Welcome'
};

window.addEventListener('load', () => {
    let idioma = sessionStorage.getItem('idiomaSessao') || 'pt';
    atualizarUI(idioma);
});

function atualizarUI(idioma) {
    hIdioma.textContent = traducoes[idioma];
    span.textContent = `Idioma: ${idioma.toUpperCase()}`;
}

btnPT.addEventListener('click', () => {
    sessionStorage.setItem('idiomaSessao', 'pt');
    atualizarUI('pt');
});

btnEN.addEventListener('click', () => {
    sessionStorage.setItem('idiomaSessao', 'en');
    atualizarUI('en');
});
