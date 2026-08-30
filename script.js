const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "1. Você está sozinho em casa e ouve um barulho no andar de cima. O que você faz?",
        alternativas: [
            {
                texto: "A) Subo para descobrir o que aconteceu.",
                afirmacao: "Você é uma pessoa corajosa e curiosa! Mesmo com medo, prefere descobrir a verdade."
            },
            {
                texto: "B) Tranco as portas e fico em um lugar seguro.",
                afirmacao: "Você é cauteloso e prefere pensar antes de agir."
            }
        ]
    },
    {
        enunciado: "2. Você encontra uma porta misteriosa em uma casa abandonada. O que faria?",
        alternativas: [
            {
                texto: "A) Abriria a porta para descobrir o que existe atrás dela.",
                afirmacao: "Sua curiosidade fala mais alto! Você gosta de mistérios e não deixa perguntas sem resposta."
            },
            {
                texto: "B) Iria embora e não mexeria na porta.",
                afirmacao: "Você sabe reconhecer uma situação suspeita e prefere não correr riscos."
            }
        ]
    },
    {
        enunciado: "3. Uma criatura aparece na sua frente, mas ela não parece querer atacar. O que você faz?",
        alternativas: [
            {
                texto: "A) Tento conversar com ela.",
                afirmacao: "Você é empático e acredita que nem tudo que parece assustador é necessariamente mau."
            },
            {
                texto: "B) Corro o mais rápido possível.",
                afirmacao: "Você confia nos seus instintos e prefere se proteger primeiro."
            }
        ]
    },
    {
        enunciado: "4. Seu celular recebe uma mensagem de um número desconhecido dizendo: 'NÃO OLHE ATRÁS'. O que você faz?",
        alternativas: [
            {
                texto: "A) Olho para trás imediatamente.",
                afirmacao: "Você não consegue resistir à curiosidade e gosta de enfrentar o desconhecido."
            },
            {
                texto: "B) Não olho e começo a procurar ajuda.",
                afirmacao: "Você é cuidadoso e prefere não seguir provocações misteriosas."
            }
        ]
    },
    {
        enunciado: "5. Você pode passar uma noite em um lugar famoso por ser assombrado. Você aceitaria?",
        alternativas: [
            {
                texto: "A) Sim! Quero viver essa experiência.",
                afirmacao: "Você é aventureiro e gosta de emoções fortes."
            },
            {
                texto: "B) Não! Prefiro ficar em casa.",
                afirmacao: "Você valoriza conforto e segurança acima de tudo."
            }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        exibeResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostreAlternativas();
}

function mostreAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativa = document.createElement("button");
        botaoAlternativa.textContent = alternativa.texto;
        botaoAlternativa.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativa);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function exibeResultado() {
    caixaPerguntas.textContent = "Resultado da sua Jornada:";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();