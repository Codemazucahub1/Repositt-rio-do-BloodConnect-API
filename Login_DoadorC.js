function selecionarTipo(tipo) {

    if (tipo === "doador") {
        window.location.href = "Login_Doador.html";
    }

    else if (tipo === "instituicao") {
        window.location.href = "Login_Instituicao.html";
    }

}

// Redirecionar para o menu do doador
document.getElementById("formLogin").addEventListener("submit", function(event) {

    event.preventDefault();

    window.location.href = "menu-doador.html";

});