/**
 * Akuma no Mi como item.
 *
 * - A fruta é um consumível. Usar o item na ficha é comer a fruta: depois de confirmar, o Dom da fruta
 *   (o talento com o corpo, o Golpe da Fruta e a Fusão) entra no personagem e o item some.
 * - O Dom não ocupa espaço de talento: fica fixo num painel no topo da aba de Talentos, fora das seções,
 *   com o que ele concede (Maldição do Mar, Concentrar). Só o Mestre tira o Dom da ficha.
 * - Ninguém come duas frutas.
 *
 * O item da fruta tem flags["op-pf2"].fruta = { dom, traco }; o Dom tem flags["op-pf2"].akumaNoMi =
 * { traco, tipo, resumo }. Os dois são montados por fruta() em dados/frutas/comum.mjs.
 */

import { MODULO, PACOTES } from "./constantes.mjs";

export const ehDomDeFruta = (item) => !!item?.flags?.[MODULO]?.akumaNoMi;

/** O Dom da fruta que o personagem comeu, se comeu alguma. */
export const domDaFruta = (ator) => ator?.itemTypes?.feat?.find(ehDomDeFruta) ?? null;

const escapar = (texto) => foundry.utils.escapeHTML(String(texto ?? ""));

/* -------------------------------------------- */
/*  Comer                                       */
/* -------------------------------------------- */

async function comerFruta(item, dados) {
  const ator = item.actor;
  if (!ator.isOfType("character")) {
    ui.notifications.warn("Só um personagem de jogador pode comer uma Akuma no Mi pelo item.");
    return;
  }

  const jaComeu = domDaFruta(ator);
  if (jaComeu) {
    await foundry.applications.api.DialogV2.prompt({
      window: { title: "Ninguém come duas Akuma no Mi" },
      content: `<div class="op-pf2-aviso"><p><strong>${escapar(ator.name)}</strong> já comeu a <strong>${escapar(jaComeu.name)}</strong>.</p><p>O corpo de quem come uma segunda fruta se despedaça. Se a história pedir uma exceção, ela é do Mestre: tire o Dom antigo da ficha antes.</p></div>`,
      ok: { label: "Entendi" },
      rejectClose: false,
    });
    return;
  }

  const dom = await fromUuid(dados.dom);
  if (!dom) {
    ui.notifications.error(`One Piece PF2e: o Dom da ${item.name} não foi encontrado no compêndio. Refaça os compêndios.`);
    return;
  }

  const outroCaminho = ator.itemTypes.feat.find((talento) => talento.system.traits.value.includes("poder"));
  const aviso = outroCaminho
    ? `<p><strong>Troca de caminho.</strong> ${escapar(ator.name)} segue ${escapar(outroCaminho.name)}. Comendo a fruta, o espaço de Poder passa a seguir a trilha dela; as técnicas atrasadas são trocadas por talentos do caminho antigo.</p>`
    : "";
  const comeu = await foundry.applications.api.DialogV2.confirm({
    window: { title: `Comer a ${item.name}?` },
    content: `
      <div class="op-pf2-aviso op-pf2-comer">
        <img src="${escapar(item.img)}" alt="">
        <div>
          <p><strong>${escapar(ator.name)}</strong> vai dar uma mordida na <strong>${escapar(item.name)}</strong>.</p>
          <p>O poder é para sempre, e o mar também: nunca mais nada. Não tem volta.</p>
          ${aviso}
        </div>
      </div>`,
    yes: { label: "Comer" },
    no: { label: "Guardar" },
    rejectClose: false,
  });
  if (comeu !== true) return;

  const fonte = dom.toObject();
  delete fonte._id;
  fonte.system.location = null;
  fonte._stats = { ...(fonte._stats ?? {}), compendiumSource: dom.uuid };
  const [criado] = await ator.createEmbeddedDocuments("Item", [fonte]);
  if (!criado) return;

  if (item.quantity > 1) await item.update({ "system.quantity": item.quantity - 1 });
  else await item.delete();

  const resumo = criado.flags[MODULO]?.akumaNoMi?.resumo ?? "";
  await ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor: ator }),
    content: `
      <div class="op-pf2-comeu">
        <img src="${escapar(criado.img)}" alt="">
        <div>
          <p><strong>${escapar(ator.name)}</strong> comeu a <strong>${escapar(item.name)}</strong>.</p>
          <p class="op-pf2-comeu-resumo">${escapar(resumo)}</p>
          <p>@UUID[${dom.uuid}]{${escapar(dom.name)}}</p>
        </div>
      </div>`,
  });
  ui.notifications.info(`${ator.name} comeu a ${item.name}. O Dom está no topo da aba de Talentos.`);
}

/** Troca o uso do consumível quando o item é uma Akuma no Mi. Os outros consumíveis seguem como no PF2e. */
export function instalarComerFruta() {
  const Consumivel = CONFIG.PF2E?.Item?.documentClasses?.consumable;
  const original = Consumivel?.prototype?.consume;
  if (typeof original !== "function") {
    console.warn(`${MODULO} | consume não encontrado; comer uma Akuma no Mi pelo item não vai funcionar.`);
    return;
  }
  Consumivel.prototype.consume = async function (...argumentos) {
    const dados = this.flags?.[MODULO]?.fruta;
    if (!dados || !this.actor) return original.apply(this, argumentos);
    try {
      return await comerFruta(this, dados);
    } catch (erro) {
      console.error(`${MODULO} | não foi possível comer ${this.name}`, erro);
      ui.notifications.error(`One Piece PF2e: não foi possível comer a ${this.name}. Veja o console (F12).`);
    }
  };
}

/* -------------------------------------------- */
/*  Painel na aba de Talentos                   */
/* -------------------------------------------- */

function desenharPainel(ficha, dom) {
  const painel = document.createElement("section");
  painel.className = "op-pf2-fruta";
  painel.dataset.itemId = dom.id;

  const concedidos = (dom.grants ?? [])
    .map(
      (item) =>
        `<li><a data-op-abrir="${item.id}" data-tooltip="Abrir"><img src="${escapar(item.img)}" alt="">${escapar(item.name)}</a></li>`,
    )
    .join("");
  const controles = [
    ficha.isEditable ? `<a data-op-acao="editar" data-tooltip="Abrir o Dom"><i class="fa-solid fa-fw fa-edit"></i></a>` : "",
    game.user.isGM
      ? `<a data-op-acao="apagar" data-tooltip="Tirar a fruta da ficha (só o Mestre)"><i class="fa-solid fa-fw fa-trash"></i></a>`
      : "",
  ].join("");

  painel.innerHTML = `
    <a class="op-pf2-fruta-imagem" data-op-acao="chat" data-tooltip="Mostrar no chat">
      <img src="${escapar(dom.img)}" alt="${escapar(dom.name)}">
    </a>
    <div class="op-pf2-fruta-texto">
      <span class="op-pf2-fruta-rotulo">Akuma no Mi</span>
      <h3><a data-op-acao="editar">${escapar(dom.name)}</a></h3>
      <span class="op-pf2-fruta-resumo">${escapar(dom.flags[MODULO].akumaNoMi.resumo ?? "")}</span>
      ${concedidos ? `<ul class="op-pf2-fruta-concedidos">${concedidos}</ul>` : ""}
    </div>
    <div class="op-pf2-fruta-controles">${controles}</div>`;

  painel.addEventListener("click", async (evento) => {
    const alvo = evento.target.closest("[data-op-acao], [data-op-abrir]");
    if (!alvo) return;
    evento.preventDefault();
    if (alvo.dataset.opAbrir) return ficha.actor.items.get(alvo.dataset.opAbrir)?.sheet.render(true);
    switch (alvo.dataset.opAcao) {
      case "chat":
        return dom.toMessage();
      case "editar":
        return dom.sheet.render(true);
      case "apagar": {
        if (!game.user.isGM) return;
        const certeza = await foundry.applications.api.DialogV2.confirm({
          window: { title: `Tirar a ${dom.name}?` },
          content: `<p>Tirar a <strong>${escapar(dom.name)}</strong> de ${escapar(ficha.actor.name)}? O Dom, a Maldição do Mar e a ação Concentrar saem da ficha. O item da fruta não volta.</p>`,
          rejectClose: false,
        });
        if (certeza === true) await dom.delete();
      }
    }
  });
  return painel;
}

function mostrarFrutaNaFicha(ficha, raiz) {
  const dom = domDaFruta(ficha.actor);
  if (!dom) return;
  const aba = raiz.querySelector(".tab.feats");
  if (!aba) return;
  // O Dom sai da lista de talentos (com o que ele concede, que vem aninhado embaixo) e vai para o painel.
  for (const linha of aba.querySelectorAll(`li[data-item-id="${dom.id}"]`)) linha.remove();
  aba.prepend(desenharPainel(ficha, dom));
}

export function instalarPainelDaFruta() {
  Hooks.on("renderCharacterSheetPF2e", (ficha, html) => {
    try {
      mostrarFrutaNaFicha(ficha, html[0] ?? html);
    } catch (erro) {
      console.error(`${MODULO} | não foi possível mostrar a fruta de ${ficha.actor?.name}`, erro);
    }
  });
}

/* -------------------------------------------- */
/*  Navegador de talentos e fichas antigas      */
/* -------------------------------------------- */

/**
 * Talentos do compêndio Akuma no Mi que ninguém escolhe no navegador: o Dom de cada fruta (vem ao comer)
 * e a Maldição do Mar (vem com o Dom). Os dois são da categoria bônus; as técnicas são de classe.
 */
export function escondidoDoNavegador(entrada) {
  return entrada.uuid.startsWith(`Compendium.${MODULO}.${PACOTES.akuma}.`) && entrada.options?.has("category:bonus");
}

/**
 * Personagens montados antes da fruta virar item têm o Dom antigo no espaço 1 do Poder, sem a marca de Dom.
 * O Mestre atualiza esses talentos uma vez: marca, ícone, categoria e espaço vêm do compêndio.
 */
export async function migrarDonsAntigos() {
  if (!game.user.isGM) return;
  const pack = game.packs.get(`${MODULO}.${PACOTES.akuma}`);
  if (!pack) return;
  const indice = await pack.getIndex({ fields: [`flags.${MODULO}.akumaNoMi`, "system.slug"] });
  const dons = indice.filter((entrada) => entrada.flags?.[MODULO]?.akumaNoMi);
  if (dons.length === 0) return;
  // O Dom antigo é achado pela origem no compêndio ou, se a ficha foi montada sem ela, pelo slug (que não mudou).
  const porOrigem = new Map(dons.map((entrada) => [entrada.uuid, entrada.uuid]));
  const porSlug = new Map(dons.map((entrada) => [entrada.system?.slug, entrada.uuid]));

  for (const ator of game.actors.filter((a) => a.type === "character")) {
    const mudancas = [];
    for (const talento of ator.itemTypes.feat) {
      if (ehDomDeFruta(talento)) continue;
      const origem = talento._stats?.compendiumSource ?? talento.sourceId;
      const uuidDoDom = porOrigem.get(origem) ?? (talento.system.traits.value.includes("akuma") ? porSlug.get(talento.slug) : null);
      if (!uuidDoDom) continue;
      const novo = await fromUuid(uuidDoDom);
      if (!novo) continue;
      mudancas.push({
        _id: talento.id,
        img: novo.img,
        "system.category": novo.system.category,
        "system.location": null,
        "system.traits.value": novo.system.traits.value,
        [`flags.${MODULO}.akumaNoMi`]: novo.flags[MODULO].akumaNoMi,
      });
    }
    if (mudancas.length > 0) {
      await ator.updateEmbeddedDocuments("Item", mudancas);
      console.log(`${MODULO} | Dom de fruta atualizado na ficha de ${ator.name}`);
    }
  }
}
