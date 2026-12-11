// =====================================
// IMAGENS
// =====================================

const todasImagens = [

  "urso.png",
  "arara.png",
  "tigre.png",
  "elefante.png",

  "zebra.png",
  "gorila.png",
  "raposa.png",
  "crocodilo.png",

  "leao.png",
  "girafa.png",
  "lobo.png",
  "cavalo.jfif"

];



// =====================================
// ELEMENTOS
// =====================================

const telaInicial = document.getElementById("tela-inicial");
const btnIniciarMenu = document.getElementById("btn-iniciar-menu");
const btnVoltarInicio = document.getElementById("btn-voltar-inicio");
const btnConfiguracoes = document.getElementById("btn-configuracoes");
const btnSairJogo = document.getElementById("btn-sair-jogo");
const modalConfiguracoes = document.getElementById("modal-configuracoes");
const modalSair = document.getElementById("modal-sair");
const btnSom = document.getElementById("btn-som");
const estadoSom = document.getElementById("estado-som");
const btnCronometro = document.getElementById("btn-cronometro");
const estadoCronometro = document.getElementById("estado-cronometro");
const btnTelaCheia = document.getElementById("btn-tela-cheia");
const estadoTelaCheia = document.getElementById("estado-tela-cheia");
const infoTempoJogo = document.getElementById("info-tempo-jogo");
const btnRestaurarConfig = document.getElementById("btn-restaurar-config");

const CHAVE_CONFIGURACOES = "jogoMemoriaConfiguracoes";
let preferenciasSalvas = {};
try {
  preferenciasSalvas = JSON.parse(localStorage.getItem(CHAVE_CONFIGURACOES) || "{}");
} catch (erro) {
  preferenciasSalvas = {};
}
let somAtivo = preferenciasSalvas.somAtivo !== false;
let cronometroVisivel = preferenciasSalvas.cronometroVisivel !== false;
function salvarPreferencias() {
  try {
    localStorage.setItem(CHAVE_CONFIGURACOES, JSON.stringify({
      somAtivo,
      cronometroVisivel
    }));
  } catch (erro) {
    // O jogo continua funcionando mesmo se o navegador bloquear o armazenamento.
  }
}

function atualizarBotoesConfiguracao() {
  estadoSom.textContent = somAtivo ? "LIGADOS" : "DESLIGADOS";
  btnSom.setAttribute("aria-pressed", String(somAtivo));
  estadoCronometro.textContent = cronometroVisivel ? "LIGADO" : "DESLIGADO";
  btnCronometro.setAttribute("aria-pressed", String(cronometroVisivel));
  infoTempoJogo.classList.toggle("config-opcao-desativada", !cronometroVisivel);
  const telaCheiaAtiva = Boolean(document.fullscreenElement);
  estadoTelaCheia.textContent = telaCheiaAtiva ? "ATIVADA" : "DESATIVADA";
  btnTelaCheia.setAttribute("aria-pressed", String(telaCheiaAtiva));
}

atualizarBotoesConfiguracao();

const menu =
  document.getElementById("menu");

const telaJogo =
  document.getElementById("tela-jogo");

const telaVitoria =
  document.getElementById("tela-vitoria");

const tabuleiro =
  document.getElementById("tabuleiro");


const statusTexto =
  document.getElementById("status");

const cronometroTexto =
  document.getElementById("cronometro");

const paresStatus =
  document.getElementById("pares-status");


const mensagemPreview =
  document.getElementById("mensagem-preview");


const btnJogar =
  document.getElementById("btn-jogar");

const btnJogarNovamente =
  document.getElementById("btn-jogar-novamente");

const btnVoltarMenu =
  document.getElementById("btn-voltar-menu");

const btnMenuVitoria =
  document.getElementById("btn-menu-vitoria");


const botoesDificuldade =
  document.querySelectorAll(".card-dificuldade");


const recordeMenu =
  document.getElementById("recorde-menu");

const recordeVitoria =
  document.getElementById("recorde-vitoria");


const resultadoFinal =
  document.getElementById("resultado-final");


const estrelasVitoria =
  document.getElementById("estrelas-vitoria");

const mensagemEstrelas =
  document.getElementById("mensagem-estrelas");



// =====================================
// VARIÁVEIS
// =====================================

let paresEscolhidos = null;

let nivelEscolhido = null;

let jogadas = 0;

let cartasViradas = [];

let travado = false;

let paresEncontrados = 0;

let segundosPassados = 0;

let cronometroInterval = null;

let jogoComecou = false;



// =====================================
// MENU INICIAL / CONFIGURAÇÕES
// =====================================

btnIniciarMenu.addEventListener("click", () => {
  telaInicial.classList.add("escondido");
  menu.classList.remove("escondido");
});

btnVoltarInicio.addEventListener("click", () => {
  menu.classList.add("escondido");
  telaInicial.classList.remove("escondido");
});

btnConfiguracoes.addEventListener("click", () => {
  modalConfiguracoes.classList.remove("escondido");
});

document.getElementById("fechar-configuracoes").addEventListener("click", () => {
  modalConfiguracoes.classList.add("escondido");
});

btnSom.addEventListener("click", () => {
  somAtivo = !somAtivo;
  salvarPreferencias();
  atualizarBotoesConfiguracao();
});

btnCronometro.addEventListener("click", () => {
  cronometroVisivel = !cronometroVisivel;
  salvarPreferencias();
  atualizarBotoesConfiguracao();
});

btnRestaurarConfig.addEventListener("click", async () => {
  somAtivo = true;
  cronometroVisivel = true;
  if (document.fullscreenElement) {
    try { await document.exitFullscreen(); } catch (erro) { /* ignora */ }
  }
  salvarPreferencias();
  atualizarBotoesConfiguracao();
});

btnTelaCheia.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen();
    } else {
      estadoTelaCheia.textContent = "INDISPONÍVEL";
    }
  } catch (erro) {
    estadoTelaCheia.textContent = "INDISPONÍVEL";
  }
  atualizarBotoesConfiguracao();
});

document.addEventListener("fullscreenchange", atualizarBotoesConfiguracao);

btnSairJogo.addEventListener("click", () => {
  modalSair.classList.remove("escondido");
});

const fecharModalSair = () => {
  modalSair.classList.add("escondido");
  const mensagemSair = document.getElementById("mensagem-sair");
  mensagemSair.textContent = "Tem certeza de que deseja sair? O jogo tentará fechar esta aba.";
  document.getElementById("confirmar-sair").textContent = "SAIR DO JOGO";
};

document.getElementById("fechar-sair").addEventListener("click", fecharModalSair);
document.getElementById("cancelar-sair").addEventListener("click", fecharModalSair);

document.getElementById("confirmar-sair").addEventListener("click", () => {
  // Os navegadores só permitem fechar automaticamente abas abertas por script.
  // A tentativa é feita diretamente no clique do usuário; se for bloqueada,
  // mostramos uma orientação clara para fechar a aba manualmente.
  window.close();

  if (!window.closed) {
    document.getElementById("titulo-sair").textContent = "ATÉ A PRÓXIMA!";
    document.getElementById("mensagem-sair").textContent =
      "O navegador não permitiu fechar esta aba automaticamente. Você já pode fechá-la manualmente.";
    document.getElementById("confirmar-sair").textContent = "ENTENDI";
  }
});

[modalConfiguracoes, modalSair].forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) modal.classList.add("escondido");
  });
});


// =====================================
// DIFICULDADES
// =====================================

const configuracoes = {

  4: {

    nivel: "facil",

    colunas: 4,

    tamanho: 330,

    preview: 3000

  },


  8: {

    nivel: "medio",

    colunas: 4,

    tamanho: 167,

    preview: 2200

  },


  12: {

    nivel: "dificil",

    colunas: 6,

    tamanho: 145,

    preview: 1400

  }

};



// =====================================
// SELEÇÃO DE DIFICULDADE
// =====================================

botoesDificuldade.forEach(botao => {

  botao.addEventListener("click", () => {

    botoesDificuldade.forEach(b => {

      b.classList.remove("selecionado");

    });


    botao.classList.add("selecionado");


    paresEscolhidos =
      parseInt(botao.dataset.pares, 10);


    nivelEscolhido =
      botao.dataset.nivel;


    btnJogar.disabled = false;


    mostrarRecordeMenu();

  });

});



// =====================================
// BOTÃO JOGAR
// =====================================

btnJogar.addEventListener("click", () => {

  if (!paresEscolhidos) return;


  menu.classList.add("escondido");

  telaVitoria.classList.add("escondido");

  telaJogo.classList.remove("escondido");


  iniciarJogo(paresEscolhidos);

});



// =====================================
// JOGAR NOVAMENTE
// =====================================

btnJogarNovamente.addEventListener("click", () => {

  telaVitoria.classList.add("escondido");

  telaJogo.classList.remove("escondido");


  iniciarJogo(paresEscolhidos);

});



// =====================================
// VOLTAR MENU DURANTE O JOGO
// =====================================

btnVoltarMenu.addEventListener("click", () => {

  pararCronometro();

  voltarMenu();

});



// =====================================
// MENU DEPOIS DA VITÓRIA
// =====================================

btnMenuVitoria.addEventListener("click", () => {

  voltarMenu();

});



// =====================================
// VOLTAR MENU
// =====================================

function voltarMenu() {

  pararCronometro();


  telaJogo.classList.add("escondido");

  telaVitoria.classList.add("escondido");

  menu.classList.remove("escondido");


  jogoComecou = false;

  travado = false;

}



// =====================================
// INICIAR JOGO
// =====================================

function iniciarJogo(quantidadePares) {

  pararCronometro();


  jogadas = 0;

  cartasViradas = [];

  travado = true;

  paresEncontrados = 0;

  segundosPassados = 0;

  jogoComecou = false;


  statusTexto.textContent = "0";

  cronometroTexto.textContent = "00:00";

  paresStatus.textContent =
    `0 / ${quantidadePares}`;


  tabuleiro.innerHTML = "";


  const configuracao =
    configuracoes[quantidadePares];


  ajustarTabuleiro(configuracao);


  // pega imagens necessárias

  const imagensDoJogo =
    todasImagens.slice(
      0,
      quantidadePares
    );


  // duplica

  let baralho = [

    ...imagensDoJogo,

    ...imagensDoJogo

  ];


  // embaralha

  baralho =
    embaralhar(baralho);


  // cria cartas

  baralho.forEach(nomeImagem => {

    criarCarta(nomeImagem);

  });


  // pequena espera para carregar visualmente

  setTimeout(() => {

    iniciarPreview(
      configuracao.preview
    );

  }, 300);

}



// =====================================
// AJUSTAR TABULEIRO
// =====================================

function ajustarTabuleiro(config) {

  tabuleiro.style.gridTemplateColumns =
    `repeat(${config.colunas}, ${config.tamanho}px)`;

}



// =====================================
// CRIAR CARTA
// =====================================

function criarCarta(nomeImagem) {

  const carta =
    document.createElement("div");


  carta.classList.add("carta");


  carta.dataset.par =
    nomeImagem;


  carta.innerHTML = `

    <div class="carta-interna">

      <div class="carta-face carta-verso">
      </div>

      <div class="carta-face carta-frente">

        <div
          class="fundo-desfocado"
          style="
            background-image:
            url('imagens/${nomeImagem}')
          "
        ></div>

        <img
          src="imagens/${nomeImagem}"
          alt=""
          draggable="false"
        >

      </div>

    </div>

  `;


  carta.addEventListener(
    "click",
    () => virarCarta(carta)
  );


  tabuleiro.appendChild(carta);

}



// =====================================
// PREVIEW
// =====================================

function iniciarPreview(tempoPreview) {

  travado = true;


  mensagemPreview.classList.remove(
    "escondido"
  );


  const cartas =
    document.querySelectorAll(".carta");


  cartas.forEach(carta => {

    carta.classList.add("preview");

  });


  setTimeout(() => {

    mensagemPreview.classList.add(
      "escondido"
    );


    cartas.forEach(carta => {

      carta.classList.remove("preview");

    });


    travado = false;

    jogoComecou = true;


    iniciarCronometro();

  }, tempoPreview);

}



// =====================================
// VIRAR CARTA
// =====================================

function virarCarta(carta) {

  if (!jogoComecou) return;

  if (travado) return;


  if (
    carta.classList.contains("virada")
  ) return;


  if (
    carta.classList.contains("encontrada")
  ) return;


  somVirar();


  carta.classList.add("virada");


  cartasViradas.push(carta);


  if (cartasViradas.length === 2) {

    jogadas++;


    statusTexto.textContent =
      jogadas;


    verificarPar();

  }

}



// =====================================
// VERIFICAR PAR
// =====================================

function verificarPar() {

  const [primeira, segunda] =
    cartasViradas;


  const saoIguais =

    primeira.dataset.par ===

    segunda.dataset.par;


  if (saoIguais) {

    acertouPar(
      primeira,
      segunda
    );

  }

  else {

    errouPar(
      primeira,
      segunda
    );

  }

}



// =====================================
// ACERTO
// =====================================

function acertouPar(
  primeira,
  segunda
) {

  somAcerto();


  primeira.classList.add(
    "encontrada",
    "acerto"
  );


  segunda.classList.add(
    "encontrada",
    "acerto"
  );


  cartasViradas = [];


  paresEncontrados++;


  paresStatus.textContent =
    `${paresEncontrados} / ${paresEscolhidos}`;


  setTimeout(() => {

    primeira.classList.remove(
      "acerto"
    );

    segunda.classList.remove(
      "acerto"
    );

  }, 550);


  if (
    paresEncontrados ===
    paresEscolhidos
  ) {

    travado = true;


    setTimeout(
      mostrarVitoria,
      700
    );

  }

}



// =====================================
// ERRO
// =====================================

function errouPar(
  primeira,
  segunda
) {

  somErro();


  travado = true;


  primeira.classList.add("erro");

  segunda.classList.add("erro");


  setTimeout(() => {

    primeira.classList.remove(
      "erro"
    );

    segunda.classList.remove(
      "erro"
    );


    primeira.classList.remove(
      "virada"
    );

    segunda.classList.remove(
      "virada"
    );


    cartasViradas = [];


    travado = false;

  }, 850);

}



// =====================================
// EMBARALHAR
// =====================================

function embaralhar(array) {

  for (
    let i = array.length - 1;
    i > 0;
    i--
  ) {

    const j =
      Math.floor(
        Math.random() * (i + 1)
      );


    [
      array[i],
      array[j]
    ] = [
      array[j],
      array[i]
    ];

  }


  return array;

}



// =====================================
// CRONÔMETRO
// =====================================

function iniciarCronometro() {

  segundosPassados = 0;


  cronometroTexto.textContent =
    "00:00";


  pararCronometro();


  cronometroInterval =
    setInterval(() => {

      segundosPassados++;


      cronometroTexto.textContent =
        formatarTempo(
          segundosPassados
        );

    }, 1000);

}


function pararCronometro() {

  if (cronometroInterval) {

    clearInterval(
      cronometroInterval
    );


    cronometroInterval = null;

  }

}



// =====================================
// FORMATAR TEMPO
// =====================================

function formatarTempo(totalSegundos) {

  const minutos =
    Math.floor(
      totalSegundos / 60
    )
    .toString()
    .padStart(2, "0");


  const segundos =
    (
      totalSegundos % 60
    )
    .toString()
    .padStart(2, "0");


  return `${minutos}:${segundos}`;

}



// =====================================
// SISTEMA DE ESTRELAS
// =====================================

function calcularEstrelas(
  pares,
  tempo,
  movimentos
) {

  let limite3Tempo;
  let limite2Tempo;

  let limite3Jogadas;
  let limite2Jogadas;


  if (pares === 4) {

    limite3Tempo = 25;

    limite2Tempo = 45;


    limite3Jogadas = 7;

    limite2Jogadas = 11;

  }


  else if (pares === 8) {

    limite3Tempo = 55;

    limite2Tempo = 90;


    limite3Jogadas = 16;

    limite2Jogadas = 25;

  }


  else {

    limite3Tempo = 95;

    limite2Tempo = 150;


    limite3Jogadas = 26;

    limite2Jogadas = 40;

  }


  const excelenteTempo =
    tempo <= limite3Tempo;


  const excelentesJogadas =
    movimentos <= limite3Jogadas;


  if (
    excelenteTempo &&
    excelentesJogadas
  ) {

    return 3;

  }


  const bomTempo =
    tempo <= limite2Tempo;


  const boasJogadas =
    movimentos <= limite2Jogadas;


  if (
    bomTempo &&
    boasJogadas
  ) {

    return 2;

  }


  return 1;

}



// =====================================
// MOSTRAR ESTRELAS
// =====================================

function desenharEstrelas(
  quantidade
) {

  let resultado = "";


  for (
    let i = 1;
    i <= 3;
    i++
  ) {

    resultado +=

      i <= quantidade

        ? "★"

        : "☆";

  }


  return resultado;

}



// =====================================
// FRASE DAS ESTRELAS
// =====================================

function mensagemPorEstrelas(
  estrelas
) {

  if (estrelas === 3) {

    return "Memória incrível!";

  }


  if (estrelas === 2) {

    return "Muito bem!";

  }


  return "Boa! Tente novamente para conseguir mais estrelas.";

}



// =====================================
// RECORDE
// =====================================

function chaveRecorde(pares) {

  return `recorde_${pares}_pares_v2`;

}



// =====================================
// PEGAR RECORDE
// =====================================

function pegarRecorde(pares) {

  const salvo =
    localStorage.getItem(
      chaveRecorde(pares)
    );


  if (!salvo) {

    return null;

  }


  try {

    return JSON.parse(salvo);

  }

  catch {

    return null;

  }

}



// =====================================
// VERIFICAR SE É MELHOR
// =====================================

function resultadoEhMelhor(
  novo,
  atual
) {

  if (!atual) {

    return true;

  }


  // primeiro compara estrelas

  if (
    novo.estrelas >
    atual.estrelas
  ) {

    return true;

  }


  if (
    novo.estrelas <
    atual.estrelas
  ) {

    return false;

  }


  // depois jogadas

  if (
    novo.jogadas <
    atual.jogadas
  ) {

    return true;

  }


  if (
    novo.jogadas >
    atual.jogadas
  ) {

    return false;

  }


  // empate nas jogadas:
  // menor tempo vence

  return (
    novo.tempo <
    atual.tempo
  );

}



// =====================================
// SALVAR RECORDE
// =====================================

function salvarRecorde(
  pares,
  tempo,
  movimentos,
  estrelas
) {

  const novo = {

    tempo: tempo,

    jogadas: movimentos,

    estrelas: estrelas

  };


  const atual =
    pegarRecorde(pares);


  if (
    resultadoEhMelhor(
      novo,
      atual
    )
  ) {

    localStorage.setItem(

      chaveRecorde(pares),

      JSON.stringify(novo)

    );


    return true;

  }


  return false;

}



// =====================================
// MOSTRAR RECORDE NO MENU
// =====================================

function mostrarRecordeMenu() {

  const recorde =
    pegarRecorde(
      paresEscolhidos
    );


  if (!recorde) {

    recordeMenu.textContent =
      "Ainda não existe recorde nesta dificuldade.";

    return;

  }


  recordeMenu.innerHTML =

    `${formatarTempo(recorde.tempo)} • ${recorde.jogadas} jogadas`;

}



// =====================================
// VITÓRIA
// =====================================

function mostrarVitoria() {

  pararCronometro();


  jogoComecou = false;


  somVitoria();


  const estrelas =
    calcularEstrelas(

      paresEscolhidos,

      segundosPassados,

      jogadas

    );


  const novoRecorde =
    salvarRecorde(

      paresEscolhidos,

      segundosPassados,

      jogadas,

      estrelas

    );


  telaJogo.classList.add(
    "escondido"
  );


  telaVitoria.classList.remove(
    "escondido"
  );


  estrelasVitoria.textContent =
    desenharEstrelas(estrelas);


  mensagemEstrelas.textContent =
    mensagemPorEstrelas(
      estrelas
    );


  resultadoFinal.innerHTML = `
    <div class="estatistica-vitoria">
      <span>Tempo</span>
      <strong>${formatarTempo(segundosPassados)}</strong>
    </div>

    <div class="separador-estatisticas" aria-hidden="true"></div>

    <div class="estatistica-vitoria">
      <span>Jogadas</span>
      <strong>${jogadas}</strong>
    </div>
  `;


  if (novoRecorde) {

    recordeVitoria.textContent =
      "🏆 NOVO RECORDE!";

  }

  else {

    const recorde =
      pegarRecorde(
        paresEscolhidos
      );


    recordeVitoria.textContent =

      `Melhor: ${formatarTempo(recorde.tempo)}
       • ${recorde.jogadas} jogadas`;

  }

}



// =====================================
// SOM
// =====================================

function tocarSom(
  frequencia,
  duracao = 150
) {

  
  if (!somAtivo) return;
try {

    const AudioContext =
      window.AudioContext ||
      window.webkitAudioContext;


    const contexto =
      new AudioContext();


    const oscilador =
      contexto.createOscillator();


    const ganho =
      contexto.createGain();


    oscilador.connect(ganho);

    ganho.connect(
      contexto.destination
    );


    oscilador.frequency.value =
      frequencia;


    oscilador.type =
      "sine";


    ganho.gain.setValueAtTime(

      0.15,

      contexto.currentTime

    );


    ganho.gain
      .exponentialRampToValueAtTime(

        0.01,

        contexto.currentTime +
        duracao / 1000

      );


    oscilador.start();


    oscilador.stop(

      contexto.currentTime +
      duracao / 1000

    );

  }

  catch (erro) {

    console.log(
      "Áudio indisponível."
    );

  }

}



function somVirar() {

  tocarSom(
    400,
    80
  );

}



function somAcerto() {

  tocarSom(
    720,
    180
  );

}



function somErro() {

  tocarSom(
    180,
    180
  );

}



function somVitoria() {

  tocarSom(
    523,
    140
  );


  setTimeout(
    () =>
      tocarSom(
        659,
        140
      ),
    150
  );


  setTimeout(
    () =>
      tocarSom(
        784,
        300
      ),
    300
  );

}