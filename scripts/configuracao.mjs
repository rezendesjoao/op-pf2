/**
 * Configuração do cenário: o que o módulo muda nas configurações do mundo.
 *
 * - Haki latente: liga a variante oficial Automatic Bonus Progression.
 * - Poder e Haki: duas seções de talentos na ficha, pela configuração "campaignFeatSections" do PF2e.
 * - Compêndios oficiais de ancestralidade, herança, classe, biografia e divindade: escondidos dos jogadores.
 *
 * Nada disso é aplicado sem o Mestre confirmar, e desfazerConfiguracao() devolve os valores padrão.
 */

import { MODULO } from "./constantes.mjs";

/** Mude este número quando a configuração mudar, para o módulo oferecer aplicar de novo. */
const VERSAO_DA_CONFIGURACAO = "1";

export const ID_SECAO_PODER = "poder";
export const ID_SECAO_HAKI = "haki";

/** Compêndios do sistema que os jogadores deixam de ver: tudo o que tem versão própria no cenário. */
export const COMPENDIOS_OFICIAIS_OCULTOS = [
  "pf2e.ancestries",
  "pf2e.heritages",
  "pf2e.classes",
  "pf2e.backgrounds",
  "pf2e.deities",
];

/**
 * As duas seções de talentos do cenário, no formato que o PF2e usa para os grupos de talentos da ficha.
 * Poder: 1º nível e todo nível par. Haki: os três talentos básicos de quem não segue o caminho do Haki.
 */
export function secoesDoCenario() {
  return [
    {
      id: ID_SECAO_PODER,
      label: "Poder",
      supported: ["class"],
      filter: { traits: ["poder", "akuma", "haki", "garra", "archetype"], conjunction: "or" },
      slots: [
        {
          id: `${ID_SECAO_PODER}-1`,
          level: 1,
          label: "1",
          placeholder: "Caminho do Haki ou Técnica e Ciência (a Akuma no Mi se come pelo item)",
          filter: { traits: ["poder"] },
        },
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
      ],
    },
    {
      id: ID_SECAO_HAKI,
      label: "Haki",
      supported: ["class"],
      filter: { traits: ["haki"], omitTraits: ["haki-avancado"] },
      slots: [
        { id: `${ID_SECAO_HAKI}-9`, level: 9, label: "9", placeholder: "Despertar: Matoi ou Kehai" },
        { id: `${ID_SECAO_HAKI}-13`, level: 13, label: "13", placeholder: "Talento de Haki básico" },
        { id: `${ID_SECAO_HAKI}-17`, level: 17, label: "17", placeholder: "Talento de Haki básico" },
      ],
    },
  ];
}

export function registrarConfiguracoes() {
  game.settings.register(MODULO, "restringirOpcoes", {
    name: "Restringir as opções ao cenário",
    hint: "Na criação de personagem, mostra só as ancestralidades, heranças, classes e Funções do One Piece PF2e, e tira do navegador de talentos o que não existe no cenário (talentos de outras ancestralidades, de classes conjuradoras e de arquétipos fora da lista).",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
    requiresReload: true,
  });

  game.settings.register(MODULO, "adaptarFicha", {
    name: "Adaptar a ficha ao cenário",
    hint: "Tira da ficha o que o cenário não usa (divindade, idiomas, gênero e pronomes, aba da Sociedade Pathfinder), troca os termos de magia por técnicas e Reserva de Haki, e mostra o dinheiro em Belly.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
    requiresReload: true,
  });

  game.settings.register(MODULO, "bellyPorPecaDeOuro", {
    name: "Belly por peça de ouro",
    hint: "Quanto vale, em Belly, 1 peça de ouro dos preços oficiais. Com 10.000, uma espada de 1 peça de ouro custa ฿ 10.000 e o dinheiro inicial de 15 peças de ouro vira ฿ 150.000. O menor valor que a ficha guarda é 1 peça de cobre, isto é, um centésimo desta taxa.",
    scope: "world",
    config: true,
    type: Number,
    default: 10000,
    requiresReload: true,
  });

  // Por navegador: se este jogador já respondeu à oferta de trocar a interface para português.
  game.settings.register(MODULO, "idiomaOferecido", {
    scope: "client",
    config: false,
    type: Boolean,
    default: false,
  });

  game.settings.register(MODULO, "versaoDaConfiguracao", {
    scope: "world",
    config: false,
    type: String,
    default: "",
  });
}

const ehSecaoDoCenario = (secao) => secao?.id === ID_SECAO_PODER || secao?.id === ID_SECAO_HAKI;

/** Aplica a configuração do cenário a este mundo. */
export async function aplicarConfiguracao() {
  if (!game.user.isGM) return ui.notifications.warn("Só o Mestre pode aplicar a configuração do cenário.");

  await game.settings.set("pf2e", "automaticBonusVariant", "ABPRulesAsWritten");
  await game.settings.set("pf2e", "freeArchetypeVariant", false);

  const outras = (game.settings.get("pf2e", "campaignFeatSections") ?? []).filter((secao) => !ehSecaoDoCenario(secao));
  await game.settings.set("pf2e", "campaignFeatSections", [...outras, ...secoesDoCenario()]);

  for (const id of COMPENDIOS_OFICIAIS_OCULTOS) {
    await game.packs.get(id)?.configure({ ownership: { PLAYER: "NONE", TRUSTED: "NONE", ASSISTANT: "OWNER" } });
  }

  await game.settings.set(MODULO, "versaoDaConfiguracao", VERSAO_DA_CONFIGURACAO);
  ui.notifications.info(
    "One Piece PF2e: configuração aplicada. Haki latente (Automatic Bonus Progression) ligado, seções Poder e Haki na ficha, e compêndios oficiais de ancestralidade, herança, classe, biografia e divindade escondidos dos jogadores.",
    { permanent: true },
  );
}

/** Devolve as configurações que o módulo mudou aos valores padrão do PF2e. */
export async function desfazerConfiguracao() {
  if (!game.user.isGM) return ui.notifications.warn("Só o Mestre pode desfazer a configuração do cenário.");

  await game.settings.set("pf2e", "automaticBonusVariant", "noABP");
  const outras = (game.settings.get("pf2e", "campaignFeatSections") ?? []).filter((secao) => !ehSecaoDoCenario(secao));
  await game.settings.set("pf2e", "campaignFeatSections", outras);

  for (const id of COMPENDIOS_OFICIAIS_OCULTOS) {
    await game.packs.get(id)?.configure({ ownership: { PLAYER: "OBSERVER", TRUSTED: "OBSERVER", ASSISTANT: "OWNER" } });
  }

  await game.settings.set(MODULO, "versaoDaConfiguracao", `recusada-${VERSAO_DA_CONFIGURACAO}`);
  ui.notifications.info("One Piece PF2e: configuração desfeita. As variantes e os compêndios voltaram ao padrão do PF2e.");
}

/**
 * O idioma da interface é escolha de cada navegador, e o Foundry começa em inglês. Com as traduções ligadas
 * no mundo, o módulo oferece uma vez a troca para português, para ninguém jogar com a ficha pela metade.
 */
export async function oferecerPortugues() {
  if (game.i18n.lang === "pt-BR" || game.settings.get(MODULO, "idiomaOferecido")) return;
  const idiomas = game.settings.settings.get("core.language")?.choices ?? {};
  if (!("pt-BR" in idiomas) && !game.modules.get("pt-BR")?.active && !game.modules.get("pathfinder-2e-pt-br")?.active) return;

  const aceitou = await foundry.applications.api.DialogV2.confirm({
    window: { title: "One Piece PF2e: interface em português" },
    content: `
      <div class="op-pf2-aviso">
        <p>Este mundo tem a ficha, os talentos e as regras em português, mas o seu Foundry está em outro idioma.</p>
        <p>Trocar o idioma deste navegador para <strong>Português (Brasil)</strong>? A página recarrega em seguida.</p>
        <p>Dá para mudar depois em Configurações → Idioma.</p>
      </div>`,
    yes: { label: "Usar português" },
    no: { label: "Deixar como está" },
    rejectClose: false,
  });
  if (aceitou === null || aceitou === undefined) return; // fechou sem responder: pergunta de novo na próxima vez
  await game.settings.set(MODULO, "idiomaOferecido", true);
  if (aceitou !== true) return;
  await game.settings.set("core", "language", "pt-BR");
  window.location.reload();
}

/** Na primeira vez que o Mestre abre o mundo com o módulo ligado, pergunta se aplica a configuração. */
export async function oferecerConfiguracao() {
  if (!game.user.isGM) return;
  const versao = game.settings.get(MODULO, "versaoDaConfiguracao");
  if (versao === VERSAO_DA_CONFIGURACAO || versao === `recusada-${VERSAO_DA_CONFIGURACAO}`) return;

  const aceitou = await foundry.applications.api.DialogV2.confirm({
    window: { title: "One Piece PF2e: configurar este mundo" },
    content: `
      <div class="op-pf2-aviso">
        <p>Aplicar a configuração do cenário One Piece neste mundo?</p>
        <ul>
          <li><strong>Haki latente:</strong> liga a variante oficial Automatic Bonus Progression.</li>
          <li><strong>Poder e Haki:</strong> cria as duas seções de talentos na ficha dos personagens.</li>
          <li><strong>Compêndios oficiais</strong> de ancestralidade, herança, classe, biografia e divindade: ficam escondidos dos jogadores.</li>
        </ul>
        <p>Dá para desfazer depois pela macro “OP: desfazer a configuração do cenário”.</p>
      </div>`,
    yes: { label: "Aplicar" },
    no: { label: "Agora não" },
    rejectClose: false,
  });

  // Fechar a janela sem responder não conta como recusa: a pergunta volta na próxima vez.
  if (aceitou === true) await aplicarConfiguracao();
  else if (aceitou === false) await game.settings.set(MODULO, "versaoDaConfiguracao", `recusada-${VERSAO_DA_CONFIGURACAO}`);
}
