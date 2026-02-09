import { API_URL } from "./config.js";

document.getElementById("registroForm").addEventListener("submit", async e => {
    e.preventDefault();

    const data = {
        nombre: document.getElementById("nombre").value,
        correo: document.getElementById("correo").value,
        password: document.getElementById("password").value
    };

    try {
        const respuesta = await fetch(`${API_URL}/registro`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const resultado = await respuesta.json();

        if (resultado.ok) {
            alert("Usuario registrado correctamente");
            e.target.reset();
            window.location.href = "../Other_pages/login.html";
        } else {
            alert(resultado.error);
        }
    } catch (err) {
        alert("Error de conexión con el servidor");
        console.error(err);
        res.status(400).json({
            ok: false,
            error: err.message
    });
    }
});
