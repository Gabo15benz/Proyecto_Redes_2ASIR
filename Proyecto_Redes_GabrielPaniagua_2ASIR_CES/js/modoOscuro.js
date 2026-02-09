const btn = document.getElementById("modoOscuroBtn");

if (localStorage.getItem("darkMode") === "true") {
    activarModoOscuro();
}

btn.addEventListener("click", () => {
    const darkCss = document.getElementById("dark-css");
    if (darkCss) {
        darkCss.remove();
        localStorage.setItem("darkMode", "false");
        btn.textContent = "🌙 Modo oscuro";
    } else {
        activarModoOscuro();
    }
});

function activarModoOscuro() {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/dark.css";
    link.id = "dark-css";
    document.head.appendChild(link);
    btn.textContent = "☀️ Modo claro";
    localStorage.setItem("darkMode", "true");
}
