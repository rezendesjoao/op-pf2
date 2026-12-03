/** As 13 classes do cenário (cópias das oficiais, com nome e apresentação em português) e as 10 Funções. */

import { PACOTES, clonar, funcao, paragrafos, saberQueSobe } from "./fabrica.mjs";

/* -------------------------------------------- */
/*  Classes                                     */
/* -------------------------------------------- */

/**
 * A regra de cada classe é a oficial, sem mudança: o slug continua o mesmo, então os talentos de classe
 * oficiais e as características de classe continuam valendo. Só o nome e o texto de apresentação mudam.
 */
/**
 * O PF2e não tem ícone para estas três classes (usa o brasão genérico). Os do módulo foram pintados no mesmo
 * estilo dos medalhões oficiais e ficam em assets/classes; a origem está em foundry/icones.
 */
const ICONES_PROPRIOS = ["comandante", "guardiao", "portador"];

const classe = (chave, nomeOficial, nome, fantasia, naObra, momento, extra = "") =>
  clonar({
    chave,
    pacote: "classes",
    oficial: nomeOficial,
    alteracoes: {
      name: nome,
      ...(ICONES_PROPRIOS.includes(chave) ? { img: `modules/op-pf2/assets/classes/${chave}.webp` } : {}),
      "system.description.value": paragrafos(
        `<strong>${fantasia}</strong>`,
        `<strong>Na obra:</strong> ${naObra}.`,
        `<strong>O momento One Piece:</strong> ${momento}`,
        extra,
        `<em>Classe oficial: ${nomeOficial}. As regras, as características e os talentos de classe são os do Pathfinder; a classe diz como você luta, e isso inclui o seu estilo.</em>`,
      ),
    },
  });

const classes = [
  classe("guerreiro", "Fighter", "Guerreiro", "Mestre de armas: espada, lança, clava.", "Zoro, Mihawk, Vista, Oden", "a proficiência superior em ataques vale para as formas de Zoan e para o Golpe da Fruta. Nitoryu é o talento Double Slice."),
  classe("lutador", "Monk", "Lutador", "Artes marciais e posturas.", "Sanji, Luffy, Sabo, Lucci", "trocar de estilo no meio da luta: posturas, cada uma com um ataque próprio, e a Rajada de Golpes.", "As magias de qi continuam, com o nome de técnicas de fôlego, e usam a mesma reserva de pontos que o Haki. O Golpe da Fruta entra na Rajada de Golpes."),
  classe("fanfarrao", "Swashbuckler", "Fanfarrão", "Esgrima, bravata e estilo.", "Brook, Cavendish, Buggy", "provocar o inimigo, e só então dar o golpe bonito: ganha <em>panache</em> com bravatas e gasta em finalizadores."),
  classe("brutamontes", "Barbarian", "Brutamontes", "Fúria e força bruta.", "Urouge, Jack, Dorry e Brogy", "perder a cabeça quando machucam um companheiro: PV temporários, dano extra, menos defesa.", "O Instinto Animal combina com Zoan, e o Instinto do Dragão com a Zoan do Seiryu. O Instinto Gigante combina com o Meio-Gigante. O Instinto da Superstição vira o do caçador de usuários de fruta."),
  classe("atirador", "Gunslinger", "Atirador", "Franco-atirador, pistoleiro.", "Usopp, Yasopp, Izo, Van Augur", "o tiro impossível de Usopp; as duas pistolas de Izo. Caminhos: Sniper, Pistolero, Drifter."),
  classe("cacador", "Ranger", "Caçador", "Caçador de recompensas, rastreador.", "Zoro no East Blue, Johnny e Yosaku", "“esse é o meu oponente”: Hunt Prey marca uma presa."),
  classe("trapaceiro", "Rogue", "Trapaceiro", "Ladra, espiã, assassino.", "Nami, agentes da Baroque Works e da CP9", "achar a brecha e bater onde dói."),
  classe("estudioso", "Investigator", "Estudioso", "Plano, dedução, conhecimento.", "Robin, Law", "lutar com o plano pronto: Devise a Stratagem rola o ataque antes de decidir, e vale para o Golpe da Fruta."),
  classe("cientista", "Alchemist", "Cientista", "Remédios, drogas, venenos, bombas.", "Chopper, Caesar, Queen", "Rumble Ball e esteroides de energia: mutagênicos com benefício e preço."),
  classe("inventor", "Inventor", "Inventor", "Ciborgue, armeiro, engenheiro.", "Franky, Germa 66", "“SUPER!”, até a cola acabar: Overdrive e ações instáveis, que podem falhar."),
  classe("comandante", "Commander", "Comandante", "Bandeira, ordens e táticas.", "Smoker, Bege, Tsuru", "a bandeira pirata: se ela cai, o moral cai junto. Um estandarte com aura e táticas que movem os aliados."),
  classe("guardiao", "Guardian", "Guardião", "Apanha no lugar dos companheiros.", "Jinbe", "entrar na frente do golpe: Taunt e Intercept Attack."),
  classe("portador", "Kineticist", "Portador", "A fruta é o estilo de luta.", "Ace, Crocodile, Enel, Barba Branca", "lutar só com o poder: técnicas à vontade, com grandes golpes de esforço.", "O Portador é o Kineticist oficial com a fruta no lugar do elemento: Constituição como atributo-chave, 8 PV por nível, a Presença (a aura cinética) e os passos do portal. Ele começa a campanha já com a fruta, e o espaço de Poder dele é a trilha dela. Escolha o elemento oficial que corresponde à sua fruta (fogo para a Mera Mera, terra para a Gura Gura) e não abra um segundo elemento: ninguém come duas frutas. Zoans não têm versão Portador."),
];

/* -------------------------------------------- */
/*  Funções na tripulação                       */
/* -------------------------------------------- */

const MOLDE =
  "A Função é uma biografia do Pathfinder: duas melhorias de atributo (uma entre as duas listadas e uma livre), uma perícia treinada, um Saber e um talento de perícia. O Saber da Função sobe sozinho: especialista no 3º nível, mestre no 7º e lendário no 15º, sem gastar os seus aumentos de perícia.";

const descricaoFuncao = (apresentacao, linhas, beneficio) =>
  paragrafos(apresentacao, linhas, `<strong>Benefício da Função.</strong> ${beneficio}`, `<em>${MOLDE}</em>`);

const funcoes = [
  funcao({
    chave: "capitao",
    nome: "Capitão",
    melhorias: ["cha", "con"],
    pericia: "diplomacy",
    talento: "Group Impression",
    img: "icons/magic/control/control-influence-crown-gold.webp",
    regras: [saberQueSobe("saber-de-guerra", "Saber de Guerra")],
    descricao: descricaoFuncao(
      "Você dá o rumo, fala pela tripulação e é o primeiro a comprar a briga dela.",
      "<strong>Melhorias:</strong> Carisma ou Constituição, e uma livre. <strong>Perícia:</strong> Diplomacia. <strong>Saber:</strong> Guerra. <strong>Talento de perícia:</strong> Group Impression.",
      "A bandeira da tripulação funciona como o estandarte do Comandante: enquanto ela está hasteada e à vista, você e os aliados a até 30 pés dela recebem +1 de bônus de estado em salvamentos de Vontade e contra medo; se ela for destruída ou roubada, quem estava sob ela fica amedrontado 1.",
    ),
  }),
  funcao({
    chave: "combatente",
    nome: "Combatente",
    melhorias: ["str", "con"],
    pericia: "athletics",
    talento: "Titan Wrestler",
    img: "icons/skills/melee/weapons-crossed-swords-yellow.webp",
    regras: [
      saberQueSobe("saber-de-guerra", "Saber de Guerra"),
      { key: "RollOption", option: "combatente-a-bordo", toggleable: true, label: "Combatente: a luta começa a bordo do próprio navio" },
      { key: "FlatModifier", selector: "initiative", type: "circumstance", value: 2, label: "Combatente (a bordo)", predicate: ["combatente-a-bordo"] },
    ],
    descricao: descricaoFuncao(
      "Você é quem a tripulação manda na frente quando a conversa acaba.",
      "<strong>Melhorias:</strong> Força ou Constituição, e uma livre. <strong>Perícia:</strong> Atletismo. <strong>Saber:</strong> Guerra. <strong>Talento de perícia:</strong> Titan Wrestler.",
      "+2 de bônus de circunstância na iniciativa quando a luta começa a bordo do próprio navio. <em>No Foundry: ligue a opção “Combatente: a luta começa a bordo do próprio navio” antes de rolar.</em>",
    ),
  }),
  funcao({
    chave: "navegador",
    nome: "Navegador",
    melhorias: ["wis", "int"],
    pericia: "nature",
    talento: "Assurance",
    img: "icons/tools/navigation/map-chart-tan.webp",
    regras: [saberQueSobe("saber-de-navegacao", "Saber de Navegação")],
    descricao: descricaoFuncao(
      "Você lê o céu, o vento e as correntes, e é por sua causa que o navio chega.",
      "<strong>Melhorias:</strong> Sabedoria ou Inteligência, e uma livre. <strong>Perícia:</strong> Natureza. <strong>Saber:</strong> Navegação. <strong>Talento de perícia:</strong> Assurance.",
      "Você prevê o clima e os perigos do mar com horas de antecedência.",
    ),
  }),
  funcao({
    chave: "timoneiro",
    nome: "Timoneiro",
    melhorias: ["dex", "wis"],
    pericia: "acrobatics",
    talento: "Steady Balance",
    img: "icons/tools/nautical/steering-wheel.webp",
    regras: [
      saberQueSobe("saber-de-pilotagem", "Saber de Pilotagem"),
      { key: "FlatModifier", selector: "saber-de-pilotagem", type: "circumstance", value: 1, label: "Timoneiro" },
    ],
    descricao: descricaoFuncao(
      "O leme é seu. Em tempestade, perseguição ou abordagem, o navio faz o que as suas mãos mandam.",
      "<strong>Melhorias:</strong> Destreza ou Sabedoria, e uma livre. <strong>Perícia:</strong> Acrobatismo. <strong>Saber:</strong> Pilotagem. <strong>Talento de perícia:</strong> Steady Balance.",
      "Você rola pilotagem na iniciativa quando está ao leme e recebe +1 de bônus de circunstância nos testes de pilotagem.",
    ),
  }),
  funcao({
    chave: "vigia-e-artilheiro",
    nome: "Vigia e artilheiro",
    melhorias: ["dex", "wis"],
    pericia: "survival",
    talento: "Experienced Tracker",
    img: "icons/magic/perception/eye-ringed-green.webp",
    regras: [saberQueSobe("saber-de-guerra", "Saber de Guerra")],
    descricao: descricaoFuncao(
      "Do cesto da gávea você vê primeiro, e dos canhões você acerta primeiro.",
      "<strong>Melhorias:</strong> Destreza ou Sabedoria, e uma livre. <strong>Perícia:</strong> Sobrevivência. <strong>Saber:</strong> Guerra. <strong>Talento de perícia:</strong> Experienced Tracker.",
      "Você opera canhões sem penalidade.",
    ),
  }),
  funcao({
    chave: "cozinheiro",
    nome: "Cozinheiro",
    melhorias: ["con", "int"],
    pericia: "survival",
    talento: "Seasoned",
    img: "icons/consumables/fruit/fruit-watermelon-whole-green.webp",
    regras: [saberQueSobe("saber-de-culinaria", "Saber de Culinária")],
    descricao: descricaoFuncao(
      "Ninguém passa fome no seu navio, e ninguém luta de barriga vazia.",
      "<strong>Melhorias:</strong> Constituição ou Inteligência, e uma livre. <strong>Perícia:</strong> Sobrevivência. <strong>Saber:</strong> Culinária. <strong>Talento de perícia:</strong> Seasoned.",
      "Uma vez por dia, uma refeição sua dá a cada aliado Pontos de Vida temporários iguais ao seu nível.",
    ),
  }),
  funcao({
    chave: "medico",
    nome: "Médico",
    melhorias: ["con", "wis"],
    pericia: "medicine",
    talento: "Battle Medicine",
    img: "icons/skills/wounds/injury-stitched-flesh-red.webp",
    regras: [saberQueSobe("saber-de-guerra", "Saber de Guerra")],
    descricao: descricaoFuncao(
      "Você mantém a tripulação de pé, costurando no meio do tiroteio se for preciso.",
      "<strong>Melhorias:</strong> Constituição ou Sabedoria, e uma livre. <strong>Perícia:</strong> Medicina. <strong>Saber:</strong> Guerra. <strong>Talento de perícia:</strong> Battle Medicine.",
      "Uma vez por dia, você usa Battle Medicine em quem já estaria imune a ela naquele dia.",
    ),
  }),
  funcao({
    chave: "carpinteiro",
    nome: "Carpinteiro",
    melhorias: ["str", "int"],
    pericia: "crafting",
    talento: "Quick Repair",
    img: "icons/skills/melee/drill-heavy-earth.webp",
    regras: [saberQueSobe("saber-de-engenharia", "Saber de Engenharia")],
    descricao: descricaoFuncao(
      "O navio é um companheiro, e é você quem cuida dele.",
      "<strong>Melhorias:</strong> Força ou Inteligência, e uma livre. <strong>Perícia:</strong> Ofícios. <strong>Saber:</strong> Engenharia. <strong>Talento de perícia:</strong> Quick Repair.",
      "Você conserta o navio em metade do tempo.",
    ),
  }),
  funcao({
    chave: "musico",
    nome: "Músico",
    melhorias: ["dex", "cha"],
    pericia: "performance",
    talento: "Fascinating Performance",
    img: "icons/skills/social/thumbsup-approval-like.webp",
    regras: [saberQueSobe("saber-de-teatro", "Saber de Teatro")],
    descricao: descricaoFuncao(
      "Toda tripulação de respeito tem um músico. Sem ele, a viagem é só trabalho.",
      "<strong>Melhorias:</strong> Destreza ou Carisma, e uma livre. <strong>Perícia:</strong> Atuação. <strong>Saber:</strong> Teatro. <strong>Talento de perícia:</strong> Fascinating Performance.",
      "Uma canção de trabalho sua dá à tripulação bônus em tarefas longas, a critério do Mestre.",
    ),
  }),
  funcao({
    chave: "arqueologo",
    nome: "Arqueólogo",
    melhorias: ["int", "wis"],
    pericia: "society",
    talento: "Multilingual",
    img: "icons/sundries/books/book-red-exclamation.webp",
    regras: [
      saberQueSobe("saber-de-historia", "Saber de História"),
      { key: "RollOption", option: "arqueologo-historia", toggleable: true, label: "Arqueólogo: Recordar Conhecimento sobre história e povos antigos" },
      { key: "FlatModifier", selector: "skill-check", type: "circumstance", value: 1, label: "Arqueólogo", predicate: ["arqueologo-historia", "action:recall-knowledge"] },
    ],
    descricao: descricaoFuncao(
      "Você procura o que o mundo quis esquecer, e sabe ler o que encontra.",
      "<strong>Melhorias:</strong> Inteligência ou Sabedoria, e uma livre. <strong>Perícia:</strong> Sociedade. <strong>Saber:</strong> História. <strong>Talento de perícia:</strong> Multilingual.",
      "+1 de bônus de circunstância para Recordar Conhecimento sobre história e povos antigos.",
    ),
  }),
];

export const pacotes = {
  [PACOTES.classes]: classes,
  [PACOTES.funcoes]: funcoes,
};
