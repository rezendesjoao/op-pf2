/** One Piece PF2e: ponto de entrada do módulo. */

import { MODULO, idDe, uuid } from "./constantes.mjs";
import {
  aplicarConfiguracao,
  desfazerConfiguracao,
  oferecerConfiguracao,
  oferecerPortugues,
  registrarConfiguracoes,
} from "./configuracao.mjs";
import { conferirCompendios, construirCompendios } from "./construtor.mjs";
import { filtrarNavegadorDeTalentos, instalarSecoesPorPersonagem, ocultarOficiaisDoSeletor } from "./restricoes.mjs";
import { instalarFicha, removerPericiasDeMagia, trocarTextos, trocarTextosDaFicha } from "./ficha.mjs";
import { instalarBelly, trocarTextosDeBelly } from "./belly.mjs";
import { atualizarTextosDasFichas } from "./fichas.mjs";
import { instalarComerFruta, instalarPainelDaFruta, migrarDonsAntigos } from "./frutas.mjs";

Hooks.once("init", () => {
  registrarConfiguracoes();
  removerPericiasDeMagia();
  instalarSecoesPorPersonagem();
});

Hooks.once("i18nInit", () => {
  // No cenário, os Pontos Heroicos se chamam Pontos de Vontade.
  trocarTextos({ "PF2E.Actor.Resource.HeroPoints": "Pontos de Vontade" });
  trocarTextosDaFicha();
  trocarTextosDeBelly();
});

// Com o Babele ligado, o módulo entrega a tradução dos itens oficiais que a tradução da comunidade
// (pathfinder-2e-pt-br) ainda não cobre: características e talentos das classes do cenário, ações e efeitos.
Hooks.once("babele.init", (babele) => {
  babele.register({ module: MODULO, lang: "pt-BR", dir: "traducoes/pt-BR" });
});

Hooks.once("setup", () => {
  instalarFicha();
  instalarBelly();
  instalarComerFruta();
  instalarPainelDaFruta();
});

Hooks.once("ready", async () => {
  const modulo = game.modules.get(MODULO);
  modulo.api = { construirCompendios, aplicarConfiguracao, desfazerConfiguracao, atualizarTextosDasFichas, idDe, uuid };

  const restringir = game.settings.get(MODULO, "restringirOpcoes");
  if (restringir) ocultarOficiaisDoSeletor();
  filtrarNavegadorDeTalentos(restringir);

  oferecerPortugues();

  if (!game.user.isGM) return;

  const { ausentes, vazios } = await conferirCompendios();
  if (ausentes.length > 0) {
    // Acontece quando o módulo é ligado com o mundo já aberto: o servidor só carrega os compêndios ao abrir o mundo.
    ui.notifications.warn(
      "One Piece PF2e: os compêndios do módulo ainda não foram carregados. Volte à tela de Setup e abra o mundo de novo.",
      { permanent: true },
    );
    return;
  }
  if (vazios.length > 0) {
    ui.notifications.warn(
      `One Piece PF2e: há compêndios vazios (${vazios.join(", ")}). Rode game.modules.get("${MODULO}").api.construirCompendios() no console para montá-los.`,
      { permanent: true },
    );
    return;
  }

  await migrarDonsAntigos();
  await oferecerConfiguracao();
});
