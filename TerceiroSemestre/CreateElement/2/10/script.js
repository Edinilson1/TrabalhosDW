const botao = document.getElementById('botao');
const lista = document.querySelector('.lista');

botao.addEventListener('click', () => {
    lista.removeChild(lista.lastElementChild);
});