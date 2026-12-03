/** Ancestralidade Gigante: ancestralidade, característica, heranças e talentos. */

import {
  C,
  PACOTES,
  ancestralidade,
  clonar,
  heranca,
  oficial,
  paragrafos,
  saberQueSobe,
  talento,
  uuid,
} from "./fabrica.mjs";

const ANC = PACOTES.ancestralidades;
const TAL = PACOTES.talentos;

/** O traço da ancestralidade é o traço oficial de criatura "giant", o mesmo que a herança Meio-Gigante dá. */
const GIGANTE = { name: "Gigante", slug: "giant", uuid: uuid(ANC, "gigante") };
const medalhao = (nome) => `modules/op-pf2/assets/ancestralidades/${nome}.webp`;

const IMG_PORTE = "icons/magic/control/silhouette-grow-shrink-tan.webp";
const IMG_CHIFRES = "icons/creatures/abilities/bull-head-horns-glowing.webp";

/** Dano de Hakoku: 8d6, e 11d6 a partir do 17º nível (o molde de Pummeling Whirlpool). */
const DADOS_HAKOKU = "(ternary(gte(@actor.level,17),11,8))";
/** Dano de Passar por Cima: 3d8, e 4d8 a partir do 19º nível. */
const DADOS_PISAO = "(ternary(gte(@actor.level,19),4,3))";

/* -------------------------------------------- */
/*  Ancestralidade, característica e heranças   */
/* -------------------------------------------- */

const ancestralidades = [
  ancestralidade({
    chave: "gigante",
    slug: "giant",
    nome: "Gigante",
    img: medalhao("gigante"),
    raridade: "rare",
    pv: 10,
    tamanho: "huge",
    melhorias: [["str"], ["con"], "livre"],
    falhas: ["dex"],
    tracos: ["giant", "humanoid"],
    itens: {
      porte: { uuid: uuid(ANC, "porte-de-gigante"), name: "Porte de Gigante", level: 1, img: IMG_PORTE },
    },
    descricao: paragrafos(
      "<em>Um humano bate no tornozelo de um gigante.</em> Os maiores homens do mundo, aqueles que o povo chama de monstros, chegam ao joelho. Quando um gigante chora, o chão alaga, e quando dois brigam, a ilha em volta muda de forma. É por isso que a Marinha pensa duas vezes antes de mexer com Elbaf, a nação mais forte do mundo, e é por isso que o Governo Mundial gasta séculos tentando fabricar gigantes em laboratório, sem conseguir.",
      "O gigante que o mundo conhece é o guerreiro de Elbaf: capacete de chifres, machado do tamanho de um mastro, uma gargalhada que atravessa a baía e a certeza de que morrer em batalha é a melhor morte que existe. Mas um gigante vive trezentos anos, e nem todos gastam esse tempo guerreando. Há os de sangue antigo, que nascem de chifres na testa, e há povos inteiros de gigantes gentis espalhados pelo mundo, que acham a sede de luta de Elbaf uma barbaridade.",
      "<strong>Se você quer um personagem que não cabe em lugar nenhum, ri mais alto que todo mundo, cumpre o que jurou nem que leve cem anos e resolve na força o que os outros resolvem no jeito</strong>, jogue de gigante.",
      "<strong>Você pode…</strong> rir alto, comer por dez e chamar de “pequenino” todo mundo menor que você, sem maldade nenhuma; levar um juramento ou um duelo até o fim, mesmo que o fim demore um século; esquecer que o mundo é frágil e pisar onde não devia.",
      "<strong>Os outros provavelmente…</strong> tratam a sua simples presença como uma arma apontada; acham que todo gigante é guerreiro de Elbaf e vive atrás de briga; sobem no seu ombro sem pedir licença.",
      "<strong>Descrição física.</strong> Um gigante adulto mede de 12 a mais de 20 metros, vive uns 300 anos e só termina de crescer perto dos 60. Em termos de regra, tudo isso começa como tamanho <strong>Enorme</strong>: você ocupa 3 × 3 quadrados, e <strong>seu alcance continua sendo de 5 pés</strong>. O tamanho Imenso chega com o talento Estatura de Elbaf.",
      "<strong>Rara.</strong> A opção só entra na mesa se o Mestre topar. Um gigante muda os mapas, o navio e o jeito de montar os encontros. As regras do tamanho estão na característica Porte de Gigante.",
      "<strong>Melhorias alternativas.</strong> Como em qualquer ancestralidade, você pode trocar as melhorias e a falha listadas por duas melhorias livres.",
      "<strong>Heranças.</strong> Gigante de Elbaf, Gigante de Sangue Antigo e Gigante Gentil.",
      "<strong>Talentos compartilhados.</strong> Arremesso de Rochedo, Alcance de Gigante e Arremesso de Nakama, escritos para o Meio-Gigante, também são talentos de Gigante.",
    ),
  }),

  talento({
    chave: "porte-de-gigante",
    nome: "Porte de Gigante",
    categoria: "ancestryfeature",
    nivel: 1,
    tracos: ["giant"],
    img: IMG_PORTE,
    descricao: paragrafos(
      "<strong>Personagens Enormes.</strong> As regras oficiais de personagens grandes param no tamanho Grande. Aqui a mesma lógica sobe um degrau.",
      "<ul>" +
        "<li><strong>Espaço.</strong> Você ocupa 3 quadrados de comprimento, 3 de largura e 3 de altura. Consegue golpear uma criatura voando a até 15 pés de altura (20 com arma de alcance).</li>" +
        "<li><strong>Alcance.</strong> O tamanho não aumenta o alcance. Ele continua sendo de 5 pés, contados da borda do seu espaço. Só talentos mudam isso.</li>" +
        "<li><strong>Cobertura.</strong> Você dá cobertura padrão, em vez de cobertura menor, a criaturas Médias ou menores.</li>" +
        "<li><strong>Lugares apertados.</strong> Uma passagem de 10 pés de largura conta como terreno difícil. Mais estreita que isso, só se espremendo, e numa passagem de 5 pés você não entra.</li>" +
        "<li><strong>Terreno perigoso.</strong> Você sofre o dano só uma vez a cada 5 pés que se move.</li>" +
        "<li><strong>Manobras.</strong> Ninguém Agarra, Empurra, Derruba, Desarma nem Reposiciona uma criatura mais de um tamanho maior que a própria. Um inimigo Médio só consegue fazer isso com você se tiver o talento Titan Wrestler. Você, por sua vez, alcança até criaturas Imensas.</li>" +
        "<li><strong>Passar por cima.</strong> Você atravessa o espaço de criaturas Pequenas e Miúdas, mas não pode terminar o movimento nele.</li>" +
        "<li><strong>Volume.</strong> Seu limite de Volume é quatro vezes o normal, e o seu equipamento pesa na mesma proporção. O que muda é carregar o que é dos outros: um item de Volume 1 feito para um humano não pesa nada para você.</li>" +
        "<li><strong>Passageiros.</strong> Um aliado pelo menos dois tamanhos menor pode viajar no seu ombro. Os dois rolam iniciativa e usam o pior resultado, e cada um tem duas ações por turno em vez de três.</li>" +
        "<li><strong>Equipamento.</strong> Em Elbaf, armas e armaduras do seu tamanho não custam mais caro. Fora de lá, tudo é encomenda.</li>" +
        "</ul>",
      "<strong>Personagens Imensos</strong> (para o talento Estatura de Elbaf). Mais um degrau: você ocupa 4 × 4 × 4 quadrados, passagens de 15 pés de largura contam como terreno difícil, você dá cobertura padrão a criaturas Grandes ou menores, atravessa o espaço de criaturas Médias ou menores, e seu limite de Volume é oito vezes o normal.",
      "<strong>O gigante e o navio.</strong> Um navio comum não foi feito para você. Combine uma saída com o Mestre antes de começar: viajar e dormir no convés de um navio largo, ter a sua própria balsa a reboque, ou a tripulação inteira morar num navio de Elbaf.",
      "<em>No Foundry: a ficha já usa o tamanho Enorme e o alcance de 5 pés. O limite de Volume da ficha não muda com o tamanho; o sistema ajusta o Volume de cada item ao tamanho de quem carrega.</em>",
    ),
  }),

  /* ----- Heranças ----- */

  heranca({
    chave: "gigante-elbaf",
    nome: "Gigante de Elbaf",
    ancestralidade: GIGANTE,
    img: medalhao("gigante-elbaf"),
    descricao: paragrafos(
      "<em>Dorry, Brogy, Hajrudin, Oimo, Kashii, Jarul.</em> Você cresceu ouvindo que um guerreiro que morre de espada na mão é recebido pelos deuses, e acreditou. Pouca coisa neste mundo mete medo em você.",
      "Quando você obtém um sucesso em um salvamento contra um efeito de medo, obtém um sucesso crítico. Você recebe +1 de bônus de circunstância em salvamentos de Vontade contra efeitos de medo, e +2 de bônus de circunstância na sua CD de Vontade contra tentativas de Desmoralizar você.",
    ),
    regras: [
      {
        key: "AdjustDegreeOfSuccess",
        selector: "saving-throw",
        adjustment: { success: "to-critical-success" },
        predicate: ["item:trait:fear"],
      },
      {
        key: "FlatModifier",
        selector: "will",
        type: "circumstance",
        value: 1,
        slug: "gigante-de-elbaf-medo",
        label: "Gigante de Elbaf (medo)",
        predicate: ["item:trait:fear"],
      },
      {
        key: "FlatModifier",
        selector: "will-dc",
        type: "circumstance",
        value: 2,
        slug: "gigante-de-elbaf-desmoralizar",
        label: "Gigante de Elbaf (Desmoralizar)",
        predicate: ["action:demoralize"],
      },
    ],
  }),

  heranca({
    chave: "gigante-sangue-antigo",
    nome: "Gigante de Sangue Antigo",
    ancestralidade: GIGANTE,
    img: medalhao("gigante-sangue-antigo"),
    descricao: paragrafos(
      "<em>Oars, Little Oars Jr., Loki.</em> Os gigantes antigos, os primeiros conquistadores do Novo Mundo, já não existem de sangue puro. O sangue deles ainda aparece de vez em quando, sem aviso, até entre irmãos: um par de chifres, dentes de fera, pele vermelha, verde ou azul, e um corpo que passa a cabeça dos outros gigantes.",
      "Você ganha o ataque desarmado <strong>chifres</strong>: 1d8 de dano perfurante, com o traço desarmado, no grupo briga.",
      "Ser maior que os outros gigantes não muda a sua categoria de tamanho.",
    ),
    regras: [
      {
        key: "Strike",
        slug: "chifres",
        label: "Chifres",
        category: "unarmed",
        group: "brawling",
        img: IMG_CHIFRES,
        damage: { base: { damageType: "piercing", dice: 1, die: "d8" } },
        traits: ["unarmed"],
      },
    ],
  }),

  heranca({
    chave: "gigante-gentil",
    nome: "Gigante Gentil",
    ancestralidade: GIGANTE,
    img: medalhao("gigante-gentil"),
    descricao: paragrafos(
      "<em>Saul, e os gigantes da Marinha, como John Giant.</em> Seu povo vive longe de Elbaf e não vê honra nenhuma em morrer de espada na mão. Ou então você cresceu entre gente pequena, num quartel da Marinha ou numa cidade de porto. Nos dois casos aprendeu o que um guerreiro de Elbaf nunca precisou aprender: dobrar os joelhos, medir a força e olhar onde pisa.",
      "Em lugares apertados você segue as regras de um personagem <strong>Grande</strong>, e não as de um Enorme: uma passagem de 10 pés de largura não atrapalha, uma de 5 pés conta como terreno difícil, e só abaixo disso você precisa se espremer. Você também ganha o talento de perícia Quick Squeeze mesmo sem cumprir os pré-requisitos, e com ele avança 5 pés por rodada ao se espremer, ou 10 em um sucesso crítico.",
      "Seu tamanho continua Enorme para todo o resto.",
    ),
    regras: [{ key: "GrantItem", uuid: oficial("feats-srd", "Quick Squeeze") }],
  }),
];

/* -------------------------------------------- */
/*  Talentos de Gigante                         */
/* -------------------------------------------- */

const talentos = [
  talento({
    chave: "passada-de-gigante",
    nome: "Passada de Gigante",
    nivel: 1,
    tracos: ["giant"],
    img: "icons/skills/movement/feet-spurred-boots-brown.webp",
    descricao: paragrafos("Cada passo seu vale quatro dos outros. Sua Velocidade aumenta em 5 pés."),
    regras: [{ key: "FlatModifier", selector: "land-speed", value: 5, label: "Passada de Gigante" }],
  }),

  talento({
    chave: "pelagem-de-yeti",
    nome: "Pelagem de Yeti",
    nivel: 1,
    tracos: ["giant"],
    soNoPrimeiroNivel: true,
    img: "icons/magic/water/ice-crystal-white.webp",
    descricao: paragrafos(
      "Você descende de uma das tribos das neves, como os irmãos Yeti Cool: pelo branco e grosso da cabeça aos pés. Você ganha resistência a frio igual à metade do seu nível (mínimo 1) e trata efeitos de frio ambiental como se fossem um passo menos extremos.",
      "<strong>Especial</strong> Você só pode escolher este talento no 1º nível.",
    ),
    regras: [{ key: "Resistance", type: "cold", value: "max(1,floor(@actor.level/2))" }],
  }),

  talento({
    chave: "punho-de-elbaf",
    nome: "Punho de Elbaf",
    nivel: 1,
    tracos: ["giant"],
    img: "systems/pf2e/icons/features/classes/powerful-fist.webp",
    descricao: paragrafos(
      "Você treinou o punho como os outros treinam o machado. O dado de dano do seu punho aumenta para 1d6, e você não sofre penalidade ao fazer um ataque letal com ele.",
    ),
    regras: [
      { key: "Strike", fist: true, img: "systems/pf2e/icons/features/classes/powerful-fist.webp" },
      { key: "ItemAlteration", itemId: "xxxxxxFISTxxxxxx", mode: "upgrade", property: "damage-dice-faces" },
    ],
  }),

  talento({
    chave: "saber-de-elbaf",
    nome: "Saber de Elbaf",
    nivel: 1,
    tracos: ["giant"],
    img: "icons/equipment/head/helmet-viking-iron-gray.webp",
    descricao: paragrafos(
      "Você aprendeu o que todo filho de Elbaf aprende: caçar, lutar e contar a história dos heróis. Você fica treinado em Atletismo e em Sobrevivência. Se já ficaria treinado em uma delas pela Função ou pela classe, escolhe outra perícia no lugar. Você também fica treinado em Saber de Elbaf, que sobe sozinho: especialista no 3º nível, mestre no 7º e lendário no 15º.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.athletics.rank", value: 1 },
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.survival.rank", value: 1 },
      saberQueSobe("saber-de-elbaf", "Saber de Elbaf"),
    ],
  }),

  // Cópia do talento oficial, para aproveitar a escolha diária de perícia que ele já traz pronta.
  clonar({
    chave: "seculos-de-estrada",
    pacote: "feats-srd",
    oficial: "Ancestral Longevity",
    alteracoes: {
      name: "Séculos de Estrada",
      img: "icons/magic/time/clock-analog-gray.webp",
      "system.traits.value": ["giant"],
      "system.prerequisites.value": [{ value: "pelo menos 100 anos de idade" }],
      "system.description.value": paragrafos(
        "Cem anos dão tempo de fazer um pouco de tudo. Durante os preparativos diários, você repassa o que já viveu e fica treinado em uma perícia à sua escolha, até os próximos preparativos. Por ser temporária, essa proficiência não serve de pré-requisito para um aumento de perícia nem para uma opção permanente, como um talento.",
        "<em>No Foundry: escolha a perícia do dia na opção “Séculos de Estrada” da ficha.</em>",
        "<em>Talento oficial: Ancestral Longevity.</em>",
      ),
    },
  }),

  talento({
    chave: "sombra-de-gigante",
    nome: "Sombra de Gigante",
    nivel: 1,
    tracos: ["giant"],
    img: "icons/magic/control/fear-fright-monster-grin-green.webp",
    descricao: paragrafos(
      "Você nem precisa abrir a boca: basta ficar de pé. Você fica treinado em Intimidação (se já for treinado, escolhe outra perícia) e ganha o talento de perícia Intimidating Glare, que deixa você Desmoralizar só com o olhar.",
    ),
    regras: [
      { key: "ActiveEffectLike", mode: "upgrade", path: "system.skills.intimidation.rank", value: 1 },
      { key: "GrantItem", uuid: oficial("feats-srd", "Intimidating Glare") },
    ],
  }),

  talento({
    chave: "agarrao-de-gigante",
    nome: "Agarrão de Gigante",
    nivel: 5,
    acoes: 1,
    tracos: ["giant"],
    prerequisitos: ["especialista em Atletismo"],
    img: "icons/skills/melee/hand-grip-hammer-spiked-blue.webp",
    descricao: paragrafos(
      "Você fecha a distância com um passo e já chega com a mão aberta. Você dá um Passo e tenta Agarrar uma criatura com um teste de Atletismo.",
    ),
  }),

  talento({
    chave: "derruba-portao",
    nome: "Derruba-Portão",
    nivel: 5,
    acoes: 2,
    tracos: ["flourish", "giant"],
    prerequisitos: ["treinado em Atletismo"],
    img: "icons/equipment/shield/wardoor-wooden-plank-boss-steel.webp",
    descricao: paragrafos(
      "Porta é sugestão. Você Anda duas vezes. Uma vez durante esse movimento, se passar por uma porta, janela, cerca, parede ou obstáculo parecido, ou terminar adjacente a um, você pode tentar Arrombar o obstáculo com Atletismo, com +1 de bônus de circunstância. Se falhar, seu movimento termina no obstáculo.",
      "<em>No Foundry: ligue a opção “Derruba-Portão” antes de rolar Atletismo para Arrombar.</em>",
    ),
    regras: [
      { key: "RollOption", domain: "athletics", option: "derruba-portao", toggleable: true, label: "Derruba-Portão" },
      {
        key: "FlatModifier",
        selector: "athletics",
        type: "circumstance",
        value: 1,
        label: "Derruba-Portão",
        predicate: ["derruba-portao"],
      },
    ],
  }),

  talento({
    chave: "carona-no-ombro",
    nome: "Carona no Ombro",
    nivel: 9,
    tracos: ["giant"],
    img: "icons/skills/social/diplomacy-unity-alliance.webp",
    descricao: paragrafos(
      "Você aprendeu a andar, correr e brigar com gente pendurada. Quando um aliado viaja no seu ombro pela regra de passageiros (veja Porte de Gigante), só ele gasta a ação por turno para se segurar: você continua com as suas três. Você leva até dois passageiros desse jeito, um em cada ombro.",
    ),
  }),

  talento({
    chave: "investida-de-chifres",
    nome: "Investida de Chifres",
    nivel: 9,
    acoes: 2,
    tracos: ["giant"],
    prerequisitos: ["herança Gigante de Sangue Antigo"],
    img: IMG_CHIFRES,
    descricao: paragrafos(
      "Você baixa a cabeça e não para. Você Anda duas vezes e faz um Golpe de chifres. Se terminar a pelo menos 20 pés de onde começou, o Golpe também causa 1d6 de dano persistente de sangramento.",
      "<em>No Foundry: ligue a opção “Investida de Chifres” antes de rolar o dano dos chifres.</em>",
    ),
    regras: [
      {
        key: "RollOption",
        domain: "damage",
        option: "investida-de-chifres",
        toggleable: true,
        label: "Investida de Chifres (andou 20 pés)",
      },
      {
        key: "DamageDice",
        selector: "chifres-damage",
        diceNumber: 1,
        dieSize: "d6",
        damageType: "bleed",
        label: "Investida de Chifres",
        predicate: ["investida-de-chifres"],
      },
    ],
  }),

  talento({
    chave: "hakoku",
    nome: "Hakoku",
    nivel: 13,
    acoes: 2,
    tracos: ["giant"],
    frequencia: { max: 1, per: "day" },
    img: "icons/skills/melee/strike-axe-energy-pink.webp",
    descricao: paragrafos(
      "<strong>Requisitos</strong> você empunha uma arma corpo a corpo",
      `A Lança de Elbaf. Você gira a arma com o corpo inteiro e solta o golpe no ar, e o golpe continua sozinho. Cada criatura em uma @Template[line|distance:60]{linha de 60 pés} sofre 8d6 de dano do tipo da sua arma (@Damage[${DADOS_HAKOKU}d6[slashing]|options:area-damage]{cortante}, @Damage[${DADOS_HAKOKU}d6[bludgeoning]|options:area-damage]{contundente} ou @Damage[${DADOS_HAKOKU}d6[piercing]|options:area-damage]{perfurante}), com um salvamento básico de @Check[reflex|against:class-spell|basic|options:area-effect]{Reflexos} contra a sua CD de classe (ou a sua CD de técnica, se for maior). O dano aumenta para 11d6 no 17º nível.`,
      "<strong>Especial</strong> O Hakoku de verdade é dado por dois. Se um aliado adjacente que também tenha este talento gastar a reação para golpear junto, a linha passa a ter @Template[line|distance:120]{120 pés} e o dano aumenta em 2d6. O uso diário dos dois é gasto.",
    ),
  }),

  talento({
    chave: "passar-por-cima",
    nome: "Passar por Cima",
    nivel: 13,
    acoes: 3,
    tracos: ["flourish", "giant"],
    img: "icons/magic/earth/barrier-stone-explosion-debris.webp",
    descricao: paragrafos(
      `Você simplesmente atravessa. Você Anda até o dobro da sua Velocidade e pode cruzar o espaço de criaturas pelo menos dois tamanhos menores que você. Cada criatura cujo espaço você cruza sofre @Damage[(${DADOS_PISAO}d8+@actor.abilities.str.mod)[bludgeoning]|options:area-damage]{3d8 de dano contundente mais o seu modificador de Força}, com um salvamento básico de @Check[reflex|against:class-spell|basic|options:area-effect]{Reflexos} contra a sua CD de classe. Em uma falha crítica, ela também fica ${C.desprevenida} até o fim do seu próximo turno.`,
      "Cada criatura só sofre o dano uma vez, e você precisa terminar o movimento em um espaço livre. O dano aumenta para 4d8 no 19º nível.",
    ),
  }),

  talento({
    chave: "quebra-navios",
    nome: "Quebra-Navios",
    nivel: 13,
    tracos: ["giant"],
    img: "icons/environment/vehicles/boat-fishing-masted.webp",
    descricao: paragrafos(
      "Casco, muralha e portão são feitos para aguentar gente pequena. O dano dos seus Golpes corpo a corpo ignora os primeiros 5 pontos de Dureza de objetos, estruturas e veículos. A partir do 17º nível, ignora 10.",
      "<em>No Foundry: a Dureza de objetos é descontada à mão pelo Mestre.</em>",
    ),
  }),

  talento({
    chave: "estatura-de-elbaf",
    nome: "Estatura de Elbaf",
    nivel: 17,
    tracos: ["giant"],
    prerequisitos: ["Alcance de Gigante", "tamanho Enorme"],
    img: "icons/magic/unholy/silhouette-evil-horned-giant.webp",
    descricao: paragrafos(
      "Você termina de crescer, e o mundo fica menor ainda. Seu tamanho passa a ser <strong>Imenso</strong>, e seu alcance passa a ser de 10 pés. Seu equipamento se ajusta ao novo tamanho. Seus Pontos de Vida máximos aumentam em um valor igual ao seu nível.",
      "<strong>Especial</strong> Alcance de Gigante deixa de se limitar a armas de duas mãos sem alcance: enquanto você estiver na postura, o alcance de qualquer arma que você empunhe, e o do seu punho, aumenta em 5 pés.",
      "<strong>Personagens Imensos.</strong> Você ocupa 4 × 4 quadrados; passagens de 15 pés de largura contam como terreno difícil, e você atravessa o espaço de criaturas Médias ou menores.",
    ),
    regras: [
      { key: "CreatureSize", value: "gargantuan", reach: { override: 10 }, resizeEquipment: true },
      { key: "FlatModifier", selector: "hp", value: "@actor.level", label: "Estatura de Elbaf" },
      {
        key: "RollOption",
        option: "estatura-de-elbaf-alcance",
        label: "Estatura de Elbaf: +5 pés de alcance na postura",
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
        predicate: ["estatura-de-elbaf-alcance"],
      },
    ],
  }),
];

export const pacotes = {
  [ANC]: ancestralidades,
  [TAL]: talentos,
};
