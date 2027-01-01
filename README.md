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

## Oficina de Química (`oficina.js`)

As bases antes das salas de Química: treze lições animadas com o Merlin e a Lia e duas perguntas por lição. Abre-se na sala de Química.

## Laboratório do Dr. Frankenstein (`laboratorio.js`)

Treze atividades práticas em simulação (material e segurança, previsão, experiência, conclusão). Abre-se na sala de Química.

## Química: ordem da matéria (volume 1 do manual)

| Secção | Páginas | No site |
|---|---|---|
| 1.1 Natureza corpuscular | 8 a 16 | lição, sala, laboratório |
| 1.2 Estado gasoso | 17 a 23 | lição, sala, laboratório |
| 1.3 Átomos e moléculas | 24 a 38 | lições e salas |
| 1.4 Iões e substâncias iónicas | 39 a 48 | lições e salas |
| 1.5 Reações e equações | 49 a 63 | lições e salas |
| 2.1 Combustões | 64 a 72 | lição e sala |
| 2.2 Ácidos e bases | 73 a 84 | lição, sala e experiências |
| 2.3 Reações ácido-base | 85 a 91 | lição, sala e experiência |
| 2.4 Precipitação | 92 a 103 | lição, sala e experiência |
| 3.1 Velocidade das reações | 104 a 125 | lição, sala e experiência |

## O Resgate no Castelo (`plataforma.js`)

10 níveis, cada um com história animada e chefe (5 respostas certas). Novidades por nível: patamares e camas elásticas (2), melaço (3), alçapões (4), bolas de fogo (5). Bandeiras são checkpoints; 25 moedas compram uma vida. Errar num bloco de poder, vida ou amuleto obriga a ver a explicação.

## Avaliação (`avaliacao.js`)

Aparece à entrada de cada ano letivo (setembro) e abre as salas no fim. Volta a abrir depois de 10 salas diferentes ganhas (`CADA`). Mede Lógica, Números, Linguagem, Visão espacial, Memória e Atenção. Fica no registo da conta (`aval`). Não é um teste de QI validado.

À entrada é opcional; depois do primeiro jogo passa a obrigatória e os jogos ficam fechados até estar feita.
