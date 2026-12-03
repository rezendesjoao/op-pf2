/**
 * Belly: a moeda do cenário.
 *
 * O PF2e guarda dinheiro em quatro moedas (platina, ouro, prata e cobre) e escreve todo preço nelas.
 * O cenário só tem Belly, então o módulo:
 *
 * 1. escreve todo valor do sistema em Belly (preços, total de moedas, patrimônio), trocando a forma como
 *    o PF2e transforma um valor em texto e lê um texto de volta;
 * 2. mostra um número só no inventário, no lugar das quatro moedas, e esconde as moedas da lista de itens;
 * 3. troca a janela de adicionar e remover moedas por um campo só, em Belly.
 *
 * Por baixo, o dinheiro continua guardado nas moedas oficiais, então comprar, vender e dividir o tesouro
 * continuam funcionando. A taxa é a configuração "Belly por peça de ouro".
 */

import { MODULO } from "./constantes.mjs";
import { fichaAdaptada, trocarTextos } from "./ficha.mjs";

export const SIMBOLO = "฿";

const TEXTOS_DE_BELLY = {
  "PF2E.CurrencyLabel": "Belly",
  "PF2E.TotalCurrency": "Belly",
  "PF2E.TotalWealth": "Patrimônio",
  "PF2E.AddCoinsTitle": "Adicionar Belly",
  "PF2E.RemoveCoinsTitle": "Remover Belly",
  "PF2E.ErrorMessage.NotEnoughCoins": "Belly insuficiente.",
  "PF2E.Actor.Inventory.DistributeCoins": "Dividir o Belly",
  "PF2E.loot.SplitCoinsLabel": "Dividir o Belly",
  "PF2E.loot.SplitCoinsPopupHeader": "Dividir o Belly entre",
};

export function trocarTextosDeBelly() {
  if (fichaAdaptada()) trocarTextos(TEXTOS_DE_BELLY);
}

/** Quantos Belly vale 1 peça de cobre. A configuração é por peça de ouro, que é como os preços oficiais são escritos. */
function bellyPorCobre() {
  const porOuro = Number(game.settings.get(MODULO, "bellyPorPecaDeOuro"));
  return (porOuro > 0 ? porOuro : 10000) / 100;
}

export const paraBelly = (cobre) => Math.round(cobre * bellyPorCobre());
export const paraCobre = (belly) => Math.round(belly / bellyPorCobre());
export const escrever = (belly) => `${SIMBOLO} ${Math.round(belly).toLocaleString("pt-BR")}`;

/** Um valor em cobre, repartido nas maiores moedas possíveis: as moedas do PF2e pesam, o Belly não deveria. */
function repartir(cobre) {
  const pp = Math.floor(cobre / 1000);
  const gp = Math.floor((cobre % 1000) / 100);
  const sp = Math.floor((cobre % 100) / 10);
  return { pp, gp, sp, cp: cobre % 10 };
}

/* -------------------------------------------- */
/*  1. Todo valor do sistema escrito em Belly   */
/* -------------------------------------------- */

function trocarTextoDosValores() {
  const Coins = game.pf2e?.Coins;
  if (!Coins || Coins.opPf2Belly) return;
  const lerOriginal = Coins.fromString;

  Coins.prototype.toString = function () {
    return escrever(paraBelly(this.copperValue));
  };

  // Um número sozinho, com ou sem o símbolo, é um valor em Belly. "5 gp" e afins continuam valendo.
  Coins.fromString = function (texto, quantidade = 1) {
    const limpo = String(texto ?? "").trim();
    if (/^(?:฿|B\$?)?\s*\d[\d.,\s]*(?:฿|belly|bellies|berries|berry)?$/i.test(limpo)) {
      const belly = Number(limpo.replace(/\D/g, "")) || 0;
      return new Coins(repartir(paraCobre(belly) * quantidade));
    }
    return lerOriginal.call(this, texto, quantidade);
  };

  Coins.opPf2Belly = true;
}

/* -------------------------------------------- */
/*  2. Inventário                               */
/* -------------------------------------------- */

function ajustarInventario(ficha, raiz) {
  const ator = ficha.actor;
  const barra = raiz.querySelector(".coinage .currency");
  if (!ator?.inventory || !barra) return;

  const moedas = barra.querySelectorAll(".denomination");
  const total = document.createElement("li");
  total.className = "denomination op-pf2-belly";
  total.dataset.tooltip = "Belly";
  total.innerHTML = `<span class="simbolo">${SIMBOLO}</span><span></span>`;
  total.lastElementChild.textContent = paraBelly(ator.inventory.currency.copperValue).toLocaleString("pt-BR");
  moedas[0]?.before(total);
  for (const moeda of moedas) moeda.remove();

  // As moedas oficiais continuam no inventário, como itens, mas não aparecem na lista.
  for (const item of ator.itemTypes.treasure) {
    if (!item.isCoinage) continue;
    for (const linha of raiz.querySelectorAll(`li[data-item-id="${item.id}"]`)) linha.classList.add("op-pf2-moeda-oculta");
  }
}

/* -------------------------------------------- */
/*  3. Janela de adicionar e remover            */
/* -------------------------------------------- */

function ajustarJanelaDeMoedas(janela, elemento) {
  const formulario = elemento.matches?.("form") ? elemento : elemento.querySelector("form");
  if (!formulario || formulario.querySelector(".op-pf2-campo-belly")) return;
  const oficiais = ["pp", "gp", "sp", "cp"].map((nome) => formulario.querySelector(`input[name="${nome}"]`));
  if (oficiais.some((campo) => !campo)) return;

  for (const campo of formulario.querySelectorAll("input[name]")) {
    const grupo = campo.closest(".form-group");
    if (grupo) grupo.hidden = true;
  }
  // Remover sempre por valor: o jogador não sabe, nem precisa saber, em que moedas o Belly está guardado.
  const porValor = formulario.querySelector('input[name="removeByValue"]');
  if (porValor) porValor.checked = true;

  const id = `${janela.id}-belly`;
  const passo = Math.max(1, paraBelly(1));
  const grupo = document.createElement("div");
  grupo.className = "form-group op-pf2-campo-belly";
  grupo.innerHTML = `
    <label for="${id}">Belly (${SIMBOLO})</label>
    <div class="form-fields"><input id="${id}" type="number" min="0" step="${passo}" placeholder="0" autofocus /></div>`;
  // A janela inteira é o formulário, com a barra de título dentro: o campo entra no lugar dos campos oficiais.
  (oficiais[0].closest(".form-group") ?? oficiais[0]).before(grupo);

  const campo = grupo.querySelector("input");
  campo.addEventListener("input", () => {
    const partes = repartir(paraCobre(Math.max(0, Number(campo.value) || 0)));
    oficiais.forEach((oficial) => (oficial.value = partes[oficial.name] || ""));
  });
  campo.focus();
}

export function instalarBelly() {
  if (!fichaAdaptada()) return;
  trocarTextoDosValores();

  Hooks.on("renderActorSheet", (ficha, html) => {
    try {
      ajustarInventario(ficha, html[0] ?? html);
    } catch (erro) {
      console.error(`${MODULO} | não foi possível mostrar o Belly de ${ficha.actor?.name}`, erro);
    }
  });
  Hooks.on("renderUpdateCurrencyDialog", (janela, elemento) => {
    try {
      ajustarJanelaDeMoedas(janela, elemento);
    } catch (erro) {
      console.error(`${MODULO} | não foi possível ajustar a janela de Belly`, erro);
    }
  });
}
