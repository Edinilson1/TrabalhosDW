const input = document.querySelector('input');
const btnAdicionar = document.getElementById('adicionar');
const span = document.querySelector('span');
const pUltimoItem = document.getElementById('ultimoItem');

window.addEventListener('load', () => {
    const item = localStorage.getItem('ultimoItem');
    if (item) {
        pUltimoItem.textContent = `Último item: ${item}`;
    }
});

btnAdicionar.addEventListener('click', () => {
    const item = input.value.trim();
    if (item) {
        localStorage.setItem('ultimoItem', item);
        pUltimoItem.textContent = `Último item: ${item}`;
        span.textContent = `"${item}" adicionado ao carrinho!`;
        input.value = '';
    } else {
        span.textContent = 'Por favor, insira um item válido.';
    }
});
