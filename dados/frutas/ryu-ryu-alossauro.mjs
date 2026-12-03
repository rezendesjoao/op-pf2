/** Ryu Ryu no Mi, Modelo Alossauro: Zoan Antiga, rank A, Dado de Poder d8, Peso 1. */

import { A1, A3, C, DADOS_10_18, DURACAO, efeito, oficial, paragrafos, uuid } from "../fabrica.mjs";
import { AKU, COM_FORCAS, EFE, EXCECAO_RYUO, fruta, nivelMinimo, tecnica } from "./comum.mjs";

const ALO = { nome: "Ryu Ryu no Mi, Modelo Alossauro", traco: "ryu-ryu-alossauro" };

/* Opções da ficha para a forma atual. A forma humana é a opção "alossauro:humana", sem regra própria. */
const FERA = "alossauro:fera";
const HIBRIDA = "alossauro:hibrida";
const EM_FORMA = { or: [FERA, HIBRIDA] };

/* A técnica que faz a forma de alossauro crescer, e o efeito do Despertar. */
const TEM_KYORYU = "feat:kyoryu";
const SEM_KYORYU = { not: TEM_KYORYU };
const DESPERTO = "self:effect:kakusei";

const AGITO_OU_ONAGI = { or: ["item:slug:agito", "item:slug:onagi"] };

const golpe = (slug, label, img, tipo, tracos, predicado) => ({
  key: "Strike",
  slug,
  label,
  category: "unarmed",
  group: "brawling",
  img,
  damage: { base: { damageType: tipo, dice: 1, die: "d8" } },
  traits: tracos,
  predicate: [COM_FORCAS, ...predicado],
});

const IMG_MANDIBULAS = "icons/creatures/abilities/mouth-teeth-sharp.webp";
const IMG_CAUDA = "icons/creatures/abilities/tail-strike-bone-orange.webp";

const REQUISITO_DE_FORMA = "<strong>Requisitos</strong> você está na forma de alossauro ou na híbrida";

const entrada = fruta({
  chave: "ryu-ryu-no-mi-alossauro",
  nome: ALO.nome,
  tipo: "zoan",
  traco: ALO.traco,
  raridade: "uncommon",
  img: "modules/op-pf2/assets/frutas/ryu-ryu-alossauro.webp",
  resumo: "Antiga · rank A · Dado de Poder d8 · alossauro",
  preco: 10000,
  aparencia:
    "Uma fruta verde-musgo, gorda em cima e curva para baixo como um dente enorme de dinossauro, feita de placas arredondadas, cada uma com um redemoinho escuro. Uma fileira de espinhos cor de osso desce pela curva de fora, e o cabo é marrom e grosso, enrolado em espiral na ponta.",
  descricao: paragrafos(
    "<em>Zoan Antiga · rank A · Dado de Poder d8 · alossauro · Peso 1.</em> Quem come se torna um alossauro, um predador da era dos dinossauros: mandíbulas que atravessam aço, uma cauda que derruba e um couro que quase nada fura. As Zoans Antigas são mais raras e mais fortes que as comuns. Na obra, é a fruta de X Drake.",
    "<h3>Dom: Corpo do Alossauro</h3>",
    `<ul><li><strong>Vigor de Zoan.</strong> Você ganha o talento Vitalidade.</li><li><strong>Couro Antigo.</strong> Nas formas de alossauro e híbrida, você tem resistência a dano físico igual à metade do seu nível (mínimo 1). Matoi não ignora essa resistência; só o Ryuo ignora.</li><li><strong>Três Formas</strong> ${A1}. Você alterna entre a forma humana, a forma de alossauro e a forma híbrida.</li></ul>`,
    "<strong>Forma de alossauro.</strong> Você fica Grande, com Velocidade de 30 pés, visão na penumbra e faro impreciso de 30 pés. Não usa armas nem ações de manusear, e o equipamento se funde ao corpo e continua valendo.",
    "<strong>Forma híbrida.</strong> Você fica Grande, de pé e com mãos: usa armas e ações de manusear, e mantém a mordida, a cauda, os sentidos e o Couro Antigo. A sua Velocidade não muda.",
    "<h3>Golpe da Fruta: Agito e Onagi</h3>",
    "Na forma de alossauro e na híbrida, você tem dois ataques desarmados: <strong>Agito</strong>, as mandíbulas, com 1d8 de dano perfurante e o traço mortal d8, que na forma de alossauro tem alcance de 10 pés; e <strong>Onagi</strong>, a cauda, com 1d8 de dano contundente e alcance de 10 pés.",
    "<h3>Fusão: Goriki</h3>",
    "A partir do 8º nível, nas formas de alossauro e híbrida, os seus ataques naturais e os seus Golpes de arma causam <strong>1d8 adicional do mesmo tipo de dano do Golpe</strong>.",
    "<h3>A trilha</h3>",
    "Em cada nível par, o espaço de Poder recebe a técnica daquele nível: Kamikudaki (2), Fuiuchi (4), Hakisute (6), Kaifukuryoku (8), Kyoryu (10), Fukutsu (12), X Calibur (14), Saisei (16), Kakusei (18) e Onogami (20).",
    "<h3>Contra o que ela perde</h3>",
    "<ul><li><strong>Ryuo.</strong> O Haki avançado ignora o Couro Antigo.</li><li><strong>Mar e kairoseki.</strong> Você fica sem forças e volta à forma humana. Kairoseki também desliga Fukutsu e Saisei.</li><li><strong>Dano que não é físico.</strong> Fogo, frio, eletricidade, ácido, som, veneno e efeitos mentais passam pelo Couro.</li><li><strong>Distância e altura.</strong> A fruta não dá ataque à distância nem voo. Quem atira de longe ou luta do alto só é alcançado pelo que a classe do usuário tiver.</li><li><strong>Espaço.</strong> Um alossauro Enorme não cabe no convés de quase nenhum navio.</li></ul>",
    "<strong>Com qual classe.</strong> Zoans não têm versão Portador: elas se somam a uma classe de combate. Guerreiro é o Drake da obra, que luta de sabre e machado na forma híbrida. Brutamontes com Instinto Animal também serve: a Fúria usa os ataques da forma de Zoan.",
    "<em>No Foundry: escolha a forma na opção “Três Formas” da ficha. Ela troca tamanho, Velocidade, sentidos, ataques e a resistência do Couro.</em>",
  ),
  regras: [
    { key: "GrantItem", uuid: oficial("feats-srd", "Toughness"), allowDuplicate: false },

    /* Três Formas */
    {
      key: "RollOption",
      domain: "all",
      option: "alossauro",
      label: "Três Formas",
      toggleable: true,
      alwaysActive: true,
      suboptions: [
        { label: "Forma humana", value: "humana" },
        { label: "Forma de alossauro", value: "fera", predicate: [COM_FORCAS] },
        { label: "Forma híbrida", value: "hibrida", predicate: [COM_FORCAS] },
      ],
    },

    /* Couro Antigo: metade do nível nas formas, ou o nível inteiro durante o Despertar */
    {
      key: "Resistance",
      type: ["physical"],
      value: "max(1,floor(@actor.level/2))",
      label: "Couro Antigo",
      exceptions: [EXCECAO_RYUO],
      predicate: [EM_FORMA, { not: DESPERTO }],
    },
    {
      key: "Resistance",
      type: ["physical"],
      value: "@actor.level",
      label: "Couro Antigo",
      exceptions: [EXCECAO_RYUO],
      predicate: [EM_FORMA, DESPERTO],
    },

    /* Forma de alossauro: Grande com 30 pés, ou Enorme com 40 pés depois de Kyoryu */
    { key: "CreatureSize", value: "large", reach: { override: 5 }, resizeEquipment: true, predicate: [FERA, SEM_KYORYU] },
    { key: "CreatureSize", value: "huge", reach: { override: 10 }, resizeEquipment: true, predicate: [FERA, TEM_KYORYU] },
    { key: "BaseSpeed", selector: "land", value: 30, force: true, predicate: [FERA, SEM_KYORYU] },
    { key: "BaseSpeed", selector: "land", value: 40, force: true, predicate: [FERA, TEM_KYORYU] },

    /* Forma híbrida: Grande, com mãos */
    { key: "CreatureSize", value: "large", reach: { override: 5 }, resizeEquipment: true, predicate: [HIBRIDA] },

    /* Sentidos das duas formas */
    { key: "Sense", selector: "low-light-vision", predicate: [EM_FORMA] },
    { key: "Sense", selector: "scent", acuity: "imprecise", range: 30, predicate: [EM_FORMA] },

    /* Agito e Onagi. O traço de alcance soma 5 pés ao alcance da forma: 10 pés na forma Grande, 15 na Enorme. */
    golpe("agito", "Agito (mandíbulas)", IMG_MANDIBULAS, "piercing", ["unarmed", "deadly-d8", "reach"], [FERA]),
    golpe("agito", "Agito (mandíbulas)", IMG_MANDIBULAS, "piercing", ["unarmed", "deadly-d8"], [HIBRIDA]),
    golpe("onagi", "Onagi (cauda)", IMG_CAUDA, "bludgeoning", ["unarmed", "reach"], [EM_FORMA]),

    /* Fusão: Goriki. Sem tipo de dano próprio: o dado sai do mesmo tipo do Golpe. */
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d8",
      label: "Fusão: Goriki",
      predicate: [nivelMinimo(8), COM_FORCAS, EM_FORMA],
    },
  ],
});

const tecnicas = [
  tecnica(ALO, {
    chave: "kamikudaki",
    nome: "Kamikudaki",
    nivel: 2,
    acoes: 1,
    img: "icons/creatures/abilities/fangs-teeth-bite.webp",
    descricao: paragrafos(
      REQUISITO_DE_FORMA,
      `<em>Morder e triturar.</em> Faça um Golpe de Agito. Se acertar, o alvo fica ${C.agarrado} nas suas mandíbulas até o fim do seu próximo turno, ou até Escapar. Enquanto segura alguém na boca, você só usa o Agito contra essa criatura.`,
      `Se ela Escapar, os dentes serrilhados cobram a saída: ela sofre @Damage[(${DADOS_10_18})d8[slashing]]{1d8 de dano cortante} (2d8 no 10º nível, 3d8 no 18º).`,
    ),
  }),

  tecnica(ALO, {
    chave: "fuiuchi",
    nome: "Fuiuchi",
    nivel: 4,
    acoes: 2,
    tracos: ["flourish"],
    img: "icons/creatures/abilities/tail-swipe-green.webp",
    descricao: paragrafos(
      REQUISITO_DE_FORMA,
      `<em>O golpe de surpresa.</em> A boca aberta é a isca, e o golpe vem pelo outro lado. Ande até a sua Velocidade e faça um Golpe de Onagi contra uma criatura no alcance. Ela fica ${C.desprevenida} contra esse Golpe e, se ele acertar, fica ${C.caida}.`,
      "Cada criatura só é enganada assim uma vez por combate: depois disso o Golpe ainda derruba, mas ela não fica desprevenida.",
    ),
  }),

  tecnica(ALO, {
    chave: "hakisute",
    nome: "Hakisute",
    nivel: 6,
    acoes: 1,
    img: "icons/creatures/abilities/mouth-teeth-long-red.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> uma criatura está agarrada nas suas mandíbulas",
      `<em>Cuspir fora.</em> Você tritura a presa e a cospe. Ela sofre o dano do seu Agito, com salvamento básico de @Check[fortitude|against:class|basic]{Fortitude}, e é arremessada até 20 pés na direção que você escolher, onde fica ${C.caida} e deixa de estar agarrada.`,
      `Se você a arremessar contra outra criatura, essa criatura sofre metade do mesmo dano, com salvamento básico de @Check[reflex|against:class|basic]{Reflexos}.`,
      "<strong>10º nível</strong> O arremesso é de até 30 pés.",
    ),
  }),

  tecnica(ALO, {
    chave: "kaifukuryoku",
    nome: "Kaifukuryoku",
    nivel: 8,
    acoes: 1,
    tracos: ["healing"],
    frequencia: { max: 1, per: "PT1H" },
    img: "icons/skills/wounds/injury-stitched-flesh-red.webp",
    descricao: paragrafos(
      "<strong>Frequência</strong> uma vez por hora",
      "<strong>Requisitos</strong> a sua última ação foi Três Formas",
      "<em>O poder de recuperação.</em> A carne das espécies antigas se fecha enquanto o corpo muda. Você recupera 1d8 PV para cada dois níveis seus: @Damage[(max(1,floor(@actor.level/2)))d8[healing]].",
      "São 4d8 no 8º nível e 10d8 no 20º. Neste nível chega a Fusão: Goriki.",
    ),
  }),

  tecnica(ALO, {
    chave: "kyoryu",
    nome: "Kyoryu",
    nivel: 10,
    img: "icons/magic/death/skeleton-dinosaur-skull-tan.webp",
    descricao: paragrafos(
      "<em>O dragão terrível.</em> A forma de alossauro passa a ser <strong>Enorme</strong>, com Velocidade de 40 pés, e o Agito e o Onagi ganham alcance de 15 pés nessa forma.",
      `Você também ganha <strong>Atropelar</strong> ${A3}, só na forma de alossauro. Ande até o dobro da sua Velocidade, passando pelos espaços de criaturas Grandes ou menores. Cada criatura atropelada sofre o dano do seu Onagi, com salvamento básico de @Check[reflex|against:class|basic]{Reflexos}. Cada uma só é atropelada uma vez por uso.`,
    ),
  }),

  tecnica(ALO, {
    chave: "fukutsu",
    nome: "Fukutsu",
    nivel: 12,
    img: "icons/magic/life/heart-cross-strong-green.webp",
    descricao: paragrafos(
      `<em>O que não se dobra.</em> Quando você é reduzido a 0 PV e não morre na hora, você se estabiliza imediatamente: fica ${C.inconsciente} com 0 PV, sem a condição ${C.morrendo}. A condição ${C.ferido} aumenta como de costume.`,
      "Vale em qualquer forma, mas não quando o golpe veio de kairoseki nem quando você está sem forças.",
    ),
  }),

  tecnica(ALO, {
    chave: "x-calibur",
    nome: "X Calibur",
    nivel: 14,
    acoes: 2,
    img: "icons/skills/melee/weapons-crossed-swords-yellow.webp",
    descricao: paragrafos(
      REQUISITO_DE_FORMA,
      `<em>Dois golpes que se cruzam em X.</em> Faça dois Golpes corpo a corpo contra o mesmo alvo, com dois ataques diferentes: duas armas, uma em cada mão, ou o Agito e o Onagi. Os dois usam a mesma penalidade por ataques múltiplos, e a técnica conta como dois ataques. Se os dois acertarem, some o dano antes de aplicar resistências e fraquezas, e o alvo fica ${C.caido}, qualquer que seja o tamanho dele.`,
      "A partir deste nível, ao rolar iniciativa, você pode assumir a forma híbrida como ação livre.",
    ),
    regras: [
      {
        key: "Note",
        selector: "initiative",
        title: "X Calibur",
        text: "Ao rolar iniciativa, você pode assumir a forma híbrida como ação livre.",
      },
    ],
  }),

  tecnica(ALO, {
    chave: "saisei",
    nome: "Saisei",
    nivel: 16,
    tracos: ["healing"],
    img: "icons/magic/life/cross-area-circle-green-white.webp",
    descricao: paragrafos(
      "<em>Regeneração.</em> Nas formas de alossauro e híbrida, você tem cura acelerada 5: recupera 5 PV no início de cada turno seu.",
      "Dano de kairoseki suspende a cura até o fim do seu próximo turno.",
    ),
    regras: [{ key: "FastHealing", value: 5, predicate: [COM_FORCAS, EM_FORMA, { not: DESPERTO }] }],
  }),

  tecnica(ALO, {
    chave: "kakusei",
    nome: "Kakusei",
    nivel: 18,
    acoes: 1,
    tracos: ["polymorph"],
    img: "icons/creatures/reptiles/lizard-mouth-glowing-red.webp",
    efeitoProprio: { uuid: uuid(EFE, "kakusei"), name: "Efeito: Kakusei" },
    descricao: paragrafos(
      REQUISITO_DE_FORMA,
      "<em>O Despertar.</em> Por 1 minuto, a forma em que você está se torna a Forma Desperta, envolta numa faixa de fumaça em chamas:",
      "<ul><li>o Couro Antigo passa a ser igual ao seu nível;</li><li>a cura acelerada passa a 10, e continua agindo mesmo com você inconsciente;</li><li>todas as suas Velocidades aumentam em 10 pés;</li><li>o Agito e o Onagi causam um dado de dano adicional.</li></ul>",
      "Depois que o Despertar termina, você não pode usá-lo de novo por 10 minutos.",
    ),
  }),

  tecnica(ALO, {
    chave: "onogami",
    nome: "Onogami",
    nivel: 20,
    acoes: 2,
    img: "icons/creatures/abilities/fang-tooth-blood-red.webp",
    descricao: paragrafos(
      REQUISITO_DE_FORMA,
      `<em>A mordida-machado.</em> O crânio sobe e desce como um machado, com o pescoço inteiro atrás. Faça um Golpe de Agito, que conta como dois ataques para a penalidade por ataques múltiplos e ignora a Dureza de objetos, navios e construções.`,
      `Se acertar, o Golpe causa três dados de dano adicionais, e o alvo fica ${C.agarrado} nas suas mandíbulas, como em Kamikudaki, e ${C.drenado(1)}. Em um acerto crítico, fica ${C.drenado(2)}.`,
      "<em>No Foundry: ligue a opção “Onogami” antes de rolar o dano do Agito.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "damage", option: "onogami", toggleable: true, label: "Onogami" },
      {
        key: "DamageDice",
        selector: "strike-damage",
        diceNumber: 3,
        label: "Onogami",
        predicate: ["onogami", "item:slug:agito"],
      },
    ],
  }),
];

const efeitos = [
  efeito({
    chave: "kakusei",
    nome: "Efeito: Kakusei",
    img: "icons/creatures/reptiles/lizard-mouth-glowing-red.webp",
    duracao: DURACAO.umMinuto,
    nivel: 18,
    descricao: paragrafos(
      "Você está na Forma Desperta: o Couro Antigo é igual ao seu nível, a cura acelerada é 10 e age mesmo com você inconsciente, todas as suas Velocidades aumentam em 10 pés, e o Agito e o Onagi causam um dado de dano adicional.",
      "Quando o efeito terminar, você não pode despertar de novo por 10 minutos.",
    ),
    regras: [
      { key: "FastHealing", value: 10 },
      { key: "FlatModifier", selector: "all-speeds", type: "status", value: 10, label: "Kakusei" },
      { key: "DamageDice", selector: "strike-damage", diceNumber: 1, label: "Kakusei", predicate: [AGITO_OU_ONAGI] },
    ],
  }),
];

export const pacotes = {
  [AKU]: [...entrada, ...tecnicas],
  [EFE]: efeitos,
};
