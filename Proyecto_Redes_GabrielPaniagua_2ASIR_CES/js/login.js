import { API_URL } from "./config.js";

document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        correo: document.getElementById("correo").value,
        password: document.getElementById("password").value
    };

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if (result.ok) {
            localStorage.setItem("usuario", JSON.stringify(result.usuario));
            window.location.href = "zona_privada.html";
        } else {
            alert(result.error);
        }
    } catch (err) {
        alert("Error de conexión");
        console.error(err);
    }
});
