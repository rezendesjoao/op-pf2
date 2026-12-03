/** Haki, talentos de garra, as entradas dos caminhos do Poder e a Vontade de Rei. */

import {
  A1,
  A3,
  C,
  DURACAO,
  PACOTES,
  acao,
  efeito,
  oficial,
  paragrafos,
  talento,
  uuid,
} from "./fabrica.mjs";

const HAKI = PACOTES.haki;
const EFE = PACOTES.efeitos;
const DAD = PACOTES.dadivas;

/** A Reserva de Haki nasce com 1 ponto no Despertar (Matoi ou Kehai), sem somar em dobro se você tiver os dois. */
const RESERVA_DO_DESPERTAR = {
  key: "ActiveEffectLike",
  mode: "upgrade",
  path: "system.resources.focus.max",
  value: 1,
  priority: 5,
};

/** Cada talento com custo em pontos aumenta a Reserva em 1 (o sistema já limita a 3). */
const MAIS_UM_PONTO = {
  key: "ActiveEffectLike",
  mode: "add",
  path: "system.resources.focus.max",
  value: 1,
  priority: 10,
};

const CUSTO = "<strong>Custo</strong> 1 ponto da Reserva de Haki";

const IMG = {
  armamento: "icons/magic/defensive/armor-stone-skin.webp",
  observacao: "icons/magic/perception/third-eye-blue-red.webp",
};

/* -------------------------------------------- */
/*  Entradas dos caminhos do Poder              */
/* -------------------------------------------- */

const ARQUETIPOS = [
  ["Arte do Clima — Kineticist", "Kineticist Dedication"],
  ["Engenhocas — Unexpected Sharpshooter", "Unexpected Sharpshooter Dedication"],
  ["Ciborgue — Inventor", "Inventor Dedication"],
  ["Ciborgue — Sterling Dynamo", "Sterling Dynamo Dedication"],
  ["Luta de Rua — Wrestler", "Wrestler Dedication"],
  ["Luta de Rua — Martial Artist", "Martial Artist Dedication"],
  ["Rokushiki — Monk", "Monk Dedication"],
  ["Médico de bordo — Medic", "Medic Dedication"],
  ["Líder nato — Marshal", "Marshal Dedication"],
  ["Abordagem de navio — Pirate", "Pirate Dedication"],
  ["Espada e punho — Spirit Warrior", "Spirit Warrior Dedication"],
  ["Caçador de recompensas — Bounty Hunter", "Bounty Hunter Dedication"],
  ["Batedor — Scout", "Scout Dedication"],
  ["Piloto — Trick Driver", "Trick Driver Dedication"],
  ["Artilheiro — Artillerist", "Artillerist Dedication"],
  ["Cozinheiro andarilho — Wandering Chef", "Wandering Chef Dedication"],
  ["Mecânico — Vehicle Mechanic", "Vehicle Mechanic Dedication"],
  ["Celebridade — Celebrity", "Celebrity Dedication"],
  ["Arqueólogo — Archaeologist", "Archaeologist Dedication"],
  ["Segunda arte: Guerreiro — Fighter", "Fighter Dedication"],
  ["Segunda arte: Fanfarrão — Swashbuckler", "Swashbuckler Dedication"],
  ["Segunda arte: Brutamontes — Barbarian", "Barbarian Dedication"],
  ["Segunda arte: Atirador — Gunslinger", "Gunslinger Dedication"],
  ["Segunda arte: Caçador — Ranger", "Ranger Dedication"],
  ["Segunda arte: Trapaceiro — Rogue", "Rogue Dedication"],
  ["Segunda arte: Estudioso — Investigator", "Investigator Dedication"],
  ["Segunda arte: Cientista — Alchemist", "Alchemist Dedication"],
  ["Segunda arte: Comandante — Commander", "Commander Dedication"],
  ["Segunda arte: Guardião — Guardian", "Guardian Dedication"],
];

const entradas = [
  talento({
    chave: "caminho-do-haki",
    nome: "Caminho do Haki",
    categoria: "class",
    nivel: 1,
    tracos: ["poder", "haki"],
    img: "icons/magic/control/silhouette-aura-energy.webp",
    descricao: paragrafos(
      "<em>O caminho de quem não comeu uma Akuma no Mi e quer ser especialista em Haki, como Shanks e Zoro.</em> Haki forte e Akuma no Mi não andam juntos: quem segue este caminho nunca comeu uma fruta.",
      "<strong>Vontade Indomável (1º nível).</strong> Você começa cada sessão com 2 Pontos de Vontade em vez de 1. Uma vez por dia, você usa o Lampejo de Haki sem gastar ponto: até o fim do turno, seus Golpes contam como Golpes com Matoi.",
      "<strong>Talentos de garra (2º e 4º níveis).</strong> Em cada um desses níveis, o espaço de Poder recebe um talento de garra.",
      "<strong>Despertar precoce (5º nível).</strong> Você desperta o Haki quatro níveis antes dos outros: ganha a Reserva de Haki, com 1 ponto, e o primeiro talento, que é sempre <strong>Matoi</strong> ou <strong>Kehai</strong>.",
      "<strong>Talentos de Haki (6º, 8º, 10º, 12º, 14º, 16º, 18º e 20º níveis).</strong> Em cada um desses níveis, o espaço de Poder recebe um talento de Haki à sua escolha, do seu nível ou menor. Só você alcança os talentos avançados.",
      "Se você comer uma fruta no meio da campanha, o Haki que já tem fica, inclusive o avançado. O caminho para de crescer e a trilha da fruta assume, pela regra de troca de caminho.",
      `<em>No Foundry: no 5º nível, a ficha abre um espaço “Haki” para o talento do Despertar. Use o efeito @UUID[${uuid(EFE, "lampejo-de-haki")}]{Lampejo de Haki} para o lampejo diário.</em>`,
    ),
  }),

  talento({
    chave: "tecnica-e-ciencia",
    nome: "Técnica e Ciência",
    categoria: "class",
    nivel: 1,
    tracos: ["poder"],
    img: "icons/skills/melee/drill-heavy-earth.webp",
    descricao: paragrafos(
      "<em>O caminho de quem não comeu uma Akuma no Mi e aposta em engenho ou numa segunda arte: ciborgue, Clima-Tact, engenhocas, Rokushiki.</em>",
      "Funciona como a variante oficial Free Archetype: você escolhe um arquétipo oficial, recebe a dedicação dele já no 1º nível e, em cada nível par, o espaço de Poder recebe um talento desse arquétipo.",
      "<ul><li><strong>Arte do Clima</strong> (Nami): impulsos de ar e água do Kineticist, que exigem o Clima-Tact na mão.</li><li><strong>Engenhocas</strong> (Usopp): Unexpected Sharpshooter, munição alquímica e dials.</li><li><strong>Ciborgue</strong> (Kuma, Queen): arquétipo do Inventor ou Sterling Dynamo.</li><li><strong>Luta de Rua</strong> (Franky): Wrestler ou Martial Artist.</li><li><strong>Rokushiki</strong> (CP9, oficiais da Marinha): seis técnicas, uma por talento, nas peças do Monk: Qi Rush (Soru), Wind Jump (Geppo), Ironblood Stance (Tekkai), Wild Winds Stance (Rankyaku), Deflect Projectile (Kami-e) e Qi Blast (Rokuogan).</li><li><strong>Médico de bordo</strong> (Chopper, Law): Medic.</li><li><strong>Líder nato</strong> (capitães e oficiais): Marshal.</li></ul>",
      "Você tem Haki básico: três talentos, nos níveis 9, 13 e 17.",
      "<em>No Foundry: ao pôr este talento na ficha, escolha o arquétipo; a dedicação entra junto.</em>",
    ),
    regras: [
      {
        key: "ChoiceSet",
        flag: "arquetipo",
        prompt: "Técnica e Ciência: escolha o arquétipo",
        choices: ARQUETIPOS.map(([label, nome]) => ({ label, value: oficial("feats-srd", nome) })),
      },
      { key: "GrantItem", uuid: "{item|flags.system.rulesSelections.arquetipo}" },
    ],
  }),
];

/* -------------------------------------------- */
/*  Talentos de garra                           */
/* -------------------------------------------- */

const garra = (d) => talento({ categoria: "class", nivel: 2, tracos: ["garra"], prerequisitos: ["Caminho do Haki"], ...d });

const talentosDeGarra = [
  garra({
    chave: "eu-nao-vou-cair-aqui",
    nome: "Eu Não Vou Cair Aqui",
    acoes: "reacao",
    frequencia: { max: 1, per: "day" },
    img: "icons/skills/wounds/injury-pain-body-orange.webp",
    descricao: paragrafos(
      "<strong>Acionamento</strong> você seria reduzido a 0 Pontos de Vida, mas não morreria na hora",
      `Você se recusa a cair. Você evita ser nocauteado e fica com 1 Ponto de Vida, e a sua condição ${C.ferido} aumenta em 1.`,
    ),
  }),
  garra({
    chave: "nada-aconteceu",
    nome: "Nada Aconteceu",
    img: "icons/skills/wounds/blood-drip-droplet-red.webp",
    descricao: paragrafos(`Você só morre ao chegar a ${C.morrendo} 5, em vez de morrendo 4.`),
    regras: [{ key: "ActiveEffectLike", mode: "upgrade", path: "system.attributes.dying.max", value: 5 }],
  }),
  garra({
    chave: "corpo-forjado-no-treino",
    nome: "Corpo Forjado no Treino",
    img: "icons/magic/control/buff-strength-muscle-damage-orange.webp",
    descricao: paragrafos(
      "Seus Pontos de Vida máximos aumentam em um valor igual ao seu nível. Não se acumula com o talento geral Toughness.",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "hp",
        value: "@actor.level",
        label: "Corpo Forjado no Treino",
        predicate: [{ not: "feat:toughness" }],
      },
    ],
  }),
  garra({
    chave: "come-dorme-e-sara",
    nome: "Come, Dorme e Sara",
    img: "icons/consumables/fruit/apple-ripe-red.webp",
    descricao: paragrafos(
      "Você recupera o dobro de Pontos de Vida ao descansar. Quando obtém um sucesso em um salvamento de Fortitude contra uma doença ou um veneno em andamento, você reduz o estágio em 2, ou em 1 se for um veneno virulento; em um sucesso crítico, reduz em 3, ou em 2 se for virulento. Não se acumula com o talento geral Fast Recovery.",
    ),
    regras: [
      {
        key: "ActiveEffectLike",
        mode: "add",
        path: "system.attributes.hp.recoveryMultiplier",
        value: 1,
        predicate: [{ not: "feat:fast-recovery" }],
      },
    ],
  }),
  garra({
    chave: "instinto-de-luta",
    nome: "Instinto de Luta",
    img: "icons/skills/melee/weapons-crossed-swords-yellow.webp",
    descricao: paragrafos("Você recebe +2 de bônus de circunstância nas rolagens de iniciativa."),
    regras: [{ key: "FlatModifier", selector: "initiative", type: "circumstance", value: 2, label: "Instinto de Luta" }],
  }),
  garra({
    chave: "vontade-que-nao-dobra",
    nome: "Vontade que Não Dobra",
    img: "icons/magic/control/silhouette-hold-change-blue.webp",
    descricao: paragrafos(
      "Quando você obtém um sucesso em um salvamento contra um efeito mental que tente controlar diretamente as suas ações, você obtém um sucesso crítico.",
    ),
    regras: [
      {
        key: "AdjustDegreeOfSuccess",
        selector: "will",
        type: "save",
        adjustment: { success: "one-degree-better" },
        predicate: ["mental", "inflicts:controlled"],
      },
    ],
  }),
];

/* -------------------------------------------- */
/*  Talentos de Haki                            */
/* -------------------------------------------- */

const basico = (d) => talento({ categoria: "class", tracos: ["haki"], ...d });
const avancado = (d) =>
  talento({ categoria: "class", tracos: ["haki", "haki-avancado"], prerequisitos: ["Caminho do Haki"], ...d });

const talentosDeHaki = [
  /* ----- Armamento (Busoshoku) ----- */
  basico({
    chave: "matoi",
    nome: "Matoi (Revestimento)",
    nivel: 5,
    img: IMG.armamento,
    descricao: paragrafos(
      "<em>Busoshoku, básico. Um dos dois talentos do Despertar.</em>",
      "Seus Golpes e suas técnicas físicas atravessam a intangibilidade de um Logia e ignoram as imunidades de corpo de uma Akuma no Mi. A resistência de couro de uma Zoan continua valendo: só o Ryuo passa por ela.",
      "Ao despertar, você ganha a Reserva de Haki, com 1 ponto. Ela usa as regras de pontos de foco: Recuperar o Fôlego (Refocus) leva 10 minutos e devolve 1 ponto. Matoi é passivo e continua funcionando com a Reserva zerada.",
    ),
    regras: [{ key: "RollOption", domain: "all", option: "haki:matoi" }, RESERVA_DO_DESPERTAR],
  }),
  basico({
    chave: "koka",
    nome: "Koka (Endurecimento)",
    nivel: 6,
    acoes: 1,
    img: "icons/skills/melee/unarmed-punch-fist-white.webp",
    descricao: paragrafos(
      "<em>Busoshoku, básico.</em>",
      CUSTO,
      "Você endurece o punho, a perna ou a lâmina. Faça um Golpe, ou uma atividade de Golpes de 1 ação, como a Rajada de Golpes. Você recebe +1 de bônus de estado nas jogadas de ataque, e os Golpes causam 1d6 de dano adicional. São 2d6 a partir do 9º nível e 3d6 a partir do 17º.",
      "<em>No Foundry: ligue a opção “Koka” antes de atacar e desligue depois.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "all", option: "koka", toggleable: true, label: "Koka (1 ponto de Haki)" },
      { key: "FlatModifier", selector: "strike-attack-roll", type: "status", value: 1, label: "Koka", predicate: ["koka"] },
      {
        key: "DamageDice",
        selector: "strike-damage",
        diceNumber: "ternary(gte(@actor.level,17),3,ternary(gte(@actor.level,9),2,1))",
        dieSize: "d6",
        label: "Koka",
        predicate: ["koka"],
      },
      MAIS_UM_PONTO,
    ],
  }),
  basico({
    chave: "koka-zenshin",
    nome: "Koka: Zenshin (Corpo Endurecido)",
    nivel: 8,
    acoes: "reacao",
    img: "icons/magic/defensive/armor-shield-barrier-steel.webp",
    descricao: paragrafos(
      "<em>Busoshoku, básico.</em>",
      CUSTO,
      "<strong>Acionamento</strong> você sofreria dano físico de um golpe",
      "Você endurece o corpo inteiro. Você ganha resistência ao dano físico desse golpe igual a 2 + o seu nível.",
    ),
    regras: [MAIS_UM_PONTO],
  }),
  avancado({
    chave: "ryuo",
    nome: "Ryuo (Emissão)",
    nivel: 12,
    img: "icons/magic/air/air-burst-spiral-large-blue.webp",
    descricao: paragrafos(
      "<em>Busoshoku, avançado.</em>",
      "<strong>Passivo.</strong> Seus Golpes ignoram a resistência de couro de uma Zoan e as outras resistências físicas que venham de fruta.",
      `<strong>Onda de Ryuo</strong> ${A1} a ${A3} · ${CUSTO}. Você solta o Haki para fora do corpo num cone de força: @Template[cone|distance:15]{15 pés} com 1 ação, @Template[cone|distance:30]{30 pés} com 2 ações ou @Template[cone|distance:60]{60 pés} com 3 ações. Cada criatura sofre @Damage[(5+floor((@actor.level-12)/2))d6[force]|options:area-damage]{5d6}, @Damage[(6+floor((@actor.level-12)/2))d6[force]|options:area-damage]{6d6} ou @Damage[(7+floor((@actor.level-12)/2))d6[force]|options:area-damage]{7d6} de dano de força, conforme as ações gastas, com salvamento básico de @Check[fortitude|against:class|basic|options:area-effect]{Fortitude} contra a sua CD de classe. Quem falhar é empurrado 5 pés, ou 10 pés em uma falha crítica. O dano aumenta em 1d6 a cada dois níveis depois do 12º.`,
    ),
    regras: [{ key: "RollOption", domain: "all", option: "haki:ryuo" }, MAIS_UM_PONTO],
  }),
  avancado({
    chave: "naibu-hakai",
    nome: "Naibu Hakai (Destruição Interna)",
    nivel: 16,
    acoes: 2,
    img: "icons/magic/unholy/strike-body-explode-disintegrate.webp",
    descricao: paragrafos(
      "<em>Busoshoku, avançado.</em>",
      CUSTO,
      `O Haki entra no alvo e quebra por dentro. Faça um Golpe corpo a corpo que ignora toda resistência e toda Dureza. Se acertar, ele causa 4d6 de dano adicional, e o alvo faz um salvamento de @Check[fortitude|against:class]{Fortitude} contra a sua CD de classe: fica ${C.atordoado(1)} em uma falha, ou ${C.atordoado(3)} em uma falha crítica.`,
      "<em>No Foundry: ligue a opção “Naibu Hakai” antes de rolar o dano.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "damage", option: "naibu-hakai", toggleable: true, label: "Naibu Hakai (1 ponto de Haki)" },
      { key: "DamageDice", selector: "melee-strike-damage", diceNumber: 4, dieSize: "d6", label: "Naibu Hakai", predicate: ["naibu-hakai"] },
      MAIS_UM_PONTO,
    ],
  }),
  avancado({
    chave: "busoshoku-kiwami",
    nome: "Busoshoku: Kiwami (Armamento Supremo)",
    nivel: 20,
    img: "icons/skills/melee/strike-sword-steel-yellow.webp",
    descricao: paragrafos("<em>Busoshoku, avançado.</em>", "Todos os seus Golpes ignoram 10 pontos de qualquer resistência."),
  }),

  /* ----- Observação (Kenbunshoku) ----- */
  basico({
    chave: "kehai",
    nome: "Kehai (Presença)",
    nivel: 5,
    img: IMG.observacao,
    descricao: paragrafos(
      "<em>Kenbunshoku, básico. Um dos dois talentos do Despertar.</em>",
      "Você sente criaturas vivas a até 30 pés como sentido impreciso, mesmo atrás de paredes ou invisíveis.",
      "Ao despertar, você ganha a Reserva de Haki, com 1 ponto. Ela usa as regras de pontos de foco: Recuperar o Fôlego (Refocus) leva 10 minutos e devolve 1 ponto. Kehai é passivo e continua funcionando com a Reserva zerada.",
    ),
    regras: [
      { key: "Sense", selector: "lifesense", acuity: "imprecise", range: 30, predicate: [{ not: "feat:shikaku-nashi" }] },
      { key: "Sense", selector: "lifesense", acuity: "imprecise", range: 60, predicate: ["feat:shikaku-nashi"] },
      RESERVA_DO_DESPERTAR,
    ],
  }),
  basico({
    chave: "sakiyomi",
    nome: "Sakiyomi (Antecipar)",
    nivel: 6,
    acoes: "reacao",
    img: "icons/magic/defensive/illusion-evasion-echo-purple.webp",
    descricao: paragrafos(
      "<em>Kenbunshoku, básico.</em>",
      "<strong>Acionamento</strong> você é alvo de um ataque de uma criatura que você percebe",
      "Você lê o golpe antes de ele sair. Você recebe +2 de bônus de circunstância na CA contra esse ataque.",
      "<em>No Foundry: ligue a opção “Sakiyomi” quando usar a reação e desligue depois do ataque.</em>",
    ),
    regras: [
      { key: "RollOption", option: "sakiyomi", toggleable: true, label: "Sakiyomi (reação)" },
      { key: "FlatModifier", selector: "ac", type: "circumstance", value: 2, label: "Sakiyomi", predicate: ["sakiyomi"] },
    ],
  }),
  basico({
    chave: "shikaku-nashi",
    nome: "Shikaku Nashi (Sem Ponto Cego)",
    nivel: 8,
    img: "icons/magic/perception/eye-ringed-glow-angry-small-teal.webp",
    descricao: paragrafos(
      "<em>Kenbunshoku, básico.</em>",
      `Você não fica ${C.desprevenido} contra criaturas escondidas, não detectadas ou flanqueando, se forem do seu nível ou menor. Kehai passa a alcançar 60 pés.`,
    ),
    regras: [{ key: "ActiveEffectLike", mode: "override", path: "system.attributes.flanking.offGuardable", value: "@actor.level" }],
  }),
  basico({
    chave: "sen-no-sen",
    nome: "Sen no Sen (Golpe Previsto)",
    nivel: 10,
    acoes: 1,
    img: "icons/magic/perception/eye-slit-red-orange.webp",
    descricao: paragrafos(
      "<em>Kenbunshoku, básico.</em>",
      CUSTO,
      "Você enxerga onde o alvo vai estar. Seu próximo ataque neste turno rola duas vezes e fica com o melhor resultado, e ignora ocultação. É um efeito de fortuna.",
      "<em>No Foundry: ligue a opção “Sen no Sen” antes do ataque e desligue depois.</em>",
    ),
    regras: [
      { key: "RollOption", option: "sen-no-sen", toggleable: true, label: "Sen no Sen (1 ponto de Haki)" },
      { key: "RollTwice", selector: "attack-roll", keep: "higher", predicate: ["sen-no-sen"] },
      MAIS_UM_PONTO,
    ],
  }),
  avancado({
    chave: "mikiri",
    nome: "Mikiri (Ler o Golpe)",
    nivel: 12,
    acoes: "reacao",
    img: "icons/magic/perception/eye-ringed-glow-angry-teal.webp",
    descricao: paragrafos(
      "<em>Kenbunshoku, avançado.</em>",
      "<strong>Acionamento</strong> uma criatura que você percebe ataca você",
      "O ataque mira a sua CD de Percepção em vez da sua CA.",
    ),
  }),
  avancado({
    chave: "mirai-shi",
    nome: "Mirai-shi (Visão do Futuro)",
    nivel: 16,
    acoes: "reacao",
    img: "icons/magic/perception/orb-eye-scrying.webp",
    descricao: paragrafos(
      "<em>Kenbunshoku, avançado.</em>",
      CUSTO,
      "<strong>Acionamento</strong> uma criatura acerta você com um ataque",
      "Você já tinha visto esse golpe. A criatura rola o ataque de novo e fica com o pior resultado. É um efeito de infortúnio.",
    ),
    regras: [MAIS_UM_PONTO],
  }),
  avancado({
    chave: "mirai-shi-kiwami",
    nome: "Mirai-shi: Kiwami (Futuro Constante)",
    nivel: 20,
    acoes: 1,
    img: "icons/magic/perception/orb-crystal-ball-scrying-blue.webp",
    descricao: paragrafos(
      "<em>Kenbunshoku, avançado.</em>",
      CUSTO,
      `Por 1 minuto, você tem os efeitos da magia <em>foresight</em>: não fica ${C.desprevenido} e, uma vez por rodada, faz um inimigo rolar duas vezes contra você e ficar com o pior resultado.`,
    ),
    regras: [MAIS_UM_PONTO],
  }),
];

/* -------------------------------------------- */
/*  Lampejo de Haki                             */
/* -------------------------------------------- */

const lampejo = [
  acao({
    chave: "lampejo-de-haki",
    nome: "Lampejo de Haki",
    acoes: "livre",
    categoria: "offensive",
    tracos: [],
    img: "icons/magic/control/silhouette-aura-energy.webp",
    efeitoProprio: { uuid: uuid(EFE, "lampejo-de-haki"), name: "Efeito: Lampejo de Haki" },
    descricao: paragrafos(
      "<strong>Custo</strong> 1 Ponto de Vontade (Ponto Heroico)",
      "<em>A resposta de quem ainda não despertou o Haki diante de um Logia.</em> Até o fim do seu turno, seus Golpes contam como Golpes com Matoi: atravessam a intangibilidade de um Logia e ignoram as imunidades de corpo de uma Akuma no Mi.",
      "Quem segue o Caminho do Haki usa o Lampejo uma vez por dia sem gastar ponto.",
    ),
  }),
];

const efeitos = [
  efeito({
    chave: "lampejo-de-haki",
    nome: "Efeito: Lampejo de Haki",
    img: "icons/magic/control/silhouette-aura-energy.webp",
    duracao: DURACAO.fimDoTurno,
    descricao: paragrafos("Até o fim do seu turno, seus Golpes contam como Golpes com Matoi."),
    regras: [{ key: "RollOption", domain: "all", option: "haki:matoi" }],
  }),
];

/* -------------------------------------------- */
/*  Dádivas do Mestre: Vontade de Rei           */
/* -------------------------------------------- */

const dadiva = (d) => talento({ categoria: "bonus", tracos: [], raridade: "unique", ...d });

const dadivas = [
  dadiva({
    chave: "vontade-de-rei-latente",
    nome: "Vontade de Rei: Latente",
    nivel: 1,
    img: "icons/magic/control/control-influence-crown-yellow.webp",
    descricao: paragrafos(
      "<em>Um em um milhão nasce com ela.</em> A Vontade de Rei é uma Dádiva do Mestre: não custa talento, não ocupa espaço na ficha e não segue regra de equilíbrio. O Mestre decide quem tem e quando cada estágio desperta. É forte de propósito.",
      "<strong>Latente.</strong> Num momento de desespero, o Mestre solta a onda por você. Você ainda não controla.",
    ),
  }),
  dadiva({
    chave: "haoshoku",
    nome: "Haoshoku",
    nivel: 9,
    acoes: 2,
    frequencia: { max: 1, per: "PT10M" },
    img: "icons/magic/control/fear-fright-white.webp",
    descricao: paragrafos(
      "<em>Costuma despertar depois do Despertar do Haki.</em> <strong>Frequência</strong> uma vez por encontro",
      `A sua vontade varre o campo numa @Template[emanation|distance:60]{emanação de 60 pés}, e você escolhe quem ela atinge.`,
      `<ul><li><strong>Criaturas 3 ou mais níveis abaixo de você</strong> caem ${C.inconscientes} por 1 minuto, sem salvamento.</li><li><strong>As outras de nível menor que o seu</strong> fazem um salvamento de @Check[will|against:class]{Vontade} contra a sua CD de classe: ficam ${C.amedrontada(1)} em um sucesso, ${C.amedrontada(2)} em uma falha, e também ${C.atordoada(2)} em uma falha crítica.</li><li><strong>Criaturas do seu nível ou acima</strong> só ficam ${C.amedrontada(1)} se falharem.</li><li><strong>Tropas</strong> se dispersam.</li></ul>`,
    ),
  }),
  dadiva({
    chave: "haoshoku-matoi",
    nome: "Haoshoku: Matoi",
    nivel: 15,
    img: "icons/magic/lightning/bolt-strike-forked-blue.webp",
    descricao: paragrafos(
      "<em>Do 15º nível em diante.</em> Sempre ativa. Seus Golpes acertam sem tocar, com 10 pés a mais de alcance, causam dois dados de dano adicionais e ignoram todas as resistências.",
    ),
    regras: [
      { key: "DamageDice", selector: "strike-damage", diceNumber: 2, label: "Haoshoku: Matoi" },
      { key: "RollOption", domain: "all", option: "haki:matoi" },
      { key: "RollOption", domain: "all", option: "haki:ryuo" },
    ],
  }),
];

export const pacotes = {
  [HAKI]: [...entradas, ...talentosDeGarra, ...talentosDeHaki, ...lampejo],
  [EFE]: efeitos,
  [DAD]: dadivas,
};
