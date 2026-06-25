const botao = document.getElementById('botao');
const paragrafos = document.getElementById('paragrafos');

botao.addEventListener('click', () => {
    const paragrafo = document.createElement('p');
    paragrafo.textContent = 'Parágrafo';
    paragrafos.appendChild(paragrafo);
});