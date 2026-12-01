// ===== DADOS E FUNÇÕES COMPARTILHADAS =====
// Este arquivo é usado por todas as páginas.
// Hoje os dados ficam no navegador (localStorage), só para teste.
// Em produção, estas funções passam a conversar com um servidor.

const CHAVE_LISTA = "treina_colaboradores";
const CHAVE_LOGIN = "treina_login";

// ---------- CPF ----------

// Deixa só os números: "529.982.247-25" vira "52998224725"
function limparCpf(texto) {
    return texto.replace(/\D/g, "");
}

// Coloca pontos e traço enquanto a pessoa digita: "52998224725" vira "529.982.247-25"
function formatarCpf(texto) {
    const n = limparCpf(texto).slice(0, 11);
    let resultado = n.slice(0, 3);
    if (n.length > 3) resultado += "." + n.slice(3, 6);
    if (n.length > 6) resultado += "." + n.slice(6, 9);
    if (n.length > 9) resultado += "-" + n.slice(9, 11);
    return resultado;
}

// Calcula um dos dois dígitos verificadores do CPF
function calcularDigito(n, quantidade) {
    let soma = 0;
    for (let i = 0; i < quantidade; i++) {
        soma += n[i] * (quantidade + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
}

// Confere se o CPF existe de verdade (tamanho, repetidos e dígitos verificadores)
function cpfValido(texto) {
    const n = limparCpf(texto);
    if (n.length !== 11) return false;
    if (n === n[0].repeat(11)) return false; // ex.: 111.111.111-11
    return n[9] == calcularDigito(n, 9) && n[10] == calcularDigito(n, 10);
}

// ---------- LISTA DE COLABORADORES ----------

function carregarLista() {
    const guardado = localStorage.getItem(CHAVE_LISTA);

    // Primeira vez: cria dois usuários de demonstração
    if (guardado === null) {
        const inicial = [
            { nome: "Gestor Senac", cpf: "52998224725", hotel: "Senac ES", setor: "Gestão", perfil: "gestor", ativo: true },
            { nome: "Zacarias Silva", cpf: "11144477735", hotel: "Hotel Demo", setor: "Salão", perfil: "colaborador", ativo: true }
        ];
        salvarLista(inicial);
        return inicial;
    }
    return JSON.parse(guardado);
}

function salvarLista(lista) {
    localStorage.setItem(CHAVE_LISTA, JSON.stringify(lista));
}

// ---------- LOGIN ----------

function guardarLogin(usuario) {
    sessionStorage.setItem(CHAVE_LOGIN, JSON.stringify(usuario));
}

// Devolve quem está logado, ou null se ninguém entrou
function usuarioLogado() {
    const guardado = sessionStorage.getItem(CHAVE_LOGIN);
    if (guardado === null) return null;
    return JSON.parse(guardado);
}

function fazerLogout() {
    sessionStorage.removeItem(CHAVE_LOGIN);
    window.location.href = "index.html";
}
