/* =========================================
   LOGIN — valida telefone ou CPF
   ========================================= */

const form = document.getElementById("form-login");
const campo = document.getElementById("documento");
const erro = document.getElementById("erro");

// Deixa só os números do texto
function soNumeros(texto) {
  return texto.replace(/\D/g, "");
}

// Confere os dois dígitos verificadores do CPF
function cpfValido(cpf) {
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  for (let tamanho = 9; tamanho < 11; tamanho++) {
    let soma = 0;
    for (let i = 0; i < tamanho; i++) {
      soma += cpf[i] * (tamanho + 1 - i);
    }
    const digito = ((soma * 10) % 11) % 10;
    if (digito !== Number(cpf[tamanho])) return false;
  }
  return true;
}

// DDD + 8 ou 9 dígitos
function telefoneValido(tel) {
  return /^[1-9]{2}9?\d{8}$/.test(tel);
}

// Coloca pontos, traço e parênteses enquanto a pessoa digita
function formatar(n) {
  if (cpfValido(n)) return n.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");

  if (n.length > 6) {
    const fimDoMeio = n.length === 11 ? 7 : 6;
    return `(${n.slice(0, 2)}) ${n.slice(2, fimDoMeio)}-${n.slice(fimDoMeio)}`;
  }
  if (n.length > 2) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  return n;
}

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = !mensagem;
}

campo.addEventListener("input", () => {
  mostrarErro("");
  campo.value = formatar(soNumeros(campo.value).slice(0, 11));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const numero = soNumeros(campo.value);

  if (!cpfValido(numero) && !telefoneValido(numero)) {
    mostrarErro("Telefone ou CPF inválido.");
    return;
  }

  // Aqui entraria a verificação no servidor.
  window.location.href = "index2.html";
});