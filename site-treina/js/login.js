// ===== PÁGINA DE LOGIN =====

const campoCpf = document.getElementById("cpf");
const mensagemErro = document.getElementById("erro");
const formulario = document.getElementById("form");

// Formata o CPF enquanto a pessoa digita
campoCpf.addEventListener("input", function () {
    campoCpf.value = formatarCpf(campoCpf.value);
});

// Quando clicar em "Entrar no turno"
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede a página de recarregar

    const cpf = limparCpf(campoCpf.value);

    // 1. O CPF é válido?
    if (!cpfValido(cpf)) {
        mensagemErro.textContent = "CPF inválido.";
        return;
    }

    // 2. O gestor autorizou este CPF?
    const lista = carregarLista();
    let usuario = null;
    for (const pessoa of lista) {
        if (pessoa.cpf === cpf) usuario = pessoa;
    }

    if (usuario === null || usuario.ativo === false) {
        mensagemErro.textContent = "CPF não autorizado. Fale com o gestor do seu hotel.";
        return;
    }

    // 3. Tudo certo: guarda o login e abre a página certa
    guardarLogin(usuario);
    if (usuario.perfil === "gestor") {
        window.location.href = "gestor.html";
    } else {
        window.location.href = "pagina2.html";
    }
});
