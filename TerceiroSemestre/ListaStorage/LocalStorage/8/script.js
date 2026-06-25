const textarea = document.querySelector('textarea');
const btnSalvar = document.getElementById('salvar');
const btnApagar = document.getElementById('apagar');
const span = document.querySelector('span');
const pFrase = document.getElementById('frase');

window.addEventListener('load', () => {
    const frase = localStorage.getItem('frase');
    if (frase) {
        pFrase.textContent = frase;
    }
});

btnSalvar.addEventListener('click', () => {
    const frase = textarea.value.trim();
    if (frase) {
        localStorage.setItem('frase', frase);
        pFrase.textContent = frase;
        span.textContent = 'Frase salva!';
        textarea.value = '';
    } else {
        span.textContent = 'Digite uma frase';
    }
});

btnApagar.addEventListener('click', () => {
    localStorage.removeItem('frase');
    pFrase.textContent = '';
    textarea.value = '';
    span.textContent = 'Frase apagada.';
});
