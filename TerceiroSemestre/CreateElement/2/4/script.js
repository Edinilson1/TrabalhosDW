const botao = document.getElementById('botao');
const p = document.querySelector('p');

botao.addEventListener('click', () => {
    p.classList.toggle('destaque');
});