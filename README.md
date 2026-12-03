# Módulo de Foundry: One Piece PF2e

O módulo `op-pf2` põe o homebrew dentro do sistema Pathfinder 2e do Foundry VTT. Versão 0.1.0, testada no Foundry 14.371 com o PF2e 8.7.2.

## O que ele entrega

| Compêndio | Conteúdo |
|---|---|
| Regras do Cenário | um diário com 11 páginas: como usar o módulo e todos os documentos do homebrew |
| Ancestralidades e Heranças | Humano e Mink, as 8 heranças, Eletro e Pelagem |
| Talentos de Ancestralidade | 13 talentos novos de Humano, 18 oficiais com nome novo, 16 de Mink |
| Classes | as 13 classes do cenário, copiadas das oficiais com nome e apresentação em português |
| Funções na Tripulação | as 10 Funções, como biografias |
| Akuma no Mi | Mera Mera, Gura Gura e Uo Uo Modelo Seiryu: a entrada de cada fruta, as 30 técnicas das trilhas, as 8 técnicas do Portador, a Maldição do Mar e a ação Concentrar |
| Haki e Caminhos do Poder | Caminho do Haki, Técnica e Ciência, 6 talentos de garra, 13 talentos de Haki e o Lampejo de Haki |
| Dádivas do Mestre | os três estágios da Vontade de Rei (os jogadores não veem este compêndio) |
| Efeitos | Carga de Eletro, Sulong, posturas e o Lampejo de Haki |
| Macros do Mestre | aplicar e desfazer a configuração do cenário, e refazer os compêndios |

Além dos compêndios, o módulo:

- mostra só o que é do cenário no seletor de ancestralidade, herança, biografia e classe;
- tira do navegador de talentos o que não existe no cenário;
- cria as seções **Poder** e **Haki** na ficha e ajusta o filtro delas ao caminho de cada personagem;
- liga o Haki latente (Automatic Bonus Progression), se o Mestre aceitar a configuração na primeira vez.

O que a ficha calcula sozinha e o que fica na mão do Mestre está na primeira página do diário, [op-pf2/regras/como-usar.md](regras/como-usar.md).

## Onde ele está

A pasta do módulo é esta pasta. O Foundry enxerga essa pasta por uma junção em `Data\modules\op-pf2`, do mesmo jeito dos outros módulos desta máquina. Para usar em outra máquina, copie a pasta `op-pf2` inteira, com a subpasta `packs`, para `Data\modules`.

| Pasta | O que tem |
|---|---|
| `op-pf2/module.json` | o manifesto: compêndios, traços e tipo de dano do cenário |
| `op-pf2/dados` | o conteúdo, em arquivos de dados: ancestralidades, classes e Funções, Haki e frutas |
| `op-pf2/regras` | os documentos em Markdown que viram o diário |
| `op-pf2/scripts` | o código: construtor dos compêndios, configuração do cenário e restrições |
| `op-pf2/packs` | os compêndios já montados |
| `capturas` | imagens dos testes |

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
- **Arquétipos liberados.** A lista está em `op-pf2/scripts/restricoes.mjs`. Para liberar outro, basta pôr a dedicação na lista.

## O que falta

- Agarrar, Empurrar e Derrubar um Logia sem Haki ainda não são bloqueados pelo sistema.
- As técnicas de área têm botão de dano, de salvamento e de molde, mas os efeitos secundários (empurrar, derrubar, cegar) são aplicados à mão.
- Equipamento e magias oficiais continuam visíveis. O cenário não tem itens mágicos nem conjuradores, e esconder isso é o próximo passo natural.
- A interface do sistema continua em inglês. A tradução da comunidade é um módulo à parte.
