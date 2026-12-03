/** Ancestralidades Humano e Mink: ancestralidade, características, heranças, talentos e efeitos. */

import {
  C,
  DADOS_10_18,
  DURACAO,
  ID_CONDICAO,
  PACOTES,
  ancestralidade,
  clonar,
  efeito,
  heranca,
  oficial,
  paragrafos,
  talento,
  uuid,
} from "./fabrica.mjs";

const ANC = PACOTES.ancestralidades;
const TAL = PACOTES.talentos;
const EFE = PACOTES.efeitos;

const HUMANO = { name: "Humano", slug: "human", uuid: uuid(ANC, "humano") };
const MINK = { name: "Mink", slug: "mink", uuid: uuid(ANC, "mink") };

const ESCALA_ELETRO = "ternary(gte(@actor.level,17),3,ternary(gte(@actor.level,9),2,1))";
const EM_FORMA_ESTENDIDA = "empunhadura-estendida";

/* -------------------------------------------- */
/*  Ancestralidades, características e heranças */
/* -------------------------------------------- */

const ancestralidades = [
  ancestralidade({
    chave: "humano",
    slug: "human",
    nome: "Humano",
    img: "modules/op-pf2/assets/ancestralidades/humano.webp",
    pv: 8,
    melhorias: ["livre", "livre"],
    tracos: ["human", "humanoid"],
    descricao: paragrafos(
      "<em>Do East Blue ao Novo Mundo, não existe mar sem humanos.</em> São o povo mais numeroso do mundo e o que mais se espalhou por ele: fundaram a maior parte dos reinos, enchem as fileiras da Marinha e também a maioria dos navios piratas. Não respiram debaixo d'água como os homens-peixe, não soltam faíscas como os minks e não vivem trezentos anos como os gigantes. O que um humano tem é vontade: um sonho absurdo, a teimosia de não largá-lo e uma tripulação para carregá-lo junto.",
      "O corpo humano neste mundo é uma caixa de surpresas. Gente de um metro e meio divide a taverna com gente de três, e ninguém estranha. Algumas tribos levaram isso ao extremo: a dos Braços Longos, com duas articulações em cada braço; a das Pernas Longas, que passa a vida olhando os outros de cima; os que carregam sangue de gigante; os anões Tontatta, que cabem na palma da mão e derrubam uma casa; e os últimos da tribo dos Três Olhos.",
      "<strong>Se você quer um personagem que pode ser qualquer coisa</strong>, do espadachim ao cozinheiro, do atirador mentiroso ao capitão que vai ser o rei dos piratas, jogue de humano.",
      "<strong>Você pode…</strong> perseguir um sonho que todo mundo chama de impossível, e falar dele em voz alta; tratar a tripulação como família e comprar briga com o mundo por ela; resolver com improviso e teimosia o que outros povos resolvem com dom de nascença.",
      "<strong>Os outros provavelmente…</strong> subestimam você até a hora em que você se recusa a cair; lembram que foram humanos que caçaram e escravizaram outros povos, e demoram a confiar; acham que você se mete em tudo, e geralmente têm razão.",
      "<strong>Descrição física.</strong> Um humano adulto mede de 1,5 a 3 metros, e proporções exageradas são normais: troncos de barril, queixos de bigorna, pescoços compridos, narizes que chegam antes do dono. Em termos de regra, tudo isso é tamanho Médio.",
      "<strong>Heranças.</strong> Humano Comum, Meio-Gigante, Braço Longo, Perna Longa, Anão Tontatta e Três Olhos.",
    ),
  }),

  ancestralidade({
    chave: "mink",
    nome: "Mink",
    img: "modules/op-pf2/assets/ancestralidades/mink.webp",
    raridade: "uncommon",
    pv: 8,
    visao: "low-light-vision",
    melhorias: [["dex"], ["cha"], "livre"],
    falhas: ["wis"],
    tracos: ["humanoid", "mink"],
    itens: {
      eletro: {
        uuid: uuid(ANC, "eletro"),
        name: "Eletro",
        level: 1,
        img: "icons/magic/lightning/fist-unarmed-strike-blue.webp",
      },
      pelagem: {
        uuid: uuid(ANC, "pelagem"),
        name: "Pelagem",
        level: 1,
        img: "icons/creatures/abilities/paw-print-tan.webp",
      },
    },
    descricao: paragrafos(
      "<em>Zou não aparece em mapa nenhum, porque Zou anda.</em> Nas costas de Zunesha, um elefante milenar que atravessa o Novo Mundo sem nunca parar, vive a tribo Mink: um povo de pelo, garra e presa em que todo mundo, da enfermeira ao duque, é guerreiro de nascença. Um mink aprende a soltar Eletro antes de aprender a ler.",
      "Minks são calorosos de um jeito que desarma qualquer forasteiro. Cumprimentam com o Garchu, esfregando o rosto em quem gostam, e não separam o mundo em gente e bicho: para eles, um humano é só um mink de pouco pelo. Por baixo da simpatia há uma lealdade que não negocia. Um mink não entrega um companheiro, nem diante da ruína do próprio país.",
      "<strong>Se você quer um personagem ágil e afetuoso, que luta com o corpo inteiro e esconde uma fera adormecida para as noites de lua cheia</strong>, jogue de mink.",
      "<strong>Você pode…</strong> cumprimentar amigos, conhecidos e gente que acabou de conhecer com um Garchu; guardar um segredo ou proteger um companheiro até o fim, custe o que custar; deixar o instinto falar mais alto (roer, farejar, perseguir) na pior hora possível.",
      "<strong>Os outros provavelmente…</strong> acham você adorável até levarem o primeiro choque; estranham tanto contato físico; sabem que a palavra de um mink vale mais que contrato assinado.",
      "<strong>Descrição física.</strong> Minks são mamíferos de todo tipo em forma humanoide: cães, gatos, coelhos, leões, onças, ursos, macacos, gorilas, touros, esquilos, cabras, ovelhas, raposas e até girafas. São cobertos de pelo, têm orelhas, focinho e cauda do animal de origem, e a maioria mede entre 1,2 e 2,5 metros.",
      "<strong>Melhorias alternativas.</strong> Como em qualquer ancestralidade, você pode trocar as melhorias e a falha listadas por duas melhorias livres.",
      "<strong>Heranças.</strong> Predador, Saltador, Colosso e Escalador. A herança segue o que o corpo faz melhor, e o animal específico é escolha sua.",
    ),
  }),

  talento({
    chave: "eletro",
    nome: "Eletro",
    categoria: "ancestryfeature",
    nivel: 1,
    acoes: 1,
    tracos: ["electricity", "mink"],
    img: "icons/magic/lightning/fist-unarmed-strike-blue.webp",
    efeitoProprio: { uuid: uuid(EFE, "carga-de-eletro"), name: "Efeito: Carga de Eletro" },
    descricao: paragrafos(
      `Você eriça o pelo e carrega o corpo de eletricidade. Até o fim do seu próximo turno, o próximo Golpe corpo a corpo que você acertar causa @Damage[(${ESCALA_ELETRO})d4[electricity]]{1d4 de dano de eletricidade} adicional e gasta a carga. Vale para ataques desarmados e para armas, porque a corrente passa pela lâmina e pelo cabo. Como todo dano adicional de um Golpe, ele dobra em acerto crítico.`,
      "Se o Golpe atingir mais de uma criatura, só uma delas, à sua escolha, sofre o dano de Eletro. Se você tiver uma falha crítica em um Golpe corpo a corpo enquanto estiver carregado, a carga se perde.",
      "Você só pode ter uma carga por vez e só pode gastar uma carga por rodada. O dano adicional aumenta para 2d4 no 9º nível e para 3d4 no 17º.",
      "Eletro não é magia. É eletricidade do próprio corpo, como a de uma enguia, e você pode usá-lo à vontade.",
      `<em>No Foundry: usar esta ação aplica o efeito @UUID[${uuid(EFE, "carga-de-eletro")}]{Carga de Eletro}, que soma o dano ao próximo Golpe corpo a corpo. Remova o efeito quando o Golpe acertar.</em>`,
    ),
  }),

  talento({
    chave: "pelagem",
    nome: "Pelagem",
    categoria: "ancestryfeature",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/creatures/abilities/paw-print-tan.webp",
    descricao: paragrafos(
      "Seu pelo protege do frio e cobra o preço no calor. Você trata efeitos de frio ambiental como se fossem um passo menos extremos (frio incrível vira extremo, extremo vira severo, e assim por diante), mas trata efeitos de calor ambiental como se fossem um passo mais extremos, a menos que esteja protegido do calor.",
      "<strong>A lua cheia (regra opcional do Mestre).</strong> Todo mink carrega o Sulong adormecido no sangue. Quando um mink <em>sem o talento Sulong</em> enxerga a lua cheia, ele faz um salvamento de Vontade contra a CD padrão do próprio nível. Em um sucesso, resiste até o amanhecer. Em uma falha, entra em <strong>Sulong selvagem</strong> por 1 minuto: recebe Pontos de Vida temporários iguais ao nível e +10 pés de bônus de estado na Velocidade, e o primeiro Golpe corpo a corpo que acertar em cada turno causa o dano do Eletro; em troca, fica " +
        C.confuso +
        " durante toda a duração e não consegue encerrar o efeito por conta própria. Ao terminar, fica " +
        C.fatigado +
        " até descansar por 10 minutos e não entra em Sulong selvagem de novo até o amanhecer. Em uma falha crítica, ao terminar ele também fica " +
        C.drenado(1) +
        ". Tirar a lua da vista dele encerra o Sulong selvagem na hora.",
    ),
  }),

  /* ----- Heranças de Humano ----- */

  heranca({
    chave: "humano-comum",
    nome: "Humano Comum",
    ancestralidade: HUMANO,
    img: "modules/op-pf2/assets/ancestralidades/humano-comum.webp",
    descricao: paragrafos(
      "A imensa maioria da humanidade. Sem um corpo especializado, você compensa com versatilidade. Escolha uma opção:",
      "<strong>Versátil.</strong> Você ganha um talento geral de 1º nível cujos pré-requisitos cumpra.",
      "<strong>Habilidoso.</strong> Você fica treinado em uma perícia à sua escolha e, no 5º nível, torna-se especialista nela.",
    ),
    regras: [
      {
        key: "ChoiceSet",
        flag: "humanoComum",
        rollOption: "humano-comum",
        prompt: "Versátil (um talento geral) ou Habilidoso (uma perícia)?",
        choices: [
          { label: "Versátil", value: "versatil" },
          { label: "Habilidoso", value: "habilidoso" },
        ],
      },
      {
        key: "ChoiceSet",
        flag: "talentoGeral",
        adjustName: false,
        prompt: "PF2E.SpecificRule.GeneralTraining.Prompt",
        predicate: ["humano-comum:versatil"],
        choices: { itemType: "feat", filter: ["item:level:1", "item:trait:general"] },
      },
      {
        key: "GrantItem",
        predicate: ["humano-comum:versatil"],
        uuid: "{item|flags.system.rulesSelections.talentoGeral}",
      },
      {
        key: "ChoiceSet",
        flag: "pericia",
        adjustName: false,
        prompt: "PF2E.SpecificRule.Prompt.Skill",
        predicate: ["humano-comum:habilidoso"],
        choices: { config: "skills" },
      },
      {
        key: "ActiveEffectLike",
        mode: "upgrade",
        path: "system.skills.{item|flags.system.rulesSelections.pericia}.rank",
        predicate: ["humano-comum:habilidoso"],
        value: "ternary(gte(@actor.level,5),2,1)",
      },
    ],
  }),

  heranca({
    chave: "meio-gigante",
    nome: "Meio-Gigante",
    ancestralidade: HUMANO,
    raridade: "uncommon",
    img: "modules/op-pf2/assets/ancestralidades/meio-gigante.webp",
    descricao: paragrafos(
      "Você tem sangue de gigante: um pai ou uma mãe de Elbaf, ou um antepassado que ninguém mais lembra. Mede de três a seis metros, e o mundo foi construído pequeno demais para você.",
      "Seu tamanho é <strong>Grande</strong> em vez de Médio, e você recebe <strong>10 Pontos de Vida</strong> da ancestralidade em vez de 8. Você ganha o traço gigante. Como todo personagem Grande, você ocupa 2 × 2 quadrados e <strong>seu alcance continua sendo de 5 pés</strong>.",
      "Você pode escolher talentos da ancestralidade Gigante como se fossem de humano, do mesmo jeito que o meio-elfo oficial faz com os talentos de elfo. Ficam de fora os que pedem uma herança de gigante ou o tamanho Enorme.",
      "<strong>Personagens Grandes.</strong> Ser Grande não aumenta o alcance: só talentos fazem isso. Você dá cobertura padrão, em vez de cobertura menor, a criaturas Pequenas ou menores. Em uma passagem de 5 pés de largura você consegue se mover, mas cada quadrado conta como terreno difícil; mais estreito que isso, só se espremendo. Num navio isso pesa: corredores e cabines costumam ter 5 pés. Armas e armaduras do seu tamanho não custam mais caro.",
      "<em>No Foundry: o navegador de talentos do espaço de ancestralidade passa a mostrar também os talentos de Gigante.</em>",
    ),
    regras: [
      { key: "CreatureSize", value: "large", reach: { override: 5 }, resizeEquipment: true },
      { key: "ActiveEffectLike", mode: "override", path: "system.attributes.ancestryhp", value: 10 },
      { key: "ActorTraits", add: ["giant"] },
      { key: "ActiveEffectLike", mode: "add", path: "system.details.ancestry.countsAs", value: "giant" },
    ],
  }),

  heranca({
    chave: "braco-longo",
    nome: "Braço Longo",
    ancestralidade: HUMANO,
    raridade: "uncommon",
    img: "modules/op-pf2/assets/ancestralidades/braco-longo.webp",
    descricao: paragrafos(
      "Você nasceu na tribo dos Braços Longos. Cada braço seu tem dois cotovelos e quase o dobro do comprimento normal, e a sua gente transformou isso em boxe.",
      "Você ganha o ataque desarmado <strong>soco longo</strong>: 1d6 de dano contundente, com os traços desarmado e alcance 10 pés, no grupo briga. Você precisa de uma mão livre para usá-lo.",
      "Além disso, você consegue fazer ações muito simples de Interagir com objetos soltos a até 10 pés: abrir uma porta destrancada, puxar uma alavanca, pegar um objeto leve do chão. Nada que exija um teste ou destreza fina.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "soco-longo",
        label: "Soco longo",
        category: "unarmed",
        group: "brawling",
        img: "icons/skills/melee/unarmed-punch-fist.webp",
        damage: { base: { damageType: "bludgeoning", dice: 1, die: "d6" } },
        traits: ["unarmed", "reach"],
      },
    ],
  }),

  heranca({
    chave: "perna-longa",
    nome: "Perna Longa",
    ancestralidade: HUMANO,
    raridade: "uncommon",
    img: "modules/op-pf2/assets/ancestralidades/perna-longa.webp",
    descricao: paragrafos(
      "Você nasceu na tribo das Pernas Longas. Suas pernas respondem por bem mais da metade da sua altura, e cada passo seu vale dois dos outros.",
      "Sua Velocidade é de <strong>30 pés</strong> em vez de 25. Com Velocidade 30, seu Salto horizontal já cobre 15 pés em vez de 10, pela regra normal de Saltar.",
    ),
    regras: [{ key: "FlatModifier", selector: "land-speed", value: 5, label: "Perna Longa" }],
  }),

  heranca({
    chave: "anao-tontatta",
    nome: "Anão Tontatta",
    ancestralidade: HUMANO,
    raridade: "uncommon",
    img: "modules/op-pf2/assets/ancestralidades/anao-tontatta.webp",
    descricao: paragrafos(
      "Você é um anão da tribo Tontatta, o povo que vive debaixo de Green Bit e que Dressrosa inteira conhece como “as fadas”. Mede um palmo. Para a sua gente, todo o resto do mundo é feito de “humanos grandes”, e é por isso que os anões entram aqui como uma tribo humana. Você tem uma cauda felpuda com miolo de osso, corre mais do que o olho acompanha e é muito mais forte do que parece.",
      "Seu tamanho é <strong>Miúdo</strong> em vez de Médio, e você recebe <strong>6 Pontos de Vida</strong> da ancestralidade em vez de 8. Sua Velocidade continua sendo de 25 pés.",
      "<strong>Força de gente grande.</strong> Você ganha o talento de perícia Titan Wrestler mesmo sem cumprir os pré-requisitos. Com ele você consegue Agarrar, Desarmar, Empurrar, Derrubar e Reposicionar criaturas até dois tamanhos maiores que você, ou seja, até o tamanho Médio. Além disso, seus limites de Volume são os de uma criatura Média, em vez de caírem pela metade.",
      "<strong>Personagens Miúdos.</strong> Você ocupa menos de um quadrado: pode entrar no espaço de outra criatura e terminar o movimento nele, e as outras criaturas podem fazer o mesmo com o seu. Seu alcance é 0, então para golpear corpo a corpo você precisa estar dentro do espaço do alvo; uma arma com o traço alcance dá a você 5 pés, e é por isso que a arma tradicional dos Tontatta é a lança. Estar no espaço de uma criatura maior não dá cobertura sozinho. Armas, armaduras e itens do seu tamanho têm as mesmas estatísticas e o mesmo preço.",
      "<strong>Carona.</strong> Você pode viajar no ombro, no chapéu ou na mochila de um aliado pelo menos dois tamanhos maior, o que inclui qualquer personagem Médio. Os dois usam a pior iniciativa, e cada um tem duas ações por turno em vez de três.",
      "<strong>Crédulo (regra opcional).</strong> Um Tontatta acredita no que lhe dizem. Isso não dá penalidade nenhuma. Quando você engole uma mentira descarada de um personagem do Mestre e isso complica a vida do grupo, o Mestre pode dar a você 1 Ponto de Vontade, no máximo uma vez por sessão.",
      "<em>No Foundry: a ficha passa ao tamanho Miúdo com alcance 0. O limite de Volume da ficha não muda com o tamanho.</em>",
    ),
    regras: [
      { key: "CreatureSize", value: "tiny", resizeEquipment: true },
      { key: "ActiveEffectLike", mode: "override", path: "system.attributes.ancestryhp", value: 6 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Titan Wrestler") },
    ],
  }),

  heranca({
    chave: "tres-olhos",
    nome: "Três Olhos",
    ancestralidade: HUMANO,
    raridade: "rare",
    img: "modules/op-pf2/assets/ancestralidades/tres-olhos.webp",
    descricao: paragrafos(
      "Você tem um terceiro olho no meio da testa, do tamanho dos outros dois. É o sinal de uma tribo que quase desapareceu: restam poucos descendentes, quase todos de sangue misturado. O mundo trata esse olho como defeito, e a maioria de vocês aprende cedo a deixar a franja crescer. Quem conhece as histórias antigas trata como chave: diz-se que um terceiro olho que desperta de verdade passa a ouvir a Voz de Todas as Coisas.",
      "Mesmo adormecido, o olho pega o que os outros dois deixam passar. Você recebe +1 de bônus de circunstância na sua CD de Percepção contra quem tenta Mentir para você, e em testes de Percepção para Sentir Motivação ou para notar que uma criatura está se fazendo passar por outra.",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "perception",
        type: "circumstance",
        value: 1,
        label: "Três Olhos",
        predicate: [{ or: ["action:lie", "action:sense-motive", "action:impersonate"] }],
      },
    ],
  }),

  /* ----- Heranças de Mink ----- */

  heranca({
    chave: "mink-predador",
    nome: "Mink Predador",
    ancestralidade: MINK,
    img: "modules/op-pf2/assets/ancestralidades/mink-predador.webp",
    descricao: paragrafos(
      "<em>Cães, lobos, raposas, gatos, leões, onças.</em> Você descende de caçadores e nasceu armado. Escolha uma arma natural:",
      "<strong>Garras.</strong> Ataque desarmado de 1d6 de dano cortante, com os traços ágil, acuidade e desarmado, no grupo briga.",
      "<strong>Presas.</strong> Ataque desarmado de 1d8 de dano perfurante, com o traço desarmado, no grupo briga.",
    ),
    regras: [
      {
        key: "ChoiceSet",
        flag: "armaNatural",
        rollOption: "mink-predador",
        prompt: "Garras (1d6 cortante, ágil) ou Presas (1d8 perfurante)?",
        choices: [
          { label: "Garras", value: "garras" },
          { label: "Presas", value: "presas" },
        ],
      },
      {
        key: "Strike",
        slug: "garras",
        label: "Garras",
        category: "unarmed",
        group: "brawling",
        baseType: "claw",
        img: "systems/pf2e/icons/unarmed-attacks/claw.webp",
        damage: { base: { damageType: "slashing", dice: 1, die: "d6" } },
        traits: ["agile", "finesse", "unarmed"],
        predicate: ["mink-predador:garras"],
      },
      {
        key: "Strike",
        slug: "presas",
        label: "Presas",
        category: "unarmed",
        group: "brawling",
        img: "systems/pf2e/icons/unarmed-attacks/fangs.webp",
        damage: { base: { damageType: "piercing", dice: 1, die: "d8" } },
        traits: ["unarmed"],
        predicate: ["mink-predador:presas"],
      },
    ],
  }),

  heranca({
    chave: "mink-saltador",
    nome: "Mink Saltador",
    ancestralidade: MINK,
    img: "modules/op-pf2/assets/ancestralidades/mink-saltador.webp",
    descricao: paragrafos(
      "<em>Coelhos, lebres, cangurus, gazelas.</em> Suas pernas são molas. Você ganha o talento de perícia Powerful Leap mesmo sem cumprir os pré-requisitos: quando Salta, você pode subir 5 pés em um salto vertical, e a distância do seu salto horizontal aumenta em 5 pés.",
      "Além disso, para calcular a distância dos seus Saltos, sua Velocidade conta como 30 pés se for menor que isso. Na prática, você salta 20 pés na horizontal ou 5 pés para cima com uma ação.",
    ),
    regras: [{ key: "GrantItem", uuid: oficial("feats-srd", "Powerful Leap") }],
  }),

  heranca({
    chave: "mink-colosso",
    nome: "Mink Colosso",
    ancestralidade: MINK,
    img: "modules/op-pf2/assets/ancestralidades/mink-colosso.webp",
    descricao: paragrafos(
      "<em>Ursos, gorilas, touros, vacas, girafas.</em> Você é uma parede de músculo e pelo. Você recebe <strong>10 Pontos de Vida</strong> da ancestralidade em vez de 8 e ganha +1 de bônus de circunstância em testes de Atletismo para Empurrar, Derrubar e Reposicionar.",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "athletics",
        type: "circumstance",
        value: 1,
        label: "Mink Colosso",
        predicate: [{ or: ["action:shove", "action:trip", "action:reposition"] }],
      },
      { key: "ActiveEffectLike", mode: "override", path: "system.attributes.ancestryhp", value: 10 },
    ],
  }),

  heranca({
    chave: "mink-escalador",
    nome: "Mink Escalador",
    ancestralidade: MINK,
    img: "modules/op-pf2/assets/ancestralidades/mink-escalador.webp",
    descricao: paragrafos(
      "<em>Macacos, esquilos, cabras, ovelhas.</em> Você cresceu nos galhos, nos mastros ou nas encostas, e suas patas traseiras agarram tão bem quanto as mãos. Você ganha o talento de perícia Combat Climber. Você consegue Escalar usando só os pés e a cauda, com as duas mãos livres, desde que esteja descalço. E quando obtém um sucesso em um teste de Atletismo para Escalar, você obtém um sucesso crítico.",
    ),
    regras: [
      { key: "GrantItem", uuid: oficial("feats-srd", "Combat Climber") },
      {
        key: "AdjustDegreeOfSuccess",
        selector: "athletics",
        adjustment: { success: "one-degree-better" },
        predicate: ["action:climb"],
      },
    ],
  }),
];

/* -------------------------------------------- */
/*  Talentos novos de Humano                    */
/* -------------------------------------------- */

const talentosHumanos = [
  talento({
    chave: "arremesso-de-rochedo",
    nome: "Arremesso de Rochedo",
    nivel: 1,
    acoes: 2,
    tracos: ["giant", "human"],
    prerequisitos: ["herança Meio-Gigante ou ancestralidade Gigante"],
    img: "icons/magic/earth/projectile-boulder-debris.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você tem pelo menos uma mão livre",
      "Você agarra um pedaço do cenário ao seu alcance e o arremessa: um rochedo, um barril, um caixote, um bote, uma pilha de balas de canhão. O objeto precisa estar solto, ser do seu tamanho ou até dois tamanhos menor, e não ter Volume demais para você erguer. Faça um Golpe à distância com ele. Seja qual for o formato, ele conta como uma arma simples com o traço arremesso que causa 1d8 de dano contundente e tem incremento de distância de 20 pés. Acertando ou não, o objeto sofre o dano que causaria em um acerto.",
      "Como toda arma, o rochedo ganha os dados do Haki latente: 2d8 no 4º nível, 3d8 no 12º e 4d8 no 19º.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "rochedo-arremessado",
        label: "Rochedo arremessado",
        category: "simple",
        group: "club",
        img: "icons/magic/earth/projectile-boulder-debris.webp",
        damage: { base: { damageType: "bludgeoning", dice: 1, die: "d8" } },
        range: { increment: 20 },
        traits: ["thrown"],
      },
    ],
  }),

  talento({
    chave: "empunhadura-de-dois-cotovelos",
    nome: "Empunhadura de Dois Cotovelos",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Braço Longo"],
    img: "icons/skills/melee/hand-grip-staff-yellow-brown.webp",
    descricao: paragrafos(
      "Seus dois cotovelos deixam você segurar uma arma comprida pela ponta do cabo. Quando empunha uma arma corpo a corpo que exige duas mãos, não tem alcance e causa pelo menos 1d6 de dano, você pode usar uma ação de Interagir para alternar entre a empunhadura normal e a empunhadura estendida. Na empunhadura estendida, a arma ganha alcance de 10 pés e o dado de dano dela diminui um passo.",
      "<em>No Foundry: ligue a opção “Empunhadura estendida” na ficha para aplicar o alcance e a redução do dado.</em>",
    ),
    regras: [
      { key: "RollOption", option: EM_FORMA_ESTENDIDA, toggleable: true, label: "Empunhadura estendida" },
      {
        key: "ItemAlteration",
        itemType: "weapon",
        mode: "downgrade",
        property: "damage-dice-faces",
        priority: 119,
        predicate: [
          EM_FORMA_ESTENDIDA,
          "item:equipped",
          "item:melee",
          "item:usage:hands:2",
          { not: "item:trait:reach" },
          { not: "feat:empunhadura-aprimorada" },
        ],
      },
      {
        key: "ItemAlteration",
        itemType: "weapon",
        mode: "add",
        property: "traits",
        value: "reach",
        predicate: [EM_FORMA_ESTENDIDA, "item:equipped", "item:melee", "item:usage:hands:2"],
      },
    ],
  }),

  talento({
    chave: "jao-kun-do",
    nome: "Jao Kun Do",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Perna Longa"],
    img: "icons/skills/movement/feet-bladed-boots-fire.webp",
    descricao: paragrafos(
      "Você treinou a arte marcial da sua tribo, feita para quem tem mais perna do que tronco. Você ganha o ataque desarmado <strong>chute longo</strong>: 1d6 de dano contundente, com o traço desarmado, no grupo briga. Durante o seu próprio turno, o chute longo tem alcance de 10 pés. Fora do seu turno ele alcança só 5 pés, porque esticar a perna inteira exige impulso.",
      "<em>No Foundry: a opção “Chute longo: no meu turno” dá o alcance de 10 pés. Desligue-a para reações fora do seu turno.</em>",
    ),
    regras: [
      {
        key: "Strike",
        slug: "chute-longo",
        label: "Chute longo",
        category: "unarmed",
        group: "brawling",
        img: "icons/skills/movement/feet-bladed-boots-fire.webp",
        damage: { base: { damageType: "bludgeoning", dice: 1, die: "d6" } },
        traits: ["unarmed"],
      },
      {
        key: "RollOption",
        option: "chute-longo-no-turno",
        toggleable: true,
        value: true,
        label: "Chute longo: no meu turno (alcance 10 pés)",
      },
      {
        key: "AdjustStrike",
        mode: "add",
        property: "weapon-traits",
        value: "reach",
        definition: ["item:slug:chute-longo"],
        predicate: ["chute-longo-no-turno"],
      },
    ],
  }),

  talento({
    chave: "lutador-colossal",
    nome: "Lutador Colossal",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Meio-Gigante"],
    img: "icons/magic/control/buff-strength-muscle-damage.webp",
    descricao: paragrafos(
      "Você cresceu derrubando coisas maiores que você, e olha que isso é difícil de achar. Você fica treinado em Atletismo (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Titan Wrestler, que deixa você Agarrar, Desarmar, Empurrar, Derrubar e Reposicionar criaturas até dois tamanhos maiores. Para um personagem Grande, isso vai até o tamanho Imenso. Os Reis dos Mares que se cuidem.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.athletics.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Titan Wrestler") },
    ],
  }),

  talento({
    chave: "alcance-de-gigante",
    nome: "Alcance de Gigante",
    nivel: 5,
    acoes: 1,
    tracos: ["giant", "human", "stance"],
    prerequisitos: ["herança Meio-Gigante ou ancestralidade Gigante"],
    img: "icons/skills/melee/strike-flail-destructive-yellow.webp",
    efeitoProprio: { uuid: uuid(EFE, "alcance-de-gigante"), name: "Postura: Alcance de Gigante" },
    descricao: paragrafos(
      "Você abre a base e solta os ombros, usando cada metro de braço que tem. Enquanto estiver nesta postura, quando você empunha uma arma corpo a corpo que exige duas mãos e não tem alcance, essa arma ganha alcance de 10 pés.",
    ),
  }),

  talento({
    chave: "passada-larga",
    nome: "Passada Larga",
    nivel: 5,
    acoes: 2,
    tracos: ["human"],
    prerequisitos: ["herança Perna Longa"],
    img: "icons/skills/movement/feet-winged-boots-brown.webp",
    descricao: paragrafos(
      "Entulho, corda no convés e água pelo joelho ficam abaixo da sua canela. Você Anda e depois dá um Passo, ou dá um Passo e depois Anda, ignorando terreno difícil durante todo esse movimento.",
    ),
  }),

  talento({
    chave: "soco-canhao",
    nome: "Soco Canhão",
    nivel: 5,
    acoes: 2,
    tracos: ["human", "flourish"],
    prerequisitos: ["herança Braço Longo"],
    img: "icons/skills/melee/unarmed-punch-fist-yellow-red.webp",
    descricao: paragrafos(
      "Você torce as duas juntas do braço como uma mola e solta tudo de uma vez. Faça um Golpe de soco longo. Ele conta como dois ataques para a penalidade por ataques múltiplos. Se acertar, o Golpe causa um dado de dano de arma adicional (dois dados a partir do 10º nível, três a partir do 18º) e empurra o alvo 5 pés para longe de você, ou 10 pés em um acerto crítico. O empurrão só funciona em criaturas no máximo um tamanho maiores que você.",
      "<em>No Foundry: ligue a opção “Soco Canhão” antes de rolar o dano do soco longo.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "damage", option: "soco-canhao", toggleable: true, label: "Soco Canhão" },
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: DADOS_10_18,
        label: "Soco Canhão",
        predicate: ["soco-canhao", "item:slug:soco-longo"],
      },
    ],
  }),

  talento({
    chave: "arremesso-de-nakama",
    nome: "Arremesso de Nakama",
    nivel: 9,
    acoes: 2,
    tracos: ["giant", "human", "manipulate"],
    prerequisitos: ["herança Meio-Gigante ou ancestralidade Gigante"],
    img: "icons/skills/movement/arrow-upward-yellow.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você tem pelo menos uma mão livre e está adjacente a um aliado",
      "Você pega um aliado voluntário adjacente e menor que você, e o arremessa para um espaço desocupado que você enxergue a até 25 pés. Se estiver com as duas mãos livres, a distância é de 30 pés. O movimento do aliado não ativa reações, e ele cai de pé, sem sofrer dano de queda. Se terminar ao alcance corpo a corpo de pelo menos um inimigo, o aliado pode usar a reação dele para fazer um Golpe corpo a corpo contra um inimigo ao alcance.",
    ),
  }),

  talento({
    chave: "chute-varredor",
    nome: "Chute Varredor",
    nivel: 9,
    acoes: 2,
    tracos: ["human", "flourish"],
    prerequisitos: ["Jao Kun Do"],
    img: "icons/skills/movement/ball-spinning-blue.webp",
    descricao: paragrafos(
      "Sua perna descreve um arco que pega tudo no caminho. Faça um único Golpe de chute longo e compare o resultado da jogada de ataque com a CA de até dois inimigos, que precisam estar dentro do seu alcance e adjacentes um ao outro. Role o dano uma vez só e aplique a cada criatura acertada. O Chute Varredor conta como dois ataques para a penalidade por ataques múltiplos.",
    ),
  }),

  talento({
    chave: "envergadura-total",
    nome: "Envergadura Total",
    nivel: 9,
    tracos: ["human"],
    prerequisitos: ["herança Braço Longo"],
    img: "icons/skills/melee/unarmed-punch-fist-blue.webp",
    descricao: paragrafos(
      "Você aprendeu a lutar com o braço inteiro. Seu alcance com os braços passa a ser de 10 pés para:",
      "<ul><li>Golpes com o punho e com outros ataques desarmados feitos com as mãos ou os braços (o soco longo já tem esse alcance e não ganha mais);</li><li>as ações de Atletismo Desarmar, Empurrar, Reposicionar e Derrubar, quando feitas com uma mão livre;</li><li>técnicas e habilidades com distância de toque.</li></ul>",
      "O alcance de armas empunhadas não muda.",
    ),
    regras: [
      {
        key: "AdjustStrike",
        mode: "add",
        property: "weapon-traits",
        value: "reach",
        definition: [{ or: ["item:base:fist", "item:slug:basic-unarmed"] }],
      },
    ],
  }),

  talento({
    chave: "passo-duplo",
    nome: "Passo Duplo",
    nivel: 9,
    acoes: 1,
    tracos: ["human"],
    prerequisitos: ["herança Perna Longa"],
    img: "icons/skills/movement/feet-winged-sandals-tan.webp",
    descricao: paragrafos("Você dá um Passo de 5 pés duas vezes."),
  }),

  talento({
    chave: "empunhadura-aprimorada",
    nome: "Empunhadura Aprimorada",
    nivel: 13,
    tracos: ["human"],
    prerequisitos: ["Empunhadura de Dois Cotovelos"],
    img: "icons/skills/melee/hand-grip-staff-teal.webp",
    descricao: paragrafos("A empunhadura estendida não reduz mais o dado de dano da arma."),
  }),

  talento({
    chave: "estatura-de-lenda",
    nome: "Estatura de Lenda",
    nivel: 17,
    tracos: ["human"],
    prerequisitos: ["Alcance de Gigante"],
    img: "icons/magic/unholy/silhouette-evil-horned-giant.webp",
    descricao: paragrafos(
      "O sangue de Elbaf termina de despertar, e você passa a ter o porte das lendas dos mares. Seu tamanho passa a ser <strong>Enorme</strong>, e seu alcance passa a ser de 10 pés. Seu equipamento se ajusta ao novo tamanho. Seus Pontos de Vida máximos aumentam em um valor igual ao seu nível.",
      "<strong>Especial</strong> Alcance de Gigante deixa de se limitar a armas de duas mãos sem alcance: enquanto você estiver na postura, o alcance de qualquer arma que você empunhe, e o do seu punho, aumenta em 5 pés.",
      "<strong>Personagens Enormes.</strong> Você ocupa 3 × 3 quadrados; passagens de 10 pés de largura contam como terreno difícil, e mais estreito que isso só se espremendo.",
    ),
    regras: [
      { key: "CreatureSize", value: "huge", reach: { override: 10 }, resizeEquipment: true },
      { key: "FlatModifier", selector: "hp", value: "@actor.level", label: "Estatura de Lenda" },
      {
        key: "RollOption",
        option: "estatura-de-lenda-alcance",
        label: "Estatura de Lenda: +5 pés de alcance na postura",
        phase: "afterDerived",
        priority: 19,
        toggleable: true,
        value: true,
        predicate: ["self:effect:alcance-de-gigante"],
      },
      {
        key: "ActiveEffectLike",
        mode: "add",
        path: "system.attributes.reach.base",
        phase: "afterDerived",
        value: 5,
        predicate: ["estatura-de-lenda-alcance"],
      },
    ],
  }),
];

/* -------------------------------------------- */
/*  Talentos do Anão Tontatta e do Três Olhos   */
/* -------------------------------------------- */

const talentosDasTribosNovas = [
  talento({
    chave: "atras-da-franja",
    nome: "Atrás da Franja",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Três Olhos"],
    img: "icons/equipment/head/mask-carved-wood-white.webp",
    descricao: paragrafos(
      "Você passou a vida escondendo um olho, e quem esconde um olho aprende a esconder o resto. Você fica treinado em Enganação (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Lengthy Diversion: quando você obtém um sucesso crítico em Criar uma Distração, continua escondido depois do fim do turno.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.deception.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Lengthy Diversion") },
    ],
  }),

  talento({
    chave: "dedo-verde",
    nome: "Dedo Verde",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Anão Tontatta"],
    img: "icons/skills/trades/farming-plant-seedling-gray.webp",
    descricao: paragrafos(
      "Os Tontatta dizem que cultivam qualquer planta, e é verdade. Você fica treinado em Natureza (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Natural Medicine, que deixa você usar Natureza no lugar de Medicina para Tratar Ferimentos.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.nature.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Natural Medicine") },
    ],
  }),

  talento({
    chave: "fada-de-dressrosa",
    nome: "Fada de Dressrosa",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Anão Tontatta"],
    img: "icons/containers/bags/coinpouch-simple-leather-brown.webp",
    descricao: paragrafos(
      "Em Dressrosa, quando alguma coisa some, a culpa é das fadas. As fadas são vocês. Você fica treinado em Ladroagem (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Pickpocket, que deixa você Furtar o que está guardado em bolso sem a penalidade de −5.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.thievery.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Pickpocket") },
    ],
  }),

  talento({
    chave: "rapido-demais-para-ver",
    nome: "Rápido Demais para Ver",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Anão Tontatta"],
    img: "icons/skills/movement/figure-running-gray.webp",
    descricao: paragrafos(
      "Gente grande não olha para baixo, e quando olha você já passou. Você pode se mover 5 pés a mais ao Esgueirar-se, até o limite da sua Velocidade. Além disso, enquanto continuar usando Esgueirar-se e tendo sucesso nos testes de Furtividade, você não passa a ser observado por terminar uma dessas ações sem cobertura nem ocultação, desde que tenha uma das duas no fim do seu turno.",
    ),
  }),

  talento({
    chave: "shippo-hammer",
    nome: "Shippo Hammer",
    nivel: 1,
    tracos: ["human"],
    prerequisitos: ["herança Anão Tontatta"],
    img: "icons/creatures/abilities/tail-swipe-green.webp",
    descricao: paragrafos(
      "O Martelo de Cauda, o golpe mais conhecido do Combate Tontatta. Sua cauda parece um espanador e bate como um malho. Você ganha o ataque desarmado <strong>cauda</strong>: 1d6 de dano contundente, com o traço desarmado, no grupo briga. Como o seu alcance é 0, você precisa estar no espaço do alvo para acertar, de preferência chegando por cima.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "cauda",
        label: "Cauda",
        category: "unarmed",
        group: "brawling",
        img: "icons/creatures/abilities/tail-swipe-green.webp",
        damage: { base: { damageType: "bludgeoning", dice: 1, die: "d6" } },
        traits: ["unarmed"],
      },
    ],
  }),

  talento({
    chave: "derruba-gigante",
    nome: "Derruba-Gigante",
    nivel: 5,
    acoes: 1,
    tracos: ["human"],
    prerequisitos: ["herança Anão Tontatta"],
    frequencia: { max: 1, per: "PT10M" },
    img: "icons/skills/movement/arrow-down-pink.webp",
    descricao: paragrafos(
      "Você passa correndo entre as pernas de alguém muito maior, e a pessoa cai sem saber por quê. Você Anda. Uma vez durante esse movimento, você pode tentar Derrubar uma criatura até três tamanhos maior que você, ou seja, até o tamanho Grande. Se você for lendário em Atletismo, o limite sobe para quatro tamanhos, até o Enorme.",
    ),
  }),

  talento({
    chave: "primeiro-sussurro",
    nome: "Primeiro Sussurro",
    nivel: 5,
    tracos: ["human"],
    prerequisitos: ["herança Três Olhos"],
    img: "icons/creatures/eyes/humanoid-single-purple-blue.webp",
    descricao: paragrafos(
      "O olho começa a acordar. Você sente o estado emocional geral das criaturas a até 15 pés de você: alegria, raiva, medo, sem detalhes. Contra criaturas nessa distância, o bônus de circunstância da sua herança passa a ser +2.",
    ),
    regras: [
      {
        key: "FlatModifier",
        selector: "perception",
        type: "circumstance",
        value: 2,
        label: "Primeiro Sussurro",
        predicate: [
          { or: ["action:lie", "action:sense-motive", "action:impersonate"] },
          { lte: ["target:distance", 15] },
        ],
      },
    ],
  }),

  talento({
    chave: "tontatta-swing",
    nome: "Tontatta Swing",
    nivel: 9,
    acoes: 1,
    tracos: ["attack", "human"],
    prerequisitos: ["herança Anão Tontatta"],
    img: "icons/skills/movement/ball-spinning-blue.webp",
    descricao: paragrafos(
      `<strong>Requisitos</strong> você tem uma criatura ${C.agarrada} ou ${C.contida}`,
      "Você pega o adversário pelos pés e gira. Faça um teste de @Check[athletics|against:fortitude]{Atletismo} contra a CD de Fortitude da criatura. Você não sofre penalidade por ela ser maior que você.",
      `<strong>Sucesso crítico</strong> Você arremessa a criatura a até 10 pés, mais 5 pés por ponto do seu modificador de Força. Ela sofre dano contundente igual ao seu modificador de Força mais 1d6 para cada 10 pés de arremesso (@Damage[((floor((10+(5*@actor.abilities.str.mod))/10))d6+@actor.abilities.str.mod)[bludgeoning]]{o dano na distância máxima}), e fica ${C.caida}.`,
      "<strong>Sucesso</strong> Como o sucesso crítico, mas a criatura não fica caída.",
      "<strong>Falha</strong> Você não arremessa a criatura.",
      "<strong>Falha crítica</strong> Você não arremessa a criatura, e ela deixa de estar agarrada ou contida por você.",
    ),
  }),

  talento({
    chave: "voz-de-todas-as-coisas",
    nome: "Voz de Todas as Coisas",
    nivel: 9,
    tracos: ["human"],
    prerequisitos: ["Primeiro Sussurro"],
    img: "icons/magic/sonic/projectile-sound-rings-wave.webp",
    descricao: paragrafos(
      "O olho abre. Você passa a ouvir o que não tem boca para falar.",
      "<strong>Feras.</strong> Você pode fazer perguntas, receber respostas e usar Diplomacia com animais e feras, até com um Rei dos Mares, se ele quiser responder. Não é fala de bicho: é a Voz. Ouvir não é mandar.",
      "<strong>Coisas.</strong> Uma vez por dia, você encosta a mão em um objeto por 1 minuto e ouve o eco do acontecimento mais forte ligado a ele. O eco alcança mais longe no tempo conforme o seu nível: o último ano no 9º, a última década no 11º, o último século no 15º, e a história inteira do objeto no 17º.",
    ),
  }),

  talento({
    chave: "derruba-casa",
    nome: "Derruba-Casa",
    nivel: 13,
    tracos: ["human"],
    prerequisitos: ["herança Anão Tontatta"],
    img: "icons/magic/earth/barrier-stone-explosion-red.webp",
    descricao: paragrafos(
      "Na obra, um anão sozinho põe um prédio abaixo. O dano dos seus Golpes corpo a corpo ignora os primeiros 5 pontos de Dureza de objetos, estruturas e veículos.",
      "<em>No Foundry: a Dureza de objetos é descontada à mão pelo Mestre.</em>",
    ),
  }),

  talento({
    chave: "ouvir-o-que-nao-foi-dito",
    nome: "Ouvir o Que Não Foi Dito",
    nivel: 13,
    acoes: 2,
    tracos: ["human", "mental"],
    prerequisitos: ["Voz de Todas as Coisas"],
    frequencia: { max: 1, per: "day" },
    img: "icons/magic/control/hypnosis-mesmerism-eye.webp",
    descricao: paragrafos(
      "Você escuta o pensamento de uma criatura que enxergue a até 30 pés. A criatura faz um salvamento de @Check[will|against:class-spell]{Vontade} contra a sua CD de classe (ou a sua CD de técnica, se for maior), e depois fica imune a este talento por 1 hora.",
      "<strong>Sucesso crítico</strong> A criatura percebe por um instante os seus pensamentos.",
      "<strong>Sucesso</strong> Você não ouve nada.",
      "<strong>Falha</strong> Você ouve os pensamentos de superfície da criatura naquele instante.",
      "<strong>Falha crítica</strong> Como a falha, e você pode continuar ouvindo por até 1 minuto, gastando uma ação por rodada para manter a escuta.",
    ),
  }),

  talento({
    chave: "despertar-verdadeiro",
    nome: "Despertar Verdadeiro",
    nivel: 17,
    tracos: ["human"],
    prerequisitos: ["Voz de Todas as Coisas"],
    img: "icons/creatures/eyes/humanoid-single-yellow.webp",
    descricao: paragrafos(
      "A Voz deixa de ser sussurro.",
      "<strong>Pensamento.</strong> Você se comunica em silêncio com qualquer criatura que enxergue a até 30 pés: ela ouve você na própria cabeça e pode responder do mesmo jeito.",
      "<strong>Eco.</strong> Você pode usar o eco de objetos de Voz de Todas as Coisas uma vez por hora, em vez de uma vez por dia.",
      "<strong>Poneglyphs.</strong> Diante de um texto na língua antiga, você entende do que ele trata e a quem ele se dirige, e o Mestre resume isso em poucas frases. Ler palavra por palavra continua sendo trabalho de arqueólogo.",
    ),
  }),
];

/* -------------------------------------------- */
/*  Talentos oficiais de Humano, com nome novo  */
/* -------------------------------------------- */

const renomeado = (chave, nomeOficial, nome, texto, extras = {}) =>
  clonar({
    chave,
    pacote: "feats-srd",
    oficial: nomeOficial,
    alteracoes: {
      name: nome,
      "system.description.value": paragrafos(texto, `<em>Talento oficial: ${nomeOficial}.</em>`),
      ...extras,
    },
  });

const talentosHumanosOficiais = [
  renomeado("sonho-grandioso", "Natural Ambition", "Sonho Grandioso", "Você foi criado para ser ambicioso e sempre buscar as estrelas. Você ganha um talento de classe de 1º nível da sua classe."),
  renomeado("lacos-de-nakama", "Cooperative Nature", "Laços de Nakama", "Você recebe +4 de bônus de circunstância em testes para Prestar Auxílio."),
  renomeado("cabeca-dura", "Haughty Obstinacy", "Cabeça-Dura", "Quando você obtém um sucesso em um salvamento contra um efeito mental que tente controlar diretamente as suas ações, você obtém um sucesso crítico. Se uma criatura falhar em um teste para Coagir você usando Intimidação, ela obtém uma falha crítica, e não pode tentar Coagir você de novo por 1 semana."),
  renomeado("estilo-excentrico", "Unconventional Weaponry", "Estilo Excêntrico", "Você aprendeu a usar uma arma de outra cultura. Escolha uma arma incomum simples ou marcial, ou uma arma comum de outra ancestralidade: você ganha acesso a ela, e para fins de proficiência a arma marcial conta como simples e a avançada como marcial."),
  renomeado("treino-geral", "General Training", "Treino Geral", "Você ganha um talento geral de 1º nível. Você precisa cumprir os pré-requisitos dele, mas pode escolhê-lo mais tarde na criação do personagem para decidir quais pré-requisitos cumpre."),
  renomeado("jeito-pra-coisa", "Natural Skill", "Jeito pra Coisa", "Você fica treinado em duas perícias à sua escolha."),
  renomeado("improviso-de-marujo", "Clever Improviser", "Improviso de Marujo", "Você aprendeu a resolver situações para as quais não se preparou. Você ganha o talento geral Untrained Improvisation e pode tentar ações de perícia que normalmente exigem treino, mesmo destreinado."),
  renomeado("faro-de-tripulacao", "Sense Allies", "Faro de Tripulação", "Você sempre sabe por onde anda a sua tripulação. Aliados voluntários a até 60 pés que estariam não detectados por você ficam apenas escondidos, e o teste simples para mirar em um aliado escondido é CD 5 em vez de 11."),
  renomeado("alma-de-tripulacao", "Cooperative Soul", "Alma de Tripulação", "Se você é pelo menos especialista na perícia usada para Prestar Auxílio, todo resultado do teste abaixo de um sucesso crítico vira um sucesso.", { "system.prerequisites.value": [{ value: "Laços de Nakama" }] }),
  renomeado("um-por-todos", "Group Aid", "Um por Todos", "Depois de Prestar Auxílio a um aliado em um teste de perícia, você pode auxiliar os outros aliados no mesmo teste como ação livre."),
  renomeado("calejado-de-viagem", "Hardy Traveler", "Calejado de Viagem", "Você aguenta carga e estrada. Seus limites de Volume aumentam em 1, e sua Velocidade de viagem aumenta em 10 pés."),
  renomeado("golpe-de-sorte", "Incredible Improvisation", "Golpe de Sorte", "Uma vez por dia, como ação livre ao tentar um teste de uma perícia em que é destreinado, você recebe +4 de bônus de circunstância no teste.", { "system.prerequisites.value": [{ value: "Improviso de Marujo" }] }),
  renomeado("multitalentoso", "Multitalented", "Multitalentoso", "Você aprendeu a dividir a atenção entre duas artes. Você ganha um talento de dedicação multiclasse de 2º nível, mesmo que ainda não tenha completado outra dedicação."),
  renomeado("treino-avancado", "Advanced General Training", "Treino Avançado", "Você ganha um talento geral de 7º nível ou menor, cujos pré-requisitos cumpra."),
  renomeado("duro-de-matar", "Bounce Back", "Duro de Matar", "Uma vez por dia, quando você perde a condição morrendo, o seu valor de ferido não aumenta."),
  renomeado("teimosia-incansavel", "Stubborn Persistence", "Teimosia Incansável", "Quando você ficaria fatigado, faça um teste simples CD 17. Em um sucesso, você não fica fatigado."),
  renomeado("mestre-excentrico", "Unconventional Expertise", "Mestre Excêntrico", "A sua proficiência na arma escolhida em Estilo Excêntrico acompanha a maior proficiência em armas que a sua classe der.", { "system.prerequisites.value": [{ value: "Estilo Excêntrico" }, { value: "treinado na arma escolhida em Estilo Excêntrico" }] }),
  renomeado("presenca-de-capitao", "Heroic Presence", "Presença de Capitão", "Uma vez por dia, com uma ação, a sua presença levanta a tripulação: você e até 10 aliados voluntários a até 30 pés recebem os efeitos da magia <em>zealous conviction</em> de 6º nível, sem precisar que sejam alvos válidos pelo traço."),
];

/* -------------------------------------------- */
/*  Talentos de Mink                            */
/* -------------------------------------------- */

const talentosMink = [
  talento({
    chave: "chifres",
    nome: "Chifres",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/creatures/abilities/bull-head-horns-glowing.webp",
    descricao: paragrafos(
      "Touro, cabra, cervo ou rinoceronte, você nasceu com a cabeça armada. Você ganha o ataque desarmado <strong>chifres</strong>: 1d8 de dano perfurante, com o traço desarmado, no grupo briga.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "chifres",
        label: "Chifres",
        category: "unarmed",
        group: "brawling",
        img: "icons/creatures/abilities/bull-head-horns-glowing.webp",
        damage: { base: { damageType: "piercing", dice: 1, die: "d8" } },
        traits: ["unarmed"],
      },
    ],
  }),

  talento({
    chave: "faisca-de-eletro",
    nome: "Faísca de Eletro",
    nivel: 1,
    tracos: ["electricity", "mink"],
    img: "icons/magic/lightning/bolt-strike-sparks-blue.webp",
    descricao: paragrafos(
      "Você aprendeu a fazer a corrente saltar no ar. Você ganha um ataque desarmado à distância, com distância máxima de 20 pés, que causa 1d4 de dano de eletricidade. Você não soma modificador de atributo ao dano. O ataque pertence ao grupo funda para efeitos de especialização em crítico.",
      "A carga da ação Eletro não vale para a Faísca: ela só se gasta em Golpes corpo a corpo.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "faisca-de-eletro",
        label: "Faísca de Eletro",
        category: "unarmed",
        group: "sling",
        img: "icons/magic/lightning/bolt-strike-sparks-blue.webp",
        damage: { base: { damageType: "electricity", dice: 1, die: "d4" } },
        range: { max: 20 },
        traits: ["unarmed"],
      },
    ],
  }),

  talento({
    chave: "faro-agucado",
    nome: "Faro Aguçado",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/creatures/mammals/dog-husky-white-blue.webp",
    descricao: paragrafos(
      "Você ganha faro como sentido impreciso com distância de 30 pés. Você também recebe +2 de bônus de circunstância em testes para Rastrear uma criatura ou um objeto cujo cheiro você já sentiu.",
    ),
    regras: [
      { key: "Sense", selector: "scent", acuity: "imprecise", range: 30 },
      {
        key: "FlatModifier",
        selector: "survival",
        type: "circumstance",
        value: 2,
        label: "Faro Aguçado (cheiro conhecido)",
        predicate: ["action:track"],
      },
    ],
  }),

  talento({
    chave: "garchu",
    nome: "Garchu!",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/skills/social/diplomacy-handshake-yellow.webp",
    descricao: paragrafos(
      "Você faz amizade encostando o rosto, e funciona mais do que deveria. Você fica treinado em Diplomacia (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Hobnobber, que reduz à metade o tempo para reunir informações.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.diplomacy.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Hobnobber") },
    ],
  }),

  talento({
    chave: "guardiao-da-noite",
    nome: "Guardião da Noite",
    nivel: 1,
    tracos: ["mink"],
    prerequisitos: ["visão na penumbra"],
    img: "icons/magic/perception/eye-slit-orange.webp",
    descricao: paragrafos(
      "Você é do turno de Mestre Nekomamushi, e a noite é o seu horário de trabalho. Você ganha visão no escuro.",
    ),
    regras: [{ key: "Sense", selector: "darkvision" }],
  }),

  talento({
    chave: "lealdade-inquebravel",
    nome: "Lealdade Inquebrável",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/skills/social/diplomacy-unity-alliance.webp",
    descricao: paragrafos(
      "Um mink não entrega um companheiro. Quando você obtém um sucesso em um salvamento contra um efeito mental que tente controlar diretamente as suas ações, você obtém um sucesso crítico. Se uma criatura falhar em um teste para Coagir você usando Intimidação, ela obtém uma falha crítica, e não pode tentar Coagir você de novo por 1 semana.",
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

  talento({
    chave: "patas-velozes",
    nome: "Patas Velozes",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/creatures/abilities/paw-print-orange.webp",
    descricao: paragrafos("Sua Velocidade aumenta em 5 pés."),
    regras: [{ key: "FlatModifier", selector: "land-speed", value: 5, label: "Patas Velozes" }],
  }),

  talento({
    chave: "saber-dos-minks",
    nome: "Saber dos Minks",
    nivel: 1,
    tracos: ["mink"],
    img: "icons/creatures/abilities/wolf-howl-moon-white.webp",
    descricao: paragrafos(
      "Você cresceu ouvindo as histórias do Ducado. Você fica treinado em Acrobatismo e em Natureza. Se já ficaria treinado em uma delas pela Função ou pela classe, escolhe outra perícia no lugar. Você também fica treinado em Saber de Zou, que sobe sozinho: especialista no 3º nível, mestre no 7º e lendário no 15º.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.acrobatics.rank", value: 1 },
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.nature.rank", value: 1 },
      {
        key: "ActiveEffectLike",
        mode: "override",
        path: "system.skills.saber-de-zou",
        value: {
          attribute: "int",
          label: "Saber de Zou",
          rank: "match(when(gte(@actor.level, 15), 4), when(gte(@actor.level, 7), 3),when(gte(@actor.level, 3), 2),1)",
        },
      },
    ],
  }),

  talento({
    chave: "eletro-paralisante",
    nome: "Eletro Paralisante",
    nivel: 5,
    tracos: ["electricity", "mink"],
    img: "icons/magic/lightning/bolt-strike-creature-pink.webp",
    descricao: paragrafos(
      "Sua descarga deixa os músculos do alvo dormentes. Quando um Golpe seu gasta a carga de Eletro, o alvo faz um salvamento de @Check[fortitude|against:class-spell]{Fortitude} contra a sua CD de classe (ou a sua CD de técnica, se for maior).",
      "<strong>Sucesso</strong> Sem efeito.",
      `<strong>Falha</strong> O alvo fica ${C.desajeitado(1)} até o início do seu próximo turno.`,
      `<strong>Falha crítica</strong> Como a falha, e o alvo também fica ${C.atordoado(1)}.`,
    ),
    regras: [
      {
        key: "Note",
        selector: "melee-strike-damage",
        title: "Eletro Paralisante",
        text: `O alvo faz @Check[fortitude|against:class-spell]{Fortitude}: em falha, fica desajeitado 1 até o início do seu próximo turno; em falha crítica, também atordoado 1.`,
        predicate: ["self:effect:carga-de-eletro"],
      },
    ],
  }),

  talento({
    chave: "garras-de-escalada",
    nome: "Garras de Escalada",
    nivel: 5,
    tracos: ["mink"],
    img: "icons/creatures/abilities/paw-glowing-yellow.webp",
    descricao: paragrafos(
      "Você ganha uma Velocidade de escalada de 10 pés. Se a sua herança for Mink Escalador, ela é de 15 pés.",
    ),
    regras: [
      { key: "BaseSpeed", selector: "climb", value: 10, predicate: [{ not: "self:heritage:mink-escalador" }] },
      { key: "BaseSpeed", selector: "climb", value: 15, predicate: ["self:heritage:mink-escalador"] },
    ],
  }),

  talento({
    chave: "salto-lunar",
    nome: "Salto Lunar",
    nivel: 5,
    tracos: ["mink"],
    prerequisitos: ["especialista em Atletismo"],
    img: "icons/creatures/mammals/deer-movement-leap-green.webp",
    descricao: paragrafos(
      "Você pula como se a lua puxasse. Você pode Saltar como uma atividade de duas ações para dobrar a distância do seu salto vertical, ou como uma atividade de três ações para triplicá-la. Além disso, você não falha automaticamente em um Salto em Distância por saltar em uma direção diferente da do seu deslocamento.",
      "Com a herança Mink Saltador, isso significa subir 10 ou 15 pés num pulo só.",
    ),
  }),

  talento({
    chave: "lua-eletrica",
    nome: "Lua Elétrica",
    nivel: 9,
    acoes: 2,
    tracos: ["electricity", "mink"],
    frequencia: { max: 1, per: "PT1H" },
    img: "icons/magic/lightning/bolt-strike-explosion-blue.webp",
    descricao: paragrafos(
      "Você salta e, no ar, solta toda a carga do corpo de uma vez. Você pode Saltar. Em seguida, cada criatura em uma @Template[emanation|distance:10]{emanação de 10 pés} ao seu redor, menos você, sofre @Damage[(5+max(0,floor((@actor.level-9)/2)))d6[electricity]|options:area-damage]{5d6 de dano de eletricidade}, com um salvamento básico de @Check[reflex|against:class-spell|basic|options:area-effect]{Reflexos} contra a sua CD de classe (ou a sua CD de técnica, se for maior). A descarga não escolhe lado: aliados na área também são atingidos.",
      "O dano aumenta em 1d6 no 11º nível e a cada 2 níveis depois dele.",
    ),
  }),

  talento({
    chave: "sulong",
    nome: "Sulong",
    nivel: 9,
    acoes: 1,
    tracos: ["mink", "polymorph"],
    frequencia: { max: 1, per: "day" },
    img: "icons/creatures/abilities/wolf-howl-moon-white.webp",
    efeitoProprio: { uuid: uuid(EFE, "sulong"), name: "Efeito: Sulong" },
    descricao: paragrafos(
      "<strong>Requisitos</strong> você não está fatigado nem em Sulong",
      "Você treinou para domar a fera e já não precisa da lua para chamá-la: basta lembrar dela. O pelo cresce e clareia, os olhos se acendem. Por 1 minuto:",
      "<ul><li>você recebe Pontos de Vida temporários iguais ao seu nível;</li><li>você recebe +10 pés de bônus de estado na Velocidade;</li><li>uma vez por turno, você pode usar Eletro como ação livre.</li></ul>",
      `Você pode Dispensar o Sulong. Quando ele termina, você perde os PV temporários que restarem, fica ${C.fatigado} até descansar por 10 minutos e não pode usar Sulong de novo por 10 minutos.`,
      "<strong>Lua cheia.</strong> Se você estiver enxergando a lua cheia quando usar Sulong, o uso não conta para a frequência, e a duração passa a ser de 10 minutos ou até você perder a lua de vista. Quem tem este talento nunca entra em Sulong selvagem.",
    ),
  }),

  talento({
    chave: "eletro-em-cadeia",
    nome: "Eletro em Cadeia",
    nivel: 13,
    tracos: ["electricity", "mink"],
    img: "icons/magic/lightning/bolt-forked-large-blue.webp",
    descricao: paragrafos(
      "Quando um Golpe seu gasta a carga de Eletro, a corrente salta para até duas outras criaturas à sua escolha a até 10 pés do alvo. Cada uma sofre dano de eletricidade igual ao dano adicional de Eletro que você rolou. Esse dano não dobra em acerto crítico.",
    ),
    regras: [
      {
        key: "Note",
        selector: "melee-strike-damage",
        title: "Eletro em Cadeia",
        text: "Até duas outras criaturas a até 10 pés do alvo sofrem o dano adicional de Eletro rolado (sem dobrar em crítico).",
        predicate: ["self:effect:carga-de-eletro"],
      },
    ],
  }),

  talento({
    chave: "sulong-dominado",
    nome: "Sulong Dominado",
    nivel: 13,
    tracos: ["mink"],
    prerequisitos: ["Sulong"],
    img: "icons/creatures/abilities/wolf-howl-moon-purple.webp",
    descricao: paragrafos(
      "Você pode usar Sulong uma vez por hora em vez de uma vez por dia, e não fica mais fatigado quando ele termina.",
    ),
    regras: [
      {
        key: "ItemAlteration",
        itemType: "feat",
        mode: "override",
        property: "frequency-per",
        value: "PT1H",
        predicate: ["item:slug:sulong"],
      },
    ],
  }),

  talento({
    chave: "fera-da-lua-cheia",
    nome: "Fera da Lua Cheia",
    nivel: 17,
    tracos: ["mink"],
    prerequisitos: ["Sulong Dominado"],
    img: "icons/creatures/mammals/wolf-howl-moon-forest-blue.webp",
    descricao: paragrafos(
      "Seu Sulong é o das lendas. Ao entrar em Sulong, você pode crescer: seu tamanho passa a ser Grande e seu alcance aumenta em 5 pés até o Sulong terminar. Seu equipamento cresce com você. Se não houver espaço para o tamanho Grande, você não cresce.",
      `Além disso, enquanto estiver em Sulong, você fica ${C.acelerado}, e só pode usar a ação extra para Andar, Saltar ou fazer um Golpe.`,
      "<em>No Foundry: a opção “Fera da Lua Cheia: crescer” controla o tamanho Grande enquanto o efeito Sulong está ativo.</em>",
    ),
    regras: [
      {
        key: "RollOption",
        option: "fera-da-lua-cheia-crescer",
        toggleable: true,
        value: true,
        label: "Fera da Lua Cheia: crescer",
      },
    ],
  }),
];

/* -------------------------------------------- */
/*  Efeitos das ancestralidades                 */
/* -------------------------------------------- */

const efeitos = [
  efeito({
    chave: "carga-de-eletro",
    nome: "Efeito: Carga de Eletro",
    img: "icons/magic/lightning/fist-unarmed-strike-blue.webp",
    duracao: DURACAO.fimDoProximoTurno,
    descricao: paragrafos(
      "Seu corpo está carregado. O próximo Golpe corpo a corpo que você acertar causa o dano adicional de Eletro (1d4 de eletricidade; 2d4 no 9º nível; 3d4 no 17º) e gasta a carga.",
      "Remova este efeito quando o Golpe acertar, ou se você tiver uma falha crítica em um Golpe corpo a corpo.",
    ),
    regras: [
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: ESCALA_ELETRO,
        dieSize: "d4",
        damageType: "electricity",
        label: "Eletro",
      },
    ],
  }),

  efeito({
    chave: "alcance-de-gigante",
    nome: "Postura: Alcance de Gigante",
    img: "icons/skills/melee/strike-flail-destructive-yellow.webp",
    duracao: DURACAO.postura,
    nivel: 5,
    descricao: paragrafos(
      "Enquanto estiver nesta postura, quando você empunha uma arma corpo a corpo que exige duas mãos e não tem alcance, essa arma ganha alcance de 10 pés. Com Estatura de Lenda ou Estatura de Elbaf, a postura passa a aumentar em 5 pés o alcance de qualquer arma e do seu punho.",
    ),
    regras: [
      {
        key: "ItemAlteration",
        itemType: "weapon",
        mode: "add",
        property: "traits",
        value: "reach",
        predicate: [
          "item:equipped",
          "item:melee",
          "item:usage:hands:2",
          { not: "feat:estatura-de-lenda" },
          { not: "feat:estatura-de-elbaf" },
        ],
      },
    ],
  }),

  efeito({
    chave: "sulong",
    nome: "Efeito: Sulong",
    img: "icons/creatures/abilities/wolf-howl-moon-white.webp",
    duracao: DURACAO.umMinuto,
    nivel: 9,
    descricao: paragrafos(
      "Você está em Sulong: Pontos de Vida temporários iguais ao seu nível, +10 pés de bônus de estado na Velocidade e, uma vez por turno, Eletro como ação livre.",
      "Quando o efeito termina, você perde os PV temporários que restarem e fica fatigado até descansar por 10 minutos (a menos que tenha Sulong Dominado).",
      "Com Fera da Lua Cheia, você também fica acelerado e pode crescer para o tamanho Grande.",
    ),
    regras: [
      { key: "TempHP", value: "@actor.level" },
      { key: "FlatModifier", selector: "land-speed", type: "status", value: 10, label: "Sulong" },
      {
        key: "CreatureSize",
        value: "large",
        resizeEquipment: true,
        predicate: ["feat:fera-da-lua-cheia", "fera-da-lua-cheia-crescer"],
      },
      {
        key: "GrantItem",
        uuid: ID_CONDICAO.acelerado,
        inMemoryOnly: true,
        predicate: ["feat:fera-da-lua-cheia"],
      },
    ],
  }),
];

export const pacotes = {
  [ANC]: ancestralidades,
  [TAL]: [...talentosHumanos, ...talentosDasTribosNovas, ...talentosHumanosOficiais, ...talentosMink],
  [EFE]: efeitos,
};

