const botao = document.getElementById('botao');
const lista = document.querySelector('.lista');

botao.addEventListener('click', () => {
    lista.querySelectorAll('span').forEach(span => {
        span.innerText = 'Texto alterado pelo JavaScript';
    });
});