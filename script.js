/*
  ARQUIVO 3 DE 3: script.js
  Aqui fica o COMPORTAMENTO: o que acontece quando a pessoa clica.
  Ele é ligado ao HTML pela linha <script src="script.js"></script>.

  O que este arquivo faz:
  1. Encontra os elementos da página (tela de abertura, botão e convite)
  2. Espera o clique em "Abrir convite"
  3. Faz a tela de abertura sumir e mostra o convite
*/

// ----------------------------------------------------------
// 1. ENCONTRAR OS ELEMENTOS NO HTML
// document.getElementById procura o elemento pelo "id" dele.
// Os nomes abaixo são os mesmos ids escritos no index.html.
// ----------------------------------------------------------
const telaAbertura = document.getElementById("intro");
const botaoAbrir = document.getElementById("open-button");
const convite = document.getElementById("invitation");
const tituloConvite = document.getElementById("invitation-title");

// Tempo (em milissegundos) da transição de saída da abertura.
// Deve ser igual ao tempo definido no CSS (0.6s = 600ms).
const TEMPO_TRANSICAO = 600;

// ----------------------------------------------------------
// 2. FUNÇÃO QUE ABRE O CONVITE
// Uma função é um bloco de código que você "chama" quando precisar.
// ----------------------------------------------------------
function abrirConvite() {
  // Verifica se a pessoa pediu para reduzir animações no aparelho
  const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Mostra o convite (remove o atributo "hidden" do HTML)
  convite.hidden = false;

  // Adiciona a classe que faz o convite aparecer suavemente (definida no CSS)
  convite.classList.add("invitation--visible");

  // Adiciona a classe que faz a tela de abertura desaparecer (definida no CSS)
  telaAbertura.classList.add("intro--closing");

  // Leva a página para o topo e coloca o foco no título do convite
  window.scrollTo(0, 0);
  tituloConvite.focus({ preventScroll: true });

  // Depois da transição, remove a tela de abertura de vez.
  // Se a pessoa reduziu movimento, remove na hora.
  const espera = reduzirMovimento ? 0 : TEMPO_TRANSICAO;
  setTimeout(function () {
    telaAbertura.hidden = true;
  }, espera);
}

// ----------------------------------------------------------
// 3. "OUVIR" O CLIQUE NO BOTÃO
// addEventListener diz: "quando acontecer um clique, execute a função".
// ----------------------------------------------------------
botaoAbrir.addEventListener("click", abrirConvite);
