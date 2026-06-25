const input = document.querySelector('input');
const btnSalvar = document.getElementById('salvar');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const nota = localStorage.getItem('ultimaNota');
    if (nota) {
        span.textContent = `Última nota registrada: ${nota}`;
    }
});

btnSalvar.addEventListener('click', () => {
    const nota = input.value.trim();
    if (nota) {
        localStorage.setItem('ultimaNota', nota);
        span.textContent = `Última nota registrada: ${nota}`;
        input.value = '';
    } else {
        span.textContent = 'Por favor, insira uma nota válida.';
    }
});
