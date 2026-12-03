/** Mera Mera no Mi: Logia de fogo, rank A, Dado de Poder d8, Peso 2. */

import { A2, C, DURACAO, efeito, paragrafos, uuid } from "../fabrica.mjs";
import {
  AKU,
  COM_FORCAS,
  EFE,
  EXCECAO_HAKI,
  EXCECAO_KAIROSEKI,
  dados,
  fruta,
  nivelMinimo,
  tecnica,
  tecnicaDoPortador,
} from "./comum.mjs";

const MERA = { nome: "Mera Mera no Mi", traco: "mera-mera" };

const HIGAN = { or: ["item:slug:higan", "item:slug:higan-a-distancia"] };

const entrada = fruta({
  chave: "mera-mera-no-mi",
  nome: MERA.nome,
  tipo: "logia",
  traco: MERA.traco,
  tracos: ["fire"],
  raridade: "rare",
  img: "icons/magic/fire/elemental-fire-humanoid.webp",
  descricao: paragrafos(
    "<em>Logia · rank A · Dado de Poder d8 · elemento fogo · Peso 2.</em> Quem come vira fogo. O corpo se desfaz em chamas quando é atingido, e o usuário cria e comanda fogo à vontade. Na obra, foi a fruta de Portgas D. Ace e, depois dele, de Sabo.",
    "<h3>Dom: Corpo de Fogo</h3>",
    "<ul><li><strong>Intangibilidade de Logia.</strong> Você é imune a todo dano contundente, cortante e perfurante de quem não tem Haki, e criaturas sem Haki não conseguem Agarrar, Empurrar, Derrubar nem prender você.</li><li><strong>Imune a fogo</strong> e ao calor do ambiente.</li><li><strong>Chama viva.</strong> Você ilumina como uma tocha quando quer. Com " +
      A2 +
      ", cria, move ou apaga chamas comuns a até 30 pés.</li><li><strong>Fraqueza própria: magma.</strong> O magma é um fogo acima do seu. Dano de magma ignora a sua imunidade a fogo e a sua intangibilidade.</li></ul>",
    "<h3>Golpe da Fruta: Higan</h3>",
    "Ataque desarmado que causa <strong>1d8 de fogo</strong>. Pode ser feito à distância, até 60 pés, ou corpo a corpo. Como todo ataque desarmado, usa a sua proficiência em ataques desarmados e ganha os dados do Haki latente.",
    "<h3>Fusão: Moeru</h3>",
    "A partir do 8º nível, os seus Golpes de arma e os seus ataques desarmados causam <strong>1d8 de fogo adicional</strong>. É o Ryusoken em chamas do Sabo.",
    "<h3>A trilha</h3>",
    "Em cada nível par, o espaço de Poder recebe a técnica daquele nível: Hotarubi (2), Hibashiri (4), Hiken (6), Enkai (8), Jujika (10), Shinka: Shiranui (12), Enjomo (14), Enshin (16), Hiwatari (18) e Dai Enkai: Entei (20).",
    "<h3>Contra o que ela perde</h3>",
    "<ul><li><strong>Haki.</strong> Um Golpe de quem tem Matoi acerta você como a qualquer pessoa.</li><li><strong>Mar e kairoseki.</strong> Você fica sem forças e perde a intangibilidade.</li><li><strong>Magma.</strong> Ignora tudo o que a fruta dá.</li><li><strong>Dano que não é físico nem fogo.</strong> Frio, eletricidade, ácido, som e veneno ferem normalmente. O Eletro de um mink, por exemplo.</li><li><strong>A própria área.</strong> Hiken, Jujika e Entei não poupam aliados.</li></ul>",
  ),
  regras: [
    {
      key: "Immunity",
      type: ["physical"],
      label: "Intangibilidade de Logia",
      exceptions: [EXCECAO_HAKI, EXCECAO_KAIROSEKI],
      predicate: [COM_FORCAS],
    },
    { key: "Immunity", type: ["fire"] },
    {
      key: "Strike",
      slug: "higan",
      label: "Higan",
      category: "unarmed",
      group: "brawling",
      img: "icons/magic/fire/flame-burning-fist-strike.webp",
      damage: { base: { damageType: "fire", dice: 1, die: "d8" } },
      traits: ["unarmed"],
      predicate: [COM_FORCAS],
    },
    {
      key: "Strike",
      slug: "higan-a-distancia",
      label: "Higan (à distância)",
      category: "unarmed",
      group: "sling",
      img: "icons/magic/fire/projectile-fireball-orange.webp",
      damage: { base: { damageType: "fire", dice: 1, die: "d8" } },
      range: { max: 60 },
      traits: ["unarmed"],
      predicate: [COM_FORCAS],
    },
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d8",
      damageType: "fire",
      label: "Fusão: Moeru",
      predicate: [nivelMinimo(8), COM_FORCAS],
    },
  ],
});

const tecnicas = [
  tecnica(MERA, {
    chave: "hotarubi",
    nome: "Hotarubi",
    nivel: 2,
    acoes: 2,
    tracos: ["fire"],
    img: "icons/magic/fire/projectile-embers-orange.webp",
    descricao: paragrafos(
      `Você solta um enxame de pequenas chamas que voa por um caminho de até @Template[line|distance:30]{30 pés}, com as curvas que você quiser. Cada criatura no caminho sofre dano de fogo igual a 1d8 para cada dois níveis seus: @Damage[(max(1,floor(@actor.level/2)))d8[fire]|options:area-damage], com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. Cada criatura só é afetada uma vez.`,
      "São 1d8 no 2º nível, 5d8 no 10º e 10d8 no 20º.",
    ),
  }),

  tecnica(MERA, {
    chave: "hibashiri",
    nome: "Hibashiri",
    nivel: 4,
    acoes: 2,
    tracos: ["fire", "move"],
    img: "icons/magic/fire/beam-jet-stream-embers.webp",
    descricao: paragrafos(
      "Você se lança num jato de fogo e se move até 40 pés em linha reta, ignorando terreno difícil e sem ativar reações.",
      "<strong>8º nível</strong> São 60 pés, ou um salto de 40 pés em qualquer direção.",
      "<strong>12º nível</strong> Você paira: depois de saltar, só cai no fim do seu próximo turno, e usar a técnica de novo mantém você no ar.",
    ),
  }),

  tecnica(MERA, {
    chave: "hiken",
    nome: "Hiken",
    nivel: 6,
    acoes: 2,
    tracos: ["esforco", "fire"],
    img: "icons/magic/fire/flame-burning-fist-strike.webp",
    descricao: paragrafos(
      `<em>O Punho de Fogo.</em> Um punho gigante de chamas varre um @Template[cone|distance:30]{cone de 30 pés} ou uma @Template[line|distance:60]{linha de 60 pés}. Cada criatura sofre @Damage[${dados(5, 6)}d8[fire]|options:area-damage]{5d8 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}, e fica ${C.caida} em uma falha crítica.`,
      "O dano aumenta em 1d8 a cada dois níveis: 7d8 no 10º nível, 12d8 no 20º.",
    ),
  }),

  tecnica(MERA, {
    chave: "enkai",
    nome: "Enkai",
    nivel: 8,
    acoes: 1,
    tracos: ["fire", "stance"],
    img: "icons/magic/fire/barrier-wall-flame-ring-yellow.webp",
    efeitoProprio: { uuid: uuid(EFE, "enkai"), name: "Postura: Enkai" },
    descricao: paragrafos(
      `<em>O Comando das Chamas.</em> Uma @Template[emanation|distance:10]{emanação de calor de 10 pés} envolve você. Os aliados dentro dela ganham resistência a fogo igual ao seu nível. Cada inimigo que entra na emanação, ou começa o turno nela, sofre dano de fogo igual à metade do seu nível: @Damage[(floor(@actor.level/2))[fire]].`,
      "Neste nível chega a Fusão: Moeru.",
    ),
  }),

  tecnica(MERA, {
    chave: "jujika",
    nome: "Jujika",
    nivel: 10,
    acoes: 3,
    tracos: ["esforco", "fire", "incapacitation"],
    img: "icons/magic/fire/explosion-fireball-large-red-orange.webp",
    descricao: paragrafos(
      `<em>O Fogo em Cruz.</em> Uma explosão em cruz atinge uma área de @Template[burst|distance:20]{20 pés de raio} a até 60 pés. Cada criatura sofre @Damage[${dados(7, 10)}d8[fire]|options:area-damage]{7d8 de fogo} e faz um salvamento de @Check[reflex|against:class|options:area-effect]{Reflexos}. O dano aumenta em 1d8 a cada dois níveis (12d8 no 20º nível).`,
      "<strong>Sucesso crítico</strong> Nada acontece.",
      `<strong>Sucesso</strong> Metade do dano, e a criatura fica ${C.ofuscada} até o início do seu próximo turno.`,
      `<strong>Falha</strong> Dano inteiro, e a criatura fica ${C.cega} até o início do seu próximo turno.`,
      `<strong>Falha crítica</strong> Dano em dobro, e a criatura fica ${C.cega} por 1 minuto.`,
    ),
  }),

  tecnica(MERA, {
    chave: "shinka-shiranui",
    nome: "Shinka: Shiranui",
    nivel: 12,
    acoes: 2,
    tracos: ["fire"],
    img: "icons/magic/fire/projectile-arrow-fire-orange-yellow.webp",
    descricao: paragrafos(
      "<em>O Fogo Sagrado.</em> Você arremessa duas lanças de fogo: faça dois Golpes de Higan, contra o mesmo alvo ou contra alvos diferentes, os dois com a mesma penalidade por ataques múltiplos. Cada lança que acerta também causa @Damage[1d8[persistent,fire]]{1d8 de dano persistente de fogo}.",
    ),
  }),

  tecnica(MERA, {
    chave: "enjomo",
    nome: "Enjomo",
    nivel: 14,
    acoes: 3,
    tracos: ["esforco", "fire"],
    img: "icons/magic/fire/barrier-wall-flame-ring-blue.webp",
    descricao: paragrafos(
      `<em>A Cerca de Chamas.</em> A até 120 pés, você ergue uma muralha de fogo: uma reta de até 60 pés de comprimento, ou um anel de 10 pés de raio. Quem atravessa a muralha ou termina o turno nela sofre @Damage[(5+ternary(gte(@actor.level,20),2,ternary(gte(@actor.level,17),1,0)))d8[fire]]{5d8 de fogo} (6d8 no 17º nível, 7d8 no 20º). A muralha dura até o fim do seu próximo turno, e você pode Sustentar por até 1 minuto.`,
    ),
  }),

  tecnica(MERA, {
    chave: "enshin",
    nome: "Enshin",
    nivel: 16,
    acoes: 2,
    tracos: ["fire", "polymorph"],
    img: "icons/magic/fire/elemental-fire-flying.webp",
    efeitoProprio: { uuid: uuid(EFE, "enshin"), name: "Efeito: Enshin" },
    descricao: paragrafos(
      "Você vira uma chama viva por 1 minuto. Ganha Velocidade de voo de 40 pés. Toda criatura que tocar você, ou acertar você com um ataque desarmado ou com uma arma corpo a corpo sem alcance, sofre @Damage[3d8[fire]]{3d8 de fogo}. Seu Higan ganha um dado de dano. Você pode Dispensar o efeito.",
    ),
  }),

  tecnica(MERA, {
    chave: "hiwatari",
    nome: "Hiwatari",
    nivel: 18,
    acoes: 2,
    tracos: ["esforco", "fire", "teleportation"],
    img: "icons/magic/fire/flame-burning-embers-yellow.webp",
    descricao: paragrafos(
      `Você some numa labareda e reaparece em outra. Teleporte-se para um espaço livre que você enxergue a até 120 pés, ao lado de uma chama aberta ou de uma criatura sofrendo dano persistente de fogo. Na partida ou na chegada, à sua escolha, uma @Template[emanation|distance:5]{emanação de 5 pés} causa @Damage[(5+ternary(gte(@actor.level,20),1,0))d8[fire]|options:area-damage]{5d8 de fogo} (6d8 no 20º nível), com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}.`,
    ),
  }),

  tecnica(MERA, {
    chave: "dai-enkai-entei",
    nome: "Dai Enkai: Entei",
    nivel: 20,
    acoes: 2,
    tracos: ["fire"],
    img: "icons/magic/fire/orb-lightning-sun.webp",
    descricao: paragrafos(
      `<em>O Grande Comando das Chamas: Imperador das Chamas.</em> Você cria um sol em miniatura numa @Template[burst|distance:5]{explosão de 5 pés} a até 500 pés. Uma vez por rodada, cada criatura dentro dele sofre @Damage[7d8[fire]|options:area-damage]{7d8 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. O sol dura até o fim do seu próximo turno, e você pode Sustentar por até 1 minuto. Na primeira vez que Sustenta em cada rodada, pode aumentar a explosão em 5 pés e mover o sol até 30 pés.`,
      "Você e os aliados sob a luz dele causam 1d8 de fogo a mais em cada Golpe.",
    ),
  }),
];

const doPortador = [
  tecnicaDoPortador(MERA, {
    chave: "hibashira",
    nome: "Hibashira",
    nivel: 1,
    acoes: 3,
    tracos: ["esforco", "fire"],
    img: "icons/magic/fire/beam-jet-stream-yellow.webp",
    descricao: paragrafos(
      `Um pilar de fogo de 10 pés de largura e 30 de altura, a até 60 pés: cada criatura nele sofre @Damage[(1+floor(@actor.level/3))d8[fire]|options:area-damage]{1d8 de fogo} (+1d8 a cada 3 níveis), com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. A área segue queimando, e você pode Sustentar.`,
      "<em>Base oficial: o impulso Scorching Column.</em>",
    ),
  }),
  tecnicaDoPortador(MERA, {
    chave: "kagero",
    nome: "Kagero",
    nivel: 6,
    acoes: "reacao",
    tracos: ["esforco", "fire"],
    img: "icons/magic/fire/explosion-embers-evade-silhouette.webp",
    descricao: paragrafos(
      "<strong>Acionamento</strong> um inimigo na sua Presença fere você",
      "O inimigo sofre @Damage[(1+floor(@actor.level/4))d8[fire]]{1d8 de fogo} (+1d8 a cada 4 níveis), e você salta metade da sua Velocidade sem ativar reações.",
      "<em>Base oficial: o impulso Volcanic Escape.</em>",
    ),
  }),
  tecnicaDoPortador(MERA, {
    chave: "hidaruma",
    nome: "Hidaruma",
    nivel: 6,
    acoes: 2,
    tracos: ["fire"],
    img: "icons/magic/fire/elemental-fire-humanoid.webp",
    descricao: paragrafos(
      "Um boneco de fogo aparece a até 30 pés. Suas técnicas podem sair dele em vez de você.",
      "<em>Base oficial: o impulso Crawling Fire.</em>",
    ),
  }),
  tecnicaDoPortador(MERA, {
    chave: "tomoshibi",
    nome: "Tomoshibi",
    nivel: 8,
    acoes: 1,
    tracos: ["fire", "stance"],
    img: "icons/magic/fire/flame-burning-campfire-yellow-blue.webp",
    descricao: paragrafos(
      "Aliados na sua Presença ganham +1 de bônus de estado em Reflexos e um Passo grátis por rodada.",
      "<em>Base oficial: o impulso Kindle Inner Flames.</em>",
    ),
  }),
  tecnicaDoPortador(MERA, {
    chave: "hi-no-umi",
    nome: "Hi no Umi",
    nivel: 18,
    acoes: 3,
    tracos: ["esforco", "fire"],
    img: "icons/magic/fire/explosion-mushroom-nuke-orange.webp",
    descricao: paragrafos(
      `<em>O mar de fogo.</em> Uma @Template[burst|distance:30]{explosão de 30 pés} a até 500 pés: @Damage[13d8[fire]|options:area-damage]{13d8 de fogo}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. Quem chega a 0 PV vira cinzas.`,
      "<em>Base oficial: o impulso All Shall End in Flames.</em>",
    ),
  }),
];

const efeitos = [
  efeito({
    chave: "enkai",
    nome: "Postura: Enkai",
    img: "icons/magic/fire/barrier-wall-flame-ring-yellow.webp",
    duracao: DURACAO.postura,
    nivel: 8,
    descricao: paragrafos(
      "Uma emanação de calor de 10 pés envolve você. Os aliados dentro dela ganham resistência a fogo igual ao seu nível. Cada inimigo que entra na emanação, ou começa o turno nela, sofre dano de fogo igual à metade do seu nível.",
    ),
    regras: [
      {
        key: "Aura",
        slug: "enkai",
        radius: 10,
        traits: ["fire"],
        effects: [{ uuid: uuid(EFE, "enkai-aliado"), affects: "allies", includesSelf: false }],
      },
    ],
  }),
  efeito({
    chave: "enkai-aliado",
    nome: "Efeito: Enkai",
    img: "icons/magic/fire/barrier-wall-flame-ring-yellow.webp",
    nivel: 8,
    descricao: paragrafos("Você está dentro do Enkai de um aliado e tem resistência a fogo igual ao nível dele."),
    // O valor acompanha o nível de quem está na postura (a origem do efeito de aura).
    regras: [{ key: "Resistance", type: ["fire"], value: "@item.origin.level" }],
  }),
  efeito({
    chave: "enshin",
    nome: "Efeito: Enshin",
    img: "icons/magic/fire/elemental-fire-flying.webp",
    duracao: DURACAO.umMinuto,
    nivel: 16,
    descricao: paragrafos(
      "Você é uma chama viva: Velocidade de voo de 40 pés, quem tocar ou acertar você de perto sofre 3d8 de fogo, e o seu Higan ganha um dado de dano.",
    ),
    regras: [
      { key: "BaseSpeed", selector: "fly", value: 40 },
      { key: "DamageDice", selector: "strike-damage", diceNumber: 1, label: "Enshin", predicate: [HIGAN] },
    ],
  }),
];

export const pacotes = {
  [AKU]: [entrada, ...tecnicas, ...doPortador],
  [EFE]: efeitos,
};
