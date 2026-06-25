const input = document.querySelector('input');
const btnTrocar = document.getElementById('trocar');
const pMateria = document.getElementById('materia');
const span = document.querySelector('span');

window.addEventListener('load', () => {
    const materia = localStorage.getItem('materiaFavorita');
    if (materia) {
        pMateria.textContent = materia;
    }
});

btnTrocar.addEventListener('click', () => {
    const materia = input.value.trim();
    if (materia) {
        localStorage.setItem('materiaFavorita', materia);
        pMateria.textContent = materia;
        span.textContent = 'Matéria atualizada!';
        input.value = '';
    } else {
        span.textContent = 'Por favor, insira uma matéria válida.';
    }
});
