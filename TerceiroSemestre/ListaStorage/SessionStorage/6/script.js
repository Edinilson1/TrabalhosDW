const btnErrei = document.getElementById('errei');
const btnAcertei = document.getElementById('acertei');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const erros = sessionStorage.getItem('erros') || 0;
    span.textContent = `Erros: ${erros}`;
});

btnErrei.addEventListener('click', () => {
    let erros = parseInt(sessionStorage.getItem('erros')) || 0;
    erros++;
    sessionStorage.setItem('erros', erros);
    span.textContent = `Erros: ${erros}`;
});

btnAcertei.addEventListener('click', () => {
    sessionStorage.setItem('erros', 0);
    span.textContent = 'Erros: 0';
});
