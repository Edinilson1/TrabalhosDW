const botao = document.getElementById('botao');
const lista = document.querySelector('.lista');

let numero = 1

botao.addEventListener('click', () => {
    const span = document.createElement('span');
    span.innerText = numero;
    lista.appendChild(span);
    numero++;
    if (numero > 5) {
        numero = 1;
    }
});