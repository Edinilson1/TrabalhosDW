const salvar = document.getElementById('salvar');
const apagar = document.getElementById('apagar');
const input = document.querySelector('input');
const span = document.querySelector('span');

salvar.addEventListener('click', () => {
    const sobrenome = input.value.trim();
    if (sobrenome) {
        localStorage.setItem('sobrenome', sobrenome);
        span.textContent = `Sobrenome salvo: ${sobrenome}`;
        input.value = '';
    } else {
        span.textContent = 'Por favor, insira um sobrenome válido.';
    }
});

apagar.addEventListener('click', () => {
    localStorage.removeItem('sobrenome');
    span.textContent = 'Sobrenome apagado.';
});