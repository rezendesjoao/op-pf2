/** One Piece PF2e: ponto de entrada do módulo. */

import { MODULO, idDe, uuid } from "./constantes.mjs";
import { aplicarConfiguracao, desfazerConfiguracao, oferecerConfiguracao, registrarConfiguracoes } from "./configuracao.mjs";
import { conferirCompendios, construirCompendios } from "./construtor.mjs";
import { filtrarNavegadorDeTalentos, instalarSecoesPorPersonagem, ocultarOficiaisDoSeletor } from "./restricoes.mjs";

Hooks.once("init", () => {
  registrarConfiguracoes();
  instalarSecoesPorPersonagem();
});

// No cenário, os Pontos Heroicos se chamam Pontos de Vontade.
Hooks.once("i18nInit", () => {
  foundry.utils.setProperty(game.i18n.translations, "PF2E.Actor.Resource.HeroPoints", "Pontos de Vontade");
});

Hooks.once("ready", async () => {
  const modulo = game.modules.get(MODULO);
  modulo.api = { construirCompendios, aplicarConfiguracao, desfazerConfiguracao, idDe, uuid };

  if (game.settings.get(MODULO, "restringirOpcoes")) {
    ocultarOficiaisDoSeletor();
    filtrarNavegadorDeTalentos();
  }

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

  await oferecerConfiguracao();
});
