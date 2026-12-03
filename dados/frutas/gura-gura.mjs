/** Gura Gura no Mi: Paramecia de emissão, rank SS, Dado de Poder d12, Peso 3. */

import { A2, C, DADOS_10_18, paragrafos } from "../fabrica.mjs";
import { AKU, COM_FORCAS, dados, fruta, nivelMinimo, tecnica, tecnicaDoPortador } from "./comum.mjs";

const GURA = { nome: "Gura Gura no Mi", traco: "gura-gura" };

const entrada = fruta({
  chave: "gura-gura-no-mi",
  nome: GURA.nome,
  tipo: "paramecia",
  traco: GURA.traco,
  img: "modules/op-pf2/assets/frutas/gura-gura.webp",
  resumo: "rank SS · Dado de Poder d12 · vibração",
  preco: 50000,
  aparencia:
    "Uma fruta em forma de pera. A metade de cima é azul-escura, coberta de redemoinhos pequenos; a de baixo é azul-gelo e rachada como chão depois de um terremoto. O cabo é verde-claro, em T, enrolado de um lado e cortado reto do outro.",
  descricao: paragrafos(
    "<em>Paramecia de emissão · rank SS · Dado de Poder d12 · vibração (dano contundente) · Peso 3.</em> A mais forte das Paramecia: o poder de destruir o mundo. O usuário racha o ar com um soco, e o tremor atravessa terra, mar e céu. Na obra, foi a fruta de Edward Newgate, o Barba Branca, e depois de Marshall D. Teach.",
    "<h3>Dom: Homem-Terremoto</h3>",
    "<ul><li><strong>Senhor dos tremores.</strong> Você é imune às suas próprias técnicas e a qualquer efeito de tremor ou terremoto: não cai, não escorrega e ignora o terreno difícil que eles criam.</li><li><strong>Rachar.</strong> Com " +
      A2 +
      ", um objeto solto ou um trecho de construção a até 30 pés sofre o dano do seu Kaishin, ignorando a Dureza.</li><li><strong>Sem defesa de corpo.</strong> A Gura Gura não muda o corpo de quem a come. Todo o rank dela está no ataque: o usuário sangra como qualquer um.</li><li><strong>Fraqueza própria: tudo em volta.</strong> As áreas da fruta são enormes e não poupam ninguém. O seu navio e os seus companheiros estão dentro delas com frequência.</li></ul>",
    "<h3>Golpe da Fruta: Kaishin</h3>",
    "Ataque desarmado que causa <strong>1d12 de dano contundente</strong>. Pode ser feito corpo a corpo ou à distância, até 90 pés: o soco racha o ar e a onda de choque viaja. Ignora a Dureza de objetos, navios e construções.",
    "<h3>Fusão: Shingeki</h3>",
    "A partir do 8º nível, os seus Golpes de arma causam <strong>1d12 de dano contundente adicional</strong> e ignoram a Dureza de objetos, navios e construções.",
    "<h3>A trilha</h3>",
    "Em cada nível par, o espaço de Poder recebe a técnica daquele nível: Jinari (2), Gekishin (4), Shogekiha (6), Sorawari (8), Shima Yurashi (10), Tsunami (12), Kabutowari (14), Daijishin (16), Kaisho (18) e Tenchi Hokai (20).",
    "<h3>Contra o que ela perde</h3>",
    "<ul><li><strong>O próprio corpo.</strong> A fruta não dá defesa nenhuma. Um espadachim que chegue perto corta o usuário como a qualquer outro.</li><li><strong>Mar e kairoseki.</strong> Você fica sem forças.</li><li><strong>Aliados por perto.</strong> Quase toda técnica é uma área de dezenas de pés. Num convés cheio, usá-la é escolher quem vai junto.</li><li><strong>Longe do mar.</strong> Tsunami e Kaisho pedem uma grande massa de água.</li></ul>",
  ),
  regras: [
    {
      key: "Strike",
      slug: "kaishin",
      label: "Kaishin",
      category: "unarmed",
      group: "brawling",
      img: "icons/magic/earth/strike-fist-stone-light.webp",
      damage: { base: { damageType: "bludgeoning", dice: 1, die: "d12" } },
      traits: ["unarmed"],
      predicate: [COM_FORCAS],
    },
    {
      key: "Strike",
      slug: "kaishin-a-distancia",
      label: "Kaishin (à distância)",
      category: "unarmed",
      group: "sling",
      img: "icons/magic/air/air-burst-spiral-large-blue.webp",
      damage: { base: { damageType: "bludgeoning", dice: 1, die: "d12" } },
      range: { max: 90 },
      traits: ["unarmed"],
      predicate: [COM_FORCAS],
    },
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d12",
      damageType: "bludgeoning",
      label: "Fusão: Shingeki",
      predicate: [nivelMinimo(8), COM_FORCAS, "item:type:weapon", { not: "item:category:unarmed" }],
    },
  ],
});

const tecnicas = [
  tecnica(GURA, {
    chave: "jinari",
    nome: "Jinari",
    nivel: 2,
    acoes: 2,
    tracos: ["esforco"],
    img: "icons/magic/earth/barrier-stone-explosion-red.webp",
    descricao: paragrafos(
      `O chão treme numa @Template[burst|distance:30]{explosão de 30 pés} a até 90 pés. Cada criatura no chão sofre dano contundente igual a 1d12 para cada dois níveis seus: @Damage[(max(1,floor(@actor.level/2)))d12[bludgeoning]|options:area-damage], com salvamento básico de @Check[fortitude|against:class|basic|options:area-effect]{Fortitude}, e fica ${C.caida} se falhar. O chão da área vira terreno difícil até o início do seu próximo turno.`,
      "São 1d12 no 2º nível, 5d12 no 10º e 10d12 no 20º.",
    ),
  }),

  tecnica(GURA, {
    chave: "gekishin",
    nome: "Gekishin",
    nivel: 4,
    acoes: 2,
    tracos: ["flourish"],
    img: "icons/magic/earth/strike-fist-stone.webp",
    descricao: paragrafos(
      "Você envolve o punho numa bolha de tremor e acerta de perto. Faça um Golpe corpo a corpo de Kaishin, que conta como dois ataques para a penalidade por ataques múltiplos. Se acertar, o Golpe causa um dado de dano adicional (dois dados no 10º nível, três no 18º) e arremessa o alvo 15 pés para longe de você, ou 30 pés em um acerto crítico.",
      "<em>No Foundry: ligue a opção “Gekishin” antes de rolar o dano do Kaishin.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "damage", option: "gekishin", toggleable: true, label: "Gekishin" },
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: DADOS_10_18,
        label: "Gekishin",
        predicate: ["gekishin", "item:slug:kaishin"],
      },
    ],
  }),

  tecnica(GURA, {
    chave: "shogekiha",
    nome: "Shogekiha",
    nivel: 6,
    acoes: 2,
    tracos: ["esforco"],
    img: "icons/magic/air/air-wave-gust-blue.webp",
    descricao: paragrafos(
      `O ar racha e a onda varre um @Template[cone|distance:90]{cone de 90 pés} ou uma @Template[line|distance:180]{linha de 180 pés}. Cada criatura sofre @Damage[${dados(5, 6)}d12[bludgeoning]|options:area-damage]{5d12 de dano contundente}, com salvamento básico de @Check[fortitude|against:class|basic|options:area-effect]{Fortitude}. Quem falhar é empurrado 10 pés e fica ${C.caido}; em falha crítica, 20 pés.`,
      "O dano aumenta em 1d12 a cada dois níveis: 7d12 no 10º nível, 12d12 no 20º.",
    ),
  }),

  tecnica(GURA, {
    chave: "sorawari",
    nome: "Sorawari",
    nivel: 8,
    acoes: "reacao",
    img: "icons/magic/defensive/barrier-shield-dome-deflect-blue.webp",
    descricao: paragrafos(
      "<strong>Acionamento</strong> você é alvo de um ataque físico à distância, ou uma barreira, uma prisão ou uma amarra prende você",
      `Contra o ataque, você ganha +4 de bônus de circunstância na CA. Se ele errar, o projétil se despedaça, mesmo sendo uma bala de canhão ou uma lança de gelo. Contra o que prende você, o objeto sofre @Damage[${dados(6, 8)}d12[bludgeoning]]{6d12 de dano}, ignorando a Dureza (+1d12 a cada dois níveis).`,
      "Neste nível chega a Fusão: Shingeki.",
      "<em>No Foundry: ligue a opção “Sorawari” quando usar a reação contra um ataque e desligue depois.</em>",
    ),
    regras: [
      { key: "RollOption", option: "sorawari", toggleable: true, label: "Sorawari (reação)" },
      { key: "FlatModifier", selector: "ac", type: "circumstance", value: 4, label: "Sorawari", predicate: ["sorawari"] },
    ],
  }),

  tecnica(GURA, {
    chave: "shima-yurashi",
    nome: "Shima Yurashi",
    nivel: 10,
    acoes: 3,
    tracos: ["esforco"],
    img: "icons/magic/earth/barrier-stone-explosion-spiked.webp",
    descricao: paragrafos(
      `Você agarra o ar e inclina o mundo. Uma @Template[burst|distance:60]{explosão de 60 pés} a até 500 pés sofre os efeitos da magia <em>earthquake</em> por 1 rodada, sem as fendas. O chão é terreno difícil. As criaturas nele sofrem -2 de penalidade de circunstância em ataques, CA e perícias, e cada uma faz um salvamento de @Check[reflex|against:class]{Reflexos} no início do turno ou cai. Navios na área ficam sem controle até o fim da rodada.`,
    ),
  }),

  tecnica(GURA, {
    chave: "tsunami",
    nome: "Tsunami",
    nivel: 12,
    acoes: 3,
    tracos: ["esforco", "water"],
    img: "icons/magic/water/wave-water-rolling-blue.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> há mar ou outra grande massa de água a até 500 pés",
      `Uma onda nasce da água e varre um @Template[cone|distance:90]{cone de 90 pés} ou uma @Template[line|distance:180]{linha de 180 pés}. Cada criatura sofre @Damage[${dados(8, 12)}d12[bludgeoning]|options:area-damage]{8d12 de dano contundente}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. Quem falhar é arrastado 20 pés; em falha crítica, 40 pés. A onda apaga chamas comuns. Navios atingidos sofrem o dano e são arrastados como as criaturas.`,
      "O dano aumenta em 1d12 a cada dois níveis (12d12 no 20º nível).",
    ),
  }),

  tecnica(GURA, {
    chave: "kabutowari",
    nome: "Kabutowari",
    nivel: 14,
    acoes: 2,
    tracos: ["esforco"],
    img: "icons/skills/melee/strike-polearm-glowing-white.webp",
    descricao: paragrafos(
      `<em>O Racha-Elmo.</em> Faça um Golpe corpo a corpo com uma arma ou com o Kaishin. Se acertar, o alvo sofre @Damage[${dados(7, 14)}d12[bludgeoning]]{7d12 de dano contundente adicional}, e cada outra criatura a até 20 pés dele sofre metade desse dano adicional, com salvamento básico de @Check[fortitude|against:class|basic|options:area-effect]{Fortitude}, e cai se falhar.`,
      "O dano adicional aumenta em 1d12 a cada dois níveis (10d12 no 20º nível).",
    ),
  }),

  tecnica(GURA, {
    chave: "daijishin",
    nome: "Daijishin",
    nivel: 16,
    acoes: 3,
    tracos: ["esforco"],
    img: "icons/magic/earth/explosion-lava-stone-yellow.webp",
    descricao: paragrafos(
      `O efeito completo da magia <em>earthquake</em> numa @Template[burst|distance:120]{explosão de 120 pés} a até 500 pés, por 1 rodada. Além dos efeitos de Shima Yurashi, abrem-se fendas permanentes de 40 pés de profundidade, que engolem quem tiver uma falha crítica no salvamento. Construções fazem o teste de desabamento com a CD 4 pontos maior, e um desabamento causa @Damage[11d12[bludgeoning]]{11d12 de dano contundente}.`,
    ),
  }),

  tecnica(GURA, {
    chave: "kaisho",
    nome: "Kaisho",
    nivel: 18,
    acoes: 3,
    tracos: ["esforco", "water"],
    img: "icons/magic/water/wave-water-explosion.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> há mar a até 500 pés",
      "Você sacode o mar. Numa área de 150 por 150 pés, o nível da água sobe ou desce 10 pés, de forma permanente, e o mar fica revolto. No início do seu próximo turno, duas ondas de Tsunami chegam de direções que você escolhe, sem custar ações.",
    ),
  }),

  tecnica(GURA, {
    chave: "tenchi-hokai",
    nome: "Tenchi Hokai",
    nivel: 20,
    acoes: 3,
    tracos: ["esforco"],
    img: "icons/magic/earth/volcano-explosion-lava-teal.webp",
    descricao: paragrafos(
      `<em>O colapso do céu e da terra.</em> Uma @Template[burst|distance:60]{explosão de 60 pés} a até 360 pés. Cada criatura sofre @Damage[10d12[bludgeoning]|options:area-damage]{10d12 de dano contundente}, com salvamento básico de @Check[fortitude|against:class|basic|options:area-effect]{Fortitude}, e cai se falhar. As resistências a esse dano contam como 10 pontos menores. Pelo próximo minuto, a área é terreno difícil e causa @Damage[4d12[bludgeoning]]{4d12 de dano} a quem terminar o turno nela. Construções e navios na área sofrem o dano em dobro.`,
    ),
  }),
];

const doPortador = [
  tecnicaDoPortador(GURA, {
    chave: "chimyaku",
    nome: "Chimyaku",
    nivel: 1,
    acoes: 1,
    tracos: ["earth", "stance"],
    img: "icons/magic/earth/orb-stone-smoke-teal.webp",
    descricao: paragrafos(
      "<em>A veia da terra.</em> Você sente tudo o que toca o chão dentro da sua Presença.",
    ),
  }),
  tecnicaDoPortador(GURA, {
    chave: "tenraku",
    nome: "Tenraku",
    nivel: 6,
    acoes: 3,
    tracos: ["esforco"],
    img: "icons/magic/earth/projectile-stone-landslide.webp",
    descricao: paragrafos(
      `<em>A queda do céu.</em> Um cilindro de 60 pés de largura e 80 de altura, a até 360 pés: cada criatura nele sofre @Damage[${dados(4, 6)}d12[bludgeoning]|options:area-damage]{4d12 de dano contundente} (+1d12 a cada 2 níveis), com salvamento básico de @Check[fortitude|against:class|basic|options:area-effect]{Fortitude}, e quem falhar é jogado 40 pés para baixo.`,
    ),
  }),
  tecnicaDoPortador(GURA, {
    chave: "ganpeki",
    nome: "Ganpeki",
    nivel: 12,
    acoes: 3,
    tracos: ["esforco", "earth"],
    img: "icons/magic/earth/barrier-stone-brown-green.webp",
    descricao: paragrafos(
      "<em>O paredão de rocha.</em> Você ergue uma muralha de pedra de até 120 pés de comprimento.",
    ),
  }),
];

export const pacotes = {
  [AKU]: [...entrada, ...tecnicas, ...doPortador],
};
