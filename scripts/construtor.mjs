/**
 * Construtor dos compêndios.
 *
 * Lê os arquivos de dados do módulo (dados/*.mjs) e os documentos de regras (regras/*.md),
 * e grava tudo nos compêndios do módulo. O que é oficial do PF2e não é reescrito: é copiado
 * do compêndio do sistema na hora, com nome e apresentação em português.
 *
 * Rodar de novo apaga e recria o conteúdo dos compêndios do módulo. Os ids são derivados
 * das chaves, então os vínculos entre itens e as fichas já montadas continuam valendo.
 */

import { MODULO, PACOTES, idDe } from "./constantes.mjs";

const ARQUIVOS_DE_DADOS = [
  "ancestralidades",
  "povo-do-mar",
  "gigante",
  "povo-do-ceu",
  "classes-e-funcoes",
  "haki",
  "frutas/comum",
  "frutas/mera-mera",
  "frutas/gura-gura",
  "frutas/uo-uo-seiryu",
  "frutas/ope-ope",
  "frutas/pika-pika",
  "frutas/ryu-ryu-alossauro",
];

/** Páginas do diário de regras, na ordem em que aparecem. Cada uma vem de regras/<arquivo>.md. */
const PAGINAS_DE_REGRAS = [
  { arquivo: "como-usar", nome: "Como usar o módulo" },
  { arquivo: "leia-me", nome: "Pilares, símbolos e glossário" },
  { arquivo: "visao-geral", nome: "Sistema: como tudo se encaixa" },
  { arquivo: "classes", nome: "Classes, Funções e Técnica e Ciência" },
  { arquivo: "akuma-no-mi", nome: "Akuma no Mi" },
  { arquivo: "haki", nome: "Haki" },
  { arquivo: "humano", nome: "Ancestralidade: Humano" },
  { arquivo: "mink", nome: "Ancestralidade: Mink" },
  { arquivo: "povo-do-mar", nome: "Ancestralidade: Povo do Mar" },
  { arquivo: "gigante", nome: "Ancestralidade: Gigante" },
  { arquivo: "povo-do-ceu", nome: "Ancestralidade: Povo do Céu" },
  { arquivo: "mera-mera-no-mi", nome: "Fruta: Mera Mera no Mi" },
  { arquivo: "gura-gura-no-mi", nome: "Fruta: Gura Gura no Mi" },
  { arquivo: "uo-uo-no-mi-seiryu", nome: "Fruta: Uo Uo no Mi, Modelo Seiryu" },
  { arquivo: "ope-ope-no-mi", nome: "Fruta: Ope Ope no Mi" },
  { arquivo: "pika-pika-no-mi", nome: "Fruta: Pika Pika no Mi" },
  { arquivo: "ryu-ryu-no-mi-alossauro", nome: "Fruta: Ryu Ryu no Mi, Modelo Alossauro" },
];

const ID_DO_DIARIO = idDe("regras:diario");
const uuidDaPagina = (arquivo) =>
  `Compendium.${MODULO}.${PACOTES.regras}.JournalEntry.${ID_DO_DIARIO}.JournalEntryPage.${idDe(`regras:${arquivo}`)}`;

const MACROS = [
  {
    chave: "aplicar-configuracao",
    nome: "OP: aplicar a configuração do cenário",
    img: "icons/tools/nautical/steering-wheel.webp",
    comando: `game.modules.get("${MODULO}").api.aplicarConfiguracao();`,
  },
  {
    chave: "desfazer-configuracao",
    nome: "OP: desfazer a configuração do cenário",
    img: "icons/tools/nautical/anchor.webp",
    comando: `game.modules.get("${MODULO}").api.desfazerConfiguracao();`,
  },
  {
    chave: "refazer-compendios",
    nome: "OP: refazer os compêndios",
    img: "icons/sundries/books/book-red-exclamation.webp",
    comando: `game.modules.get("${MODULO}").api.construirCompendios();`,
  },
  {
    chave: "atualizar-fichas",
    nome: "OP: atualizar os textos das fichas",
    img: "icons/sundries/documents/document-sealed-red-tan.webp",
    comando: `game.modules.get("${MODULO}").api.atualizarTextosDasFichas();`,
  },
];

function pacote(nome) {
  const pack = game.packs.get(`${MODULO}.${nome}`);
  if (!pack) throw new Error(`Compêndio ${MODULO}.${nome} não encontrado. Confira o module.json.`);
  return pack;
}

/** Junta os itens de todos os arquivos de dados, agrupados por compêndio. */
async function carregarDados() {
  const carimbo = Date.now();
  const porPacote = {};
  const ordemDasPastas = {};
  for (const arquivo of ARQUIVOS_DE_DADOS) {
    const dados = await import(`../dados/${arquivo}.mjs?v=${carimbo}`);
    for (const [nome, itens] of Object.entries(dados.pacotes)) (porPacote[nome] ??= []).push(...itens);
    for (const [nome, pastas] of Object.entries(dados.ordemDasPastas ?? {})) (ordemDasPastas[nome] ??= []).push(...pastas);
  }
  return { porPacote, ordemDasPastas };
}

/** Mapa "pacote|Nome" → UUID de todos os itens dos compêndios do sistema. Nome repetido vira null. */
async function indexarOficiais() {
  const mapa = new Map();
  for (const pack of game.packs.filter((p) => p.metadata.packageName === "pf2e" && p.documentName === "Item")) {
    await pack.getIndex();
    for (const entrada of pack.index) {
      // Com o Babele ligado o índice vem traduzido; os dados do módulo citam o nome original, em inglês.
      const nome = entrada.originalName ?? entrada.flags?.babele?.originalName ?? entrada.name;
      const chave = `${pack.metadata.name}|${nome}`;
      mapa.set(chave, mapa.has(chave) ? null : entrada.uuid);
    }
  }
  return mapa;
}

function uuidOficial(oficiais, nomeDoPacote, nome) {
  const achado = oficiais.get(`${nomeDoPacote}|${nome}`);
  if (achado === undefined) throw new Error(`Item oficial não encontrado: "${nome}" em pf2e.${nomeDoPacote}.`);
  if (achado === null) throw new Error(`Há mais de um item oficial chamado "${nome}" em pf2e.${nomeDoPacote}.`);
  return achado;
}

/** Troca os marcadores @oficial[pacote|Nome] pelos UUIDs reais. */
function resolverMarcadores(fonte, oficiais) {
  const texto = JSON.stringify(fonte).replace(/@oficial\[([^|\]]+)\|([^\]]+)\]/g, (_, nomeDoPacote, nome) =>
    uuidOficial(oficiais, nomeDoPacote, nome),
  );
  return JSON.parse(texto);
}

/** Monta a fonte de um item copiado de um compêndio oficial. */
async function fonteDeCopia(item, oficiais) {
  const origem = uuidOficial(oficiais, item.clonar.pacote, item.clonar.nome);
  const documento = await fromUuid(origem);
  const fonte = documento.toObject();
  fonte.folder = null;
  fonte.sort = 0;
  fonte.ownership = { default: 0 };
  foundry.utils.mergeObject(fonte, foundry.utils.expandObject(item.alteracoes));
  fonte._stats = { ...(fonte._stats ?? {}), compendiumSource: origem };
  return fonte;
}

async function esvaziar(pack) {
  await pack.configure({ locked: false });
  await pack.getIndex();
  const ids = pack.index.map((entrada) => entrada._id);
  if (ids.length > 0) await pack.documentClass.deleteDocuments(ids, { pack: pack.collection });
  const pastas = pack.folders.map((pasta) => pasta.id);
  if (pastas.length > 0) await Folder.implementation.deleteDocuments(pastas, { pack: pack.collection });
}

/**
 * Cria as pastas que os itens pedem (campo "pasta"). Vêm primeiro as da lista "ordemDasPastas" que um arquivo
 * de dados exporta; as outras seguem na ordem em que aparecem nos dados.
 */
async function criarPastas(pack, nome, itens, primeiras = []) {
  const nomes = [...new Set([...primeiras, ...itens.map((item) => item.pasta)].filter(Boolean))].filter((pasta) =>
    itens.some((item) => item.pasta === pasta),
  );
  const ids = {};
  const fontes = nomes.map((pasta, posicao) => {
    ids[pasta] = idDe(`${nome}:pasta:${pasta}`);
    return { _id: ids[pasta], name: pasta, type: "Item", sorting: "m", sort: (posicao + 1) * 100000 };
  });
  if (fontes.length > 0) await Folder.implementation.createDocuments(fontes, { pack: pack.collection, keepId: true });
  return ids;
}

async function construirItens(nome, itens, oficiais, relatorio, ordemDasPastas = []) {
  const pack = pacote(nome);
  // Os dados já estão no formato atual do PF2e. Sem este carimbo, o sistema trataria cada item novo como
  // antigo e rodaria todas as migrações nele; uma delas apaga a regra que dá pontos à Reserva de Haki.
  const esquema = game.settings.get("pf2e", "worldSchemaVersion");
  const fontes = [];
  const vistos = new Set();
  for (const item of itens) {
    if (vistos.has(item.chave)) throw new Error(`Chave repetida em ${nome}: ${item.chave}`);
    vistos.add(item.chave);
    const bruta = item.clonar ? await fonteDeCopia(item, oficiais) : foundry.utils.deepClone(item.fonte);
    const fonte = resolverMarcadores(bruta, oficiais);
    fonte._id = idDe(`${nome}:${item.chave}`);
    if (!item.clonar) fonte.system._migration = { version: esquema, previous: null };
    fontes.push(fonte);
  }
  await esvaziar(pack);
  const pastas = await criarPastas(pack, nome, itens, ordemDasPastas);
  itens.forEach((item, posicao) => {
    if (item.pasta) fontes[posicao].folder = pastas[item.pasta];
  });
  const criados = await pack.documentClass.createDocuments(fontes, { pack: pack.collection, keepId: true });
  await pack.configure({ locked: true });
  relatorio[nome] = criados.length;
}

/** Vínculos entre os documentos em Markdown viram vínculos entre páginas do diário. */
function religarVinculos(markdown) {
  return markdown.replace(/\[([^\]]+)\]\((?!https?:)[^)\s]*?([\w-]+)\.md(?:#[^)]*)?\)/g, (inteiro, texto, base) => {
    const arquivo = base.toLowerCase() === "readme" ? "leia-me" : base;
    const alvo = PAGINAS_DE_REGRAS.find((pagina) => pagina.arquivo === arquivo);
    return alvo ? `@UUID[${uuidDaPagina(alvo.arquivo)}]{${texto}}` : texto;
  });
}

async function construirRegras(relatorio) {
  const pack = pacote(PACOTES.regras);
  const conversor = new showdown.Converter({ ...CONST.SHOWDOWN_OPTIONS, tables: true });
  const paginas = [];
  for (const [posicao, pagina] of PAGINAS_DE_REGRAS.entries()) {
    const resposta = await fetch(`modules/${MODULO}/regras/${pagina.arquivo}.md`, { cache: "no-store" });
    if (!resposta.ok) {
      console.warn(`${MODULO} | regras/${pagina.arquivo}.md não encontrado; a página ficou de fora.`);
      continue;
    }
    const markdown = (await resposta.text()).replace(/^﻿/, "").replace(/^# .*\r?\n/, "");
    paginas.push({
      _id: idDe(`regras:${pagina.arquivo}`),
      name: pagina.nome,
      type: "text",
      sort: (posicao + 1) * 100000,
      title: { show: true, level: 1 },
      text: { format: CONST.JOURNAL_ENTRY_PAGE_FORMATS.HTML, content: conversor.makeHtml(religarVinculos(markdown)) },
    });
  }
  await esvaziar(pack);
  await pack.documentClass.createDocuments(
    [{ _id: ID_DO_DIARIO, name: "One Piece PF2e: regras do cenário", pages: paginas }],
    { pack: pack.collection, keepId: true },
  );
  await pack.configure({ locked: true });
  relatorio[PACOTES.regras] = paginas.length;
}

async function construirMacros(relatorio) {
  const pack = pacote(PACOTES.macros);
  await esvaziar(pack);
  const fontes = MACROS.map((macro) => ({
    _id: idDe(`macros:${macro.chave}`),
    name: macro.nome,
    type: "script",
    img: macro.img,
    command: macro.comando,
  }));
  await pack.documentClass.createDocuments(fontes, { pack: pack.collection, keepId: true });
  await pack.configure({ locked: true });
  relatorio[PACOTES.macros] = fontes.length;
}

/**
 * Apaga e recria o conteúdo de todos os compêndios do módulo.
 * @returns {Promise<Record<string, number>>} quantos documentos cada compêndio recebeu
 */
export async function construirCompendios() {
  if (!game.user.isGM) throw new Error("Só o Mestre pode refazer os compêndios.");
  ui.notifications.info("One Piece PF2e: refazendo os compêndios…");
  const relatorio = {};
  const { porPacote, ordemDasPastas } = await carregarDados();
  const oficiais = await indexarOficiais();
  for (const [nome, itens] of Object.entries(porPacote)) {
    await construirItens(nome, itens, oficiais, relatorio, ordemDasPastas[nome]);
  }
  await construirRegras(relatorio);
  await construirMacros(relatorio);
  const resumo = Object.entries(relatorio)
    .map(([nome, quantidade]) => `${nome}: ${quantidade}`)
    .join(", ");
  ui.notifications.info(`One Piece PF2e: compêndios refeitos (${resumo}).`);
  console.log(`${MODULO} | compêndios refeitos`, relatorio);
  return relatorio;
}

/**
 * Confere os compêndios do módulo.
 * @returns {Promise<{ausentes: string[], vazios: string[]}>} os que o mundo não carregou e os que estão sem conteúdo
 */
export async function conferirCompendios() {
  const ausentes = [];
  const vazios = [];
  for (const nome of Object.values(PACOTES)) {
    const pack = game.packs.get(`${MODULO}.${nome}`);
    if (!pack) {
      ausentes.push(nome);
      continue;
    }
    await pack.getIndex();
    if (pack.index.size === 0) vazios.push(nome);
  }
  return { ausentes, vazios };
}
