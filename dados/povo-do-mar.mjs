/** Ancestralidade Povo do Mar: ancestralidade, característica, heranças, talentos e efeitos. */

import {
  C,
  PACOTES,
  ancestralidade,
  efeito,
  heranca,
  oficial,
  paragrafos,
  saberQueSobe,
  talento,
  uuid,
} from "./fabrica.mjs";

const ANC = PACOTES.ancestralidades;
const TAL = PACOTES.talentos;
const EFE = PACOTES.efeitos;

const POVO_DO_MAR = { name: "Povo do Mar", slug: "povo-do-mar", uuid: uuid(ANC, "povo-do-mar") };
const medalhao = (nome) => `modules/op-pf2/assets/ancestralidades/${nome}.webp`;

const IMG_ANFIBIO = "icons/magic/water/bubbles-air-water-blue.webp";
const IMG_BOLHA = "icons/magic/water/orb-water-bubbles-blue.webp";
const IMG_SHOTEI = "icons/magic/water/water-hand.webp";

/** Dano de Karakusagawara Seiken: 5d6 no 9º nível, +1d6 no 11º e a cada 2 níveis depois (o molde de Fleeing Shriek). */
const DADOS_KARAKUSAGAWARA = "(5+max(0,floor((@actor.level -9)/2)))";
/** Dano de Redemoinho: 8d6, e 11d6 a partir do 17º nível (o molde de Pummeling Whirlpool). */
const DADOS_REDEMOINHO = "(ternary(gte(@actor.level,17),11,8))";

/* -------------------------------------------- */
/*  Ancestralidade, característica e heranças   */
/* -------------------------------------------- */

const ancestralidades = [
  ancestralidade({
    chave: "povo-do-mar",
    nome: "Povo do Mar",
    img: medalhao("povo-do-mar"),
    raridade: "uncommon",
    pv: 8,
    velocidade: 20,
    visao: "low-light-vision",
    melhorias: [["con"], "livre"],
    tracos: ["amphibious", "humanoid", "povo-do-mar"],
    itens: {
      anfibio: { uuid: uuid(ANC, "anfibio"), name: "Anfíbio", level: 1, img: IMG_ANFIBIO },
    },
    regras: [{ key: "BaseSpeed", selector: "swim", value: 25 }],
    descricao: paragrafos(
      "<em>Dez mil metros abaixo da Linha Vermelha, onde a luz do sol só chega pelas raízes de uma árvore, fica a Ilha dos Homens-Peixe.</em> É a terra do Povo do Mar. São dois povos em um: os <strong>tritões</strong>, que a superfície chama de homens-peixe, com pernas, guelras e a força de dez homens, e os <strong>sirenos</strong>, o povo de cauda das sereias, que nada mais rápido que qualquer coisa no oceano. Os dois respiram onde você se afoga. O mar é parede para o resto do mundo, e para eles é estrada.",
      "Durante séculos a superfície os classificou como peixe. Foram caçados, leiloados e marcados a ferro, e isso não acabou: um tritão ainda vale um milhão de Belly no mercado de escravos. Cada um responde a essa história do seu jeito. Arlong queria a superfície de joelhos. A rainha Otohime sonhava em viver ao sol, ao lado dos humanos. Fisher Tiger escalou a Linha Vermelha de mãos nuas e libertou escravos de todas as raças, e Jinbe carrega o sol dele na pele até hoje.",
      "<strong>Se você quer um personagem que é dono do mar onde os outros se afogam, e que leva nos ombros a história de um povo inteiro</strong>, jogue de Povo do Mar.",
      "<strong>Você pode…</strong> tratar o mar como casa: mergulhar para pensar, dormir numa enseada, resolver embaixo d'água o que em cima daria briga; ter uma opinião forte sobre a superfície, de ódio, de sonho, ou das duas coisas ao mesmo tempo; não entender por que a aparência dos outros importa: na sua família ninguém se parece com ninguém.",
      "<strong>Os outros provavelmente…</strong> chamam você de peixe, pelas costas ou na cara; ficam bem mais educados quando a conversa acontece perto da água; acham que todo tritão é o Arlong, ou que toda sereia é mercadoria.",
      "<strong>Descrição física.</strong> Um tritão tem corpo humano com feições de peixe: guelras entre o pescoço e os ombros, mãos e pés com membranas e as marcas da espécie, que pode ser qualquer bicho do mar. Um sireno é humano da cintura para cima e peixe da cintura para baixo. No Povo do Mar, filho não sai necessariamente parecido com os pais: cada criança pode puxar a qualquer antepassado, e tritões e sirenos nascem na mesma família.",
      "<strong>Velocidades.</strong> 20 pés em terra e 25 pés nadando. A herança pode mudar os dois números.",
      "<strong>Melhorias alternativas.</strong> Como em qualquer ancestralidade, você pode trocar as melhorias listadas por duas melhorias livres.",
      "<strong>Heranças.</strong> Tritão, Sireno e Meio-Tritão. A herança diz que corpo você tem. A espécie de peixe é escolha sua e aparece nos talentos de 1º nível: tubarão (Dentes de Tubarão, Faro de Sangue), polvo ou lula (Braços a Mais, Tinta), arraia ou peixe-serra (Nadadeiras-Lâmina), peixe-arqueiro (Uchimizu).",
    ),
  }),

  talento({
    chave: "anfibio",
    nome: "Anfíbio",
    categoria: "ancestryfeature",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: IMG_ANFIBIO,
    descricao: paragrafos(
      "Você respira na água e no ar, por quanto tempo quiser. Seus Golpes desarmados contundentes e cortantes não sofrem a penalidade de −2 por atravessarem água. Como você tem Velocidade de natação, não precisa de teste para Nadar em água calma e não fica desprevenido por estar dentro d'água.",
      "<strong>O Povo do Mar e a Akuma no Mi.</strong> Um tritão que come uma fruta perde o mar, como qualquer um. A Maldição do Mar vale inteira, com um detalhe que a obra confirma: você perde a Velocidade de natação e afunda; com água até a cintura, fica enfraquecido 2 e sem a fruta, como todo usuário; e, submerso, fica paralisado, mas <strong>não se afoga</strong>, porque as guelras continuam funcionando.",
      "<em>No Foundry: a Velocidade de natação já aparece na ficha. A penalidade de −2 debaixo d'água não é aplicada pelo sistema a ninguém, então não há o que desligar.</em>",
    ),
  }),

  /* ----- Heranças ----- */

  heranca({
    chave: "tritao",
    nome: "Tritão",
    ancestralidade: POVO_DO_MAR,
    img: medalhao("tritao"),
    descricao: paragrafos(
      "<em>Jinbe, Arlong, Hatchan, Fisher Tiger, Hody.</em> Você é o que a superfície chama de homem-peixe. Nasceu com dez vezes a força de um humano, e desde criança levanta o que eles só movem em grupo.",
      "Você fica treinado em Atletismo (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Carregador Robusto, que aumenta em 2 os seus limites de Volume.",
      "Suas Velocidades são as da ancestralidade: 20 pés em terra e 25 pés nadando.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.athletics.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Hefty Hauler") },
    ],
  }),

  heranca({
    chave: "sireno",
    nome: "Sireno",
    ancestralidade: POVO_DO_MAR,
    img: medalhao("sireno"),
    descricao: paragrafos(
      "<em>Camie, Shirahoshi, Kokoro, Netuno, Hyouzou.</em> Da cintura para baixo você é peixe, e nada no oceano acompanha você.",
      "Sua Velocidade de natação é de <strong>30 pés</strong>, e sua Velocidade em terra é de <strong>5 pés</strong>: fora d'água você se arrasta ou pula sobre a cauda.",
      "<strong>Fala do Mar.</strong> Você pode fazer perguntas, receber respostas e usar Diplomacia com animais que tenham o traço anfíbio ou aquático, ou Velocidade de natação: peixes, caranguejos, baleias, algumas aves marinhas. O Mestre decide quais contam.",
      "<strong>Graça Aquática.</strong> Quando você obtém um sucesso em um salvamento contra um efeito de água, obtém um sucesso crítico.",
      "Você tem dois braços e usa armas e ferramentas como qualquer um. Para andar em terra, veja os talentos Anel de Bolha (1º nível) e Cauda Bipartida (5º nível).",
      "<em>No Foundry: a penalidade de Velocidade em terra some sozinha enquanto o efeito Anel de Bolha está ativo, ou depois que você pega Cauda Bipartida.</em>",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "land-speed",
        value: -15,
        label: "Sireno (cauda fora d'água)",
        predicate: [{ not: "self:effect:anel-de-bolha" }, { not: "feat:cauda-bipartida" }],
      },
      { key: "BaseSpeed", selector: "swim", value: 30 },
      {
        key: "AdjustDegreeOfSuccess",
        selector: "saving-throw",
        adjustment: { success: "one-degree-better" },
        predicate: ["water"],
      },
    ],
  }),

  heranca({
    chave: "meio-tritao",
    nome: "Meio-Tritão",
    ancestralidade: POVO_DO_MAR,
    raridade: "uncommon",
    img: medalhao("meio-tritao"),
    descricao: paragrafos(
      "<em>Dellinger, Sapi.</em> Um dos seus pais é do mar, e o outro é da superfície. Você passa por humano na rua. O mar aparece nos detalhes: uma barbatana que você recolhe nas costas, dentes que crescem quando você se zanga, guelras escondidas pela gola.",
      "Sua Velocidade em terra é de <strong>25 pés</strong>, e sua Velocidade de natação é de <strong>15 pés</strong>.",
      "Você ganha o traço humano, além dos traços do Povo do Mar, e pode escolher talentos de ancestralidade de Humano como se fosse humano. Os que exigem uma herança humana continuam fechados.",
      "Se você nasceu com cauda, como Charlotte Praline, use a herança Sireno. Meio-Tritão é para quem nasceu de pernas.",
      "<em>No Foundry: o navegador de talentos do espaço de ancestralidade passa a mostrar também os talentos de Humano.</em>",
    ),
    regras: [
      { key: "FlatModifier", selector: "land-speed", value: 5, label: "Meio-Tritão" },
      { key: "FlatModifier", selector: "swim-speed", value: -10, label: "Meio-Tritão" },
      { key: "ActorTraits", add: ["human"] },
      { key: "ActiveEffectLike", mode: "add", path: "system.details.ancestry.countsAs", value: "human" },
    ],
  }),
];

/* -------------------------------------------- */
/*  Talentos do Povo do Mar                     */
/* -------------------------------------------- */

const talentos = [
  talento({
    chave: "anel-de-bolha",
    nome: "Anel de Bolha",
    nivel: 1,
    acoes: 1,
    tracos: ["manipulate", "povo-do-mar"],
    prerequisitos: ["herança Sireno"],
    img: IMG_BOLHA,
    efeitoProprio: { uuid: uuid(EFE, "anel-de-bolha"), name: "Efeito: Anel de Bolha" },
    descricao: paragrafos(
      "Você carrega um coral de bolhas, como todo sireno da Ilha dos Homens-Peixe, e sabe viver dentro do que ele sopra. Você aperta a ponta do coral e veste um anel de bolha na cintura. Enquanto estiver nele, você flutua a um palmo do chão, e sua Velocidade em terra é de 20 pés. Isso não é voar: você precisa de chão logo abaixo.",
      "A bolha estoura quando você sofre dano de um acerto crítico, e você pode estourá-la quando quiser. Soprar outra custa mais uma ação.",
      `<em>No Foundry: usar esta ação aplica o efeito @UUID[${uuid(EFE, "anel-de-bolha")}]{Anel de Bolha}. Remova o efeito quando a bolha estourar.</em>`,
    ),
  }),

  talento({
    chave: "bracos-a-mais",
    nome: "Braços a Mais",
    nivel: 1,
    tracos: ["povo-do-mar"],
    soNoPrimeiroNivel: true,
    img: "icons/creatures/tentacles/tentacles-octopus-black-pink.webp",
    descricao: paragrafos(
      "Você é de uma espécie com braços de sobra, como o polvo e a lula. Você tem um segundo par de braços. Se a sua espécie tiver ainda mais, a regra é a mesma.",
      "Você pode segurar até quatro mãos de armas e equipamento, mas só empunha e usa itens com um par por vez: as suas <strong>mãos ativas</strong>. Trocar o par ativo é a ação Trocar de Mãos, de uma ação. Tudo o que exige mão livre olha para as mãos ativas. Você não ganha ataques a mais.",
      "<strong>Especial</strong> Você só pode escolher este talento no 1º nível.",
      "<em>No Foundry: a ficha continua com duas mãos. Deixe equipado o que está no par ativo e marque o resto como carregado.</em>",
    ),
  }),

  talento({
    chave: "canto-do-mar",
    nome: "Canto do Mar",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/skills/trades/music-singing-voice-blue.webp",
    descricao: paragrafos(
      "O som viaja longe debaixo d'água, e o seu povo sempre cantou. Você fica treinado em Atuação (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Artista Virtuoso para canto. Sua voz se propaga igual dentro e fora d'água.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.performance.rank", value: 1 },
      {
        key: "GrantItem",
        uuid: oficial("feats-srd", "Virtuosic Performer"),
        preselectChoices: { performanceType: "singing" },
      },
    ],
  }),

  talento({
    chave: "dentes-de-tubarao",
    nome: "Dentes de Tubarão",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/creatures/abilities/mouth-teeth-long-red.webp",
    descricao: paragrafos(
      "Sua boca abre mais do que deveria e tem dente demais. Você ganha o ataque desarmado <strong>mandíbula</strong>: 1d8 de dano perfurante, com o traço desarmado, no grupo briga. Um dente quebrado cresce de novo até a manhã seguinte.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "mandibula",
        label: "Mandíbula",
        category: "unarmed",
        group: "brawling",
        baseType: "jaws",
        img: "icons/creatures/abilities/mouth-teeth-long-red.webp",
        damage: { base: { damageType: "piercing", dice: 1, die: "d8" } },
        traits: ["unarmed"],
      },
    ],
  }),

  talento({
    chave: "fala-do-mar",
    nome: "Fala do Mar",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/creatures/fish/fish-bluefin-yellow-blue.webp",
    descricao: paragrafos(
      "Você pode fazer perguntas, receber respostas e usar Diplomacia com animais que tenham o traço anfíbio ou aquático, ou Velocidade de natação. O Mestre decide quais contam. Quem tem a herança Sireno já nasce com esta habilidade.",
      "Conversar não é mandar, e os Reis dos Mares não respondem a ninguém. A voz que os comanda é uma Dádiva do Mestre.",
    ),
  }),

  talento({
    chave: "faro-de-sangue",
    nome: "Faro de Sangue",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/skills/wounds/blood-spurt-spray-red.webp",
    descricao: paragrafos(
      "Você ganha faro como sentido impreciso com distância de 30 pés. Sangue derramado você fareja a 120 pés no ar e a 500 pés dentro d'água.",
    ),
    regras: [{ key: "Sense", selector: "scent", acuity: "imprecise", range: 30 }],
  }),

  talento({
    chave: "marca-do-sol",
    nome: "Marca do Sol",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/magic/nature/symbol-sun-yellow.webp",
    descricao: paragrafos(
      `Seu povo já usou corrente, e você jurou que não usa. Você pode trazer o sol de Fisher Tiger na pele ou só ter crescido ouvindo a história. Quando você obtém um sucesso em um teste para Escapar, ou em um salvamento contra um efeito que deixaria você ${C.agarrado}, ${C.imobilizado} ou ${C.contido}, obtém um sucesso crítico. Quando uma criatura falha em um teste para Agarrar você, obtém uma falha crítica.`,
      "<em>No Foundry: o sucesso crítico em Escapar e nos salvamentos é aplicado pela ficha. A falha crítica de quem tenta Agarrar você é lembrada pelo Mestre.</em>",
    ),
    regras: [
      {
        key: "AdjustDegreeOfSuccess",
        selector: "saving-throw",
        adjustment: { success: "one-degree-better" },
        predicate: [{ or: ["inflicts:grabbed", "inflicts:immobilized", "inflicts:restrained"] }],
      },
      {
        key: "AdjustDegreeOfSuccess",
        selector: "skill-check",
        adjustment: { success: "one-degree-better" },
        predicate: ["action:escape"],
      },
      {
        key: "AdjustDegreeOfSuccess",
        selector: "attack-roll",
        adjustment: { success: "one-degree-better" },
        predicate: ["action:escape"],
      },
    ],
  }),

  talento({
    chave: "mergulho-perfeito",
    nome: "Mergulho Perfeito",
    nivel: 1,
    acoes: 1,
    tracos: ["povo-do-mar"],
    img: "icons/magic/water/wave-water-rolling-blue.webp",
    descricao: paragrafos(
      "Você Salta ou se deixa cair de propósito dentro d'água e não sofre dano de queda, seja qual for a altura.",
    ),
  }),

  talento({
    chave: "nadadeiras-lamina",
    nome: "Nadadeiras-Lâmina",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/commodities/biological/fin-red-green.webp",
    descricao: paragrafos(
      "As barbatanas dos seus antebraços, ou o seu focinho de serra, cortam como aço. Você ganha o ataque desarmado <strong>nadadeira</strong>: 1d6 de dano cortante, com os traços ágil, acuidade e desarmado, no grupo briga.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "nadadeira",
        label: "Nadadeira",
        category: "unarmed",
        group: "brawling",
        img: "icons/commodities/biological/fin-red-green.webp",
        damage: { base: { damageType: "slashing", dice: 1, die: "d6" } },
        traits: ["agile", "finesse", "unarmed"],
      },
    ],
  }),

  talento({
    chave: "nado-veloz",
    nome: "Nado Veloz",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/creatures/fish/fish-marlin-swordfight-blue.webp",
    descricao: paragrafos("Sua Velocidade de natação aumenta em 5 pés."),
    regras: [{ key: "FlatModifier", selector: "swim-speed", value: 5, label: "Nado Veloz" }],
  }),

  talento({
    chave: "saber-do-mar",
    nome: "Saber do Mar",
    nivel: 1,
    tracos: ["povo-do-mar"],
    img: "icons/commodities/biological/shell-conch-gray.webp",
    descricao: paragrafos(
      "Você cresceu entre recifes, correntes e as histórias da ilha. Você fica treinado em Atletismo e em Natureza. Se já ficaria treinado em uma delas pela Função ou pela classe, escolhe outra perícia no lugar. Você também fica treinado em Saber da Ilha dos Homens-Peixe, que sobe sozinho: especialista no 3º nível, mestre no 7º e lendário no 15º.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.athletics.rank", value: 1 },
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.nature.rank", value: 1 },
      saberQueSobe("saber-da-ilha-dos-homens-peixe", "Saber da Ilha dos Homens-Peixe"),
    ],
  }),

  talento({
    chave: "samehada-shotei",
    nome: "Samehada Shotei",
    nivel: 1,
    acoes: 1,
    tracos: ["concentrate", "povo-do-mar", "water"],
    img: IMG_SHOTEI,
    efeitoProprio: { uuid: uuid(EFE, "samehada-shotei"), name: "Efeito: Samehada Shotei" },
    descricao: paragrafos(
      "<strong>Requisitos</strong> você tem pelo menos uma mão livre",
      "A Palma de Pele de Tubarão: a umidade do ar se junta na sua mão aberta e desvia o que vier. Você recebe +1 de bônus de circunstância na CA até o início do seu próximo turno.",
      `<em>No Foundry: usar esta ação aplica o efeito @UUID[${uuid(EFE, "samehada-shotei")}]{Samehada Shotei}.</em>`,
    ),
  }),

  talento({
    chave: "tinta",
    nome: "Tinta",
    nivel: 1,
    acoes: "reacao",
    tracos: ["povo-do-mar"],
    frequencia: { max: 1, per: "PT1H" },
    img: "icons/creatures/fish/octopus-pink.webp",
    descricao: paragrafos(
      "<strong>Gatilho</strong> uma criatura acerta você com um Golpe corpo a corpo",
      `Você cospe tinta na cara de quem bateu. A criatura fica ${C.ofuscada} enquanto a tinta estiver nela, e pode se limpar com uma ação de Interagir.`,
    ),
  }),

  talento({
    chave: "uchimizu",
    nome: "Uchimizu",
    nivel: 1,
    tracos: ["povo-do-mar", "water"],
    img: "icons/magic/water/projectile-water-rings.webp",
    descricao: paragrafos(
      "Nas mãos de um tritão, uma gota d'água é uma bala. Você ganha o ataque desarmado à distância <strong>uchimizu</strong> (tiro d'água): 1d4 de dano contundente, com incremento de distância de 30 pés. Você não soma modificador de atributo ao dano. O ataque pertence ao grupo funda para efeitos de especialização em crítico.",
      "Você precisa de uma mão livre e de água ao alcance dela: o mar, a chuva, uma poça, um cantil aberto na cintura.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "uchimizu",
        label: "Uchimizu",
        category: "unarmed",
        group: "sling",
        img: "icons/magic/water/projectile-water-rings.webp",
        damage: { base: { damageType: "bludgeoning", dice: 1, die: "d4" } },
        range: { increment: 30 },
        traits: ["unarmed"],
      },
    ],
  }),

  talento({
    chave: "arrastar-para-o-fundo",
    nome: "Arrastar para o Fundo",
    nivel: 5,
    acoes: 2,
    tracos: ["povo-do-mar"],
    img: "icons/magic/water/vortex-water-whirlpool-blue.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você está nadando em água com pelo menos 10 pés de profundidade",
      "Você agarra uma criatura adjacente, na água ou na beira dela, e a puxa para baixo. Faça um teste de Atletismo para Agarrar a criatura. Em um sucesso, além dos efeitos normais de Agarrar:",
      "<ul><li>se a criatura estava em terra, você a puxa para dentro d'água, para um espaço adjacente a você;</li><li>se ela já estava na água, você a arrasta 10 pés mais para o fundo, e se move junto.</li></ul>",
      "O deslocamento é movimento forçado para a criatura, mas não para você.",
    ),
  }),

  talento({
    chave: "cauda-bipartida",
    nome: "Cauda Bipartida",
    nivel: 5,
    tracos: ["povo-do-mar"],
    prerequisitos: ["herança Sireno"],
    img: "icons/creatures/abilities/tail-strike-bone-orange.webp",
    descricao: paragrafos(
      "Sua cauda se divide em duas, e você anda sobre as pontas como quem tem pernas. Sua Velocidade em terra passa a ser de 20 pés. Na água a cauda se junta de novo, e sua natação não muda.",
      "Na obra isso acontece com as sereias por volta dos trinta anos, e nunca com os machos. Na mesa o talento está aberto a qualquer sireno, e a idade é só história.",
      "<em>No Foundry: com este talento na ficha, a herança Sireno deixa de reduzir a Velocidade em terra.</em>",
    ),
  }),

  talento({
    chave: "filho-da-corrente",
    nome: "Filho da Corrente",
    nivel: 5,
    tracos: ["povo-do-mar"],
    img: "icons/magic/water/waves-water-blue.webp",
    descricao: paragrafos(
      "Em ambiente aquático, você ignora terreno difícil. Além disso, nadar para cima ou para baixo não conta como terreno difícil para você.",
    ),
  }),

  talento({
    chave: "shark-on-darts",
    nome: "Shark on Darts",
    nivel: 5,
    acoes: 2,
    tracos: ["attack", "povo-do-mar"],
    img: "icons/creatures/fish/fish-shark-swimming.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você está nadando",
      "Você se lança como um arpão. Nade até a sua Velocidade de natação, tentando entrar no espaço de um inimigo do seu tamanho ou menor. Faça um teste de @Check[athletics|against:fortitude]{Atletismo} contra a CD de Fortitude dele. Se o inimigo não tiver um espaço vazio para onde recuar, o resultado é uma falha crítica.",
      "<strong>Sucesso crítico</strong> O alvo sofre @Damage[(@actor.level+2*@actor.abilities.str.mod)[bludgeoning]]{dano contundente igual ao seu nível mais o dobro do seu modificador de Força}, e é jogado para o espaço vazio logo atrás dele. Você ocupa o espaço que ele deixou.",
      "<strong>Sucesso</strong> Como o sucesso crítico, mas o dano é @Damage[(@actor.level+@actor.abilities.str.mod)[bludgeoning]]{igual ao seu nível mais o seu modificador de Força}.",
      "<strong>Falha</strong> O alvo sofre @Damage[(@actor.abilities.str.mod)[bludgeoning]]{dano contundente igual ao seu modificador de Força}, e você para antes de entrar no espaço dele.",
      "<strong>Falha crítica</strong> Nada acontece, e você para antes de entrar no espaço dele.",
    ),
  }),

  talento({
    chave: "correnteza",
    nome: "Correnteza",
    nivel: 9,
    acoes: "reacao",
    tracos: ["povo-do-mar"],
    prerequisitos: ["Arrastar para o Fundo", "especialista em Atletismo"],
    img: "icons/magic/water/vortex-water-whirlpool.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você está a até 10 pés de água com pelo menos 10 pés de profundidade",
      "<strong>Gatilho</strong> você tem sucesso em Agarrar uma criatura do seu tamanho ou menor",
      "Você Anda até 10 pés para entrar na água, levando junto a criatura agarrada.",
    ),
  }),

  talento({
    chave: "karakusagawara-seiken",
    nome: "Karakusagawara Seiken",
    nivel: 9,
    acoes: 2,
    tracos: ["povo-do-mar", "water"],
    frequencia: { max: 1, per: "PT1H" },
    img: "icons/magic/water/wave-water-explosion.webp",
    descricao: paragrafos(
      `O Punho das Telhas de Arabesco. Você soca o ar, e o golpe viaja pela umidade e chega um instante depois. Cada criatura em um @Template[cone|distance:15]{cone de 15 pés} sofre @Damage[${DADOS_KARAKUSAGAWARA}d6[bludgeoning]|options:area-damage]{5d6 de dano contundente}, com um salvamento básico de @Check[fortitude|against:class-spell|basic|options:area-effect]{Fortitude} contra a sua CD de classe (ou a sua CD de técnica, se for maior). Quem falhar também é empurrado 5 pés para longe de você, ou 10 pés em uma falha crítica.`,
      "Se você estiver dentro d'água ou debaixo de chuva forte, o cone tem @Template[cone|distance:30]{30 pés}.",
      "O dano aumenta em 1d6 no 11º nível e a cada 2 níveis depois dele.",
    ),
  }),

  talento({
    chave: "mizugokoro",
    nome: "Mizugokoro",
    nivel: 13,
    acoes: 1,
    tracos: ["concentrate", "manipulate", "povo-do-mar", "water"],
    img: "icons/magic/water/pseudopod-swirl-blue.webp",
    descricao: paragrafos(
      "Coração d'Água: você agarra a água do ar como quem agarra um pano e puxa. Se a sua próxima ação for um teste de Atletismo para Desarmar, Empurrar ou Derrubar, essa ação tem distância de 15 pés. Você não recebe nesse teste bônus de item nem bônus de circunstância ligados ao seu corpo, mas, se obtiver uma falha crítica, obtém uma falha.",
      "<em>No Foundry: ligue a opção “Mizugokoro” antes de rolar Desarmar, Empurrar ou Derrubar. A falha crítica vira falha sozinha; os bônus de item e de corpo você tira à mão.</em>",
    ),
    regras: [
      { key: "RollOption", option: "mizugokoro", toggleable: true, label: "Mizugokoro" },
      {
        key: "Note",
        selector: "athletics",
        title: "Mizugokoro",
        text: "Distância de 15 pés. Sem bônus de item nem bônus de circunstância ligados ao seu corpo. Uma falha crítica vira falha.",
        predicate: ["mizugokoro", { or: ["action:disarm", "action:shove", "action:trip"] }],
      },
      {
        key: "AdjustDegreeOfSuccess",
        selector: "athletics",
        adjustment: { criticalFailure: "one-degree-better" },
        predicate: ["mizugokoro", { or: ["action:disarm", "action:shove", "action:trip"] }],
      },
    ],
  }),

  talento({
    chave: "redemoinho",
    nome: "Redemoinho",
    nivel: 13,
    acoes: 2,
    tracos: ["concentrate", "manipulate", "povo-do-mar", "water"],
    frequencia: { max: 1, per: "day" },
    img: "icons/magic/water/vortex-water-whirlpool-blue.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> há água por perto: o mar, um rio, chuva, um tanque cheio",
      `Você puxa a água em volta e a faz girar. Cada criatura em uma @Template[emanation|distance:10]{emanação de 10 pés} ao seu redor sofre @Damage[${DADOS_REDEMOINHO}d6[bludgeoning]|options:area-damage]{8d6 de dano contundente}, com um salvamento básico de @Check[reflex|against:class-spell|basic|options:area-effect]{Reflexos} contra a sua CD de classe (ou a sua CD de técnica, se for maior). Quem falhar fica ${C.caido}.`,
      "Se você estiver dentro de um corpo d'água, a emanação tem @Template[emanation|distance:15]{15 pés}. O dano aumenta para 11d6 no 17º nível.",
    ),
  }),

  talento({
    chave: "buraikan",
    nome: "Buraikan",
    nivel: 17,
    acoes: 2,
    tracos: ["povo-do-mar", "water"],
    frequencia: { max: 1, per: "day" },
    img: "icons/magic/water/projectile-water-wave-teal.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você tem as duas mãos livres e água ao alcance delas",
      "O golpe secreto do Karatê dos Homens-Peixe. Você junta um punhado d'água entre as mãos e o dispara como uma broca. Escolha uma criatura que você enxergue a até 30 pés. Ela sofre @Damage[10d10[bludgeoning]]{10d10 de dano contundente} e faz um salvamento de @Check[fortitude|against:class-spell]{Fortitude} contra a sua CD de classe (ou a sua CD de técnica, se for maior). Uma criatura que esteja dentro d'água sofre −2 de penalidade de circunstância nesse salvamento.",
      "<strong>Sucesso crítico</strong> Sem efeito.",
      "<strong>Sucesso</strong> Metade do dano.",
      "<strong>Falha</strong> Dano total, e a criatura é empurrada 20 pés para longe de você.",
      `<strong>Falha crítica</strong> Dobro do dano. A criatura é empurrada 20 pés e fica ${C.caida}.`,
    ),
  }),
];

/* -------------------------------------------- */
/*  Efeitos do Povo do Mar                      */
/* -------------------------------------------- */

const efeitos = [
  efeito({
    chave: "anel-de-bolha",
    nome: "Efeito: Anel de Bolha",
    img: IMG_BOLHA,
    descricao: paragrafos(
      "Você está dentro de um anel de bolha e flutua a um palmo do chão: sua Velocidade em terra é de 20 pés. Você precisa de chão logo abaixo.",
      "Remova este efeito quando sofrer dano de um acerto crítico, ou quando quiser estourar a bolha.",
    ),
  }),

  efeito({
    chave: "samehada-shotei",
    nome: "Efeito: Samehada Shotei",
    img: IMG_SHOTEI,
    duracao: { value: 1, unit: "rounds", expiry: "turn-start", sustained: false },
    descricao: paragrafos("+1 de bônus de circunstância na CA até o início do seu próximo turno."),
    regras: [{ key: "FlatModifier", selector: "ac", type: "circumstance", value: 1, label: "Samehada Shotei" }],
  }),
];

export const pacotes = {
  [ANC]: ancestralidades,
  [TAL]: talentos,
  [EFE]: efeitos,
};
