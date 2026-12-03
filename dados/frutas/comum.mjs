/** O que toda Akuma no Mi tem em comum: a Maldição do Mar, a ação Concentrar e os moldes das técnicas. */

import { C, ID_CONDICAO, PACOTES, acao, paragrafos, talento, uuid } from "../fabrica.mjs";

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

/** Regras que toda fruta põe no item de entrada: concede a Maldição do Mar e a ação Concentrar. */
export const CONCESSOES_DE_TODA_FRUTA = [
  { key: "GrantItem", uuid: uuid(AKU, "maldicao-do-mar"), flag: "maldicaoDoMar", allowDuplicate: false },
  { key: "GrantItem", uuid: uuid(AKU, "concentrar"), flag: "concentrar", allowDuplicate: false },
];

/** Dados que crescem um a cada dois níveis a partir de um nível inicial. Ex.: dados(5, 6) dá 5 no nível 6 e 12 no 20. */
export const dados = (iniciais, nivelInicial, passo = 2) =>
  `(${iniciais}+max(0,floor((@actor.level-${nivelInicial})/${passo})))`;

/**
 * Entrada de uma fruta: o item de 1º nível que ocupa o espaço de Poder e carrega o Dom, o Golpe da Fruta e a Fusão.
 * tipo: "logia", "paramecia" ou "zoan".
 */
export function fruta(d) {
  return talento({
    categoria: "class",
    nivel: 1,
    ...d,
    tracos: ["poder", "akuma", d.tipo, d.traco, ...(d.tracos ?? [])],
    regras: [...CONCESSOES_DE_TODA_FRUTA, ...(d.regras ?? [])],
  });
}

/** Técnica da trilha de uma fruta: um talento do nível par em que ela é recebida. */
export function tecnica(dono, d) {
  return talento({
    categoria: "class",
    prerequisitos: [dono.nome],
    ...d,
    tracos: ["akuma", dono.traco, ...(d.tracos ?? [])],
  });
}

/** Técnica extra do Portador: um talento de classe do Kineticist ligado à fruta. */
export function tecnicaDoPortador(dono, d) {
  return talento({
    categoria: "class",
    prerequisitos: ["classe Portador", dono.nome],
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
    tracos: ["akuma"],
    img: "icons/magic/water/wave-water-blue.webp",
    descricao: paragrafos(
      "<em>O preço de toda Akuma no Mi, igual para todos os usuários.</em>",
      "<strong>Não nada.</strong> Você afunda. Todo teste seu para Nadar é uma falha crítica.",
      `<strong>Sem forças.</strong> Com água parada até a cintura, ou em contato com kairoseki (algemas, rede, a ponta de uma arma encostada no corpo), você não pode usar o Golpe da Fruta nem técnicas, suas posturas de fruta terminam e você fica ${C.enfraquecido(2)}. Um Logia perde a intangibilidade. Os Dons que são só corpo continuam: um homem de borracha segue de borracha debaixo d'água.`,
      `<strong>Submerso.</strong> Totalmente debaixo d'água você também fica ${C.paralisado}, e valem as regras oficiais de afogamento: o fôlego dura 5 + modificador de Constituição rodadas, e depois vêm os salvamentos de Fortitude.`,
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
    tracos: ["concentrate"],
    img: "icons/magic/control/energy-stream-link-large-orange.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você usou uma técnica de esforço e ainda não se recompôs",
      "Você respira e junta de novo o poder da fruta. Depois de Concentrar, você pode voltar a usar técnicas de Akuma no Mi. Você só usa uma técnica de esforço por rodada; o Golpe da Fruta continua disponível mesmo sem Concentrar.",
      "<strong>Portador.</strong> Para o Portador, Concentrar é a ação oficial Channel Elements: ela já inclui um Golpe da Fruta de 1 ação.",
    ),
  }),
];

export const pacotes = { [AKU]: comuns };
