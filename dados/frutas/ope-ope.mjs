/** Ope Ope no Mi: Paramecia especial, rank SS, Dado de Poder d12, Peso 3. */

import { A1, AR, C, acao, oficial, paragrafos, uuid } from "../fabrica.mjs";
import { AKU, COM_FORCAS, dados, fruta, nivelMinimo, tecnica, tecnicaDoPortador } from "./comum.mjs";

const OPE = { nome: "Ope Ope no Mi", traco: "ope-ope" };

/** Opção ligada na ficha enquanto a ROOM está aberta. Sem ela não há Golpe da Fruta nem Fusão. */
const ROOM = "ope-room";

const AMPUTATE = { or: ["item:slug:amputate", "item:slug:amputate-a-distancia"] };
const abaixoDe = (n) => ({ lt: ["self:level", n] });

const IMG_ROOM = "icons/magic/defensive/barrier-shield-dome-blue-purple.webp";
const IMG_AMPUTATE = "icons/skills/melee/strike-blade-knife-blue-red.webp";

const REQUISITO_DA_LAMINA = "<strong>Requisitos</strong> você tem uma lâmina na mão";
const CUSTO_DE_HAKI = "<strong>Custo</strong> 1 ponto da Reserva de Haki";

/** O corte à distância alcança a sala inteira: o diâmetro da ROOM do nível do usuário. */
const amputateDeLonge = (alcance, predicado) => ({
  key: "Strike",
  slug: "amputate-a-distancia",
  label: "Amputate (à distância)",
  category: "unarmed",
  group: "knife",
  img: "icons/skills/melee/blade-tips-double-blue.webp",
  damage: { base: { damageType: "slashing", dice: 1, die: "d12" } },
  range: { max: alcance },
  traits: ["unarmed", "nonlethal"],
  predicate: [COM_FORCAS, ROOM, ...predicado],
});

const entrada = fruta({
  chave: "ope-ope-no-mi",
  nome: OPE.nome,
  tipo: "paramecia",
  traco: OPE.traco,
  img: "modules/op-pf2/assets/frutas/ope-ope.webp",
  resumo: "rank SS · Dado de Poder d12 · a sala de operação",
  preco: 500000,
  aparencia:
    "Uma fruta vermelha em forma de coração, como um morango grande sem sementes, lisa e coberta de redemoinhos vermelho-escuros. O cabo é verde, em T: sai da reentrância do coração, enrola-se numa espiral de um lado e afina do outro.",
  descricao: paragrafos(
    "<em>Paramecia especial · rank SS · Dado de Poder d12 · a sala de operação (dano cortante) · Peso 3.</em> A Fruta Suprema. Quem come vira um cirurgião que opera o mundo: abre uma esfera, a ROOM, e dentro dela corta sem ferir, troca coisas de lugar, ergue navios e arranca corações que continuam batendo. É a fruta mais cobiçada que existe, porque o usuário pode dar a outra pessoa a juventude eterna, ao preço da própria vida. Na obra, é a fruta de Trafalgar D. Water Law.",
    "<h3>Dom: ROOM</h3>",
    `<ul><li><strong>ROOM</strong> ${A1}. Uma esfera de luz azulada se abre: uma explosão de 30 pés centrada em você, que fica onde foi aberta. Ela dura até o fim do seu próximo turno, e você pode Sustentar por até 1 minuto. Sustentar a ROOM também conta como Concentrar. Só existe uma ROOM sua por vez, e ela se desfaz se você sair dela, ficar inconsciente ou ficar sem forças. O raio passa a 60 pés no 6º nível, 120 pés no 12º e 500 pés no 18º, e você pode abrir uma sala menor que o máximo.</li><li><strong>A sala é o alcance.</strong> Tudo o que a fruta faz acontece dentro da ROOM, e só nela. O Golpe da Fruta e as técnicas alcançam qualquer criatura ou objeto que você enxergue dentro da sala, a qualquer distância, e nada fora dela.</li><li><strong>Cirurgião.</strong> Você ganha o talento Medicina de Batalha. Dentro da ROOM, você usa esse talento e a ação de Tratar Ferimentos em qualquer criatura da sala, sem tocar nela e sem maleta de curandeiro: a sala é o instrumento.</li><li><strong>Operação.</strong> Com 10 minutos de trabalho numa ROOM, num paciente voluntário ou indefeso, você faz uma destas coisas: remonta quem foi desmontado pela fruta; devolve um coração ao peito; reimplanta um membro ou troca partes de corpo entre duas criaturas; ou tenta, com um teste de Medicina contra a CD do mal, anular um veneno ou uma doença, mesmo um que a medicina comum não cura.</li><li><strong>Sem defesa de corpo.</strong> A Ope Ope não muda o corpo de quem a come. O usuário sangra como qualquer um.</li><li><strong>Fraqueza própria: a sala e o fôlego.</strong> A ROOM não anda, o contorno azul dela se vê de longe, e mantê-la aberta custa uma ação por rodada. Quase toda técnica pede um gesto e tem o traço manusear.</li></ul>`,
    "<h3>Golpe da Fruta: Amputate</h3>",
    "<strong>Requisitos</strong> a ROOM está aberta e você tem uma lâmina na mão, nem que seja um bisturi",
    "Ataque desarmado que causa <strong>1d12 de dano cortante</strong>, corpo a corpo ou à distância, contra qualquer alvo dentro da ROOM: a lâmina corta de longe, sem encostar. O dano é <strong>não letal</strong>, porque a carne se separa sem ferida. Quem chega a 0 PV por ele não fica morrendo: fica desmontado, em pedaços vivos que enxergam, ouvem e falam, mas não agem, até alguém juntá-los (10 minutos de trabalho, ou uma Operação). Contra objetos, navios e construções é um corte de verdade, que ignora a Dureza. Como todo ataque desarmado, usa a sua proficiência em ataques desarmados e ganha os dados do Haki latente.",
    "<h3>Fusão: Shitto</h3>",
    "A partir do 8º nível, enquanto a ROOM estiver aberta, os seus Golpes de arma e os seus ataques desarmados causam <strong>1d12 de dano cortante adicional</strong>. Toda lâmina na mão do cirurgião é um bisturi.",
    "<h3>A trilha</h3>",
    "Em cada nível par, o espaço de Poder recebe a técnica daquele nível: Shambles (2), Takt (4), Transection (6), Mes (8), Counter Shock (10), Gamma Knife (12), Injection Shot (14), R-ROOM (16), K-ROOM: Shock Wille (18) e Puncture Wille (20).",
    "<h3>A operação final: Furo Shujutsu</h3>",
    "A Operação da Juventude Eterna é o motivo de chamarem a Ope Ope de Fruta Suprema. Não é uma técnica da trilha: é um poder de história, e fica com o Mestre.",
    "<ul><li><strong>Requisitos</strong> você é mestre em Medicina.</li><li><strong>O que faz.</strong> Com uma hora de operação numa ROOM, num paciente voluntário, o paciente para de envelhecer para sempre. Ele não fica imortal: ainda pode ser morto.</li><li><strong>O preço.</strong> Você morre quando a operação termina, sem salvamento e sem volta, e a fruta renasce em algum lugar do mundo.</li></ul>",
    "<h3>Contra o que ela perde</h3>",
    "<ul><li><strong>Sair da sala.</strong> A ROOM não anda. Quem recua para fora dela está fora de tudo, e uma sala pequena se vê de longe.</li><li><strong>Quem é mais forte.</strong> Shambles, Mes e a troca de mentes têm incapacitação: contra alguém de nível maior, o resultado melhora um grau para o alvo.</li><li><strong>Mãos e lâmina.</strong> Quase tudo pede um gesto e a lâmina na mão. Agarrado, desarmado ou de braço preso, o cirurgião não opera.</li><li><strong>Fôlego.</strong> Manter a sala custa uma ação por rodada, e as técnicas do Despertar gastam a Reserva de Haki.</li><li><strong>Logia.</strong> Sem Matoi, a lâmina atravessa um Logia sem cortar nada.</li><li><strong>O próprio corpo.</strong> A fruta não dá defesa nenhuma.</li><li><strong>Mar e kairoseki.</strong> Você fica sem forças e a ROOM se desfaz. O que já foi operado continua operado: os corações seguem fora do peito, e as mentes trocadas seguem trocadas.</li></ul>",
    "<em>No Foundry: ligue a opção “ROOM aberta” na ficha quando abrir a sala e desligue quando ela se desfizer. Com ela ligada aparecem o Amputate e a Fusão. A ação ROOM, que vem com o Dom, tem os moldes da sala.</em>",
  ),
  regras: [
    { key: "GrantItem", uuid: oficial("feats-srd", "Battle Medicine"), allowDuplicate: false },
    { key: "GrantItem", uuid: uuid(AKU, "room"), flag: "room", allowDuplicate: false },

    /* A sala aberta */
    { key: "RollOption", domain: "all", option: ROOM, toggleable: true, label: "ROOM aberta", predicate: [COM_FORCAS] },

    /* Amputate, corpo a corpo e à distância. O alcance é o diâmetro da ROOM. */
    {
      key: "Strike",
      slug: "amputate",
      label: "Amputate",
      category: "unarmed",
      group: "knife",
      img: IMG_AMPUTATE,
      damage: { base: { damageType: "slashing", dice: 1, die: "d12" } },
      traits: ["unarmed", "nonlethal"],
      predicate: [COM_FORCAS, ROOM],
    },
    amputateDeLonge(60, [abaixoDe(6)]),
    amputateDeLonge(120, [nivelMinimo(6), abaixoDe(12)]),
    amputateDeLonge(240, [nivelMinimo(12), abaixoDe(18)]),
    amputateDeLonge(1000, [nivelMinimo(18)]),

    /* Fusão: Shitto */
    {
      key: "DamageDice",
      selector: "strike-damage",
      diceNumber: 1,
      dieSize: "d12",
      damageType: "slashing",
      label: "Fusão: Shitto",
      predicate: [nivelMinimo(8), COM_FORCAS, ROOM],
    },
  ],
});

/** A ação que abre a sala. Vem com o Dom e aparece na aba de ações. */
const room = acao({
  chave: "room",
  nome: "ROOM",
  acoes: 1,
  categoria: "interaction",
  pasta: `Técnicas: ${OPE.nome}`,
  tracos: ["akuma", OPE.traco, "concentrate"],
  img: IMG_ROOM,
  descricao: paragrafos(
    "Uma esfera de luz azulada se abre, centrada em você, e fica onde foi aberta: uma @Template[burst|distance:30]{explosão de 30 pés}. Ela dura até o fim do seu próximo turno, e você pode Sustentar por até 1 minuto. Sustentar a ROOM também conta como Concentrar.",
    "Só existe uma ROOM sua por vez, e ela se desfaz se você sair dela, ficar inconsciente ou ficar sem forças. Você pode abrir uma sala menor que o máximo.",
    "<strong>6º nível</strong> O raio máximo é de @Template[burst|distance:60]{60 pés}.",
    "<strong>12º nível</strong> O raio máximo é de @Template[burst|distance:120]{120 pés}.",
    "<strong>18º nível</strong> O raio máximo é de @Template[burst|distance:500]{500 pés}.",
    "<strong>Portador.</strong> Para o Portador, a ROOM é a Presença dele: abrir ou Sustentar a ROOM já inclui um Golpe de Amputate de 1 ação.",
    "<em>No Foundry: ponha o molde centrado no seu token e ligue a opção “ROOM aberta” na ficha.</em>",
  ),
});

const tecnicas = [
  tecnica(OPE, {
    chave: "shambles",
    nome: "Shambles",
    nivel: 2,
    acoes: 1,
    tracos: ["incapacitation", "manipulate", "teleportation"],
    img: "icons/magic/time/arrows-circling-green.webp",
    descricao: paragrafos(
      "Você troca de lugar duas coisas que estejam dentro da ROOM: criaturas, objetos soltos, ou uma de cada. Você pode ser uma delas. Cada uma aparece no espaço da outra. Uma criatura que não queira ser trocada faz um salvamento de @Check[will|against:class]{Vontade}, e com um sucesso a troca não acontece.",
      "Você só troca o que existe: para aparecer num ponto vazio, é preciso pôr alguma coisa lá antes, nem que seja uma pedra arremessada.",
      `<strong>12º nível</strong> Você também pode usar Shambles como reação ${AR} quando é alvo de um Golpe: troque de lugar com um objeto solto ou com outra criatura da sala, e o Golpe acerta quem ficou no seu lugar.`,
    ),
  }),

  tecnica(OPE, {
    chave: "takt",
    nome: "Takt",
    nivel: 4,
    acoes: 2,
    tracos: ["manipulate"],
    img: "icons/magic/control/debuff-energy-hold-levitate-blue-yellow.webp",
    descricao: paragrafos(
      "Com um dedo, você ergue o que está na sala. Escolha um efeito:",
      "<strong>Erguer</strong> Um objeto solto que caiba dentro da ROOM, de qualquer peso, sobe e se move até 30 pés. Enquanto você Sustentar a técnica, ele se move de novo ou fica parado no ar. Você não ergue a si mesmo, mas pode subir no que ergueu.",
      `<strong>Arremessar</strong> Destroços, estacas arrancadas do chão ou um objeto que você ergueu caem numa @Template[burst|distance:15]{explosão de 15 pés} ou numa @Template[line|distance:90]{linha de 90 pés}, em qualquer ponto da sala. Cada criatura sofre @Damage[${dados(2, 4, 3)}d12[bludgeoning]|options:area-damage]{2d12 de dano contundente}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}, e fica ${C.caida} se falhar. A área vira terreno difícil.`,
      "O dano do arremesso aumenta em 1d12 a cada três níveis: 4d12 no 10º nível, 7d12 no 19º.",
    ),
  }),

  tecnica(OPE, {
    chave: "transection",
    nome: "Transection",
    nivel: 6,
    acoes: 2,
    tracos: ["esforco"],
    img: "icons/skills/melee/strike-sword-slashing-red.webp",
    descricao: paragrafos(
      REQUISITO_DA_LAMINA,
      `<em>Um corte só, e a sala inteira se parte.</em> Escolha um @Template[cone|distance:90]{cone de 90 pés} ou uma @Template[line|distance:180]{linha de 180 pés} a partir de você; a área acaba onde a ROOM acaba. Cada criatura sofre @Damage[${dados(5, 6)}d12[slashing]|options:area-damage]{5d12 de dano cortante não letal}, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}.`,
      `Em uma falha crítica, a criatura cai partida ao meio: fica ${C.caida} e ${C.imobilizada} até alguém, ela mesma inclusive, gastar duas ações de Interagir juntando as metades. Objetos, navios e construções na área são cortados de verdade e sofrem o dano sem contar a Dureza.`,
      "O dano aumenta em 1d12 a cada dois níveis: 7d12 no 10º nível, 12d12 no 20º.",
    ),
  }),

  tecnica(OPE, {
    chave: "mes",
    nome: "Mes",
    nivel: 8,
    acoes: 2,
    tracos: ["incapacitation", "manipulate"],
    img: "icons/skills/wounds/anatomy-organ-heart-red.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você tem uma mão livre, e o alvo está ao alcance dela",
      "<em>O Bisturi.</em> Você golpeia o peito do alvo com a mão aberta, e o coração dele sai pelas costas dentro de um cubo de vidro. O alvo faz um salvamento de @Check[fortitude|against:class]{Fortitude}.",
      "<strong>Sucesso crítico</strong> Nada acontece.",
      `<strong>Sucesso</strong> O golpe passa de raspão, e o alvo fica ${C.atordoado(1)}.`,
      `<strong>Falha</strong> O coração sai, vivo, e vai parar na sua mão. O alvo fica ${C.fatigado} enquanto estiver sem ele.`,
      `<strong>Falha crítica</strong> Como a falha, e o alvo cai ${C.inconsciente} por 1 minuto.`,
      "<hr>",
      "<strong>O coração.</strong> O cubo é um objeto de Volume leve. O dono continua vivo e sente tudo o que acontece com ele, a qualquer distância, mesmo depois que a ROOM se desfaz.",
      `<strong>Apertar</strong> ${A1} Quem segura o cubo o aperta: o dono sofre @Damage[(4+2*ternary(gte(@actor.level,20),2,ternary(gte(@actor.level,14),1,0)))d12[untyped]]{4d12 de dano} (6d12 no 14º nível, 8d12 no 20º), com salvamento básico de @Check[fortitude|against:class|basic]{Fortitude} contra a CD de classe de quem aperta, e fica ${C.caido} se falhar.`,
      "<strong>Ferir</strong> Um Golpe contra o cubo (CA 10) fere o dono como um acerto crítico. Se esse dano o levar a 0 PV, ele morre.",
      "<strong>Devolver</strong> Quem segura o cubo o encaixa de volta com uma ação de Interagir, ao lado do dono.",
      "Neste nível chega a Fusão: Shitto.",
    ),
  }),

  tecnica(OPE, {
    chave: "counter-shock",
    nome: "Counter Shock",
    nivel: 10,
    acoes: 2,
    tracos: ["electricity", "esforco", "manipulate"],
    img: "icons/magic/lightning/fist-unarmed-strike-blue.webp",
    descricao: paragrafos(
      `<em>O choque do desfibrilador.</em> Você encosta as duas mãos, ou só os polegares, num alvo ao seu alcance: esta técnica pede o toque. O alvo sofre @Damage[${dados(6, 10)}d12[electricity]]{6d12 de eletricidade}, com salvamento básico de @Check[fortitude|against:class|basic]{Fortitude}. Quem falhar fica ${C.atordoado(1)}, ou ${C.atordoado(3)} em uma falha crítica; o atordoamento é um efeito de incapacitação.`,
      "O dano aumenta em 1d12 a cada dois níveis (11d12 no 20º nível).",
    ),
  }),

  tecnica(OPE, {
    chave: "gamma-knife",
    nome: "Gamma Knife",
    nivel: 12,
    acoes: 2,
    tracos: ["esforco", "manipulate"],
    img: "icons/skills/melee/blade-tip-energy-green.webp",
    descricao: paragrafos(
      `Uma lâmina curta de energia se forma na sua mão. Faça um ataque corpo a corpo de Amputate contra um alvo ao seu alcance. Se acertar, em vez do dano do Golpe, a lâmina entra sem abrir ferida e destrói por dentro: o alvo sofre @Damage[${dados(10, 12)}d12[untyped]]{10d12 de dano}, com salvamento básico de @Check[fortitude|against:class|basic]{Fortitude}, um grau pior se o ataque foi um acerto crítico.`,
      `Esse dano não tem tipo e é letal: nenhuma resistência o reduz. Quem falhar no salvamento também fica ${C.drenado(2)}.`,
      "O dano aumenta em 1d12 a cada dois níveis (14d12 no 20º nível).",
    ),
  }),

  tecnica(OPE, {
    chave: "injection-shot",
    nome: "Injection Shot",
    nivel: 14,
    acoes: 2,
    tracos: ["move"],
    img: "icons/skills/melee/strike-sword-stabbed-brown.webp",
    descricao: paragrafos(
      REQUISITO_DA_LAMINA,
      "Você mira, corre e estoca; quando a ponta encosta, a lâmina dispara como uma arma de fogo. Ande até a sua Velocidade em linha reta e faça um Golpe corpo a corpo com a lâmina, que conta como dois ataques para a penalidade por ataques múltiplos. O Golpe causa dano perfurante.",
      "Se acertar, causa dois dados de dano adicionais (três no 18º nível), deixa @Damage[2d12[persistent,bleed]]{2d12 de dano persistente de sangramento} e arremessa o alvo 15 pés para longe de você, ou 30 pés em um acerto crítico.",
      "<em>No Foundry: ligue a opção “Injection Shot” antes de rolar o dano do Golpe.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "damage", option: "injection-shot", toggleable: true, label: "Injection Shot" },
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: "ternary(gte(@actor.level,18),3,2)",
        label: "Injection Shot",
        predicate: ["injection-shot"],
      },
      {
        key: "DamageDice",
        selector: "melee-strike-damage",
        diceNumber: 2,
        dieSize: "d12",
        damageType: "bleed",
        category: "persistent",
        label: "Injection Shot",
        predicate: ["injection-shot"],
      },
    ],
  }),

  tecnica(OPE, {
    chave: "r-room",
    nome: "R-ROOM",
    nivel: 16,
    acoes: 2,
    tracos: ["manipulate"],
    img: "icons/magic/control/encase-creature-humanoid-hold.webp",
    descricao: paragrafos(
      CUSTO_DE_HAKI,
      "<em>O Despertar.</em> Você forma uma sala pequena na palma da mão e a arremessa numa criatura ou num objeto a até 180 pés. Uma criatura que não queira faz um salvamento de @Check[reflex|against:class]{Reflexos} para desviar. A sala gruda no alvo, envolve só ele e o acompanha aonde ele for. Ela dura até o fim do seu próximo turno, e você pode Sustentar por até 1 minuto. A R-ROOM não conta no limite de uma ROOM por vez.",
      "<strong>Cirurgia à distância</strong> O alvo conta como se estivesse dentro da sua ROOM para o Golpe da Fruta e para todas as técnicas, mesmo que você esteja fora.",
      "<strong>Silent</strong> Ao criar ou Sustentar a R-ROOM, você decide se ela deixa o som passar. Fechada, nenhum som que o alvo produza sai dela: fora da sala ninguém o ouve, as ações dele com o traço auditivo não afetam ninguém, e os ataques sônicos dele não saem.",
    ),
  }),

  tecnica(OPE, {
    chave: "k-room-shock-wille",
    nome: "K-ROOM: Shock Wille",
    nivel: 18,
    acoes: 3,
    tracos: ["electricity", "esforco"],
    img: "icons/magic/sonic/explosion-shock-wave-teal.webp",
    descricao: paragrafos(
      CUSTO_DE_HAKI,
      REQUISITO_DA_LAMINA,
      "Você reveste a lâmina com uma sala, a K-ROOM, e ela cresce e atravessa qualquer coisa sem cortar: é a Anesthesia. Faça um ataque de Amputate contra uma criatura a até 60 pés, dentro ou fora da ROOM, ignorando cobertura e escudos.",
      `Se acertar, em vez do dano do Golpe, uma onda de choque estoura dentro do alvo: ele sofre @Damage[(13+ternary(gte(@actor.level,20),1,0))d12[electricity]]{13d12 de eletricidade} (14d12 no 20º nível), com salvamento básico de @Check[fortitude|against:class|basic]{Fortitude}, um grau pior se o ataque foi um acerto crítico. Nenhuma resistência ou imunidade reduz esse dano. Quem falhar no salvamento fica ${C.atordoado(2)}.`,
    ),
  }),

  tecnica(OPE, {
    chave: "puncture-wille",
    nome: "Puncture Wille",
    nivel: 20,
    acoes: 3,
    tracos: ["esforco"],
    img: "icons/skills/melee/sword-stuck-glowing-pink.webp",
    descricao: paragrafos(
      CUSTO_DE_HAKI,
      "<strong>Requisitos</strong> você tem uma lâmina na mão, e o alvo está ao seu alcance e caído, agarrado, contido ou imobilizado",
      `Você cai sobre o alvo e crava a lâmina, que cresce para baixo atravessando chão, convés e rocha. Quando ela chega fundo o bastante, a onda de choque implode tudo o que a lâmina atravessou. O alvo sofre @Damage[16d12[untyped]]{16d12 de dano}, com salvamento básico de @Check[fortitude|against:class|basic]{Fortitude}, e nenhuma resistência ou imunidade reduz esse dano.`,
      `Cada outra criatura numa @Template[burst|distance:60]{explosão de 60 pés} em volta dele, menos você, sofre metade desse dano, com salvamento básico de @Check[reflex|against:class|basic|options:area-effect]{Reflexos}. O chão da área desaba numa cratera de 60 pés de profundidade, e navios e construções ali sofrem o dano em dobro, sem contar a Dureza.`,
    ),
  }),
];

const doPortador = [
  tecnicaDoPortador(OPE, {
    chave: "scan",
    nome: "Scan",
    nivel: 1,
    acoes: 1,
    tracos: ["manipulate"],
    img: "icons/magic/perception/orb-eye-scrying.webp",
    descricao: paragrafos(
      "Você varre a sala com um feixe e, até o fim do turno, enxerga através de roupas, bolsas e paredes finas dentro dela.",
      "Depois pode trazer para a sua mão um objeto de Volume leve que esteja na sala. Quem o carrega faz um salvamento de @Check[reflex|against:class]{Reflexos} para não perdê-lo.",
    ),
  }),
  tecnicaDoPortador(OPE, {
    chave: "curtain",
    nome: "Curtain",
    nivel: 1,
    acoes: "reacao",
    tracos: ["manipulate"],
    img: "icons/magic/defensive/shield-barrier-glowing-blue.webp",
    descricao: paragrafos(
      "<strong>Acionamento</strong> você sofreria dano físico de um ataque",
      "<strong>Requisitos</strong> a ROOM está aberta",
      "Um véu transparente se fecha entre você e o golpe. Você ganha resistência igual ao seu nível contra o dano físico desse ataque.",
    ),
  }),
  tecnicaDoPortador(OPE, {
    chave: "sterben",
    nome: "Sterben",
    nivel: 4,
    acoes: 2,
    tracos: ["attack", "manipulate"],
    img: "icons/skills/melee/sword-twirl-orange.webp",
    descricao: paragrafos(
      REQUISITO_DA_LAMINA,
      `<em>A lâmina da morte.</em> A sua lâmina se solta e gira no ar como uma serra, num espaço livre da sala. Faça um ataque de Amputate contra uma criatura ao lado dela: em vez do dano do Golpe, ela sofre @Damage[(3+2*floor((@actor.level -4)/5))d12[slashing]]{3d12 de dano cortante}, letal (+2d12 a cada 5 níveis), ou o dobro em um acerto crítico.`,
      "A serra dura até o fim do seu próximo turno, e você pode Sustentar por até 1 minuto. Na primeira vez que Sustenta em cada rodada, a serra anda até 60 pés dentro da sala e ataca de novo. Enquanto ela gira, a lâmina não está na sua mão.",
    ),
  }),
  tecnicaDoPortador(OPE, {
    chave: "radio-knife",
    nome: "Radio Knife",
    nivel: 6,
    acoes: 2,
    tracos: ["electricity"],
    img: "icons/skills/melee/strike-dagger-arcane-pink.webp",
    descricao: paragrafos(
      REQUISITO_DA_LAMINA,
      `Um Golpe de Amputate carregado, com @Damage[${dados(1, 6, 6)}d12[electricity]]{1d12 de eletricidade adicional} (+1d12 a cada 6 níveis: 2d12 no 12º nível, 3d12 no 18º). Quem sofre o dano fica em fatias por 1 minuto: ${C.desajeitado(1)}, sem conseguir se remontar nem se regenerar, e sem cura acelerada.`,
      "<em>No Foundry: ligue a opção “Radio Knife” antes de rolar o dano do Amputate.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "damage", option: "radio-knife", toggleable: true, label: "Radio Knife" },
      {
        key: "DamageDice",
        selector: "strike-damage",
        diceNumber: "1+max(0,floor((@actor.level -6)/6))",
        dieSize: "d12",
        damageType: "electricity",
        label: "Radio Knife",
        predicate: ["radio-knife", AMPUTATE],
      },
    ],
  }),
  tecnicaDoPortador(OPE, {
    chave: "jinkaku-ishoku-shujutsu",
    nome: "Jinkaku Ishoku Shujutsu",
    nivel: 12,
    acoes: 3,
    tracos: ["esforco", "incapacitation", "manipulate", "mental"],
    img: "icons/magic/control/silhouette-hold-change-blue.webp",
    descricao: paragrafos(
      "<em>A Cirurgia de Transplante de Personalidade.</em> Você troca as mentes de duas criaturas da sala. Quem não quer faz um salvamento de @Check[will|against:class]{Vontade}, e a troca só acontece se as duas falharem ou aceitarem.",
      "Cada uma passa a controlar o corpo da outra: o Haki, as perícias e as memórias vão com a mente; a Akuma no Mi e os atributos físicos ficam com o corpo. A troca não tem prazo e continua mesmo se você cair. Só você a desfaz, com uma ação, quando os dois corpos estão numa ROOM sua.",
    ),
  }),
];

export const pacotes = {
  [AKU]: [...entrada, room, ...tecnicas, ...doPortador],
};
