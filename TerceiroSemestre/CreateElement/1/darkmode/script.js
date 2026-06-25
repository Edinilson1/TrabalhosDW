const checkbox = document.getElementById("checkbox");
const body = document.body;

checkbox.addEventListener("click", () => {
    body.classList.toggle("dark");
});