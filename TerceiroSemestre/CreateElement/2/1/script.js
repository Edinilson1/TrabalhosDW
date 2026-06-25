const botao = document.getElementById('botao');
const titulo = document.getElementById('title');

botao.addEventListener('click', () => {
    titulo.classList.toggle('azul');
});