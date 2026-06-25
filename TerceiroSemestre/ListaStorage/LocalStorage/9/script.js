const select = document.getElementById('esporte');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const esporte = localStorage.getItem('esporte');
    if (esporte) {
        select.value = esporte;
        span.textContent = `Esporte salvo: ${esporte}`;
    }
});

select.addEventListener('change', () => {
    const esporte = select.value;
    if (esporte) {
        localStorage.setItem('esporte', esporte);
        span.textContent = `Esporte salvo: ${esporte}`;
    }
});
