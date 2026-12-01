// ===== PÁGINA DO GESTOR =====

// Só o gestor pode ficar aqui
const gestor = usuarioLogado();
if (gestor === null || gestor.perfil !== "gestor") {
    window.location.href = "index.html";
}

const campoNome = document.getElementById("nome");
const campoCpf = document.getElementById("cpf");
const campoHotel = document.getElementById("hotel");
const campoSetor = document.getElementById("setor");
const campoBusca = document.getElementById("busca");
const mensagemErro = document.getElementById("erro");
const tabela = document.getElementById("lista");

let lista = carregarLista();

// Mostra só o começo e o fim do CPF (proteção de dados / LGPD)
function esconderCpf(cpf) {
    return cpf.slice(0, 3) + ".***.***-" + cpf.slice(9);
}

// Evita que alguém digite código malicioso no nome
function proteger(texto) {
    return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Desenha a tabela (respeitando o que foi digitado na busca)
function desenharTabela() {
    const busca = campoBusca.value.toLowerCase();
    let linhas = "";
    let total = 0;

    for (const pessoa of lista) {
        const texto = (pessoa.nome + " " + pessoa.hotel + " " + pessoa.setor).toLowerCase();
        if (!texto.includes(busca)) continue; // pula quem não combina com a busca

        total++;
        const status = pessoa.ativo ? "Ativo" : "Desativado";
        const classe = pessoa.ativo ? "selo ativo" : "selo";

        // O gestor não pode desativar nem remover a si mesmo
        let botoes = "";
        if (pessoa.perfil !== "gestor") {
            const textoBotao = pessoa.ativo ? "Desativar" : "Ativar";
            botoes =
                `<button class="mini" onclick="alternarStatus('${pessoa.cpf}')">${textoBotao}</button> ` +
                `<button class="mini perigo" onclick="removerPessoa('${pessoa.cpf}')">Remover</button>`;
        }

        linhas += `<tr>
            <td>${proteger(pessoa.nome)}</td>
            <td>${esconderCpf(pessoa.cpf)}</td>
            <td>${proteger(pessoa.hotel)}</td>
            <td>${proteger(pessoa.setor)}</td>
            <td><span class="${classe}">${status}</span></td>
            <td>${botoes}</td>
        </tr>`;
    }

    tabela.innerHTML = linhas;
    document.getElementById("total").textContent = "(" + total + ")";
}

// Ativa ou desativa o acesso de uma pessoa
function alternarStatus(cpf) {
    for (const pessoa of lista) {
        if (pessoa.cpf === cpf) pessoa.ativo = !pessoa.ativo;
    }
    salvarLista(lista);
    desenharTabela();
}

// Tira a pessoa da lista
function removerPessoa(cpf) {
    const novaLista = [];
    for (const pessoa of lista) {
        if (pessoa.cpf !== cpf) novaLista.push(pessoa);
    }
    lista = novaLista;
    salvarLista(lista);
    desenharTabela();
}

// Formata o CPF enquanto digita
campoCpf.addEventListener("input", function () {
    campoCpf.value = formatarCpf(campoCpf.value);
});

// Filtra a tabela enquanto digita na busca
campoBusca.addEventListener("input", desenharTabela);

// Botão "Sair"
document.getElementById("sair").addEventListener("click", function (evento) {
    evento.preventDefault();
    fazerLogout();
});

// Botão "Adicionar"
document.getElementById("form").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const cpf = limparCpf(campoCpf.value);

    if (!cpfValido(cpf)) {
        mensagemErro.textContent = "CPF inválido.";
        return;
    }

    for (const pessoa of lista) {
        if (pessoa.cpf === cpf) {
            mensagemErro.textContent = "Este CPF já está cadastrado.";
            return;
        }
    }

    lista.push({
        nome: campoNome.value.trim(),
        cpf: cpf,
        hotel: campoHotel.value.trim(),
        setor: campoSetor.value,
        perfil: "colaborador",
        ativo: true
    });

    salvarLista(lista);
    mensagemErro.textContent = "";
    evento.target.reset();
    desenharTabela();
});

desenharTabela();
