const salvar = document.getElementById('salvar');
const apagar = document.getElementById('apagar');
const input = document.querySelector('input');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const cidade = localStorage.getItem('cidade');
    if (cidade) {
        input.value = cidade;
        span.textContent = `Cidade salva: ${cidade}`;
    }
});

salvar.addEventListener('click', () => {
    const cidade = input.value.trim();
    if (cidade) {
        localStorage.setItem('cidade', cidade);
        span.textContent = `Cidade salva: ${cidade}`;
    } else {
        span.textContent = 'Por favor, insira uma cidade válida.';
    }
});

apagar.addEventListener('click', () => {
    localStorage.removeItem('cidade');
    input.value = '';
    span.textContent = 'Cidade apagada.';
});
