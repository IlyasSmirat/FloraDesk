const button = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

button.addEventListener("click", function () {
    sidebar.classList.toggle("is-open");
});
