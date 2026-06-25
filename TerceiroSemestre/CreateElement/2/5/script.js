const botao = document.getElementById('botao');
const caixas = document.getElementById('caixas');

botao.addEventListener('click', () => {
    const novaCaixa = document.createElement('div');
    novaCaixa.classList.add('box');
    caixas.appendChild(novaCaixa);
});