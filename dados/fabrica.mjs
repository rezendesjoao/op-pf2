/**
 * Funções que montam a fonte (JSON) de cada tipo de item do PF2e.
 * Os arquivos de dados só descrevem o conteúdo; o formato exato que o sistema espera fica aqui.
 *
 * Todo item devolvido tem a forma { chave, fonte } ou { chave, clonar, alteracoes }, e pode ter "pasta":
 * o nome da pasta do compêndio em que ele fica (sem pasta, fica na raiz).
 * O construtor (scripts/construtor.mjs) dá o _id a partir da chave e grava no compêndio.
 */

import { PACOTES, uuid } from "../scripts/constantes.mjs";

export { PACOTES, uuid };

export const PUBLICACAO = { title: "One Piece PF2e", authors: "", license: "OGL", remaster: true };
export const TODOS_ATRIBUTOS = ["str", "dex", "con", "int", "wis", "cha"];
export const ICONE_PADRAO = "icons/sundries/books/book-red-exclamation.webp";

/** Marcador que o construtor troca pelo UUID de um item oficial, achado pelo nome. Ex.: oficial("feats-srd", "Toughness"). */
export const oficial = (pacote, nome) => `@oficial[${pacote}|${nome}]`;

/** Glifos de ação do PF2e para usar dentro das descrições. */
export const A1 = '<span class="action-glyph">1</span>';
export const A2 = '<span class="action-glyph">2</span>';
export const A3 = '<span class="action-glyph">3</span>';
export const AR = '<span class="action-glyph">R</span>';
export const AL = '<span class="action-glyph">F</span>';

/** Vínculos para as condições oficiais, com o nome em português. */
const cond = (id, rotulo) => `@UUID[Compendium.pf2e.conditionitems.Item.${id}]{${rotulo}}`;
export const C = {
  caido: cond("j91X7x0XSomq8d60", "caído"),
  caida: cond("j91X7x0XSomq8d60", "caída"),
  amedrontado: (n) => cond("TBSHQspnbcqxsmjL", `amedrontado ${n}`),
  amedrontada: (n) => cond("TBSHQspnbcqxsmjL", `amedrontada ${n}`),
  cego: cond("XgEqL1kFApUbl5Z2", "cego"),
  cega: cond("XgEqL1kFApUbl5Z2", "cega"),
  ofuscado: cond("TkIyaNPgTZFBCCuh", "ofuscado"),
  ofuscada: cond("TkIyaNPgTZFBCCuh", "ofuscada"),
  enjoada: (n) => cond("fesd1n5eVhpCSS18", `enjoada ${n}`),
  agarrado: cond("kWc1fhmv9LBiTuei", "agarrado"),
  agarrada: cond("kWc1fhmv9LBiTuei", "agarrada"),
  contido: cond("VcDeM8A5oI6VqhbM", "contido"),
  contida: cond("VcDeM8A5oI6VqhbM", "contida"),
  imobilizado: cond("eIcWbB5o3pP6OIMe", "imobilizado"),
  imobilizada: cond("eIcWbB5o3pP6OIMe", "imobilizada"),
  desprevenida: cond("AJh5ex99aV6VTggg", "desprevenida"),
  desajeitado: (n) => cond("i3OJZU2nk64Df3xm", `desajeitado ${n}`),
  atordoado: (n) => cond("dfCMdR4wnpbYNTix", `atordoado ${n}`),
  atordoada: (n) => cond("dfCMdR4wnpbYNTix", `atordoada ${n}`),
  fatigado: cond("HL2l2VRSaQHu9lUw", "fatigado"),
  enfraquecido: (n) => cond("MIRkyAjyBeXivMa7", `enfraquecido ${n}`),
  confuso: cond("yblD8fOR1J8rDwEQ", "confuso"),
  acelerado: cond("nlCjDvLMf2EkV2dl", "acelerado"),
  drenado: (n) => cond("4D2KBtexWXa6oUMR", `drenado ${n}`),
  ensurdecido: cond("9PR9y0bi4JPKnHPR", "ensurdecido"),
  paralisado: cond("6uEgoh53GbXuHpTF", "paralisado"),
  inconsciente: cond("fBnFDH2MTzgFijKf", "inconsciente"),
  inconscientes: cond("fBnFDH2MTzgFijKf", "inconscientes"),
  desprevenido: cond("AJh5ex99aV6VTggg", "desprevenido"),
  ferido: cond("Yl48xTdMh3aeQYL2", "ferido"),
  morrendo: cond("yZRUzMqrMmfLu0V1", "morrendo"),
  oculto: cond("DmAIPqOBomZ7H95W", "oculto"),
};

export const ID_CONDICAO = {
  enfraquecido: "Compendium.pf2e.conditionitems.Item.MIRkyAjyBeXivMa7",
  acelerado: "Compendium.pf2e.conditionitems.Item.nlCjDvLMf2EkV2dl",
};

/** Escala usada pelos talentos que ganham dados nos níveis 10 e 18, como o Vicious Swing oficial. */
export const DADOS_10_18 = "ternary(gte(@actor.level,18),3,ternary(gte(@actor.level,10),2,1))";

/** Saber que sobe sozinho: treinado, especialista no 3, mestre no 7, lendário no 15 (o mesmo molde do talento oficial Catfolk Lore). */
export function saberQueSobe(slug, rotulo) {
  return {
    key: "ActiveEffectLike",
    mode: "override",
    path: `system.skills.${slug}`,
    value: {
      attribute: "int",
      label: rotulo,
      rank: "match(when(gte(@actor.level, 15), 4), when(gte(@actor.level, 7), 3),when(gte(@actor.level, 3), 2),1)",
    },
  };
}

function tipoDeAcao(acoes) {
  if (acoes === "reacao") return "reaction";
  if (acoes === "livre") return "free";
  if (typeof acoes === "number") return "action";
  return "passive";
}

/**
 * Talento, característica ou técnica (item do tipo "feat").
 * acoes: 1, 2, 3, "reacao", "livre" ou nada (passivo).
 * categoria: ancestry, ancestryfeature, class, classfeature, skill, general ou bonus.
 * soNoPrimeiroNivel: o talento só pode ser escolhido no 1º nível (corpo de nascença, como braços extras).
 */
export function talento(d) {
  const system = {
    slug: d.slug ?? d.chave,
    category: d.categoria ?? "ancestry",
    level: { value: d.nivel ?? 1 },
    traits: { value: d.tracos ?? [], rarity: d.raridade ?? "common", otherTags: d.etiquetas ?? [] },
    actionType: { value: tipoDeAcao(d.acoes) },
    actions: { value: typeof d.acoes === "number" ? d.acoes : null },
    prerequisites: { value: (d.prerequisitos ?? []).map((value) => ({ value })) },
    description: { value: d.descricao, gm: "" },
    rules: d.regras ?? [],
    publication: PUBLICACAO,
    onlyLevel1: d.soNoPrimeiroNivel ?? false,
    maxTakable: 1,
    subfeatures: { proficiencies: {}, senses: {}, suppressedFeatures: [] },
    location: null,
  };
  if (d.frequencia) system.frequency = d.frequencia;
  if (d.efeitoProprio) system.selfEffect = d.efeitoProprio;
  const fonte = { name: d.nome, type: "feat", img: d.img ?? ICONE_PADRAO, system };
  if (d.flags) fonte.flags = d.flags;
  return { chave: d.chave, pasta: d.pasta, fonte };
}

/**
 * Consumível (item do tipo "consumable"), de uma carga, que some do inventário quando é usado.
 * preco: em peças de ouro, que a ficha mostra em Belly. categoria: as do PF2e ("other", "elixir", "potion"...).
 */
export function consumivel(d) {
  const system = {
    slug: d.slug ?? d.chave,
    baseItem: null,
    bulk: { value: d.volume ?? 0.1 },
    category: d.categoria ?? "other",
    containerId: null,
    damage: null,
    description: { value: d.descricao, gm: "" },
    hardness: 0,
    hp: { max: 0, value: 0 },
    level: { value: d.nivel ?? 1 },
    material: { grade: null, type: null },
    price: { value: { gp: d.preco ?? 0 } },
    publication: PUBLICACAO,
    quantity: 1,
    rules: d.regras ?? [],
    size: "med",
    traits: { value: d.tracos ?? [], rarity: d.raridade ?? "common", otherTags: [] },
    usage: { value: "held-in-one-hand" },
    uses: { autoDestroy: true, max: 1, value: 1 },
  };
  const fonte = { name: d.nome, type: "consumable", img: d.img ?? ICONE_PADRAO, system };
  if (d.flags) fonte.flags = d.flags;
  return { chave: d.chave, pasta: d.pasta, fonte };
}

/** Efeito aplicado a um personagem. Sem duração informada, dura até ser removido. */
export function efeito(d) {
  return {
    chave: d.chave,
    pasta: d.pasta,
    fonte: {
      name: d.nome,
      type: "effect",
      img: d.img ?? ICONE_PADRAO,
      system: {
        slug: d.slug ?? d.chave,
        description: { value: d.descricao, gm: "" },
        duration: d.duracao ?? { value: -1, unit: "unlimited", expiry: null, sustained: false },
        level: { value: d.nivel ?? 1 },
        rules: d.regras ?? [],
        start: { value: 0, initiative: null },
        tokenIcon: { show: true },
        traits: { value: d.tracos ?? [], otherTags: [] },
        unidentified: false,
        badge: null,
        context: null,
        fromSpell: false,
        publication: PUBLICACAO,
      },
    },
  };
}

/** Durações mais usadas nos efeitos. */
export const DURACAO = {
  fimDoTurno: { value: 0, unit: "rounds", expiry: "turn-end", sustained: false },
  fimDoProximoTurno: { value: 1, unit: "rounds", expiry: "turn-end", sustained: false },
  umMinuto: { value: 1, unit: "minutes", expiry: "turn-start", sustained: false },
  dezMinutos: { value: 10, unit: "minutes", expiry: "turn-start", sustained: false },
  postura: { value: -1, unit: "encounter", expiry: null, sustained: false },
};

/** Ação avulsa (item do tipo "action"), que aparece na aba de ações da ficha. */
export function acao(d) {
  const system = {
    slug: d.slug ?? d.chave,
    actionType: { value: tipoDeAcao(d.acoes) },
    actions: { value: typeof d.acoes === "number" ? d.acoes : null },
    category: d.categoria ?? "offensive",
    traits: { value: d.tracos ?? [], otherTags: [] },
    description: { value: d.descricao, gm: "" },
    rules: d.regras ?? [],
    publication: PUBLICACAO,
  };
  if (d.frequencia) system.frequency = d.frequencia;
  if (d.efeitoProprio) system.selfEffect = d.efeitoProprio;
  return { chave: d.chave, pasta: d.pasta, fonte: { name: d.nome, type: "action", img: d.img ?? ICONE_PADRAO, system } };
}

/** Herança de uma ancestralidade. */
export function heranca(d) {
  return {
    chave: d.chave,
    fonte: {
      name: d.nome,
      type: "heritage",
      img: d.img ?? ICONE_PADRAO,
      system: {
        slug: d.slug ?? d.chave,
        ancestry: d.ancestralidade,
        traits: { value: [], rarity: d.raridade ?? "common", otherTags: [] },
        description: { value: d.descricao, gm: "" },
        rules: d.regras ?? [],
        publication: PUBLICACAO,
      },
    },
  };
}

/** Ancestralidade. melhorias e falhas são listas de listas de atributos; "livre" vale os seis. */
export function ancestralidade(d) {
  const grupo = (lista) => ({ value: lista === "livre" ? [...TODOS_ATRIBUTOS] : lista, selected: null });
  const melhorias = d.melhorias.map(grupo);
  while (melhorias.length < 3) melhorias.push({ value: [], selected: null });
  return {
    chave: d.chave,
    fonte: {
      name: d.nome,
      type: "ancestry",
      img: d.img,
      system: {
        slug: d.slug ?? d.chave,
        hp: d.pv,
        size: d.tamanho ?? "med",
        speed: d.velocidade ?? 25,
        reach: 5,
        hands: 2,
        vision: d.visao ?? "normal",
        boosts: Object.fromEntries(melhorias.map((m, i) => [String(i), m])),
        flaws: { 0: grupo(d.falhas ?? []) },
        languages: { value: ["common"], custom: "" },
        additionalLanguages: { count: d.idiomasAdicionais ?? 0, value: [], custom: "" },
        items: d.itens ?? {},
        traits: { value: d.tracos, rarity: d.raridade ?? "common", otherTags: [] },
        description: { value: d.descricao, gm: "" },
        rules: d.regras ?? [],
        publication: PUBLICACAO,
        alternateAncestryBoosts: null,
        voluntary: { legacy: false, boost: null, flaws: [] },
      },
    },
  };
}

/** Função na tripulação: uma biografia (background) do PF2e. */
export function funcao(d) {
  return {
    chave: d.chave,
    fonte: {
      name: d.nome,
      type: "background",
      img: d.img ?? "systems/pf2e/icons/default-icons/background.svg",
      system: {
        slug: d.slug ?? d.chave,
        boosts: { 0: { value: d.melhorias }, 1: { value: [...TODOS_ATRIBUTOS] } },
        trainedSkills: { value: [d.pericia], lore: [] },
        items: {
          talento: {
            uuid: oficial("feats-srd", d.talento),
            name: d.talento,
            level: 1,
            img: ICONE_PADRAO,
          },
        },
        traits: { value: [], rarity: "common", otherTags: [] },
        description: { value: d.descricao, gm: "" },
        rules: d.regras ?? [],
        publication: PUBLICACAO,
      },
    },
  };
}

/**
 * Cópia de um item oficial com nome e texto em português.
 * alteracoes usa caminhos com ponto ("system.description.value"); listas são trocadas inteiras.
 */
export function clonar(d) {
  return { chave: d.chave, clonar: { pacote: d.pacote, nome: d.oficial }, alteracoes: d.alteracoes ?? {} };
}

/** Monta um parágrafo por linha de texto. Linhas vazias são ignoradas; listas, tabelas e títulos não ganham parágrafo em volta. */
export const paragrafos = (...linhas) =>
  linhas
    .filter(Boolean)
    .map((l) => (/^<(ul|ol|table|h\d|hr)/.test(l) ? l : `<p>${l}</p>`))
    .join("");
