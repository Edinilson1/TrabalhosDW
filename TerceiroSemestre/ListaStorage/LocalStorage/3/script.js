const salvar = document.getElementById('salvar');
const apagar = document.getElementById('apagar');
const input = document.querySelector('input');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const apelido = localStorage.getItem('apelido');
    if (apelido) {
        span.textContent = `Olá, ${apelido}!`;
    }
});

salvar.addEventListener('click', () => {
    const apelido = input.value.trim();
    if (apelido) {
        localStorage.setItem('apelido', apelido);
        span.textContent = `Olá, ${apelido}!`;
        input.value = '';
    } else {
        span.textContent = 'Por favor, insira um apelido válido.';
    }
});

apagar.addEventListener('click', () => {
    localStorage.removeItem('apelido');
    span.textContent = 'Apelido apagado.';
});
