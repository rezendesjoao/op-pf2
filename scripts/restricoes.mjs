/**
 * Restrições do cenário: o que o jogador deixa de ver na criação e na evolução do personagem.
 *
 * 1. Seletor de ancestralidade, herança, biografia e classe: usa a marca "skipABC" que o próprio PF2e
 *    lê nos compêndios, então só os compêndios do módulo aparecem.
 * 2. Navegador de talentos: tira os talentos oficiais que não existem no cenário, e o Dom das frutas.
 * 3. Seções Poder e Haki por personagem: o filtro do espaço de Poder acompanha o caminho escolhido,
 *    e quem segue o Caminho do Haki desperta no 5º nível.
 */

import { MODULO } from "./constantes.mjs";
import { COMPENDIOS_OFICIAIS_OCULTOS, ID_SECAO_HAKI, ID_SECAO_PODER } from "./configuracao.mjs";
import { PERICIAS_FORA_DO_CENARIO } from "./ficha.mjs";
import { domDaFruta, escondidoDoNavegador } from "./frutas.mjs";

/** Classes do cenário, pelo traço oficial de cada uma. */
const CLASSES_PERMITIDAS = new Set([
  "alchemist",
  "barbarian",
  "commander",
  "fighter",
  "guardian",
  "gunslinger",
  "inventor",
  "investigator",
  "kineticist",
  "monk",
  "ranger",
  "rogue",
  "swashbuckler",
]);

/**
 * Arquétipos oficiais do cenário: os do caminho de Técnica e Ciência, os das Funções, os dos estilos
 * e a segunda arte (multiclasse) das classes do cenário. Para liberar outro, basta pôr a dedicação aqui.
 */
const DEDICACOES_PERMITIDAS = [
  "Marshal Dedication",
  "Medic Dedication",
  "Wrestler Dedication",
  "Martial Artist Dedication",
  "Sterling Dynamo Dedication",
  "Unexpected Sharpshooter Dedication",
  "Pirate Dedication",
  "Spirit Warrior Dedication",
  "Bounty Hunter Dedication",
  "Scout Dedication",
  "Trick Driver Dedication",
  "Artillerist Dedication",
  "Wandering Chef Dedication",
  "Vehicle Mechanic Dedication",
  "Celebrity Dedication",
  "Archaeologist Dedication",
  "Alchemist Dedication",
  "Barbarian Dedication",
  "Commander Dedication",
  "Fighter Dedication",
  "Guardian Dedication",
  "Gunslinger Dedication",
  "Inventor Dedication",
  "Investigator Dedication",
  "Kineticist Dedication",
  "Monk Dedication",
  "Ranger Dedication",
  "Rogue Dedication",
  "Swashbuckler Dedication",
];

/** Como as perícias fora do cenário aparecem nos pré-requisitos, em inglês e na tradução da comunidade. */
const PERICIAS_DE_MAGIA = /\b(arcana|occultism|religion|arcanismo|ocultismo|religião)(?![\wÀ-ÿ])/i;

const CATEGORIAS_FORA_DO_CENARIO = [
  "category:ancestry",
  "category:ancestryfeature",
  "category:pfsboon",
  "category:deityboon",
  "category:curse",
  "category:calling",
];

/* -------------------------------------------- */
/*  1. Seletor de ancestralidade, classe etc.   */
/* -------------------------------------------- */

export function ocultarOficiaisDoSeletor() {
  for (const id of COMPENDIOS_OFICIAIS_OCULTOS) {
    const pack = game.packs.get(id);
    if (!pack) continue;
    pack.metadata.flags ??= {};
    pack.metadata.flags.pf2e = { ...(pack.metadata.flags.pf2e ?? {}), skipABC: true };
  }
}

/* -------------------------------------------- */
/*  2. Navegador de talentos                    */
/* -------------------------------------------- */

let cacheDeArquetipos = null;

/**
 * UUIDs dos talentos de arquétipo liberados: as dedicações da lista e tudo o que depende delas.
 * A dependência é lida dos pré-requisitos: um talento entra se cita uma dedicação ou um talento já liberado.
 */
async function talentosDeArquetipoPermitidos() {
  if (cacheDeArquetipos) return cacheDeArquetipos;
  const pack = game.packs.get("pf2e.feats-srd");
  const permitidos = new Set();
  if (!pack) return permitidos;

  const indice = await pack.getIndex({ fields: ["system.prerequisites.value", "system.traits.value"] });
  const candidatos = indice
    .filter((entrada) => entrada.type === "feat" && entrada.system?.traits?.value?.includes("archetype"))
    .map((entrada) => ({
      uuid: entrada.uuid,
      // Com o Babele ligado, o nome e os pré-requisitos vêm traduzidos; o original fica em originalName.
      nome: (entrada.originalName ?? entrada.flags?.babele?.originalName ?? entrada.name).toLowerCase(),
      traduzido: entrada.name.toLowerCase(),
      requisitos: (entrada.system.prerequisites?.value ?? []).map((r) => String(r?.value ?? "").toLowerCase()),
    }));

  // A lista do módulo está em inglês. Os pré-requisitos podem citar o nome em inglês ou o traduzido.
  const nomesLiberados = new Set(DEDICACOES_PERMITIDAS.map((nome) => nome.toLowerCase()));
  const novos = [];
  const liberar = (candidato) => {
    permitidos.add(candidato.uuid);
    for (const nome of new Set([candidato.nome, candidato.traduzido])) {
      nomesLiberados.add(nome);
      novos.push(nome);
    }
  };
  for (const candidato of candidatos) if (nomesLiberados.has(candidato.nome)) liberar(candidato);

  while (novos.length > 0) {
    const nome = novos.pop();
    if (nome.length < 8) continue; // nomes curtos demais dariam falsos positivos
    for (const candidato of candidatos) {
      if (permitidos.has(candidato.uuid)) continue;
      if (!candidato.requisitos.some((requisito) => requisito.includes(nome))) continue;
      liberar(candidato);
    }
  }

  cacheDeArquetipos = permitidos;
  return permitidos;
}

let cacheDePericias = null;

/** UUIDs dos talentos oficiais que pedem Arcana, Occultism ou Religion: o cenário não tem essas perícias. */
async function talentosDePericiaDeMagia() {
  if (cacheDePericias) return cacheDePericias;
  const fora = new Set();
  if (PERICIAS_FORA_DO_CENARIO.some((pericia) => pericia in CONFIG.PF2E.skills)) return fora; // ficha oficial
  const pack = game.packs.get("pf2e.feats-srd");
  if (!pack) return fora;
  const indice = await pack.getIndex({ fields: ["system.prerequisites.value"] });
  for (const entrada of indice) {
    const requisitos = (entrada.system?.prerequisites?.value ?? []).map((r) => String(r?.value ?? ""));
    if (requisitos.some((requisito) => PERICIAS_DE_MAGIA.test(requisito))) fora.add(entrada.uuid);
  }
  cacheDePericias = fora;
  return fora;
}

function talentoPermitido(entrada, arquetipos, tracosDeClasse, semPericia) {
  if (!entrada.uuid.startsWith("Compendium.pf2e.")) return true; // do módulo, do mundo ou de outro módulo
  const opcoes = entrada.options;
  if (CATEGORIAS_FORA_DO_CENARIO.some((categoria) => opcoes.has(categoria))) return false;
  if (opcoes.has("trait:mythic")) return false;
  if (semPericia.has(entrada.uuid)) return false;
  if (opcoes.has("trait:archetype")) return arquetipos.has(entrada.uuid);
  if (opcoes.has("category:class") || opcoes.has("category:classfeature")) {
    const classes = tracosDeClasse.filter((traco) => opcoes.has(`trait:${traco}`));
    if (classes.length > 0) return classes.some((classe) => CLASSES_PERMITIDAS.has(classe));
    if (!opcoes.has("category:classfeature")) return true;
    // Característica sem traço de classe (os portais do Kineticist, os ícones do Exemplar): vale a etiqueta,
    // que começa com o nome da classe.
    return [...CLASSES_PERMITIDAS].some((classe) => [...opcoes].some((opcao) => opcao.startsWith(`tag:${classe}-`)));
  }
  return true;
}

/**
 * Filtra o navegador de talentos. O Dom das frutas sai sempre (ele vem ao comer a fruta, não se escolhe);
 * o resto do filtro só vale com a configuração "Restringir as opções ao cenário".
 */
export function filtrarNavegadorDeTalentos(restringir) {
  const aba = game.pf2e?.compendiumBrowser?.tabs?.feat;
  if (!aba || typeof aba.loadData !== "function" || aba.opPf2Filtrado) return;
  const original = aba.loadData.bind(aba);
  aba.loadData = async function () {
    await original();
    try {
      this.indexData = this.indexData.filter((entrada) => !escondidoDoNavegador(entrada));
      if (!restringir) return;
      const arquetipos = await talentosDeArquetipoPermitidos();
      const tracosDeClasse = Object.keys(CONFIG.PF2E.classTraits);
      const semPericia = await talentosDePericiaDeMagia();
      this.indexData = this.indexData.filter((entrada) => talentoPermitido(entrada, arquetipos, tracosDeClasse, semPericia));
    } catch (erro) {
      console.error(`${MODULO} | não foi possível filtrar o navegador de talentos`, erro);
    }
  };
  aba.opPf2Filtrado = true;
}

/* -------------------------------------------- */
/*  3. Seções Poder e Haki por personagem       */
/* -------------------------------------------- */

/**
 * Ajusta as seções do cenário ao caminho de Poder do personagem. Quem comeu uma fruta segue a trilha dela,
 * mesmo que antes seguisse outro caminho (a troca de caminho do Sabo), e perde o espaço 1: o Dom fica fora
 * das seções, no painel da fruta.
 */
function secoesParaPersonagem(ator, secoes) {
  const dom = domDaFruta(ator);
  const entrada = ator.itemTypes.feat.find((talento) => talento.system.traits.value.includes("poder"));
  if (!dom && !entrada) return secoes;

  const fruta = dom?.flags[MODULO].akumaNoMi.traco ?? null;
  const slug = dom ? "" : entrada.slug ?? "";

  return secoes.map((secao) => {
    if (secao.id === ID_SECAO_PODER) {
      const copia = foundry.utils.deepClone(secao);
      if (fruta) {
        copia.filter = { traits: [fruta] };
        copia.slots = copia.slots.filter((espaco) => (typeof espaco === "number" ? espaco : espaco.level) !== 1);
      } else if (slug === "caminho-do-haki") copia.filter = { traits: ["haki", "garra"], conjunction: "or" };
      else if (slug === "tecnica-e-ciencia") copia.filter = { traits: ["archetype"] };
      return copia;
    }
    if (secao.id === ID_SECAO_HAKI && slug === "caminho-do-haki") {
      // O especialista desperta no 5º nível e recebe os outros talentos pelo espaço de Poder.
      const copia = foundry.utils.deepClone(secao);
      copia.filter = { traits: ["haki"] };
      copia.slots = [{ id: `${ID_SECAO_HAKI}-5`, level: 5, label: "5", placeholder: "Despertar precoce: Matoi ou Kehai" }];
      return copia;
    }
    return secao;
  });
}

/**
 * O PF2e monta os grupos de talentos lendo uma lista única de seções. Aqui a lista é trocada, só durante
 * a montagem dos grupos de cada personagem, por uma versão ajustada a ele. Se o PF2e mudar essa parte,
 * o ajuste simplesmente deixa de acontecer e a ficha usa as seções gerais.
 */
export function instalarSecoesPorPersonagem() {
  const Personagem = CONFIG.PF2E?.Actor?.documentClasses?.character;
  const original = Personagem?.prototype?.prepareFeats;
  if (typeof original !== "function") {
    console.warn(`${MODULO} | prepareFeats não encontrado; as seções Poder e Haki ficam iguais para todos.`);
    return;
  }
  Personagem.prototype.prepareFeats = function () {
    const campanha = game.pf2e?.settings?.campaign?.feats;
    if (!campanha || !Array.isArray(campanha.sections) || campanha.sections.length === 0) return original.call(this);
    const gerais = campanha.sections;
    try {
      campanha.sections = secoesParaPersonagem(this, gerais);
    } catch (erro) {
      console.error(`${MODULO} | não foi possível ajustar as seções de ${this.name}`, erro);
      campanha.sections = gerais;
    }
    try {
      return original.call(this);
    } finally {
      campanha.sections = gerais;
    }
  };
}
