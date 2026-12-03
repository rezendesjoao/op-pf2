/** Ancestralidade Povo do Céu: ancestralidade, características, heranças, talentos e efeitos. */

import {
  C,
  DURACAO,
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

const POVO_DO_CEU = { name: "Povo do Céu", slug: "povo-do-ceu", uuid: uuid(ANC, "povo-do-ceu") };
const medalhao = (nome) => `modules/op-pf2/assets/ancestralidades/${nome}.webp`;

const IMG_PULMOES = "icons/magic/air/air-burst-spiral-blue-gray.webp";
const IMG_DIAL = "icons/commodities/biological/shell-gold.webp";
const IMG_JATO = "icons/magic/air/air-burst-spiral-large-blue.webp";

/* -------------------------------------------- */
/*  Dials                                       */
/* -------------------------------------------- */

const DIALS_DOMESTICOS = [
  { label: "Tone", value: "tone" },
  { label: "Lamp", value: "lamp" },
  { label: "Heat", value: "heat" },
  { label: "Flavor", value: "flavor" },
  { label: "Breath", value: "breath" },
];
const O_QUE_CADA_UM_GUARDA = "Tone guarda som, Lamp luz, Heat calor, Flavor cheiro e Breath vento.";

const DIALS_DE_COMBATE = [
  { label: "Impact", value: "impact" },
  { label: "Flame", value: "flame" },
  { label: "Axe", value: "axe" },
  { label: "Breath", value: "breath" },
  { label: "Flash", value: "flash" },
  { label: "Flavor", value: "flavor" },
];

/** Um dado no 1º nível e mais um no 3º e a cada 2 níveis depois: o molde de Kobold Breath. */
const DADOS_DE_DIAL = "(ceil(@actor.level/2))";
const CD = "against:class-spell";

/** O que cada dial de combate faz, com os botões de dano, de salvamento e de molde. */
const TABELA_DE_DIALS =
  "<table><thead><tr><th>Dial</th><th>Ações</th><th>Área ou alvo</th><th>Efeito</th></tr></thead><tbody>" +
  `<tr><td><strong>Impact</strong></td><td>2</td><td>uma criatura ao seu alcance</td><td>@Damage[${DADOS_DE_DIAL}d8[bludgeoning]]{dados d8 de dano contundente}, com @Check[fortitude|${CD}|basic]{Fortitude} básico. Você também ganha a reação Absorver.</td></tr>` +
  `<tr><td><strong>Flame</strong></td><td>2</td><td>@Template[cone|distance:15]{cone de 15 pés}</td><td>@Damage[${DADOS_DE_DIAL}d6[fire]|options:area-damage]{dados d6 de dano de fogo}, com @Check[reflex|${CD}|basic|options:area-effect]{Reflexos} básico.</td></tr>` +
  `<tr><td><strong>Axe</strong></td><td>2</td><td>@Template[line|distance:30]{linha de 30 pés}</td><td>@Damage[${DADOS_DE_DIAL}d6[slashing]|options:area-damage]{dados d6 de dano cortante}, com @Check[reflex|${CD}|basic|options:area-effect]{Reflexos} básico.</td></tr>` +
  `<tr><td><strong>Breath</strong></td><td>1</td><td>@Template[cone|distance:15]{cone de 15 pés}</td><td>Sem dano. @Check[fortitude|${CD}|options:area-effect]{Fortitude}: em falha, a criatura é empurrada 5 pés; em falha crítica, 10 pés, e fica ${C.caida}.</td></tr>` +
  `<tr><td><strong>Flash</strong></td><td>2</td><td>@Template[cone|distance:15]{cone de 15 pés}</td><td>Sem dano. @Check[fortitude|${CD}|options:area-effect]{Fortitude}: em falha, a criatura fica ${C.ofuscada} por 1 rodada; em falha crítica, ${C.cega} por 1 rodada e ofuscada por 1 minuto.</td></tr>` +
  `<tr><td><strong>Flavor</strong></td><td>2</td><td>@Template[cone|distance:15]{cone de 15 pés}</td><td>Sem dano. @Check[fortitude|${CD}|options:area-effect]{Fortitude}: em falha, a criatura fica ${C.enjoada(1)}; em falha crítica, ${C.enjoada(2)}.</td></tr>` +
  "</tbody></table>";

const REGRAS_DOS_DIALS = [
  "<strong>Disparar.</strong> Com a mão do dial livre, você aperta o ápice da concha e grita o nome dela, sem a palavra <em>dial</em>: “Impact!”. O efeito está na tabela. Depois de disparar, o dial fica <strong>vazio</strong>.",
  "<strong>Recarregar.</strong> Leva 10 minutos junto da fonte certa, e pode ser feito durante um descanso, junto com outras atividades: fogo para o Flame, luz forte para o Flash, vento para o Breath, o fio de uma lâmina para o Axe, um cheiro forte para o Flavor. O Impact tem regra própria.",
  "<strong>Números.</strong> Os salvamentos são contra a sua CD de classe (ou a sua CD de técnica, se for maior). Um dial que causa dano causa um dado no 1º nível, e mais um dado no 3º nível e a cada 2 níveis depois dele: dois dados no 3º, cinco no 9º, dez no 19º.",
  TABELA_DE_DIALS,
  "<strong>Absorver</strong> (reação, só o Impact) · <strong>Gatilho</strong> um Golpe corpo a corpo que causaria dano contundente acerta você, e o seu Impact está vazio. Você apara o golpe com a palma: reduza o dano em um valor igual ao seu nível, e o dial fica carregado. É assim que o Impact se recarrega em combate. Fora dele, basta alguém bater na concha com vontade.",
];

/** A escolha do tipo de dial. O tipo escolhido entra no nome do talento, como “Dial de Combate (Impact)”. */
const escolhaDeDial = (opcao) => ({
  key: "ChoiceSet",
  flag: "dial",
  rollOption: opcao,
  adjustName: true,
  prompt: "Que dial de combate é este?",
  choices: DIALS_DE_COMBATE,
});

const NOTA_DO_DIAL =
  "<em>No Foundry: o tipo de dial é escolhido ao pôr o talento na ficha. A frequência de uma vez a cada 10 minutos marca o dial vazio: restaure o uso quando ele for recarregado.</em>";

/* -------------------------------------------- */
/*  Ancestralidade, características e heranças  */
/* -------------------------------------------- */

const ancestralidades = [
  ancestralidade({
    chave: "povo-do-ceu",
    nome: "Povo do Céu",
    img: medalhao("povo-do-ceu"),
    raridade: "uncommon",
    pv: 8,
    melhorias: [["wis"], "livre"],
    tracos: ["humanoid", "povo-do-ceu"],
    itens: {
      pulmoes: { uuid: uuid(ANC, "pulmoes-do-ceu"), name: "Pulmões do Céu", level: 1, img: IMG_PULMOES },
      dials: { uuid: uuid(ANC, "cria-dos-dials"), name: "Cria dos Dials", level: 1, img: IMG_DIAL },
    },
    descricao: paragrafos(
      "<em>Dez mil metros acima do mar que todo mundo conhece existe outro mar, feito de nuvem.</em> Nele há ilhas, cidades, pescadores e gente com um par de asinhas nas costas que nunca saiu do chão. No Mar Azul, quem conta essa história passa por mentiroso. O Povo do Céu vive lá em cima desde antes de alguém lembrar, e são três tribos que mal sabem que são parentes: os <strong>skypieanos</strong>, pacíficos e engenhosos, os <strong>shandias</strong>, guerreiros que passaram quatrocentos anos lutando para voltar para casa, e os <strong>birkanos</strong>, um povo de guerreiros treinados a ouvir o que os outros não ouvem.",
      "O céu deu a eles duas coisas que o Mar Azul não tem. A primeira são os dials, conchas que guardam fogo, vento, luz, som ou a força de um soco, e devolvem tudo ao toque de um botão. A segunda é o Mantra, o nome que eles dão a escutar a presença das pessoas. O céu também tirou uma coisa: terra. Lá em cima, um punhado de chão de verdade vale mais que ouro.",
      "<strong>Se você quer um personagem que desceu de um lugar onde ninguém acredita, carrega truques dentro de uma concha e olha para um punhado de terra como quem olha um tesouro</strong>, jogue de Povo do Céu.",
      "<strong>Você pode…</strong> cumprimentar todo mundo com “Heso!” e estranhar que ninguém responda; guardar um punhado de terra como relíquia e achar graça em quem briga por ouro; tirar uma concha do bolso para resolver qualquer coisa: luz, fogo, música, um recado.",
      "<strong>Os outros provavelmente…</strong> acham que você é um anjo, até você abrir a boca; não acreditam que exista ilha no céu, nem com as suas asas na frente deles; não fazem ideia do que é a concha na sua mão, e descobrem tarde.",
      "<strong>Descrição física.</strong> O Povo do Céu tem corpo humano e um par de asas brancas e pequenas nas costas. Elas não voam, não planam e não seguram queda: servem para dizer de que tribo você é. As dos skypieanos e dos shandias apontam para cima, e as dos birkanos, para baixo.",
      "<strong>Mantra.</strong> É o nome que o céu dá ao Haki da Observação, e segue a regra do Haki: desperta no 9º nível, ou no 5º para quem escolhe o Caminho do Haki. Nenhuma herança adianta esse despertar.",
      "<strong>Dials no Mar Azul.</strong> Tudo o que tem o traço <em>dial</em> vem de um objeto: não é magia nem Haki, e o mar e o kairoseki não fazem nada contra ele. Os dials de nuvem (Milky, Ball, Eisen) não funcionam fora do céu.",
      "<strong>Melhorias alternativas.</strong> Como em qualquer ancestralidade, você pode trocar as melhorias listadas por duas melhorias livres.",
      "<strong>Heranças.</strong> Skypieano, Shandia e Birkano. A herança é a sua tribo.",
    ),
  }),

  talento({
    chave: "pulmoes-do-ceu",
    nome: "Pulmões do Céu",
    categoria: "ancestryfeature",
    nivel: 1,
    tracos: ["povo-do-ceu"],
    img: IMG_PULMOES,
    descricao: paragrafos(
      "Você nasceu onde o ar é ralo. Você prende a respiração por 25 vezes mais tempo que o normal, e o ar rarefeito das grandes altitudes não incomoda você. Você recebe +1 de bônus de circunstância em salvamentos contra ameaças inaladas, como gases e venenos de inalação, e um sucesso nesses salvamentos vira sucesso crítico.",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "saving-throw",
        type: "circumstance",
        value: 1,
        label: "Pulmões do Céu",
        predicate: ["item:trait:inhaled"],
      },
      {
        key: "AdjustDegreeOfSuccess",
        selector: "saving-throw",
        adjustment: { success: "one-degree-better" },
        predicate: ["item:trait:inhaled"],
      },
      {
        key: "ActiveEffectLike",
        mode: "upgrade",
        path: "flags.system.remainingAir.rounds",
        value: "25 * (5 + @actor.abilities.con.mod)",
      },
    ],
  }),

  talento({
    chave: "cria-dos-dials",
    nome: "Cria dos Dials",
    categoria: "ancestryfeature",
    nivel: 1,
    tracos: ["povo-do-ceu"],
    img: IMG_DIAL,
    descricao: paragrafos(
      "Na sua casa o fogão, a lâmpada e o brinquedo eram conchas. Você tem <strong>acesso</strong> a dials, que no Mar Azul são itens incomuns, sabe usá-los e recarregá-los e reconhece o tipo de qualquer um só de olhar. Você começa o jogo com um <strong>dial doméstico</strong> à sua escolha.",
      "<table><thead><tr><th>Dial doméstico</th><th>Guarda</th><th>Serve para</th></tr></thead><tbody>" +
        "<tr><td><strong>Tone</strong></td><td>som</td><td>gravar e repetir alguns minutos de som</td></tr>" +
        "<tr><td><strong>Lamp</strong></td><td>luz</td><td>iluminar como uma lanterna; recarrega ao sol</td></tr>" +
        "<tr><td><strong>Heat</strong></td><td>calor</td><td>esquentar como um fogareiro: cozinhar, secar roupa</td></tr>" +
        "<tr><td><strong>Flavor</strong></td><td>cheiro</td><td>guardar e soltar um cheiro</td></tr>" +
        "<tr><td><strong>Breath</strong></td><td>vento</td><td>soprar uma brisa constante: encher uma vela pequena, empurrar um bote</td></tr>" +
        "</tbody></table>",
      "Um dial doméstico é ferramenta: não causa dano nem impõe condição. Os dials de combate vêm do talento Dial de Combate.",
    ),
    regras: [
      {
        key: "ChoiceSet",
        flag: "dialDomestico",
        adjustName: true,
        prompt: `Qual é o seu dial doméstico? ${O_QUE_CADA_UM_GUARDA}`,
        choices: DIALS_DOMESTICOS,
      },
    ],
  }),

  /* ----- Heranças ----- */

  heranca({
    chave: "skypieano",
    nome: "Skypieano",
    ancestralidade: POVO_DO_CEU,
    img: medalhao("skypieano"),
    descricao: paragrafos(
      "<em>Conis, Pagaya, Gan Fall, McKinley.</em> Você é do povo que transformou conchas em civilização. Mexer em dial, para você, é como amarrar o sapato.",
      "Você fica treinado em Ofícios (se já for treinado, escolhe outra perícia). Você pode Consertar um item sem o kit de reparos, improvisando com o que tiver, sem sofrer a penalidade por isso, e recebe +1 de bônus de circunstância em testes de Ofícios para Consertar quando tem o kit. Você começa o jogo com dois dials domésticos em vez de um.",
      "<em>No Foundry: o segundo dial doméstico é escolhido ao pôr a herança na ficha. O bônus de Consertar é somado à mão.</em>",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.crafting.rank", value: 1 },
      {
        key: "ChoiceSet",
        flag: "segundoDialDomestico",
        adjustName: false,
        prompt: `Qual é o seu segundo dial doméstico? ${O_QUE_CADA_UM_GUARDA}`,
        choices: DIALS_DOMESTICOS,
      },
    ],
  }),

  heranca({
    chave: "shandia",
    nome: "Shandia",
    ancestralidade: POVO_DO_CEU,
    img: medalhao("shandia"),
    descricao: paragrafos(
      "<em>Wyper, Laki, Kamakiri, Aisa, Kalgara.</em> Cada tatuagem sua é uma história de guerra, e a sua gente não sabe o que é parar. Você recebe <strong>10 Pontos de Vida</strong> da ancestralidade em vez de 8, e ganha o talento geral Duro de Matar: você só morre ao chegar a morrendo 5, em vez de morrendo 4.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "override", path: "system.attributes.ancestryhp", value: 10 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Diehard") },
    ],
  }),

  heranca({
    chave: "birkano",
    nome: "Birkano",
    ancestralidade: POVO_DO_CEU,
    img: medalhao("birkano"),
    descricao: paragrafos(
      "<em>Os sacerdotes de Enel e os Soldados Divinos.</em> Em Birka, criança aprendia a ficar quieta e escutar: o passo atrás da parede, a respiração no escuro, a intenção antes do golpe. Ainda não é Mantra, mas é o caminho.",
      "Você recebe +2 de bônus de circunstância ao usar Procurar para achar criaturas escondidas ou não detectadas a até 30 pés de você. Quando você mira uma criatura oculta ou escondida, a CD do teste simples cai para 3 no caso de uma criatura oculta, e para 9 no de uma escondida.",
      "<em>No Foundry: o bônus de Procurar entra sozinho quando o alvo está escondido ou não detectado a até 30 pés. A CD menor do teste simples é aplicada à mão.</em>",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "perception",
        type: "circumstance",
        value: 2,
        label: "Birkano (Procurar)",
        predicate: [
          "action:seek",
          { lte: ["target:distance", 30] },
          { or: ["target:condition:hidden", "target:condition:undetected"] },
        ],
      },
    ],
  }),
];

/* -------------------------------------------- */
/*  Talentos do Povo do Céu                     */
/* -------------------------------------------- */

const talentos = [
  talento({
    chave: "dial-de-combate",
    nome: "Dial de Combate",
    nivel: 1,
    acoes: 2,
    tracos: ["dial", "povo-do-ceu"],
    frequencia: { max: 1, per: "PT10M" },
    img: IMG_DIAL,
    descricao: paragrafos(
      "Você carrega um dial de combate escondido na palma, debaixo de uma luva ou de uma atadura, como manda a guerra do céu. Escolha o tipo ao pegar este talento. O dial tem Volume desprezível.",
      ...REGRAS_DOS_DIALS,
      "<strong>Especial</strong> Se o dial se perder ou quebrar, você arranja outro na próxima vez que passar um dia de folga num porto. O Axe é raro até no céu: combine com o Mestre.",
      NOTA_DO_DIAL,
    ),
    regras: [escolhaDeDial("dial-de-combate")],
  }),

  talento({
    chave: "guerrilheiro-de-upper-yard",
    nome: "Guerrilheiro de Upper Yard",
    nivel: 1,
    tracos: ["povo-do-ceu"],
    img: "icons/magic/perception/silhouette-stealth-shadow.webp",
    descricao: paragrafos(
      "Você aprendeu a guerra do jeito shandia, na mata fechada e sem ser visto. Você fica treinado em Furtividade (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Esgueirador de Terreno para vegetação rasteira.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.stealth.rank", value: 1 },
      {
        key: "GrantItem",
        uuid: oficial("feats-srd", "Terrain Stalker"),
        preselectChoices: { terrainStalker: "underbrush" },
      },
    ],
  }),

  talento({
    chave: "saber-do-ceu",
    nome: "Saber do Céu",
    nivel: 1,
    tracos: ["povo-do-ceu"],
    img: "icons/magic/air/weather-clouds.webp",
    descricao: paragrafos(
      "Você sabe que nuvem aguenta peso e que nuvem engole, e desmonta um dial de olhos fechados. Você fica treinado em Ofícios e em Sobrevivência. Se já ficaria treinado em uma delas pela Função ou pela classe, escolhe outra perícia no lugar. Você também fica treinado em Saber das Ilhas do Céu, que sobe sozinho: especialista no 3º nível, mestre no 7º e lendário no 15º.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.crafting.rank", value: 1 },
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.survival.rank", value: 1 },
      saberQueSobe("saber-das-ilhas-do-ceu", "Saber das Ilhas do Céu"),
    ],
  }),

  talento({
    chave: "shooter",
    nome: "Shooter",
    nivel: 1,
    tracos: ["dial", "povo-do-ceu"],
    img: "icons/skills/movement/feet-winged-boots-blue.webp",
    descricao: paragrafos(
      "Você calça os Shooters, os patins de guerra dos shandias, com um Breath Dial em cada calcanhar. Enquanto estiver com eles, sua Velocidade aumenta em 5 pés.",
      "<em>No Foundry: a opção “Shooter: calçado” liga e desliga o bônus de Velocidade.</em>",
    ),
    regras: [
      { key: "RollOption", option: "shooter-calcado", toggleable: true, value: true, label: "Shooter: calçado" },
      { key: "FlatModifier", selector: "land-speed", value: 5, label: "Shooter", predicate: ["shooter-calcado"] },
    ],
  }),

  talento({
    chave: "sino-de-ouro",
    nome: "Sino de Ouro",
    nivel: 1,
    acoes: "reacao",
    tracos: ["povo-do-ceu"],
    frequencia: { max: 1, per: "PT1H" },
    img: "icons/magic/sonic/bell-alarm-red-purple.webp",
    descricao: paragrafos(
      "<strong>Gatilho</strong> você faz um teste de perícia que exige 3 ações ou menos",
      "Os antepassados seguem o som do sino de volta para casa, e de vez em quando seguram a sua mão. Você recebe +2 de bônus de estado no teste que serviu de gatilho.",
      "<em>No Foundry: ligue a opção “Sino de Ouro” antes de rolar o teste de perícia e desligue depois.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "skill-check", option: "sino-de-ouro", toggleable: true, label: "Sino de Ouro" },
      {
        key: "FlatModifier",
        selector: "skill-check",
        type: "status",
        value: 2,
        label: "Sino de Ouro",
        predicate: ["sino-de-ouro"],
      },
    ],
  }),

  talento({
    chave: "pressentimento",
    nome: "Pressentimento",
    nivel: 5,
    tracos: ["povo-do-ceu"],
    img: "icons/magic/perception/eye-ringed-green.webp",
    descricao: paragrafos(
      "Você ouve a luta chegar antes dos outros. Você recebe +2 de bônus de circunstância em testes de Percepção feitos como rolagem de iniciativa. Além disso, se a sua iniciativa empatar com a de um oponente, você age primeiro.",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "initiative",
        type: "circumstance",
        value: 2,
        label: "Pressentimento",
        predicate: ["perception"],
      },
      { key: "ActiveEffectLike", mode: "override", path: "system.initiative.tiebreakPriority", value: 0 },
    ],
  }),

  talento({
    chave: "segundo-dial",
    nome: "Segundo Dial",
    nivel: 5,
    acoes: 2,
    tracos: ["dial", "povo-do-ceu"],
    prerequisitos: ["Dial de Combate"],
    frequencia: { max: 1, per: "PT10M" },
    img: "icons/commodities/biological/shell-green.webp",
    descricao: paragrafos(
      "Você passa a carregar dois dials de combate, do mesmo tipo ou de tipos diferentes. Cada um se esvazia por conta própria, e os mesmos 10 minutos recarregam os dois, se as fontes estiverem à mão.",
      ...REGRAS_DOS_DIALS,
      NOTA_DO_DIAL,
    ),
    regras: [escolhaDeDial("segundo-dial")],
  }),

  talento({
    chave: "arrancada-de-jato",
    nome: "Arrancada de Jato",
    nivel: 9,
    acoes: 1,
    tracos: ["dial", "povo-do-ceu"],
    frequencia: { max: 1, per: "PT10M" },
    img: IMG_JATO,
    efeitoProprio: { uuid: uuid(EFE, "arrancada-de-jato"), name: "Efeito: Arrancada de Jato" },
    descricao: paragrafos(
      "Você tem um Jet Dial, o parente raro e violento do Breath, preso à cintura ou aos patins. Você Anda com +10 pés de bônus de estado na Velocidade, e esse movimento não ativa reações.",
      "O Jet Dial não conta para o limite de dials de combate.",
      `<em>No Foundry: usar esta ação aplica o efeito @UUID[${uuid(EFE, "arrancada-de-jato")}]{Arrancada de Jato}, que dura até o fim do turno.</em>`,
    ),
  }),

  talento({
    chave: "terceiro-dial",
    nome: "Terceiro Dial",
    nivel: 13,
    acoes: 2,
    tracos: ["dial", "povo-do-ceu"],
    prerequisitos: ["Segundo Dial"],
    frequencia: { max: 1, per: "PT10M" },
    img: "icons/commodities/biological/shell-ribbed-purple.webp",
    descricao: paragrafos(
      "Você passa a carregar três dials de combate. Ninguém leva mais de três prontos ao mesmo tempo, não importa de onde venham.",
      ...REGRAS_DOS_DIALS,
      NOTA_DO_DIAL,
    ),
    regras: [escolhaDeDial("terceiro-dial")],
  }),

  talento({
    chave: "reject",
    nome: "Reject",
    nivel: 17,
    acoes: 2,
    tracos: ["dial", "povo-do-ceu"],
    prerequisitos: ["Dial de Combate"],
    frequencia: { max: 3, per: "day" },
    img: "icons/commodities/biological/shell-ridged-blue.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> a mão do dial está livre",
      "O dial proibido. Ele devolve dez vezes tudo o que guardou, e cobra de quem aperta. Uma criatura ao seu alcance sofre @Damage[10d10[bludgeoning]]{10d10 de dano contundente} e faz um salvamento de @Check[fortitude|against:class-spell]{Fortitude} contra a sua CD de classe (ou a sua CD de técnica, se for maior).",
      "<strong>Sucesso crítico</strong> Sem efeito.",
      "<strong>Sucesso</strong> Metade do dano.",
      "<strong>Falha</strong> Dano total.",
      `<strong>Falha crítica</strong> Dobro do dano, e a criatura fica ${C.atordoada(2)}.`,
      "<strong>Coice.</strong> Depois de resolver o golpe, você paga a conta. Esse dano não pode ser reduzido nem evitado de forma nenhuma.",
      `<ul><li><strong>Primeiro uso do dia.</strong> Você sofre dano igual à metade do dano que o alvo sofreu.</li><li><strong>Segundo uso do dia.</strong> Você sofre dano igual ao que o alvo sofreu, e fica ${C.fatigado}.</li><li><strong>Terceiro uso do dia.</strong> Como o segundo. Depois disso, se ainda estiver de pé, você cai a 0 PV e fica ${C.morrendo}.</li></ul>`,
      "O Reject se enche sozinho, de cada pancada, queda e passo seu: 10 minutos depois de disparado, está cheio de novo. Ele não conta para o limite de dials de combate.",
      "<em>No Foundry: os três usos por dia servem para saber em que degrau do coice você está. O coice é aplicado à mão.</em>",
    ),
  }),
];

/* -------------------------------------------- */
/*  Efeitos do Povo do Céu                      */
/* -------------------------------------------- */

const efeitos = [
  efeito({
    chave: "arrancada-de-jato",
    nome: "Efeito: Arrancada de Jato",
    img: IMG_JATO,
    duracao: DURACAO.fimDoTurno,
    nivel: 9,
    descricao: paragrafos(
      "O Jet Dial empurra você: +10 pés de bônus de estado na Velocidade até o fim do turno. O movimento desta ação não ativa reações.",
    ),
    regras: [{ key: "FlatModifier", selector: "land-speed", type: "status", value: 10, label: "Arrancada de Jato" }],
  }),
];

export const pacotes = {
  [ANC]: ancestralidades,
  [TAL]: talentos,
  [EFE]: efeitos,
};
