/**
 * A ficha no cenário: o que sai, o que muda de nome e o que passa a aparecer.
 *
 * - Saem as perícias Arcana, Occultism e Religion, do sistema inteiro e não só da ficha.
 * - Saem a divindade, os idiomas, o campo de gênero e pronomes e a aba da Sociedade Pathfinder
 *   (por CSS, com a classe "op-pf2-ficha" no corpo da página; ver estilos/op-pf2.css).
 * - O cenário não tem magia: a aba de magias vira "Técnicas de Fôlego" e some de quem não tem nenhuma,
 *   e os pontos de foco viram a Reserva de Haki.
 * - A Reserva de Haki aparece no cabeçalho da ficha, ao lado dos Pontos de Vontade. Sem isso ela só
 *   apareceria para quem tem técnicas de fôlego, porque o PF2e desenha os pontos de foco na aba de magias.
 *
 * Nada aqui muda dados da ficha: desligar a configuração "Adaptar a ficha ao cenário" devolve tudo.
 */

import { MODULO } from "./constantes.mjs";

const CLASSE_DO_CORPO = "op-pf2-ficha";

/** Textos do sistema trocados pelo vocabulário do cenário, qualquer que seja o idioma da interface. */
const TEXTOS_DA_FICHA = {
  "PF2E.TabSpellbookLabel": "Técnicas de Fôlego",
  "PF2E.Item.Spell.Plural": "Técnicas",
  "PF2E.Actor.Character.Spellcasting.Tab.KnownSpells": "Técnicas conhecidas",
  "PF2E.Actor.Character.Spellcasting.Tab.Rituals": "Rituais",
  "PF2E.Actor.Character.Spellcasting.Tab.Activations": "Ativações",
  "PF2E.Actor.Creature.Spellcasting.DC": "CD de técnica",
  "PF2E.Actor.Creature.Spellcasting.ShortLabel": "Técnicas",
  "PF2E.AddSpellcastingEntryTitle": "Adicionar grupo de técnicas",
  "PF2E.Focus.Pool": "Reserva de Haki",
  "PF2E.Focus.label": "Reserva de Haki",
  "PF2E.Focus.Spells": "Técnicas de Fôlego",
  "PF2E.Focus.NotEnoughFocusPointsError": "A sua Reserva de Haki não tem pontos para esta técnica.",
  "PF2E.Actor.Resource.Focus": "Reserva de Haki",
};

export const fichaAdaptada = () => game.settings.get(MODULO, "adaptarFicha");

/** Perícias do Pathfinder que só existem por causa da magia e das divindades, e que o cenário não usa. */
export const PERICIAS_FORA_DO_CENARIO = ["arcana", "occultism", "religion"];

/**
 * Tira as perícias de magia do sistema inteiro: ficha, escolha de perícias, filtros e rolagens.
 * O PF2e monta as perícias a partir de CONFIG.PF2E.skills (é por aí que ele aceita perícias caseiras),
 * então basta a lista não ter as três. Chamada no gancho init, antes de qualquer ficha ser preparada.
 */
export function removerPericiasDeMagia() {
  if (!fichaAdaptada() || !CONFIG.PF2E?.skills) return;
  CONFIG.PF2E.skills = Object.freeze(
    Object.fromEntries(Object.entries(CONFIG.PF2E.skills).filter(([slug]) => !PERICIAS_FORA_DO_CENARIO.includes(slug))),
  );

  // Um talento oficial que treine uma dessas perícias deixaria um resto dela na ficha: limpa antes de montar.
  const Personagem = CONFIG.PF2E.Actor?.documentClasses?.character;
  const original = Personagem?.prototype?.prepareSkills;
  if (typeof original !== "function") return;
  Personagem.prototype.prepareSkills = function () {
    for (const slug of PERICIAS_FORA_DO_CENARIO) delete this.system.skills?.[slug];
    return original.call(this);
  };
}

/** Troca textos do sistema. Chamada no gancho i18nInit, depois que as traduções foram carregadas. */
export function trocarTextos(textos) {
  for (const [chave, texto] of Object.entries(textos)) {
    foundry.utils.setProperty(game.i18n.translations, chave, texto);
  }
}

export function trocarTextosDaFicha() {
  if (fichaAdaptada()) trocarTextos(TEXTOS_DA_FICHA);
}

/** Pontinhos da Reserva de Haki, no mesmo formato dos Pontos de Vontade do cabeçalho. */
function desenharReserva(ator) {
  const { value: atual, max: maximo } = ator.system.resources.focus;
  const linha = document.createElement("div");
  linha.className = "dots op-pf2-reserva";

  const rotulo = document.createElement("span");
  rotulo.className = "label";
  rotulo.textContent = "Reserva de Haki";

  const pontos = document.createElement("span");
  pontos.className = "pips";
  pontos.dataset.tooltip = `Reserva de Haki: ${atual} de ${maximo}. Clique para recuperar um ponto, clique com o botão direito para gastar.`;
  for (let i = 0; i < maximo; i++) {
    const ponto = document.createElement("i");
    ponto.className = i < atual ? "fa-solid fa-circle-dot" : "fa-regular fa-circle";
    pontos.append(ponto);
  }

  linha.append(rotulo, pontos);
  return { linha, pontos };
}

function ajustarFichaDePersonagem(ficha, raiz) {
  const ator = ficha.actor;
  const formulario = raiz.matches("form") ? raiz : raiz.querySelector("form");
  if (!formulario) return;

  // A aba de técnicas só aparece para quem tem alguma (o Lutador com técnicas de fôlego, por exemplo).
  const temTecnicas = ator.itemTypes.spellcastingEntry.length > 0;
  formulario.classList.toggle("op-pf2-sem-tecnicas", !temTecnicas);

  // Reserva de Haki no cabeçalho, para todo mundo que já despertou.
  const foco = ator.system.resources?.focus;
  const cabecalho = formulario.querySelector("header.char-header .char-details");
  if (!cabecalho || !foco || foco.max <= 0) return;

  const { linha, pontos } = desenharReserva(ator);
  cabecalho.append(linha);
  if (!ficha.isEditable) return;

  const mudar = (delta) => {
    const novo = Math.clamp(foco.value + delta, 0, foco.max);
    if (novo !== foco.value) ator.update({ "system.resources.focus.value": novo });
  };
  pontos.addEventListener("click", () => mudar(1));
  pontos.addEventListener("contextmenu", (evento) => {
    evento.preventDefault();
    mudar(-1);
  });
}

export function instalarFicha() {
  if (!fichaAdaptada()) return;
  document.body.classList.add(CLASSE_DO_CORPO);

  Hooks.on("renderCharacterSheetPF2e", (ficha, html) => {
    try {
      ajustarFichaDePersonagem(ficha, html[0] ?? html);
    } catch (erro) {
      console.error(`${MODULO} | não foi possível ajustar a ficha de ${ficha.actor?.name}`, erro);
    }
  });
}
