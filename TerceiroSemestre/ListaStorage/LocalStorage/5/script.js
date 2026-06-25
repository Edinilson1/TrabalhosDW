const btnClaro = document.getElementById('claro');
const btnEscuro = document.getElementById('escuro');
const body = document.body;
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const tema = localStorage.getItem('tema');
    if (tema) {
        body.classList.add(tema);
        span.textContent = `Tema: ${tema}`;
    } else {
        body.classList.add('claro');
        span.textContent = 'Tema: claro';
    }
});

btnClaro.addEventListener('click', () => {
    body.classList.remove('claro', 'escuro');
    body.classList.add('claro');
    localStorage.setItem('tema', 'claro');
    span.textContent = 'Tema: claro';
});

btnEscuro.addEventListener('click', () => {
    body.classList.remove('claro', 'escuro');
    body.classList.add('escuro');
    localStorage.setItem('tema', 'escuro');
    span.textContent = 'Tema: escuro';
});
