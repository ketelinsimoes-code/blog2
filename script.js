/* 1. Troca de tema com persistência em localStorage */
const botaoTema = document.getElementById("theme-toggle");
const root = document.documentElement;
const CHAVE_TEMA = "nexus-tema-blog";

function aplicarTema(tema) {
  root.setAttribute("data-theme", tema);
  const ehEscuro = tema === "dark";

  if (botaoTema) {
    botaoTema.textContent = ehEscuro ? "☀️ Modo Claro" : "🌙 Modo Escuro";
    botaoTema.setAttribute("aria-pressed", String(ehEscuro));
  }
}

const temaSalvo = localStorage.getItem(CHAVE_TEMA);
aplicarTema(temaSalvo === "light" || temaSalvo === "dark" ? temaSalvo : "dark");

if (botaoTema) {
  botaoTema.addEventListener("click", () => {
    const atual = root.getAttribute("data-theme");
    const proximo = atual === "dark" ? "light" : "dark";
    aplicarTema(proximo);
    localStorage.setItem(CHAVE_TEMA, proximo);
  });
}

/* 2. Minijoguinho interativo: Arcade Tech */
const perguntas = [
  {
    enunciado: "Qual propriedade CSS ativa o Flexbox e ajuda a quebrar linhas de cartões?",
    opcoes: [
      "display: flex e flex-wrap: wrap",
      "position: fixed e z-index: 99",
      "text-align: justify e float: both"
    ],
    correta: 0,
    explicacao: "display: flex cria o contêiner flexível e flex-wrap: wrap permite que os itens quebrem linha em telas menores."
  },
  {
    enunciado: "Em UX digital, o que ajuda a reduzir a carga cognitiva do usuário?",
    opcoes: [
      "Esconder botões importantes em menus sem rótulo",
      "Hierarquia visual clara, contraste adequado e feedback previsível",
      "Exibir dezenas de pop-ups ao abrir a página"
    ],
    correta: 1,
    explicacao: "Clareza visual, bom contraste e retorno imediato tornam a interface mais fácil de entender e usar."
  },
  {
    enunciado: "Qual é o papel principal do JavaScript em uma página web?",
    opcoes: [
      "Definir apenas o tamanho da fonte no servidor",
      "Substituir toda a estrutura HTML de forma estática",
      "Adicionar interatividade, manipular o DOM e reagir a eventos do usuário"
    ],
    correta: 2,
    explicacao: "O JavaScript reage a cliques, atualiza elementos da tela e salva dados como o tema escolhido."
  },
  {
    enunciado: "Na produção colaborativa de conteúdo digital, por que registrar autoria e referências?",
    opcoes: [
      "Para dar crédito aos criadores, facilitar revisões e validar informações",
      "Para bloquear leitores de compartilharem o artigo",
      "Porque o navegador não carrega páginas sem lista de autores"
    ],
    correta: 0,
    explicacao: "Crédito de autoria e referências confiáveis garantem transparência, rastreabilidade e qualidade editorial."
  }
];

let indiceAtual = 0;
let pontos = 0;
let respondeuRodada = false;

const elPergunta = document.getElementById("pergunta-jogo");
const elOpcoes = document.getElementById("opcoes-jogo");
const elFeedback = document.getElementById("feedback-jogo");
const elPontuacao = document.getElementById("pontuacao");
const elRodada = document.getElementById("rodada");
const btnProximo = document.getElementById("btn-proximo");
const btnReiniciar = document.getElementById("btn-reiniciar");

function renderizarRodada() {
  respondeuRodada = false;
  btnProximo.disabled = true;
  elFeedback.textContent = "";

  const item = perguntas[indiceAtual];
  elRodada.textContent = `${indiceAtual + 1} / ${perguntas.length}`;
  elPergunta.textContent = item.enunciado;
  elOpcoes.innerHTML = "";

  item.opcoes.forEach((textoOpcao, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opcao-btn";
    btn.textContent = textoOpcao;
    btn.addEventListener("click", () => selecionarResposta(idx, btn));
    elOpcoes.appendChild(btn);
  });
}

function selecionarResposta(indiceEscolhido, botaoClicado) {
  if (respondeuRodada) return;
  respondeuRodada = true;

  const item = perguntas[indiceAtual];
  const todosBotoes = elOpcoes.querySelectorAll(".opcao-btn");

  todosBotoes.forEach((b, i) => {
    b.disabled = true;
    if (i === item.correta) {
      b.classList.add("correta");
    }
  });

  if (indiceEscolhido === item.correta) {
    pontos += 25;
    elPontuacao.textContent = String(pontos);
    elFeedback.textContent = `✅ Mandou bem! +25 pts — ${item.explicacao}`;
  } else {
    botaoClicado.classList.add("errada");
    elFeedback.textContent = `❌ Quase! ${item.explicacao}`;
  }

  btnProximo.disabled = false;
  btnProximo.textContent =
    indiceAtual === perguntas.length - 1 ? "Ver resultado final 🏆" : "Próxima pergunta ➡️";
}

function mostrarResultadoFinal() {
  elPergunta.textContent = `Fim de jogo! Você fez ${pontos} de ${perguntas.length * 25} pontos.`;
  elOpcoes.innerHTML = "";
  elFeedback.textContent =
    pontos >= 75
      ? "🚀 Excelente domínio de UX, Flexbox, JavaScript e colaboração digital!"
      : "💡 Bom treino! Clique em 'Reiniciar jogo' para tentar alcançar 100 pontos.";
  btnProximo.disabled = true;
}

if (btnProximo && btnReiniciar) {
  btnProximo.addEventListener("click", () => {
    if (indiceAtual < perguntas.length - 1) {
      indiceAtual += 1;
      renderizarRodada();
    } else {
      mostrarResultadoFinal();
    }
  });

  btnReiniciar.addEventListener("click", () => {
    indiceAtual = 0;
    pontos = 0;
    elPontuacao.textContent = "0";
    btnProximo.textContent = "Próxima pergunta ➡️";
    renderizarRodada();
  });

  renderizarRodada();
}