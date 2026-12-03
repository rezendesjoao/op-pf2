/**
 * As fichas guardam uma cópia de cada item. Quando a tradução ou o texto de um item muda no compêndio,
 * as fichas já montadas continuam com o texto antigo. Esta função copia de novo o nome e a descrição
 * de cada item que veio de um compêndio, sem mexer em regras, escolhas nem quantidades.
 */
export async function atualizarTextosDasFichas() {
  if (!game.user.isGM) return ui.notifications.warn("Só o Mestre pode atualizar as fichas.");
  const atores = game.actors.filter((ator) => ["character", "npc"].includes(ator.type));
  let itens = 0;
  for (const ator of atores) {
    const mudancas = [];
    for (const item of ator.items) {
      const origem = item._stats?.compendiumSource ?? item.sourceId;
      if (!origem?.startsWith("Compendium.")) continue;
      const fonte = await fromUuid(origem).catch(() => null);
      if (!fonte) continue;
      const mudanca = { _id: item.id };
      if (fonte.name !== item.name) mudanca.name = fonte.name;
      const descricao = fonte.system?.description?.value;
      if (typeof descricao === "string" && descricao !== item.system?.description?.value) {
        mudanca["system.description.value"] = descricao;
      }
      if (Object.keys(mudanca).length > 1) mudancas.push(mudanca);
    }
    if (mudancas.length === 0) continue;
    await ator.updateEmbeddedDocuments("Item", mudancas, { render: false });
    itens += mudancas.length;
  }
  ui.notifications.info(`One Piece PF2e: ${itens} item(ns) atualizado(s) nas fichas.`);
  return itens;
}
