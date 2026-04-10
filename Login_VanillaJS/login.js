const formLogin = document.getElementById("loginForm");

formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        console.log("Login exitoso");
        window.location.href = "dashboard.html";
    } else {
        console.log("Credenciales incorrectas");
    }
});