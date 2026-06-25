const btnPular = document.getElementById('pular');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const pulos = sessionStorage.getItem('pulos');
    if (pulos) {
        span.textContent = `Total de pulos: ${pulos}`;
    } else {
        span.textContent = 'Total de pulos: 0';
    }
});

btnPular.addEventListener('click', () => {
    let pulos = parseInt(sessionStorage.getItem('pulos')) || 0;
    pulos++;
    sessionStorage.setItem('pulos', pulos);
    span.textContent = `Total de pulos: ${pulos}`;
});
