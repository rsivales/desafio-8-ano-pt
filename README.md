# Desafio das Salas

Jogos de fuga para estudar.

3.º ano:

- Matemática, com o Pedro Nunes no gelo (`mat3.js`, `nunes.js`). Contas geradas de novo a cada abertura
- Português, com o Camões zombie (`portugues.js`, `camoes.js`)

8.º ano:

- Matemática, com o Einstein (`materias.js`)
- Físico-Química, com a Madame Curie (`quimica.js`, `curie.js`)

Na entrada escolhe-se o ano. Cada conta tem um ano escolar e só vê as matérias e o ranking desse ano. As contas, o progresso e o ranking usam Supabase (`conta.js`). Entra-se com alcunha e PIN; criar conta pede um código de convite.

As narrações são ficheiros em `voz/`, em português europeu. Não se usa a voz do aparelho.

No Português, as vidas de cada sala estão no campo `vidas` em `portugues.js` (4, 3 ou 2).

## Outros jogos

- Sobe ao Milhão, O Grande Trunfo e Quem Falha, Faz! (`concursos.js`)
- O Resgate no Castelo, de plataformas em 10 níveis (`plataforma.js`, `sprites.js`). O progresso fica guardado por ano

Usam as perguntas das salas e não contam para o ranking. As que precisam do texto da sala estão em `COM_TEXTO`.

## Sala dos Cavaleiros

Ganhar todas as salas de todas as matérias do ano abre a Sala dos Cavaleiros (`lendas.js`) e o Patamar Lendário do jogo do castelo.

## O Resgate no Castelo (`plataforma.js`)

10 níveis, cada um com história animada e chefe (5 respostas certas). Novidades por nível: patamares e camas elásticas (2), melaço (3), alçapões (4), bolas de fogo (5). Bandeiras são checkpoints; 25 moedas compram uma vida. Errar num bloco de poder, vida ou amuleto obriga a ver a explicação.

## Avaliação (`avaliacao.js`)

Aparece à entrada de cada ano letivo (setembro) e abre as salas no fim. Volta a abrir depois de 10 salas diferentes ganhas (`CADA`). Mede Lógica, Números, Linguagem, Visão espacial, Memória e Atenção. Fica no registo da conta (`aval`). Não é um teste de QI validado.

À entrada é opcional; depois do primeiro jogo passa a obrigatória e os jogos ficam fechados até estar feita.
