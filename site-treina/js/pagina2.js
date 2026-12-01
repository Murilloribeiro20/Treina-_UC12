// ===== PÁGINA DO PASSAPORTE DIGITAL =====

// Quem não fez login volta para a tela de entrada
const usuario = usuarioLogado();
if (usuario === null) {
    window.location.href = "index.html";
}

// Mostra o primeiro nome e o setor da pessoa
const primeiroNome = usuario.nome.split(" ")[0];
document.getElementById("nome").textContent = "Olá, " + primeiroNome + "!";
document.getElementById("setor").textContent = usuario.setor.toUpperCase();

// Link "Sair"
document.getElementById("sair").addEventListener("click", function (evento) {
    evento.preventDefault();
    fazerLogout();
});

// Barra de progresso: módulos concluídos / total de módulos
const modulos = document.querySelectorAll(".modulo");
const concluidos = document.querySelectorAll(".concluido").length;
const porcentagem = (concluidos / modulos.length) * 100;

document.getElementById("contagem").textContent = concluidos + " de " + modulos.length + " módulos";
document.getElementById("barra").style.width = porcentagem + "%";

// Ao clicar em um módulo
for (const modulo of modulos) {
    modulo.addEventListener("click", function () {
        const nomeDoModulo = modulo.querySelector("strong").textContent;
        alert("Você selecionou: " + nomeDoModulo);
    });
}
