# Como usar o módulo

Este módulo põe o homebrew de One Piece dentro do Pathfinder 2e do Foundry. As regras são as dos documentos das outras páginas deste diário. Aqui está só o que muda na hora de usar a ficha.

## O que o Mestre faz uma vez

1. Ligue o módulo **One Piece PF2e** no mundo. Para tudo ficar em português, ligue também **Tradução Brasileira**, **PF2e - Tradução para Português Brasileiro**, **Babele** e **libWrapper**.
2. Na primeira vez, o módulo pergunta se aplica a **configuração do cenário**. Ela liga o Haki latente (a variante oficial Automatic Bonus Progression), cria as seções **Poder** e **Haki** na ficha e esconde dos jogadores os compêndios oficiais de ancestralidade, herança, classe, biografia e divindade.
3. Se quiser voltar atrás, use a macro **OP: desfazer a configuração do cenário**, no compêndio Macros do Mestre.

Nas configurações do módulo há três opções. **Restringir as opções ao cenário** controla o que aparece na criação de personagem. Com ela ligada, o seletor de ancestralidade, herança, biografia e classe mostra só o que é do cenário, e o navegador de talentos esconde os talentos de outras ancestralidades, de classes conjuradoras e de arquétipos fora da lista.

**Adaptar a ficha ao cenário** tira do jogo as perícias Arcana, Occultism e Religion, tira da ficha a divindade, os idiomas, o campo de gênero e pronomes e a aba da Sociedade Pathfinder, troca os termos de magia pelos do cenário e mostra o dinheiro em Belly. **Belly por peça de ouro** é a taxa de conversão dos preços oficiais, e começa em 10.000.

## Criar um personagem

| Passo | Onde | O que escolher |
|---|---|---|
| Ancestralidade | campo Ancestry da ficha | Humano, Mink, Povo do Mar, Gigante ou Povo do Céu |
| Herança | campo Heritage | uma das heranças da ancestralidade escolhida |
| Função | campo Background | uma das dez Funções na tripulação |
| Classe | campo Class | uma das treze classes do cenário |
| Poder | seção Poder, espaço 1, ou o inventário | o Caminho do Haki ou Técnica e Ciência no espaço 1; ou comer uma Akuma no Mi |

A Origem do personagem é só história e não tem campo de regra. O Sonho também.

## O espaço de Poder

A seção **Poder** tem um espaço no 1º nível e um em cada nível par.

- **Akuma no Mi.** A fruta é um item. O Mestre põe a fruta no inventário do personagem (ela está no compêndio Akuma no Mi, na pasta Frutas), e o jogador usa o item: comer é usar. Depois de confirmar, o **Dom** da fruta fica fixo no topo da aba de Talentos, fora das seções, com o Golpe da Fruta, a Maldição do Mar e a ação Concentrar, e o item some do inventário. O espaço 1 da seção Poder deixa de existir para esse personagem: em cada nível par, o espaço daquele nível recebe a técnica da trilha, e o navegador já mostra só as técnicas da sua fruta. Quem já comeu uma fruta não consegue comer outra. O Dom não aparece no navegador de talentos, e só o Mestre pode tirá-lo da ficha. O Portador começa a campanha com a fruta: dê o item na criação do personagem.
- **Caminho do Haki.** Ponha o Caminho do Haki no espaço 1. Nos níveis 2 e 4 entram talentos de garra, e do 6 em diante, talentos de Haki. No 5º nível a seção **Haki** abre o espaço do Despertar precoce.
- **Técnica e Ciência.** Ponha Técnica e Ciência no espaço 1 e escolha o arquétipo. A dedicação entra junto, e nos níveis pares o espaço recebe talentos desse arquétipo.

Quem não segue o Caminho do Haki usa a seção **Haki**: três espaços, nos níveis 9, 13 e 17, só para talentos básicos. O primeiro é sempre Matoi ou Kehai.

## O que a ficha já calcula

- **Haki latente.** Os bônus de ataque, defesa, salvamento, percepção e perícia e os dados extras de dano sobem sozinhos com o nível.
- **Golpe da Fruta.** Aparece como ataque na ficha, com o dado do rank. A Fusão entra no dano a partir do 8º nível.
- **Intangibilidade de Logia.** O usuário é imune a dano físico. Um Golpe de quem tem Matoi, de uma criatura com o traço Haki ou de uma arma com o traço Kairoseki passa normalmente.
- **Couro de Zoan.** A resistência a dano físico do Seiryu e do Alossauro só é ignorada por quem tem Ryuo.
- **Sem forças.** A opção “Sem forças (mar ou kairoseki)”, na ficha do usuário de fruta, aplica enfraquecido 2, tira o Golpe da Fruta e suspende a intangibilidade.
- **Três Formas.** A opção de forma do Seiryu e do Alossauro troca tamanho, Velocidade, sentidos, ataques e resistência.
- **ROOM.** A opção “ROOM aberta”, na ficha do usuário da Ope Ope, faz aparecer o Amputate e a Fusão. A ação ROOM, que vem com o Dom, tem os moldes da sala em cada tamanho.
- **Luz.** O usuário da Pika Pika é imune a tudo o que tem o traço luz, e a opção “Luz viva” acende a luz do token.
- **Reserva de Haki.** Usa os pontos de foco da ficha e aparece no cabeçalho, embaixo dos Pontos de Vontade, para quem já despertou. Clique nos pontos para recuperar um, clique com o botão direito para gastar. Cada talento com custo aumenta a reserva em 1.
- **Técnicas de Fôlego.** A aba de magias do Pathfinder tem esse nome no cenário, e só aparece para quem tem alguma técnica nela, como o Lutador.
- **Belly.** O inventário mostra um valor só, em Belly (฿), e os botões de mais e de menos somam e tiram Belly. Todo preço do sistema aparece em Belly: com a taxa padrão, 1 peça de ouro vale ฿ 10.000, 1 de prata vale ฿ 1.000 e 1 de cobre vale ฿ 100. Para mudar o preço de um item, escreva o valor em Belly.
- **Saber da Função.** Sobe sozinho: especialista no 3º nível, mestre no 7º, lendário no 15º.
- **Eletro e Sulong.** Usar a ação aplica o efeito na ficha. O efeito de Eletro soma o dano ao próximo Golpe corpo a corpo.
- **Povo do Mar.** A Velocidade de natação aparece na ficha, e cada herança ajusta as duas Velocidades. A penalidade do Sireno em terra some enquanto o efeito Anel de Bolha está ativo, ou depois do talento Cauda Bipartida. O Meio-Tritão vê os talentos de Humano no navegador.
- **Gigante.** A ficha usa o tamanho Enorme com alcance de 5 pés. Estatura de Elbaf muda o tamanho para Imenso, o alcance para 10 pés e soma os Pontos de Vida. O Meio-Gigante vê os talentos de Gigante no navegador.
- **Anão Tontatta.** A herança muda o tamanho para Miúdo, o alcance para 0 e os Pontos de Vida de ancestralidade para 6.
- **Dials.** O tipo do dial é escolhido ao pôr o talento na ficha e entra no nome dele, como Dial de Combate (Impact). Cada dial tem um uso a cada 10 minutos: o uso gasto é o dial vazio.
- **Ataques de nascença.** Mandíbula, nadadeira, uchimizu, chifres e cauda aparecem como ataques na ficha.

As técnicas de área trazem botões de dano, de salvamento e de molde no próprio texto. A CD é a CD de classe do personagem.

## O que continua na mão do Mestre

- **Pontos de Vontade** são os Pontos Heroicos da ficha.
- **Lampejo de Haki.** A ação está no compêndio de Haki. Arraste para a ficha de quem for usar.
- **Vontade de Rei.** Os três estágios estão no compêndio Dádivas do Mestre, que os jogadores não veem. Arraste para a ficha quando a história pedir.
- **Kairoseki e Haki dos inimigos.** Dê o traço Kairoseki à arma, ou o traço Haki à criatura.
- **Magma** existe como tipo de dano, para a fraqueza da Mera Mera.
- **O coração do Mes.** O cubo com o coração não é um item da ficha: o Mestre anota com quem ele está. Apertar, ferir e devolver estão no texto da técnica.
- **Sustentar a ROOM.** A ação por rodada para manter a sala aberta é contada na mesa; a ficha só guarda se ela está aberta.
- **Custo em Reserva de Haki.** R-ROOM, Shock Wille e Puncture Wille gastam 1 ponto cada: tire o ponto no cabeçalho da ficha.
- **Rank e Peso** das frutas são contas do Mestre e não aparecem na ficha.
- **Agarrar, Empurrar e Derrubar um Logia** sem Haki não funciona. O sistema não bloqueia isso sozinho.
- **Regras de tamanho.** O que um personagem Enorme, Imenso ou Miúdo pode e não pode fazer (lugares apertados, manobras, passageiros no ombro) está no texto da ancestralidade e é aplicado na mesa.
- **Efeitos secundários dos talentos novos.** O coice do Reject, o Absorver do Impact, a Dureza ignorada por Quebra-Navios e Derruba-Casa e as mãos ativas de Braços a Mais são aplicados à mão.

## O que é oficial

As classes são as oficiais com outro nome. Com os módulos de tradução ligados, as características e os talentos de classe, os talentos gerais e de perícia, as ações e os efeitos aparecem em português: a maior parte vem da tradução da comunidade, e o que ela não cobre vem deste módulo. O equipamento oficial ainda está quase todo em inglês.

Os textos oficiais usam os nomes oficiais das classes (monge, bárbaro, ladino), e não os do cenário.

O idioma é de cada navegador: na primeira vez que alguém entra com o Foundry em outro idioma, o módulo oferece trocar para português. Um personagem montado antes de ligar a tradução guarda os itens em inglês, e cada item pode ser atualizado pelo compêndio na própria ficha.

## Refazer os compêndios

O conteúdo fica na pasta `dados` do módulo, e os textos deste diário, na pasta `regras`. Depois de mudar qualquer um dos dois, rode a macro **OP: refazer os compêndios**. Os itens mantêm o mesmo id, então as fichas já montadas não quebram.
