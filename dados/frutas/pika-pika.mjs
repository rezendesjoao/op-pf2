/** Pika Pika no Mi: Logia de luz, rank S, Dado de Poder d10, Peso 3. */

import { A1, A2, C, DURACAO, ID_CONDICAO, efeito, paragrafos, uuid } from "../fabrica.mjs";
import {
  AKU,
  COM_FORCAS,
  EFE,
  EXCECAO_HAKI,
  EXCECAO_KAIROSEKI,
  dados,
  fruta,
  nivelMinimo,
  tecnica,
  tecnicaDoPortador,
} from "./comum.mjs";

const PIKA = { nome: "Pika Pika no Mi", traco: "pika-pika" };

const YATAGARASU = { or: ["item:slug:yatagarasu", "item:slug:yatagarasu-a-distancia"] };

/** A postura da espada de luz troca o chute pela lâmina. */
const MURAKUMO = "self:effect:ama-no-murakumo";

const IMG_CHUTE = "icons/skills/movement/feet-winged-boots-glowing-yellow.webp";
const IMG_LASER = "icons/magic/light/projectile-beam-yellow.webp";
const IMG_ESPADA = "icons/magic/light/swords-light-glowing-white.webp";
const COR_DA_LUZ = "#fff1b8";

/** Dados adicionais do Tajikarao: um, dois no 14º nível e três no 20º; a corrida soma mais um. */
const DADOS_DO_CHUTE = "ternary(gte(@actor.level,20),3,ternary(gte(@actor.level,14),2,1))";

const entrada = fruta({
  chave: "pika-pika-no-mi",
  nome: PIKA.nome,
  tipo: "logia",
  traco: PIKA.traco,
  tracos: ["fire", "light"],
  raridade: "rare",
  img: "modules/op-pf2/assets/frutas/pika-pika.webp",
  resumo: "rank S · Dado de Poder d10 · luz",
  preco: 30000,
  aparencia:
    "Uma fruta redonda e lisa, amarelo-ouro, coberta de redemoinhos grandes. O cabo é do mesmo dourado, em T, enrolado numa espiral de um lado e cortado reto do outro.",
  descricao: paragrafos(
    "<em>Logia · rank S · Dado de Poder d10 · elemento luz (dano de fogo) · Peso 3.</em> Quem come vira luz. O corpo se desfaz em partículas brilhantes quando é atingido, e o usuário dispara lasers que explodem, chuta na velocidade da luz e viaja dentro de um feixe refletido de um ponto a outro. Na obra, é a fruta de Borsalino, o almirante Kizaru.",
    "<h3>Dom: Corpo de Luz</h3>",
    "<ul><li><strong>Intangibilidade de Logia.</strong> Você é imune a todo dano contundente, cortante e perfurante de quem não tem Haki, e criaturas sem Haki não conseguem Agarrar, Empurrar, Derrubar nem prender você.</li><li><strong>Imune a luz.</strong> Lasers, clarões e todo efeito com o traço luz não ferem nem cegam você.</li><li><strong>Sem peso.</strong> Você fica de pé sobre qualquer coisa, até uma bala de canhão em pleno voo, e, se estiver no ar, só começa a cair no fim do seu turno.</li><li><strong>Luz viva.</strong> Você brilha como uma tocha quando quer. Com " +
      A2 +
      ", cria, move ou apaga luzes comuns a até 60 pés.</li><li><strong>Fraqueza própria: a linha reta.</strong> A luz não faz curva. Os seus lasers e os seus saltos de luz pedem um caminho livre até o alvo, e uma parede basta para barrá-los. E virar luz leva um instante: toda técnica sua com o traço manusear ativa reações, e um Golpe com Haki que acerte você nessa hora interrompe a técnica.</li></ul>",
    "<h3>Golpe da Fruta: Yatagarasu</h3>",
    "Ataque desarmado que causa <strong>1d10 de dano</strong>. À distância, é o laser que sai do dedo ou da sola do pé: dano de fogo, até 120 pés, com o traço luz. Corpo a corpo, é o chute na velocidade da luz: dano contundente ou de fogo, à sua escolha a cada Golpe. Como todo ataque desarmado, usa a sua proficiência em ataques desarmados e ganha os dados do Haki latente.",
    "<h3>Fusão: Kagayaki</h3>",
    "A partir do 8º nível, os seus Golpes de arma e os seus ataques desarmados causam <strong>1d10 de fogo adicional</strong>. A lâmina, a bala ou o punho brilham na hora do golpe.",
    "<h3>A trilha</h3>",
    "Em cada nível par, o espaço de Poder recebe a técnica daquele nível: Amaterasu (2), Yata no Kagami (4), Ama no Iwato (6), Tajikarao (8), Yasakani no Magatama (10), Ama no Murakumo (12), Ame no Hahaya (14), Yaoyorozu (16), Nichirin (18) e Tenson Korin (20).",
    "<h3>Contra o que ela perde</h3>",
    "<ul><li><strong>Haki.</strong> Um Golpe de quem tem Matoi acerta você como a qualquer pessoa, e pode interromper você no meio de virar luz.</li><li><strong>Mar e kairoseki.</strong> Você fica sem forças e perde a intangibilidade.</li><li><strong>Paredes.</strong> Sem um caminho livre até o alvo não há laser nem salto, e Yata no Kagami só ricocheteia o número de vezes que a técnica deixa.</li><li><strong>Imunes a fogo.</strong> Quase todo o dano da fruta é de fogo. Contra um usuário da Mera Mera ou da Magu Magu, sobra o chute.</li><li><strong>Dano que não é físico nem luz.</strong> Frio, eletricidade, ácido, som, veneno e fogo comum ferem normalmente.</li><li><strong>A própria área.</strong> Ama no Iwato, Yasakani no Magatama e Tenson Korin não poupam aliados.</li></ul>",
    "<em>No Foundry: o chute troca de dano contundente para fogo no botão do traço versátil do ataque. A opção “Luz viva” acende a luz do seu token.</em>",
  ),
  regras: [
    {
      key: "Immunity",
      type: ["physical"],
      label: "Intangibilidade de Logia",
      exceptions: [EXCECAO_HAKI, EXCECAO_KAIROSEKI],
      predicate: [COM_FORCAS],
    },
    { key: "Immunity", type: ["light"] },

    /* Luz viva */
    { key: "RollOption", domain: "all", option: "luz-viva", toggleable: true, label: "Luz viva (brilhar como uma tocha)" },
    { key: "TokenLight", value: { bright: 20, dim: 40, color: COR_DA_LUZ }, predicate: ["luz-viva", COM_FORCAS] },

    /* Yatagarasu: o chute, que vira a espada de luz na postura Ama no Murakumo, e o laser */
    {
      key: "Strike",
      slug: "yatagarasu",
      label: "Yatagarasu (chute)",
      category: "unarmed",
      group: "brawling",
      img: IMG_CHUTE,
      damage: { base: { damageType: "bludgeoning", dice: 1, die: "d10" } },
      traits: ["unarmed", "versatile-fire"],
      predicate: [COM_FORCAS, { not: MURAKUMO }],
    },
    {
      key: "Strike",
      slug: "yatagarasu",
      label: "Yatagarasu (Ama no Murakumo)",
      category: "unarmed",
      group: "sword",
      img: IMG_ESPADA,
      damage: { base: { damageType: "slashing", dice: 1, die: "d10" } },
      traits: ["unarmed", "versatile-fire", "reach", "deadly-d10", "sweep"],
      predicate: [COM_FORCAS, MURAKUMO],
    },
    {
      key: "Strike",
      slug: "yatagarasu-a-distancia",
      label: "Yatagarasu (laser)",
      category: "unarmed",
      group: "sling",
      img: IMG_LASER,
      damage: { base: { damageType: "fire", dice: 1, die: "d10" } },
      range: { max: 120 },
      traits: ["unarmed", "light"],
      predicate: [COM_FORCAS],
    },

    /* Fusão: Kagayaki */
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d10",
      damageType: "fire",
      label: "Fusão: Kagayaki",
      predicate: [nivelMinimo(8), COM_FORCAS],
    },
  ],
});

const tecnicas = [
  tecnica(PIKA, {
    chave: "amaterasu",
    nome: "Amaterasu",
    nivel: 2,
    acoes: 2,
    tracos: ["light", "visual"],
    img: "icons/magic/light/explosion-star-glow-yellow.webp",
    descricao: paragrafos(
      `Você ergue dois dedos e solta um clarão num @Template[cone|distance:30]{cone de 30 pés}. Cada criatura faz um salvamento de @Check[fortitude|against:class|options:area-effect]{Fortitude} e depois fica imune a Amaterasu por 10 minutos.`,
      "<strong>Sucesso crítico</strong> Nada acontece.",
      `<strong>Sucesso</strong> A criatura fica ${C.ofuscada} por 1 rodada.`,
      `<strong>Falha</strong> A criatura fica ${C.cega} por 1 rodada e ${C.ofuscada} por 1 minuto. Ela pode gastar uma ação de Interagir, esfregando os olhos, para deixar de estar cega.`,
      `<strong>Falha crítica</strong> A criatura fica ${C.cega} por 1 rodada e ${C.ofuscada} por 1 hora.`,
      "<strong>6º nível</strong> O cone passa a @Template[cone|distance:60]{60 pés}.",
    ),
  }),

  tecnica(PIKA, {
    chave: "yata-no-kagami",
    nome: "Yata no Kagami",
    nivel: 4,
    acoes: 2,
    tracos: ["light", "manipulate", "move"],
    img: "icons/magic/light/beam-deflect-path-yellow.webp",
    descricao: paragrafos(
      "<em>O Espelho de Oito Palmos.</em> Você junta luz entre as mãos, lança um feixe e viaja dentro dele. Mova-se até 80 pés em linha reta, pelo chão ou pelo ar. O feixe pode ricochetear uma vez em qualquer superfície sólida e mudar de direção. O movimento ignora terreno difícil e não ativa reações; montar o feixe ativa, e é aí que mora a fraqueza da fruta.",
      "<strong>8º nível</strong> São 120 pés e dois ricochetes.",
      "<strong>12º nível</strong> O feixe ricocheteia quantas vezes você quiser, e, se você terminar no ar, só cai no fim do seu próximo turno.",
    ),
  }),

  tecnica(PIKA, {
    chave: "ama-no-iwato",
    nome: "Ama no Iwato",
    nivel: 6,
    acoes: 2,
    tracos: ["esforco", "fire", "light"],
    img: "icons/magic/light/beam-horizon-strike-yellow.webp",
    descricao: paragrafos(
      `<em>A Porta da Caverna do Céu.</em> Um laser grosso sai da sola do seu pé: uma @Template[line|distance:120]{linha de 120 pés}, ou um @Template[cone|distance:60]{cone de 60 pés} quando ele explode de perto. Cada criatura sofre @Damage[${dados(5, 6)}d10[fire]|options:area-damage]{5d10 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}, e fica ${C.caida} em uma falha crítica. O laser ignora a Dureza de objetos, navios e construções.`,
      "O dano aumenta em 1d10 a cada dois níveis: 7d10 no 10º nível, 12d10 no 20º.",
    ),
  }),

  tecnica(PIKA, {
    chave: "tajikarao",
    nome: "Tajikarao",
    nivel: 8,
    acoes: 2,
    tracos: ["flourish", "move"],
    img: "icons/magic/movement/trail-streak-zigzag-yellow.webp",
    descricao: paragrafos(
      "<em>O chute na velocidade da luz.</em> Mova-se até o dobro da sua Velocidade em linha reta, sem ativar reações, e faça um Golpe corpo a corpo de Yatagarasu, que conta como dois ataques para a penalidade por ataques múltiplos.",
      "Se acertar, o Golpe causa um dado de dano adicional, ou dois dados se você percorreu pelo menos 30 pés nessa reta: velocidade é peso. O alvo é arremessado 20 pés para longe de você, ou 40 pés em um acerto crítico.",
      "<strong>14º nível</strong> São dois dados, ou três com a corrida.",
      "<strong>20º nível</strong> São três dados, ou quatro com a corrida.",
      "Neste nível chega a Fusão: Kagayaki.",
      "<em>No Foundry: ligue a opção “Tajikarao” e escolha se houve a corrida antes de rolar o dano do Yatagarasu.</em>",
    ),
    regras: [
      {
        key: "RollOption",
        domain: "damage",
        option: "tajikarao",
        label: "Tajikarao",
        toggleable: true,
        suboptions: [
          { label: "Sem corrida", value: "curto" },
          { label: "Com corrida de 30 pés", value: "corrida" },
        ],
      },
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: DADOS_DO_CHUTE,
        label: "Tajikarao",
        predicate: ["tajikarao:curto", "item:slug:yatagarasu"],
      },
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: `1+${DADOS_DO_CHUTE}`,
        label: "Tajikarao (com a corrida)",
        predicate: ["tajikarao:corrida", "item:slug:yatagarasu"],
      },
    ],
  }),

  tecnica(PIKA, {
    chave: "yasakani-no-magatama",
    nome: "Yasakani no Magatama",
    nivel: 10,
    acoes: 3,
    tracos: ["esforco", "fire", "light"],
    img: "icons/magic/light/projectile-beams-salvo-yellow.webp",
    descricao: paragrafos(
      `<em>A Joia Curva de Oito Shaku.</em> Você cruza os braços e despeja uma torrente de projéteis de luz. Escolha como espalhar: uma @Template[burst|distance:40]{explosão de 40 pés} a até 120 pés, um @Template[cone|distance:60]{cone de 60 pés}, ou tudo em uma criatura só, a até 120 pés, que sofre -2 de penalidade de circunstância no salvamento.`,
      `Cada criatura atingida sofre @Damage[${dados(7, 10)}d10[fire]|options:area-damage]{7d10 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. Os projéteis ignoram a Dureza de objetos, navios e construções.`,
      "O dano aumenta em 1d10 a cada dois níveis (12d10 no 20º nível).",
    ),
  }),

  tecnica(PIKA, {
    chave: "ama-no-murakumo",
    nome: "Ama no Murakumo",
    nivel: 12,
    acoes: 1,
    tracos: ["light", "stance"],
    img: IMG_ESPADA,
    efeitoProprio: { uuid: uuid(EFE, "ama-no-murakumo"), name: "Postura: Ama no Murakumo" },
    descricao: paragrafos(
      "<em>A Espada das Nuvens que se Juntam.</em> Uma espada longa de luz sólida aparece na sua mão. Enquanto a postura durar:",
      "<ul><li>o seu Golpe corpo a corpo de Yatagarasu causa dano cortante ou de fogo, tem alcance de 10 pés e os traços mortal d10 e amplitude;</li><li>você ganha +1 de bônus de circunstância na CA, porque a lâmina apara.</li></ul>",
    ),
  }),

  tecnica(PIKA, {
    chave: "ame-no-hahaya",
    nome: "Ame no Hahaya",
    nivel: 14,
    acoes: 2,
    tracos: ["fire", "light"],
    img: "icons/magic/light/projectile-bolts-salvo-yellow.webp",
    descricao: paragrafos(
      "<em>As Flechas de Pena do Céu.</em> Os lasers saem da ponta do dedo, um atrás do outro. Faça três Golpes à distância de Yatagarasu, contra o mesmo alvo ou contra alvos diferentes, cada um com -2 de penalidade. Os três usam a mesma penalidade por ataques múltiplos, que só aumenta depois do último.",
      "Cada laser que acerta atravessa o alvo e deixa @Damage[1d10[persistent,bleed]]{1d10 de dano persistente de sangramento}.",
      "<em>No Foundry: ligue a opção “Ame no Hahaya” antes dos três ataques e desligue depois. Ela aplica o -2 e o sangramento; a penalidade por ataques múltiplos dos três é a do primeiro.</em>",
    ),
    regras: [
      { key: "RollOption", option: "ame-no-hahaya", toggleable: true, label: "Ame no Hahaya" },
      {
        key: "FlatModifier",
        selector: "yatagarasu-a-distancia-attack",
        type: "untyped",
        value: -2,
        label: "Ame no Hahaya",
        predicate: ["ame-no-hahaya"],
      },
      {
        key: "DamageDice",
        selector: "yatagarasu-a-distancia-damage",
        diceNumber: 1,
        dieSize: "d10",
        damageType: "bleed",
        category: "persistent",
        label: "Ame no Hahaya",
        predicate: ["ame-no-hahaya"],
      },
    ],
  }),

  tecnica(PIKA, {
    chave: "yaoyorozu",
    nome: "Yaoyorozu",
    nivel: 16,
    acoes: 2,
    tracos: ["light"],
    img: "icons/magic/control/silhouette-aura-energy.webp",
    efeitoProprio: { uuid: uuid(EFE, "yaoyorozu"), name: "Efeito: Yaoyorozu" },
    descricao: paragrafos(
      "<em>Os Oito Milhões.</em> Partículas de luz tomam a sua forma: três clones aparecem em espaços livres a até 120 pés de você e duram 1 minuto. Eles são luz: nada os fere, e eles não ocupam espaço.",
      `<ul><li>Um Golpe de Yatagarasu ou uma técnica sua pode sair de um clone em vez de você.</li><li>Os clones flanqueiam com você e com os seus aliados.</li><li>Uma vez por rodada, com ${A1}, você troca de lugar com um clone, sem ativar reações.</li><li>Uma vez por rodada, como ação livre, um clone faz um Golpe de Yatagarasu com a sua penalidade por ataques múltiplos atual. Esse Golpe conta para a penalidade.</li></ul>`,
    ),
  }),

  tecnica(PIKA, {
    chave: "nichirin",
    nome: "Nichirin",
    nivel: 18,
    acoes: 2,
    tracos: ["light", "polymorph"],
    img: "icons/magic/light/orb-hands-humanoid-yellow.webp",
    efeitoProprio: { uuid: uuid(EFE, "nichirin"), name: "Efeito: Nichirin" },
    descricao: paragrafos(
      `<em>O Disco do Sol.</em> O seu corpo inteiro vira luz por 1 minuto. Você ganha Velocidade de voo de 80 pés e fica ${C.acelerado}: a ação extra serve só para Andar, Voar ou fazer um Golpe de Yatagarasu. Quem acertar você com um ataque corpo a corpo fica ${C.ofuscado} até o fim do próprio turno seguinte. O seu Yatagarasu ganha um dado de dano. Você pode Dispensar o efeito.`,
    ),
  }),

  tecnica(PIKA, {
    chave: "tenson-korin",
    nome: "Tenson Korin",
    nivel: 20,
    acoes: 3,
    tracos: ["esforco", "fire", "incapacitation", "light"],
    img: "icons/magic/light/beam-strike-village-yellow.webp",
    descricao: paragrafos(
      `<em>A Descida do Neto do Céu.</em> Você sobe como um risco de luz e desce sobre um ponto que enxergue a até 500 pés. Uma @Template[burst|distance:60]{explosão de 60 pés}: cada criatura sofre @Damage[11d10[fire]|options:area-damage]{11d10 de fogo} e faz um salvamento de @Check[reflex|against:class|options:area-effect]{Reflexos}. A explosão ignora a Dureza de objetos, navios e construções. Você reaparece em qualquer espaço livre dentro dela, e a sua própria luz não fere você.`,
      "<strong>Sucesso crítico</strong> Nada acontece.",
      `<strong>Sucesso</strong> Metade do dano, e a criatura fica ${C.ofuscada} até o início do seu próximo turno.`,
      `<strong>Falha</strong> Dano inteiro, e a criatura fica ${C.cega} até o início do seu próximo turno.`,
      `<strong>Falha crítica</strong> Dano em dobro, e a criatura fica ${C.cega} por 1 minuto.`,
    ),
  }),
];

const doPortador = [
  tecnicaDoPortador(PIKA, {
    chave: "komyo",
    nome: "Komyo",
    nivel: 1,
    acoes: 1,
    tracos: ["light", "manipulate"],
    img: "icons/magic/light/light-lantern-lit-white.webp",
    descricao: paragrafos(
      "<em>A luz que guia.</em> Uma luz de tocha aparece a até 240 pés, solta no ar ou presa a um objeto ou a um aliado, e dura até você dispensar. Você mantém tantas luzes quantas o seu modificador de Constituição.",
      "<strong>8º nível</strong> Cada luz ilumina um raio de 120 pés.",
    ),
  }),
  tecnicaDoPortador(PIKA, {
    chave: "hirameki",
    nome: "Hirameki",
    nivel: 6,
    acoes: "reacao",
    tracos: ["esforco", "fire", "light"],
    img: "icons/magic/light/projectile-flare-explosion-yellow.webp",
    descricao: paragrafos(
      "<strong>Acionamento</strong> um inimigo na sua Presença fere você",
      "<em>O lampejo.</em> O inimigo sofre @Damage[(1+floor(@actor.level/4))d10[fire]]{1d10 de fogo} (+1d10 a cada 4 níveis), com salvamento básico de @Check[reflex|against:class|basic]{Reflexos}, e você reaparece a até metade da sua Velocidade, sem ativar reações.",
    ),
  }),
  tecnicaDoPortador(PIKA, {
    chave: "goko",
    nome: "Goko",
    nivel: 8,
    acoes: 1,
    tracos: ["light", "stance", "visual"],
    img: "icons/magic/light/explosion-glow-spiral-yellow.webp",
    efeitoProprio: { uuid: uuid(EFE, "goko"), name: "Postura: Goko" },
    descricao: paragrafos(
      `<em>A auréola.</em> Quem entra na sua Presença ou termina o turno nela faz um salvamento de @Check[fortitude|against:class]{Fortitude} ou fica ${C.ofuscado} até sair dela. Cada criatura testa uma vez por rodada.`,
    ),
  }),
];

const efeitos = [
  efeito({
    chave: "ama-no-murakumo",
    nome: "Postura: Ama no Murakumo",
    img: IMG_ESPADA,
    duracao: DURACAO.postura,
    nivel: 12,
    descricao: paragrafos(
      "Uma espada de luz sólida está na sua mão. O seu Golpe corpo a corpo de Yatagarasu causa dano cortante ou de fogo, tem alcance de 10 pés e os traços mortal d10 e amplitude, e você tem +1 de bônus de circunstância na CA.",
    ),
    regras: [{ key: "FlatModifier", selector: "ac", type: "circumstance", value: 1, label: "Ama no Murakumo" }],
  }),
  efeito({
    chave: "yaoyorozu",
    nome: "Efeito: Yaoyorozu",
    img: "icons/magic/control/silhouette-aura-energy.webp",
    duracao: DURACAO.umMinuto,
    nivel: 16,
    descricao: paragrafos(
      "Três clones de luz lutam com você. Golpes e técnicas podem sair deles, eles flanqueiam, você troca de lugar com um deles uma vez por rodada com 1 ação, e uma vez por rodada um clone faz um Golpe de Yatagarasu como ação livre.",
    ),
  }),
  efeito({
    chave: "nichirin",
    nome: "Efeito: Nichirin",
    img: "icons/magic/light/orb-hands-humanoid-yellow.webp",
    duracao: DURACAO.umMinuto,
    nivel: 18,
    descricao: paragrafos(
      "O seu corpo inteiro é luz: Velocidade de voo de 80 pés, acelerado (a ação extra serve só para Andar, Voar ou fazer um Golpe de Yatagarasu), quem acertar você de perto fica ofuscado, e o seu Yatagarasu ganha um dado de dano.",
    ),
    regras: [
      { key: "BaseSpeed", selector: "fly", value: 80 },
      { key: "GrantItem", uuid: ID_CONDICAO.acelerado, inMemoryOnly: true },
      { key: "DamageDice", selector: "strike-damage", diceNumber: 1, label: "Nichirin", predicate: [YATAGARASU] },
      { key: "TokenLight", value: { bright: 60, dim: 120, color: COR_DA_LUZ } },
    ],
  }),
  efeito({
    chave: "goko",
    nome: "Postura: Goko",
    img: "icons/magic/light/explosion-glow-spiral-yellow.webp",
    duracao: DURACAO.postura,
    nivel: 8,
    descricao: paragrafos(
      "Uma auréola enche a sua Presença. Quem entra nela ou termina o turno nela faz um salvamento de Fortitude contra a sua CD de classe ou fica ofuscado até sair. Cada criatura testa uma vez por rodada.",
    ),
    regras: [{ key: "Aura", slug: "goko", radius: 10, traits: ["light", "visual"], effects: [] }],
  }),
];

export const pacotes = {
  [AKU]: [...entrada, ...tecnicas, ...doPortador],
  [EFE]: efeitos,
};
