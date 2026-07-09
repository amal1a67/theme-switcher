const body = document.body;
const button = document.querySelector("#themeButton");
const title = document.querySelector("#title");

button.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        button.textContent = "Light Mode";
        title.textContent = "Dark Theme";
    } else {
        button.textContent = "Dark Mode";
        title.textContent = "Theme Switcher";
    }

});