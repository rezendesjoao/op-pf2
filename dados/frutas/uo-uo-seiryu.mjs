/** Uo Uo no Mi, Modelo Seiryu: Zoan Mítica, rank SS, Dado de Poder d12, Peso 3. */

import { A1, C, DURACAO, efeito, oficial, paragrafos, uuid } from "../fabrica.mjs";
import { AKU, COM_FORCAS, EFE, dados, fruta, nivelMinimo, tecnica } from "./comum.mjs";

const SEIRYU = { nome: "Uo Uo no Mi, Modelo Seiryu", traco: "uo-uo-seiryu" };

/* Opções da ficha para a forma atual. A forma humana é a opção "seiryu:humana", sem regra própria. */
const DRAGAO = "seiryu:dragao";
const HIBRIDA = "seiryu:hibrida";
const EM_FORMA = { or: [DRAGAO, HIBRIDA] };

/* As técnicas passivas que mudam a forma. */
const TEM_JORYU = "feat:joryu";
const SEM_JORYU = { not: TEM_JORYU };
const TEM_JINJU = "feat:jinju-gata";

/** Só o Ryuo (Emissão) ignora o couro de uma Zoan. */
const EXCECAO_RYUO = { definition: ["haki:ryuo"], label: "Ryuo (Emissão)" };

const golpe = (slug, label, img, tipo, tracos, predicado) => ({
  key: "Strike",
  slug,
  label,
  category: "unarmed",
  group: "brawling",
  img,
  damage: { base: { damageType: tipo, dice: 1, die: "d12" } },
  traits: tracos,
  predicate: [COM_FORCAS, ...predicado],
});

const IMG_PRESAS = "icons/creatures/abilities/mouth-teeth-fire-orange.webp";
const IMG_CAUDA = "icons/creatures/abilities/tail-swipe-green.webp";

const entrada = fruta({
  chave: "uo-uo-no-mi-seiryu",
  nome: SEIRYU.nome,
  tipo: "zoan",
  traco: SEIRYU.traco,
  raridade: "rare",
  img: "modules/op-pf2/assets/frutas/uo-uo-seiryu.webp",
  resumo: "Mítica · rank SS · Dado de Poder d12 · dragão azul",
  preco: 50000,
  aparencia:
    "Uma fruta oval coberta de escamas redondas sobrepostas, como uma pinha ou couro de dragão: cada escama azul-clara, com o centro mais escuro e um redemoinho. Em cima, um cálice laranja em estrela, de onde saem dois cabos roxos enrolados em espiral.",
  descricao: paragrafos(
    "<em>Zoan Mítica · rank SS · Dado de Poder d12 · dragão azul do oriente · Peso 3.</em> A fruta do Kaido, a criatura mais forte do mundo. Quem come se torna um dragão serpentino que voa sobre nuvens de chamas, sopra calor que derrete montanhas e chama raios e tornados. Na obra existe também uma cópia artificial, comida por Momonosuke.",
    "<h3>Dom: Corpo do Dragão</h3>",
    `<ul><li><strong>Vigor de Zoan.</strong> Você ganha o talento Vitalidade.</li><li><strong>Couro do Seiryu.</strong> Você tem resistência a dano físico igual à metade do seu nível (mínimo 1). Nas formas de dragão e híbrida, a resistência é igual ao seu nível. Matoi não ignora essa resistência; só o Ryuo ignora.</li><li><strong>Sangue de dragão.</strong> Você tem resistência a fogo e a eletricidade igual à metade do seu nível.</li><li><strong>Três Formas</strong> ${A1}. Você alterna entre a forma humana e a forma de dragão. A forma híbrida chega no 14º nível.</li></ul>`,
    "<strong>Forma de dragão.</strong> Você fica Grande, com Velocidade de 40 pés, visão no escuro e faro de 60 pés. Não usa armas nem ações de manusear, e o equipamento se funde ao corpo e continua valendo. No começo é um dragão jovem, que só sai do chão pelas próprias nuvens.",
    "<h3>Golpe da Fruta: Ryuga e Ryubi</h3>",
    "Na forma de dragão e na híbrida, você tem dois ataques desarmados: <strong>Ryuga</strong>, as presas, com 1d12 de dano perfurante; e <strong>Ryubi</strong>, a cauda, com 1d12 de dano contundente e alcance de 10 pés.",
    "<h3>Fusão: Ryuketsu</h3>",
    "A partir do 8º nível, nas formas de dragão e híbrida, os seus ataques naturais e os seus Golpes de arma causam <strong>1d12 adicional de fogo ou de eletricidade</strong>, à sua escolha a cada Golpe.",
    "<h3>A trilha</h3>",
    "Em cada nível par, o espaço de Poder recebe a técnica daquele nível: Homuragumo (2), Kaifu (4), Boro Breath (6), Tenrai (8), Joryu (10), Tatsumaki (12), Jinju-gata (14), Kaen Daiko (16), Shima Ukashi (18) e Shoryu: Kaen Hakke (20).",
    "<h3>Contra o que ela perde</h3>",
    "<ul><li><strong>Ryuo.</strong> O Haki avançado ignora o Couro do Seiryu.</li><li><strong>Mar e kairoseki.</strong> Você fica sem forças e volta à forma humana.</li><li><strong>Dano que não é físico.</strong> Frio, ácido, som, veneno e efeitos mentais passam pelo Couro. Fogo e eletricidade são reduzidos pela metade do nível.</li><li><strong>Espaço.</strong> Um dragão Enorme não cabe no convés de quase nenhum navio.</li></ul>",
    "<strong>Com qual classe.</strong> Zoans não têm versão Portador: elas se somam a uma classe de combate. Guerreiro é o Kaido da obra, que luta de clava na forma híbrida. Brutamontes com Instinto do Dragão também serve, trocando os talentos que ficam redundantes.",
    "<em>No Foundry: escolha a forma na opção “Três Formas” da ficha. Ela troca tamanho, Velocidade, sentidos, ataques e a resistência do Couro. A opção “Fusão: Ryuketsu” escolhe entre fogo e eletricidade.</em>",
  ),
  regras: [
    { key: "GrantItem", uuid: oficial("feats-srd", "Toughness"), allowDuplicate: false },

    /* Três Formas */
    {
      key: "RollOption",
      domain: "all",
      option: "seiryu",
      label: "Três Formas",
      toggleable: true,
      alwaysActive: true,
      suboptions: [
        { label: "Forma humana", value: "humana" },
        { label: "Forma de dragão", value: "dragao", predicate: [COM_FORCAS] },
        { label: "Forma híbrida (Jinju-gata)", value: "hibrida", predicate: [COM_FORCAS, TEM_JINJU] },
      ],
    },

    /* Couro do Seiryu e Sangue de dragão */
    {
      key: "Resistance",
      type: ["physical"],
      value: "max(1,floor(@actor.level/2))",
      label: "Couro do Seiryu",
      exceptions: [EXCECAO_RYUO],
      predicate: [{ not: EM_FORMA }],
    },
    {
      key: "Resistance",
      type: ["physical"],
      value: "@actor.level",
      label: "Couro do Seiryu",
      exceptions: [EXCECAO_RYUO],
      predicate: [EM_FORMA],
    },
    { key: "Resistance", type: ["fire", "electricity"], value: "floor(@actor.level/2)", label: "Sangue de dragão" },

    /* Forma de dragão: Grande, ou Enorme com Joryu */
    { key: "CreatureSize", value: "large", reach: { override: 5 }, resizeEquipment: true, predicate: [DRAGAO, SEM_JORYU] },
    { key: "CreatureSize", value: "huge", reach: { override: 10 }, resizeEquipment: true, predicate: [DRAGAO, TEM_JORYU] },
    { key: "BaseSpeed", selector: "land", value: 40, force: true, predicate: [DRAGAO] },
    { key: "BaseSpeed", selector: "fly", value: 100, predicate: [DRAGAO, TEM_JORYU] },
    { key: "Sense", selector: "darkvision", predicate: [DRAGAO] },
    { key: "Sense", selector: "scent", acuity: "imprecise", range: 60, predicate: [DRAGAO] },

    /* Forma híbrida: Grande, com mãos, voa a 60 pés */
    { key: "CreatureSize", value: "large", reach: { override: 5 }, resizeEquipment: true, predicate: [HIBRIDA] },
    { key: "BaseSpeed", selector: "fly", value: 60, predicate: [HIBRIDA] },

    /* Ryuga e Ryubi. Com Joryu, a forma de dragão é Enorme: as presas alcançam 15 pés e a cauda segue com 10. */
    golpe("ryuga", "Ryuga (presas)", IMG_PRESAS, "piercing", ["unarmed"], [{ or: [HIBRIDA, { and: [DRAGAO, SEM_JORYU] }] }]),
    golpe("ryuga", "Ryuga (presas)", IMG_PRESAS, "piercing", ["unarmed", "reach"], [DRAGAO, TEM_JORYU]),
    golpe("ryubi", "Ryubi (cauda)", IMG_CAUDA, "bludgeoning", ["unarmed", "reach"], [{ or: [HIBRIDA, { and: [DRAGAO, SEM_JORYU] }] }]),
    golpe("ryubi", "Ryubi (cauda)", IMG_CAUDA, "bludgeoning", ["unarmed"], [DRAGAO, TEM_JORYU]),

    /* Fusão: Ryuketsu */
    {
      key: "RollOption",
      domain: "all",
      option: "ryuketsu",
      label: "Fusão: Ryuketsu",
      toggleable: true,
      alwaysActive: true,
      suboptions: [
        { label: "Fogo", value: "fogo" },
        { label: "Eletricidade", value: "eletricidade" },
      ],
      predicate: [nivelMinimo(8)],
    },
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d12",
      damageType: "fire",
      label: "Fusão: Ryuketsu",
      predicate: [nivelMinimo(8), COM_FORCAS, EM_FORMA, "ryuketsu:fogo"],
    },
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d12",
      damageType: "electricity",
      label: "Fusão: Ryuketsu",
      predicate: [nivelMinimo(8), COM_FORCAS, EM_FORMA, "ryuketsu:eletricidade"],
    },
  ],
});

const tecnicas = [
  tecnica(SEIRYU, {
    chave: "homuragumo",
    nome: "Homuragumo",
    nivel: 2,
    acoes: 2,
    tracos: ["fire"],
    img: "icons/magic/air/fog-gas-smoke-swirling-orange.webp",
    descricao: paragrafos(
      "Você cria nuvens de chamas sólidas: um caminho de até 30 pés de comprimento, com cada quadrado a até 60 pés de você, em qualquer altura até 30 pés. As nuvens aguentam qualquer peso e não queimam quem pisa. O caminho dura até o fim do seu próximo turno, e você pode Sustentar. A cada dois níveis, o comprimento e a altura máxima aumentam em 10 pés.",
      "Na forma de dragão, você se move pelo ar com a sua Velocidade, desde que termine o turno sobre uma nuvem ou no chão.",
    ),
  }),

  tecnica(SEIRYU, {
    chave: "kaifu",
    nome: "Kaifu",
    nivel: 4,
    acoes: 2,
    tracos: ["air"],
    img: "icons/magic/air/wind-stream-blue-gray.webp",
    descricao: paragrafos(
      `Lâminas de vento cortam uma @Template[line|distance:180]{linha de 180 pés}. Cada criatura sofre @Damage[${dados(3, 4)}d12[slashing]|options:area-damage]{3d12 de dano cortante}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. As lâminas ficam girando no último quadrado até o fim do seu próximo turno. No seu próximo turno, com ${A1}, você as traz de volta pela mesma linha, com o mesmo efeito.`,
      "O dano aumenta em 1d12 a cada dois níveis: 6d12 no 10º nível, 11d12 no 20º.",
    ),
  }),

  tecnica(SEIRYU, {
    chave: "boro-breath",
    nome: "Boro Breath",
    nivel: 6,
    acoes: 2,
    tracos: ["esforco", "fire"],
    img: "icons/creatures/abilities/dragon-fire-breath-orange.webp",
    descricao: paragrafos(
      `<em>O sopro de calor.</em> Uma @Template[line|distance:180]{linha de 180 pés}, ou um @Template[cone|distance:90]{cone de 90 pés}. Cada criatura sofre @Damage[${dados(5, 6)}d12[fire]|options:area-damage]{5d12 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}, e em falha crítica pega fogo: @Damage[2d12[persistent,fire]]{2d12 de dano persistente de fogo}. O sopro ignora a Dureza de objetos, navios e construções.`,
      "O dano aumenta em 1d12 a cada dois níveis: 7d12 no 10º nível, 12d12 no 20º.",
    ),
  }),

  tecnica(SEIRYU, {
    chave: "tenrai",
    nome: "Tenrai",
    nivel: 8,
    acoes: 3,
    tracos: ["electricity", "esforco"],
    img: "icons/magic/lightning/bolt-strike-clouds-blue.webp",
    descricao: paragrafos(
      `<em>O raio do céu.</em> Um raio cai numa @Template[burst|distance:60]{explosão de 60 pés} a até 180 pés. Cada criatura sofre @Damage[${dados(3, 8, 3)}d12[electricity],1d12[sonic]|options:area-damage]{3d12 de eletricidade e 1d12 de dano sônico}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. Quem falhar fica ${C.ensurdecido} até o fim do próprio turno seguinte, ou por 1 minuto em falha crítica. Quem usa armadura de metal sofre -1 no salvamento.`,
      "A eletricidade aumenta em 1d12 a cada três níveis (7d12 no 20º nível). Neste nível chega a Fusão: Ryuketsu.",
    ),
  }),

  tecnica(SEIRYU, {
    chave: "joryu",
    nome: "Joryu",
    nivel: 10,
    img: "icons/creatures/reptiles/dragon-winged-blue.webp",
    descricao: paragrafos(
      "<em>O dragão adulto.</em> A forma de dragão passa a ser <strong>Enorme</strong>. As presas ganham alcance de 15 pés. Você ganha Velocidade de voo de 100 pés e não precisa mais das nuvens para ficar no ar.",
      `Você também ganha a <strong>Presença Aterradora</strong>: uma @Template[emanation|distance:90]{emanação de 90 pés} enquanto estiver na forma de dragão. Uma criatura que entra nela pela primeira vez faz um salvamento de @Check[will|against:class]{Vontade} contra a sua CD de classe: fica ${C.amedrontada(1)} em um sucesso, ${C.amedrontada(2)} em uma falha e ${C.amedrontada(4)} em uma falha crítica. Depois disso, fica imune por 1 minuto.`,
    ),
  }),

  tecnica(SEIRYU, {
    chave: "tatsumaki",
    nome: "Tatsumaki",
    nivel: 12,
    acoes: 3,
    tracos: ["air", "esforco"],
    img: "icons/magic/air/wind-tornado-funnel-damage-blue.webp",
    descricao: paragrafos(
      `A até 500 pés, nasce um tornado de @Template[burst|distance:45]{45 pés de raio} e 80 de altura. Cada criatura sofre @Damage[${dados(5, 12)}d12[bludgeoning]|options:area-damage]{5d12 de dano contundente} e faz um salvamento de @Check[reflex|against:class|options:area-effect]{Reflexos}. O dano aumenta em 1d12 a cada dois níveis (9d12 no 20º nível).`,
      "<strong>Sucesso crítico</strong> Nada acontece.",
      "<strong>Sucesso</strong> Metade do dano.",
      "<strong>Falha</strong> Dano inteiro, e a criatura é erguida 10 pés.",
      "<strong>Falha crítica</strong> Dano em dobro, e a criatura é erguida 20 pés.",
      "Você pode Sustentar o tornado por até 1 minuto. Cada vez que Sustenta, ele anda 30 pés em linha reta e repete o efeito em quem estiver na nova área. Navios dentro dele são erguidos como as criaturas.",
    ),
  }),

  tecnica(SEIRYU, {
    chave: "jinju-gata",
    nome: "Jinju-gata",
    nivel: 14,
    img: "icons/creatures/reptiles/serpent-horned-green.webp",
    descricao: paragrafos(
      "<em>A forma mais forte: o dragão que empunha armas.</em> Três Formas passa a incluir a <strong>forma híbrida</strong>: Grande, com mãos. Nela você usa armas e ações de manusear, mantém as presas, a cauda e o Couro do Seiryu igual ao nível, e voa a 60 pés. Seus Golpes com armas ganham 5 pés de alcance. Ao rolar iniciativa, você pode assumir a forma híbrida como ação livre.",
    ),
    regras: [
      {
        key: "ItemAlteration",
        itemType: "weapon",
        mode: "add",
        property: "traits",
        value: "reach",
        predicate: [HIBRIDA, "item:equipped", "item:melee", { not: "item:category:unarmed" }],
      },
    ],
  }),

  tecnica(SEIRYU, {
    chave: "kaen-daiko",
    nome: "Kaen Daiko",
    nivel: 16,
    acoes: 2,
    tracos: ["fire", "stance"],
    img: "icons/magic/fire/elemental-creature-horse.webp",
    efeitoProprio: { uuid: uuid(EFE, "kaen-daiko"), name: "Postura: Kaen Daiko" },
    descricao: paragrafos(
      "<strong>Requisitos</strong> você está na forma de dragão ou na híbrida",
      `O seu corpo vira um dragão de chamas por 1 minuto. Uma @Template[emanation|distance:30]{emanação de 30 pés} queima em volta de você: quem entra nela ou começa o turno nela sofre @Damage[4d12[fire]]{4d12 de fogo}, com salvamento básico de @Check[reflex|against:class|basic]{Reflexos}, e objetos e construções dentro dela sofrem o dano sem contar a Dureza. Você fica imune a fogo, e os seus ataques naturais e de arma causam 2d12 de fogo a mais. Depois que a postura termina, você não pode usá-la de novo por 10 minutos.`,
    ),
  }),

  tecnica(SEIRYU, {
    chave: "shima-ukashi",
    nome: "Shima Ukashi",
    nivel: 18,
    img: "icons/magic/air/weather-clouds-sunlight.webp",
    descricao: paragrafos(
      "<em>Erguer a ilha. Um poder de cena, fora do combate.</em> Com 1 minuto de concentração, as suas nuvens de chamas erguem um navio, uma construção ou um pedaço de ilha em que você esteja tocando, de qualquer tamanho, e o carregam pelo ar na velocidade de um navio. Se você ficar inconsciente, tudo cai.",
    ),
  }),

  tecnica(SEIRYU, {
    chave: "shoryu-kaen-hakke",
    nome: "Shoryu: Kaen Hakke",
    nivel: 20,
    acoes: 3,
    tracos: ["esforco", "fire"],
    img: "icons/magic/fire/beam-jet-stream-spiral-yellow.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> Kaen Daiko está ativa",
      `<em>O Dragão Ascendente.</em> Você voa até 200 pés em linha reta. Cada criatura numa faixa de 30 pés de largura ao longo do caminho sofre @Damage[15d12[fire]|options:area-damage]{15d12 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. A Kaen Daiko termina.`,
    ),
  }),
];

const efeitos = [
  efeito({
    chave: "kaen-daiko",
    nome: "Postura: Kaen Daiko",
    img: "icons/magic/fire/elemental-creature-horse.webp",
    duracao: DURACAO.umMinuto,
    nivel: 16,
    descricao: paragrafos(
      "O seu corpo é um dragão de chamas. Uma emanação de 30 pés queima em volta de você (4d12 de fogo, salvamento básico de Reflexos). Você é imune a fogo, e os seus ataques naturais e de arma causam 2d12 de fogo a mais.",
    ),
    regras: [
      { key: "Immunity", type: ["fire"] },
      { key: "DamageDice", selector: "strike-damage", diceNumber: 2, dieSize: "d12", damageType: "fire", label: "Kaen Daiko" },
      { key: "Aura", slug: "kaen-daiko", radius: 30, traits: ["fire"], effects: [] },
    ],
  }),
];

export const pacotes = {
  [AKU]: [...entrada, ...tecnicas],
  [EFE]: efeitos,
};
