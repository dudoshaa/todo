const toggleBtn = document.getElementById("themeToggle");
const body = document.body;
toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
        toggleBtn.src = "./src/images/icon-sun.svg";
    }
    else {
        toggleBtn.src = "./src/images/icon-moon.svg";
    }
});
//# sourceMappingURL=app.js.map