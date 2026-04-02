// BOTÃO DE AGENDAMENTO
function agendar() {
  alert("Redirecionando para o WhatsApp...");
  window.location.href = "https://wa.me/5599999999999";
}

// ANIMAÇÃO AO ROLAR
const secoes = document.querySelectorAll(".section");

function animarScroll() {
  const topoTela = window.innerHeight * 0.85;

  secoes.forEach(secao => {
    const posicao = secao.getBoundingClientRect().top;

    if (posicao < topoTela) {
      secao.classList.add("mostrar");
    }
  });
}

// CONTADOR ANIMADO (NÚMEROS)
const numeros = document.querySelectorAll(".numero h2");

function animarNumeros() {
  numeros.forEach(numero => {
    const texto = numero.innerText;
    
    // pega só o número (remove +, %, etc)
    const valorFinal = parseInt(texto.replace(/\D/g, ""));

    let contador = 0;

    const incremento = valorFinal / 100;

    const atualizar = () => {
      contador += incremento;

      if (contador < valorFinal) {
        numero.innerText = "+" + Math.floor(contador);
        setTimeout(atualizar, 20);
      } else {
        numero.innerText = texto;
      }
    };

    atualizar();
  });
}

// ATIVAR QUANDO APARECER NA TELA
let jaAnimou = false;

window.addEventListener("scroll", () => {
  animarScroll();

  const secaoNumeros = document.querySelector(".numeros");

  if (secaoNumeros && !jaAnimou) {
    const pos = secaoNumeros.getBoundingClientRect().top;

    if (pos < window.innerHeight) {
      animarNumeros();
      jaAnimou = true;
    }
  }
});

// ATIVA AO CARREGAR
window.addEventListener("load", animarScroll);