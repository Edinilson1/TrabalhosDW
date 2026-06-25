const botao = document.getElementById('botao');
const lista = document.querySelector('.lista');

botao.addEventListener('click', () => {
    const itens = lista.querySelectorAll('p');
    itens.forEach(item => {
        item.classList.toggle('selecionado');
    });
});