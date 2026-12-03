# One Piece × Pathfinder 2e

Homebrew que adapta o mundo de One Piece para as regras do Pathfinder 2ª Edição.

**Estado atual: protótipo (POC).** Existem duas ancestralidades, a estrutura do sistema (classes, Akuma no Mi e Haki) e três frutas detalhadas. A estrutura foi decidida em conversa; os números são rascunho e nada foi testado em mesa.

## Conteúdo

| Arquivo | O que tem | Estado |
|---|---|---|
| [ancestralidades/humano.md](ancestralidades/humano.md) | Humano, 4 heranças (Comum, Meio-Gigante, Braço Longo, Perna Longa), 13 talentos novos e a lista de talentos oficiais reaproveitados | protótipo |
| [ancestralidades/mink.md](ancestralidades/mink.md) | Mink, Eletro, Sulong, 4 heranças (Predador, Saltador, Colosso, Escalador) e 16 talentos | protótipo |
| [sistema/visao-geral.md](sistema/visao-geral.md) | a ficha em sete camadas, os três caminhos do Poder, a regra de comer fruta no meio da campanha e a tabela de decisões tomadas | estrutura decidida |
| [sistema/classes.md](sistema/classes.md) | as 13 classes com os estilos, o Portador, as Funções na tripulação e o caminho de Técnica e Ciência | estrutura decidida |
| [sistema/akuma-no-mi.md](sistema/akuma-no-mi.md) | regras de toda fruta, ranks de C a SS com a lista de frutas, a intangibilidade do Logia e a trilha fixa | estrutura decidida |
| [sistema/haki.md](sistema/haki.md) | Haki latente, Despertar, os 13 talentos de Haki, o caminho do Haki e a Vontade de Rei | estrutura decidida |
| [frutas/mera-mera-no-mi.md](frutas/mera-mera-no-mi.md) | Logia, rank A: Dom, Higan e as dez técnicas da trilha | rascunho |
| [frutas/gura-gura-no-mi.md](frutas/gura-gura-no-mi.md) | Paramecia, rank SS: Dom, Kaishin e as dez técnicas da trilha | rascunho |
| [frutas/uo-uo-no-mi-seiryu.md](frutas/uo-uo-no-mi-seiryu.md) | Zoan Mítica, rank SS: as formas de dragão e as dez técnicas da trilha | rascunho |
| [foundry/LEIA-ME.md](foundry/LEIA-ME.md) | o módulo de Foundry VTT (`op-pf2`): tudo o que está acima dentro do Pathfinder 2e do Foundry, com as opções de criação restritas ao cenário | versão 0.1.0, testada no Foundry 14.371 com PF2e 8.7.2 |

## Os pilares

1. **Esqueleto de Pathfinder.** Toda ancestralidade usa o bloco oficial (PV, tamanho, Velocidade, melhorias, heranças, talentos nos níveis 1, 5, 9, 13 e 17) e o mesmo orçamento de poder. Toda regra nova se apoia em uma regra oficial que já existe, e cada uma traz a linha *Base oficial* dizendo qual. Se uma coisa já existe no Pathfinder, ela é reaproveitada, não reinventada.
2. **Alma de One Piece.** O que muda é o que cada regra *representa*: nomes, tribos, golpes e momentos da obra. Um mink tem que soltar Eletro no primeiro nível, um Braço Longo tem que socar de longe, um meio-gigante tem que arremessar o que estiver à mão.
3. **O sobrenatural é a Akuma no Mi.** Não há classes conjuradoras nem magia inata nas ancestralidades: Eletro e Sulong são biologia. O que é sobrenatural no cenário vem das frutas, com o traço *akuma*, e a força de vontade vem do Haki. A estrutura está em [sistema/visao-geral.md](sistema/visao-geral.md).
4. **A Akuma no Mi é desequilibrada de propósito.** As ancestralidades e as classes seguem o orçamento do Pathfinder. As frutas não: elas têm rank, dão as imunidades que a obra mostra, e o Mestre recebe uma medida (o Peso) para compensar.

## Como ler os blocos

| Símbolo | Significado |
|---|---|
| ◆ | uma ação |
| ◆◆ | atividade de duas ações |
| ◆◆◆ | atividade de três ações |
| ◇ | ação livre |
| ↺ | reação |

Distâncias em pés, como no site de referência: **5 pés = 1 quadrado = 1,5 m**.

## Glossário (português ↔ inglês do site)

| Aqui | No site |
|---|---|
| ancestralidade, herança, talento de ancestralidade | ancestry, heritage, ancestry feat |
| Pontos de Vida (PV), Velocidade, Volume | Hit Points, Speed, Bulk |
| melhoria e falha de atributo | ability boost, ability flaw |
| Golpe, Andar, Passo, Saltar, Interagir | Strike, Stride, Step, Leap, Interact |
| Escalar, Agarrar, Empurrar, Derrubar, Desarmar, Reposicionar | Climb, Grapple, Shove, Trip, Disarm, Reposition |
| Prestar Auxílio, Rastrear, Coagir, Dispensar | Aid, Track, Coerce, Dismiss |
| biografia | background |
| ataque desarmado | unarmed attack |
| alcance (corpo a corpo) e distância (ataques à distância, sentidos) | reach e range |
| traços ágil, acuidade, alcance, arremesso | agile, finesse, reach, thrown |
| traços postura, floreio, manusear, concentração, metamorfose | stance, flourish, manipulate, concentrate, morph |
| bônus de circunstância, bônus de estado | circumstance bonus, status bonus |
| treinado, especialista, mestre, lendário | trained, expert, master, legendary |
| CD de classe, salvamento básico, teste simples | class DC, basic save, flat check |
| desprevenido, atordoado, fatigado, confuso, acelerado, drenado, desajeitado | flat-footed (off-guard no Remaster), stunned, fatigued, confused, quickened, drained, clumsy |
| tamanhos Médio, Grande, Enorme, Imenso | Medium, Large, Huge, Gargantuan |

**Reposicionar** (Reposition) é uma ação de Atletismo que só existe no Remaster: você move uma criatura 5 pés dentro do seu alcance. O site de referência não tem essa ação. Ela aparece aqui porque a herança oficial Great Kholo e o talento Titan Wrestler do Remaster a incluem. A regra completa está no Archives of Nethys.

## De onde vêm as regras

- **[pf2.d20pfsrd.com](https://pf2.d20pfsrd.com/)** é a referência principal. O conteúdo de lá é o do Pathfinder 2e original (antes do Remaster), então os termos seguem esse padrão.
- **[Archives of Nethys](https://2e.aonprd.com/)** cobre o que o primeiro site não tem, principalmente as ancestralidades Grandes oficiais (Minotaur e Centaur, de *Howl of the Wild*; Jotunborn, de *Battlecry!*), que foram a base do Meio-Gigante.

## Pendências que as ancestralidades deixaram em aberto

- **Idiomas.** Em One Piece quase todo mundo fala a mesma língua. Os blocos mantêm a regra oficial de idiomas adicionais, mas a lista do cenário ainda não existe.
- **Armas culturais.** Faltam os talentos de familiaridade com armas (Mosqueteiros de Inuarashi, Guardiões de Nekomamushi, gigantes de Elbaf) porque a lista de armas do cenário ainda não foi definida.
- **Outras ancestralidades.** Homens-Peixe, Tritões, Gigantes, Anões Tontatta, Povo do Céu, e mais heranças humanas (Pescoço de Cobra, Três Olhos).
- **Navio e combate naval.** A proposta de Funções prevê uma ação para cada posto no combate entre navios. O subsistema ainda não foi esboçado.
- **Tesouro.** Sem itens mágicos de bônus, falta a lista do que se acha e se compra: Meito, dials, kairoseki, e o preço das coisas em berries.
