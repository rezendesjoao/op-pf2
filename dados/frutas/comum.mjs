/** O que toda Akuma no Mi tem em comum: a Maldição do Mar, a ação Concentrar e os moldes das técnicas. */

import { A1, C, ID_CONDICAO, PACOTES, acao, consumivel, paragrafos, talento, uuid } from "../fabrica.mjs";
import { MODULO } from "../../scripts/constantes.mjs";

export const AKU = PACOTES.akuma;
export const EFE = PACOTES.efeitos;

/** Opção ligada na ficha quando o usuário está no mar ou em contato com kairoseki. */
export const SEM_FORCAS = "akuma:sem-forcas";
export const COM_FORCAS = { not: SEM_FORCAS };

/** Predicado "nível N ou maior". */
export const nivelMinimo = (n) => ({ gte: ["self:level", n] });

/** Exceções que deixam um golpe ferir apesar de uma imunidade de corpo de Akuma no Mi. */
export const EXCECAO_HAKI = { definition: [{ or: ["haki:matoi", "self:trait:haki"] }], label: "Golpes com Haki" };
export const EXCECAO_KAIROSEKI = { definition: ["item:trait:kairoseki"], label: "kairoseki" };

/** Só o Ryuo (Emissão) ignora o couro de uma Zoan. */
export const EXCECAO_RYUO = { definition: ["haki:ryuo"], label: "Ryuo (Emissão)" };

/** Regras que toda fruta põe no Dom: concede a Maldição do Mar e a ação Concentrar. */
export const CONCESSOES_DE_TODA_FRUTA = [
  { key: "GrantItem", uuid: uuid(AKU, "maldicao-do-mar"), flag: "maldicaoDoMar", allowDuplicate: false },
  { key: "GrantItem", uuid: uuid(AKU, "concentrar"), flag: "concentrar", allowDuplicate: false },
];

/**
 * Dados que crescem um a cada dois níveis a partir de um nível inicial. Ex.: dados(5, 6) dá 5 no nível 6 e 12 no 20.
 * O espaço antes do sinal de menos é obrigatório: sem ele o Foundry lê "@actor.level-6" como o nome de um
 * campo que não existe, não troca nada, e o dano fica parado nos dados iniciais.
 */
export const dados = (iniciais, nivelInicial, passo = 2) =>
  `(${iniciais}+max(0,floor((@actor.level -${nivelInicial})/${passo})))`;

/** Pastas do compêndio Akuma no Mi. */
export const PASTA_FRUTAS = "Frutas";
export const PASTA_DONS = "Dons (vêm ao comer a fruta)";
export const PASTA_COMUM = "Toda fruta";
const pastaDeTecnicas = (dono) => `Técnicas: ${dono.nome}`;

const NOME_DO_TIPO = { logia: "Logia", paramecia: "Paramecia", zoan: "Zoan" };

/**
 * Uma fruta inteira: dois itens.
 *
 * 1. O item que se come (consumível, no inventário). Usar o item na ficha é comer a fruta: o módulo
 *    (scripts/frutas.mjs) põe o Dom no personagem e o item some.
 * 2. O Dom, o talento que carrega o corpo, o Golpe da Fruta e a Fusão. Ele não ocupa espaço de talento e
 *    não aparece no navegador de talentos: fica fixo no topo da aba de Talentos.
 *
 * tipo: "logia", "paramecia" ou "zoan". resumo: a linha curta do Dom ("rank A · Dado de Poder d8").
 * aparencia: a fruta como objeto, para o texto do item. preco: em peças de ouro.
 */
export function fruta(d) {
  const tracos = ["akuma", d.tipo, d.traco, ...(d.tracos ?? [])];
  const resumo = `${NOME_DO_TIPO[d.tipo] ?? d.tipo} · ${d.resumo}`;
  const dom = talento({
    categoria: "bonus",
    nivel: 1,
    ...d,
    pasta: PASTA_DONS,
    tracos,
    flags: { [MODULO]: { akumaNoMi: { traco: d.traco, tipo: d.tipo, resumo } } },
    regras: [...CONCESSOES_DE_TODA_FRUTA, ...(d.regras ?? [])],
  });
  const item = consumivel({
    chave: `${d.chave}-fruta`,
    slug: `${d.chave}-fruta`,
    nome: d.nome,
    img: d.img,
    nivel: 1,
    preco: d.preco,
    raridade: "unique",
    pasta: PASTA_FRUTAS,
    tracos: ["consumable", "akuma", d.tipo],
    flags: { [MODULO]: { fruta: { dom: uuid(AKU, d.chave), traco: d.traco } } },
    descricao: paragrafos(
      `<strong>Ativar</strong> ${A1} (manipular)`,
      "<hr>",
      d.aparencia,
      `<em>${resumo}.</em> Uma mordida basta. Quem come ganha o poder da fruta para sempre e, junto, a Maldição do Mar: nunca mais nada. O gosto é horrível. Só existe uma de cada no mundo, e ninguém come duas: o corpo de quem tenta se despedaça.`,
      `<strong>Comer.</strong> No inventário da ficha, abra a fruta e clique em Usar. O Dom (@UUID[${uuid(AKU, d.chave)}]{${d.nome}}) fica fixo no topo da aba de Talentos, fora das seções, e a trilha de técnicas da fruta passa a ser o seu espaço de Poder.`,
    ),
  });
  return [dom, item];
}

/** Técnica da trilha de uma fruta: um talento do nível par em que ela é recebida. */
export function tecnica(dono, d) {
  return talento({
    categoria: "class",
    prerequisitos: [dono.nome],
    pasta: pastaDeTecnicas(dono),
    ...d,
    tracos: ["akuma", dono.traco, ...(d.tracos ?? [])],
  });
}

/** Técnica extra do Portador: um talento de classe do Kineticist ligado à fruta. */
export function tecnicaDoPortador(dono, d) {
  return talento({
    categoria: "class",
    prerequisitos: ["classe Portador", dono.nome],
    pasta: pastaDeTecnicas(dono),
    ...d,
    tracos: ["akuma", dono.traco, "kineticist", ...(d.tracos ?? [])],
  });
}

const comuns = [
  talento({
    chave: "maldicao-do-mar",
    nome: "Maldição do Mar",
    categoria: "bonus",
    nivel: 1,
    pasta: PASTA_COMUM,
    tracos: ["akuma"],
    img: "icons/magic/water/wave-water-blue.webp",
    descricao: paragrafos(
      "<em>O preço de toda Akuma no Mi, igual para todos os usuários.</em>",
      "<strong>Não nada.</strong> Você afunda. Todo teste seu para Nadar é uma falha crítica.",
      `<strong>Sem forças.</strong> Com água parada até a cintura, ou em contato com kairoseki (algemas, rede, a ponta de uma arma encostada no corpo), você não pode usar o Golpe da Fruta nem técnicas, suas posturas de fruta terminam e você fica ${C.enfraquecido(2)}. Um Logia perde a intangibilidade. Os Dons que são só corpo continuam: um homem de borracha segue de borracha debaixo d'água.`,
      `<strong>Submerso.</strong> Totalmente debaixo d'água você também fica ${C.paralisado}, e valem as regras de afogamento: o fôlego dura 5 + modificador de Constituição rodadas, e depois vêm os salvamentos de Fortitude.`,
      "<strong>Fraqueza a kairoseki</strong> igual à metade do seu nível (mínimo 1).",
      "Chuva, respingos e ondas passando não contam. O Haki não é afetado por mar nem por kairoseki.",
      "<em>No Foundry: ligue a opção “Sem forças (mar ou kairoseki)” na ficha. Ela aplica enfraquecido 2, tira o Golpe da Fruta e suspende a intangibilidade. A fraqueza a kairoseki vale contra armas com o traço Kairoseki.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "all", option: SEM_FORCAS, toggleable: true, label: "Sem forças (mar ou kairoseki)" },
      {
        key: "Weakness",
        type: ["custom"],
        label: "kairoseki",
        definition: ["item:trait:kairoseki"],
        value: "max(1,floor(@actor.level/2))",
      },
      {
        key: "GrantItem",
        uuid: ID_CONDICAO.enfraquecido,
        inMemoryOnly: true,
        predicate: [SEM_FORCAS],
        alterations: [{ mode: "override", property: "badge-value", value: 2 }],
      },
    ],
  }),

  acao({
    chave: "concentrar",
    nome: "Concentrar",
    acoes: 1,
    categoria: "interaction",
    pasta: PASTA_COMUM,
    tracos: ["concentrate"],
    img: "icons/magic/control/energy-stream-link-large-orange.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você usou uma técnica de esforço e ainda não se recompôs",
      "Você respira e junta de novo o poder da fruta. Depois de Concentrar, você pode voltar a usar técnicas de Akuma no Mi. Você só usa uma técnica de esforço por rodada; o Golpe da Fruta continua disponível mesmo sem Concentrar.",
      "<strong>Portador.</strong> Para o Portador, Concentrar é a ação Canalizar Elementos: ela já inclui um Golpe da Fruta de 1 ação.",
    ),
  }),
];

export const pacotes = { [AKU]: comuns };

/** No compêndio, as frutas vêm primeiro, depois os Dons e o que é de toda fruta; as técnicas, depois. */
export const ordemDasPastas = { [AKU]: [PASTA_FRUTAS, PASTA_DONS, PASTA_COMUM] };
