# Como usar o módulo

Este módulo põe o homebrew de One Piece dentro do Pathfinder 2e do Foundry. As regras são as dos documentos das outras páginas deste diário. Aqui está só o que muda na hora de usar a ficha.

## O que o Mestre faz uma vez

1. Ligue o módulo **One Piece PF2e** no mundo.
2. Na primeira vez, o módulo pergunta se aplica a **configuração do cenário**. Ela liga o Haki latente (a variante oficial Automatic Bonus Progression), cria as seções **Poder** e **Haki** na ficha e esconde dos jogadores os compêndios oficiais de ancestralidade, herança, classe, biografia e divindade.
3. Se quiser voltar atrás, use a macro **OP: desfazer a configuração do cenário**, no compêndio Macros do Mestre.

A opção **Restringir as opções ao cenário**, nas configurações do módulo, controla o que aparece na criação de personagem. Com ela ligada, o seletor de ancestralidade, herança, biografia e classe mostra só o que é do cenário, e o navegador de talentos esconde os talentos de outras ancestralidades, de classes conjuradoras e de arquétipos fora da lista.

## Criar um personagem

| Passo | Onde | O que escolher |
|---|---|---|
| Ancestralidade | campo Ancestry da ficha | Humano ou Mink |
| Herança | campo Heritage | uma das quatro de cada ancestralidade |
| Função | campo Background | uma das dez Funções na tripulação |
| Classe | campo Class | uma das treze classes do cenário |
| Poder | seção Poder, espaço 1 | uma Akuma no Mi, o Caminho do Haki, ou Técnica e Ciência |

A Origem do personagem é só história e não tem campo de regra. O Sonho também.

## O espaço de Poder

A seção **Poder** tem um espaço no 1º nível e um em cada nível par.

- **Akuma no Mi.** Ponha a fruta no espaço 1. Ela traz o Dom, o Golpe da Fruta, a Maldição do Mar e a ação Concentrar. Em cada nível par, o espaço daquele nível recebe a técnica da trilha, e o navegador já mostra só as técnicas da sua fruta.
- **Caminho do Haki.** Ponha o Caminho do Haki no espaço 1. Nos níveis 2 e 4 entram talentos de garra, e do 6 em diante, talentos de Haki. No 5º nível a seção **Haki** abre o espaço do Despertar precoce.
- **Técnica e Ciência.** Ponha Técnica e Ciência no espaço 1 e escolha o arquétipo. A dedicação entra junto, e nos níveis pares o espaço recebe talentos desse arquétipo.

Quem não segue o Caminho do Haki usa a seção **Haki**: três espaços, nos níveis 9, 13 e 17, só para talentos básicos. O primeiro é sempre Matoi ou Kehai.

## O que a ficha já calcula

- **Haki latente.** Os bônus de ataque, defesa, salvamento, percepção e perícia e os dados extras de dano sobem sozinhos com o nível.
- **Golpe da Fruta.** Aparece como ataque na ficha, com o dado do rank. A Fusão entra no dano a partir do 8º nível.
- **Intangibilidade de Logia.** O usuário é imune a dano físico. Um Golpe de quem tem Matoi, de uma criatura com o traço Haki ou de uma arma com o traço Kairoseki passa normalmente.
- **Couro de Zoan.** A resistência a dano físico do Seiryu só é ignorada por quem tem Ryuo.
- **Sem forças.** A opção “Sem forças (mar ou kairoseki)”, na ficha do usuário de fruta, aplica enfraquecido 2, tira o Golpe da Fruta e suspende a intangibilidade.
- **Três Formas.** A opção de forma do Seiryu troca tamanho, Velocidade, sentidos, ataques e resistência.
- **Reserva de Haki.** Usa os pontos de foco da ficha. Cada talento com custo aumenta a reserva em 1.
- **Saber da Função.** Sobe sozinho: especialista no 3º nível, mestre no 7º, lendário no 15º.
- **Eletro e Sulong.** Usar a ação aplica o efeito na ficha. O efeito de Eletro soma o dano ao próximo Golpe corpo a corpo.

As técnicas de área trazem botões de dano, de salvamento e de molde no próprio texto. A CD é a CD de classe do personagem.

## O que continua na mão do Mestre

- **Pontos de Vontade** são os Pontos Heroicos da ficha.
- **Lampejo de Haki.** A ação está no compêndio de Haki. Arraste para a ficha de quem for usar.
- **Vontade de Rei.** Os três estágios estão no compêndio Dádivas do Mestre, que os jogadores não veem. Arraste para a ficha quando a história pedir.
- **Kairoseki e Haki dos inimigos.** Dê o traço Kairoseki à arma, ou o traço Haki à criatura.
- **Magma** existe como tipo de dano, para a fraqueza da Mera Mera.
- **Rank e Peso** das frutas são contas do Mestre e não aparecem na ficha.
- **Agarrar, Empurrar e Derrubar um Logia** sem Haki não funciona. O sistema não bloqueia isso sozinho.

## O que é oficial e ficou em inglês

As classes são as oficiais com outro nome, então as características de classe, os talentos de classe, os talentos gerais e de perícia e o equipamento continuam com o texto do Pathfinder. O módulo traduz só o que o homebrew renomeia. Para a interface e as fichas em português, existe o módulo de tradução da comunidade.

## Refazer os compêndios

O conteúdo fica na pasta `dados` do módulo, e os textos deste diário, na pasta `regras`. Depois de mudar qualquer um dos dois, rode a macro **OP: refazer os compêndios**. Os itens mantêm o mesmo id, então as fichas já montadas não quebram.
