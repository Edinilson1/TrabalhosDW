const input = document.querySelector('input');
const btnLembrar = document.getElementById('lembrar');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const nome = sessionStorage.getItem('nomeSessao');
    if (nome) {
        input.value = nome;
        span.textContent = `Nome salvo: ${nome}`;
    }
});

btnLembrar.addEventListener('click', () => {
    const nome = input.value.trim();
    if (nome) {
        sessionStorage.setItem('nomeSessao', nome);
        span.textContent = `Nome salvo: ${nome}`;
    } else {
        span.textContent = 'Por favor, insira um nome válido.';
    }
});
