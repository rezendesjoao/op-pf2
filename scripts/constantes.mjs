/** Constantes e utilidades compartilhadas pelo módulo e pelos arquivos de dados. */

export const MODULO = "op-pf2";

/** Nomes dos compêndios do módulo (o campo "name" de cada pacote no module.json). */
export const PACOTES = {
  ancestralidades: "ancestralidades",
  talentos: "talentos-ancestralidade",
  classes: "classes",
  funcoes: "funcoes",
  akuma: "akuma-no-mi",
  haki: "haki",
  dadivas: "dadivas",
  efeitos: "efeitos",
  regras: "regras",
  macros: "macros",
};

/** Hash determinístico de 32 bits, em dois números (variação do cyrb53). */
function espalhar(texto, semente) {
  let h1 = 0xdeadbeef ^ semente;
  let h2 = 0x41c6ce57 ^ semente;
  for (let i = 0; i < texto.length; i++) {
    const c = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return [h1 >>> 0, h2 >>> 0];
}

/**
 * Id de documento do Foundry (16 caracteres alfanuméricos) derivado de uma chave.
 * A mesma chave dá sempre o mesmo id, então os vínculos entre itens não quebram quando os compêndios são refeitos.
 */
export function idDe(chave) {
  const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let id = "";
  for (let semente = 0; id.length < 16; semente++) {
    for (let numero of espalhar(chave, semente)) {
      for (let k = 0; k < 4 && id.length < 16; k++) {
        id += alfabeto[numero % 62];
        numero = Math.floor(numero / 62);
      }
    }
  }
  return id;
}

/** UUID de um item de um compêndio do módulo, a partir do pacote e da chave do item. */
export function uuid(pacote, chave) {
  return `Compendium.${MODULO}.${pacote}.Item.${idDe(`${pacote}:${chave}`)}`;
}
