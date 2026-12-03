# Módulo de Foundry: One Piece PF2e

O módulo `op-pf2` põe o homebrew dentro do sistema Pathfinder 2e do Foundry VTT. Versão 0.3.0, testada no Foundry 14.371 com o PF2e 8.7.2.

## O que ele entrega

| Compêndio | Conteúdo |
|---|---|
| Regras do Cenário | um diário com 14 páginas: como usar o módulo e todos os documentos do homebrew |
| Ancestralidades e Heranças | Humano, Mink, Povo do Mar, Gigante e Povo do Céu, as 19 heranças e as características de cada povo (Eletro, Pelagem, Anfíbio, Porte de Gigante, Pulmões do Céu e Cria dos Dials) |
| Talentos de Ancestralidade | 25 talentos novos de Humano, 18 oficiais com nome novo, 16 de Mink, 23 do Povo do Mar, 14 de Gigante e 10 do Povo do Céu |
| Classes | as 13 classes do cenário, copiadas das oficiais com nome e apresentação em português |
| Funções na Tripulação | as 10 Funções, como biografias |
| Akuma no Mi | Mera Mera, Gura Gura, Uo Uo Modelo Seiryu, Ope Ope, Pika Pika e Ryu Ryu Modelo Alossauro: a fruta de comer (item), o Dom de cada uma, as 60 técnicas das trilhas, as 16 técnicas do Portador, a ação ROOM, a Maldição do Mar e a ação Concentrar |
| Haki e Caminhos do Poder | Caminho do Haki, Técnica e Ciência, 6 talentos de garra, 13 talentos de Haki e o Lampejo de Haki |
| Dádivas do Mestre | os três estágios da Vontade de Rei (os jogadores não veem este compêndio) |
| Efeitos | Carga de Eletro, Sulong, Anel de Bolha, Samehada Shotei, Arrancada de Jato, posturas e o Lampejo de Haki |
| Macros do Mestre | aplicar e desfazer a configuração do cenário, e refazer os compêndios |

Além dos compêndios, o módulo:

- mostra só o que é do cenário no seletor de ancestralidade, herança, biografia e classe;
- tira do navegador de talentos o que não existe no cenário;
- cria as seções **Poder** e **Haki** na ficha e ajusta o filtro delas ao caminho de cada personagem;
- liga o Haki latente (Automatic Bonus Progression), se o Mestre aceitar a configuração na primeira vez;
- adapta a ficha ao cenário: tira a divindade, os idiomas, o campo de gênero e pronomes e a aba da Sociedade Pathfinder, chama a aba de magias de **Técnicas de Fôlego** (e só a mostra para quem tem alguma), e põe a **Reserva de Haki** no cabeçalho;
- tira do sistema as perícias Arcana, Occultism e Religion, que o cenário não usa (da ficha, da iniciativa, dos filtros e dos talentos que as pedem);
- entrega em **português** o que a tradução da comunidade não cobre: 902 itens oficiais (características e talentos das 13 classes, ações e efeitos) e 1.778 textos da interface;
- mostra o dinheiro em **Belly**: um valor só no inventário e todo preço do sistema convertido, pela taxa da configuração **Belly por peça de ouro**.

O que a ficha calcula sozinha e o que fica na mão do Mestre está na primeira página do diário, [regras/como-usar.md](regras/como-usar.md).

## Onde ele está

A pasta do módulo é esta pasta. As ferramentas citadas como `foundry/...` (varredura, lotes de tradução, conferência) ficam fora do repositório, na pasta do projeto do homebrew. O Foundry enxerga essa pasta por uma junção em `Data\modules\op-pf2`, do mesmo jeito dos outros módulos desta máquina. Para usar em outra máquina, copie a pasta `op-pf2` inteira, com a subpasta `packs`, para `Data\modules`.

| Pasta | O que tem |
|---|---|
| `op-pf2/module.json` | o manifesto: compêndios, traços e tipo de dano do cenário |
| `op-pf2/dados` | o conteúdo, em arquivos de dados: ancestralidades (Humano e Mink em `ancestralidades.mjs`, e um arquivo para cada uma das outras), classes e Funções, Haki e frutas |
| `op-pf2/regras` | os documentos em Markdown que viram o diário |
| `op-pf2/scripts` | o código: construtor dos compêndios, configuração do cenário, restrições, ficha (`ficha.mjs`) e Belly (`belly.mjs`) |
| `op-pf2/packs` | os compêndios já montados |
| `op-pf2/assets/classes` | os ícones de Guardião, Comandante e Portador, que o PF2e não tem |
| `op-pf2/assets/ancestralidades` | os 24 medalhões das cinco ancestralidades e das 19 heranças |
| `op-pf2/traducoes/pt-BR` | traduções dos compêndios oficiais, lidas pelo Babele |
| `op-pf2/lang/pt-BR.json` | textos da interface que a tradução da comunidade não tem |
| `varredura` | lotes da tradução: o original (`lotes`), o traduzido (`saida`) e o glossário |
| `capturas` | imagens dos testes |

## Português

O módulo fica todo em português com quatro módulos ligados no mundo, todos da lista oficial do Foundry:

| Módulo | Para quê |
|---|---|
| `pt-BR` (Tradução Brasileira) | a interface do Foundry |
| `pathfinder-2e-pt-br` | a interface do PF2e e a maior parte dos compêndios |
| `babele` | aplica as traduções aos compêndios |
| `lib-wrapper` | exigido pelo Babele |

O idioma é escolha de cada navegador. Quem entra no mundo com o Foundry em outro idioma recebe, uma vez, a oferta de trocar para português.

A tradução da comunidade não cobre tudo, e está uma versão atrás do sistema. O que falta para um personagem do cenário está no próprio módulo, e a varredura mostra o que sobrou:

```powershell
node foundry/varrer-ingles.mjs
```

Quando o PF2e ou a tradução da comunidade forem atualizados:

1. `node foundry/varrer-interface.mjs` e `node foundry/preparar-lotes.mjs` criam lotes novos só com o que falta, em `varredura/lotes`.
2. Cada lote é traduzido para `varredura/saida`, seguindo `varredura/INSTRUCOES.md`, e conferido com `node foundry/conferir-lote.mjs lote-NN`.
3. `node foundry/montar-traducoes.mjs` junta tudo em `op-pf2/traducoes` e `op-pf2/lang`. Os termos uniformizados entre os lotes ficam em `termos.mjs`.

As fichas guardam uma cópia de cada item no idioma em que ele foi posto. Um personagem montado antes de ligar a tradução continua com os itens em inglês até cada item ser atualizado pelo compêndio (o botão de atualizar na linha do item).

## Mudar o conteúdo

1. Edite os arquivos de `op-pf2/dados`. Para os textos do diário, edite os `.md` do projeto e rode `sincronizar-regras.ps1`.
2. Confira os dados fora do Foundry:

```powershell
node foundry/conferir-dados.mjs
```

3. No Foundry, com o mundo aberto como Mestre, recarregue a página (F5) e rode a macro **OP: refazer os compêndios**.

Os ids dos itens saem das chaves, então refazer os compêndios não quebra as fichas já montadas.

Para acrescentar um compêndio novo ao `module.json`, crie o banco vazio antes de abrir o mundo, porque o Foundry 14 não cria sozinho:

```powershell
node foundry/criar-compendios-vazios.cjs
```

## Decisões de implementação

- **Classes.** São as oficiais com outro nome e o mesmo identificador, então as características e os talentos de classe do Pathfinder continuam valendo, em inglês.
- **Poder.** É uma seção de talentos própria, com espaço no 1º nível e em todo nível par, e não a variante Free Archetype do sistema, que só começa no 2º nível.
- **Haki de quem comeu fruta.** A seção Haki tem os espaços dos níveis 9, 13 e 17. Para quem segue o Caminho do Haki, ela vira um espaço só, no 5º nível, e os outros talentos entram pelo Poder.
- **Intangibilidade de Logia.** É uma imunidade a dano físico com três exceções: o atacante tem Matoi, o atacante tem o traço Haki, ou a arma tem o traço Kairoseki.
- **Ficha.** O que sai da ficha sai por CSS, com a classe `op-pf2-ficha` no corpo da página, e os nomes são trocados nas traduções do sistema. Nenhum dado da ficha muda: desligar **Adaptar a ficha ao cenário** devolve a ficha oficial.
- **Belly.** O dinheiro continua guardado nas quatro moedas oficiais, escondidas da lista de itens. O módulo troca a forma como o PF2e escreve e lê um valor (`Coins.toString` e `Coins.fromString`), então comprar, vender e dividir o tesouro seguem funcionando. A janela de somar e tirar reparte o valor nas maiores moedas, para o dinheiro não pesar no volume.
- **Perícias de magia.** Saem de `CONFIG.PF2E.skills`, que é por onde o PF2e aceita perícias caseiras. As graduações que uma ficha já tinha nelas continuam guardadas e voltam se a configuração for desligada.
- **Tradução.** As entradas dos compêndios vão pela id do item. O Babele procura pela id antes do nome, então a entrada do módulo vale mesmo onde a tradução da comunidade tem uma entrada incompleta.
- **Arquétipos liberados.** A lista está em `op-pf2/scripts/restricoes.mjs`. Para liberar outro, basta pôr a dedicação na lista.

## O que falta

- Agarrar, Empurrar e Derrubar um Logia sem Haki ainda não são bloqueados pelo sistema.
- As técnicas de área têm botão de dano, de salvamento e de molde, mas os efeitos secundários (empurrar, derrubar, cegar) são aplicados à mão.
- Nas ancestralidades novas, parte da regra é só texto: o que um personagem Enorme, Imenso ou Miúdo pode fazer, as mãos ativas de Braços a Mais, o coice do Reject, o Absorver do Impact e a Dureza ignorada por Quebra-Navios e Derruba-Casa.
- Equipamento e magias oficiais continuam visíveis. O cenário não tem itens mágicos nem conjuradores, e esconder isso é o próximo passo natural.
- O equipamento oficial está quase todo em inglês: a tradução da comunidade cobre cerca de 500 dos 6.000 itens. Do equipamento comum, sem magia, faltam uns 450 itens.
- Os textos traduzidos usam os nomes oficiais das classes (monge, bárbaro), e não os nomes do cenário (Lutador, Brutamontes).
- As características de classe sem traço nem etiqueta de classe (as de classes de fora do cenário) não foram traduzidas, e saem do navegador de talentos.
- Na biografia, os campos Beliefs, Edicts e Anathema e os campos Ethnicity e Nationality continuam com o sentido do cenário oficial.
- Alguns textos do homebrew ainda citam magias oficiais como base da regra (*earthquake*, *foresight*, *zealous conviction*).
