/*
  Português do 3.º ano (caderno de atividades, fichas 29 a 42). Personagem: Camões zombie.
  Salas com 4, 3 ou 2 vidas: quanto mais avançada, menos ele aguenta. Muda o número em `vidas`.
  Nas animações, *palavra fica destacada. A primeira opção de cada pergunta é a certa.
*/
{
  const q = (l, pergunta, o, e, m) => ({ l, q: pergunta, o, e, m });
  const pares = (l, pergunta, lista, e) => ({ t: 'pares', l, q: pergunta, pares: lista, e });
  const grupos = (l, pergunta, g, e) => ({ t: 'grupos', l, q: pergunta, grupos: g, e });
  const ordem = (l, pergunta, itens, e) => ({ t: 'ordem', l, q: pergunta, itens, e });
  const toca = (l, pergunta, frase, e) => ({ t: 'toca', l, q: pergunta, frase, e });
  const sala = (id, nome, salaNome, desc, vidas, historia, licoes, perguntas, desafios) =>
    ({ id, nome, sala: salaNome, desc, vidas, historia: [['ola', historia]], licoes: licoes.map(([t, f]) => [null, t, f]), perguntas, desafios });

  const missoes = [
    sala('pt-natal', 'Mistérios de Natal', 'A chaminé', 'o texto, os acentos e a pontuação', 4,
      'Estou preso junto à chaminé, onde o Pai Natal ficou entalado. Ajuda-me a ler a história da Lavínia!',
      [['A história', [
        ['*Lavínia acorda de *manhã', 'O despertador tocou. O Natal estava à porta, quer dizer, estava quase a chegar.'],
        ['Lavínia → *leva *os *pais → emprego', 'Nesta história é tudo ao contrário: a menina faz o que os adultos costumam fazer.'],
        ['Mãe e pai: *“O *Pai *Natal *não *existe”', 'A Lavínia, cheia de paciência, conta-lhes a história verdadeira do Pai Natal.']]],
      ['Acentos', [
        ['chamin*é', 'Acento agudo: a vogal diz-se bem aberta. Chaminé, história, Lavínia.'],
        ['paci*ência', 'Acento circunflexo, o chapelinho: a vogal é fechada. Paciência, avô, você.'],
        ['*à porta', 'Acento grave: só aparece em poucas palavrinhas, como à e àquele.']]],
      ['Pontuação', [
        ['Será que ele vem *?', 'Ponto de interrogação: é uma pergunta.'],
        ['Espero que sim *!', 'Ponto de exclamação: alegria, espanto ou susto.'],
        ['A mãe perguntou *: → *– Vens?', 'Dois pontos e, na linha de baixo, um travessão: alguém vai falar.']]]],
      [
        q(0, 'Em que parte do dia começa a história?', ['De manhã', 'À tarde', 'À noite'], 'O despertador tocou e a Lavínia ainda estava na cama.'),
        q(0, '“O Natal estava à porta.” O que quer dizer?', ['O Natal estava quase a chegar', 'O Pai Natal bateu à porta', 'A porta tinha enfeites'], 'É uma maneira de dizer que falta pouco.'),
        q(0, 'Quem é que levava a mãe e o pai ao emprego?', ['A Lavínia', 'O Pai Natal', 'A avó'], 'A menina toma conta dos adultos: é essa a graça da história.'),
        q(0, 'A palavra “excitados” quer dizer…', ['agitados e inquietos', 'calmos e quietos', 'com muito sono'], 'Agitados e inquietos querem dizer quase o mesmo. As duas estão certas.'),
        q(1, 'Que acento tem a palavra “paciência”?', ['Circunflexo', 'Agudo', 'Grave'], 'O chapelinho ^ é o acento circunflexo.'),
        q(1, 'Que palavra tem um acento grave?', ['à', 'chaminé', 'avô'], 'O acento grave inclina-se ao contrário: à.'),
        q(2, 'Que sinal falta? “Será que o Pai Natal se vai atrasar __”', ['?', '.', ':'], 'É uma pergunta, por isso leva ponto de interrogação.'),
        q(2, 'Que sinal falta? “A Lavínia perguntou à mãe __”', [':', '?', ','], 'Antes de alguém falar usam-se os dois pontos.')
      ], [
        grupos(1, 'Arruma cada palavra pelo acento.', { 'Agudo ´': ['Lavínia', 'história'], 'Circunflexo ^': ['paciência', 'avô'], 'Grave `': ['à'] }, 'Agudo sobe, grave desce, circunflexo é o chapéu.'),
        ordem(0, 'Põe a manhã da Lavínia por ordem.', ['O despertador toca', 'Ela senta-se na cama', 'Lembra-se do Natal'], 'Primeiro acorda, depois senta-se e só então se lembra.'),
        pares(0, 'Liga a personagem ao que faz.', [['Lavínia', 'conta histórias'], ['Pai Natal', 'desce a chaminé'], ['Despertador', 'toca de manhã']], 'Cada um tem o seu papel na história.')
      ]),

    sala('pt-frases', 'Frases de Natal', 'A árvore', 'tipos de frase, determinantes e advérbios', 4,
      'Tropecei nas luzes e fiquei embrulhado na árvore de Natal. Os enfeites só se soltam com gramática!',
      [['Tipos de frase', [
        ['O Natal chegou*. → *declarativa', 'A declarativa conta ou informa.'],
        ['Chegou o Natal*? → *interrogativa', 'A interrogativa pergunta. A exclamativa mostra emoção. A imperativa manda ou pede.'],
        ['O Natal *não chegou. → *negativa', 'E ainda pode ser afirmativa ou negativa. É o valor da frase.']]],
      ['Este, esse, aquele', [
        ['*esta bola → *aqui', 'Esta: está perto de mim.'],
        ['*essa estrela → *aí', 'Essa: está perto de ti.'],
        ['*aquela caixa → *além', 'Aquela: está longe dos dois. São os determinantes demonstrativos.']]],
      ['Meu, teu… e mais', [
        ['o *meu nome · a *nossa professora', 'Os determinantes possessivos dizem de quem é.'],
        ['*três pinheiros', 'Três é um quantificador numeral: diz quantos são.'],
        ['*não · *sim · *hoje · *bastante', 'Os advérbios juntam uma informação: se sim ou não, quando, quanto.']]]],
      [
        q(0, '“O Pai Natal não existe.” Que frase é?', ['Declarativa e negativa', 'Exclamativa e afirmativa', 'Interrogativa e negativa'], 'Informa e tem a palavra “não”.'),
        q(0, '“A Lavínia contava histórias aos pais!” Que frase é?', ['Exclamativa e afirmativa', 'Declarativa e negativa', 'Interrogativa e afirmativa'], 'Acaba em ponto de exclamação e não tem “não”.'),
        q(1, '“Traz-me __ estrela que está aí.”', ['essa', 'esta', 'aquela'], 'Aí pede “essa”.'),
        q(1, '“Só falta __ caixa que está além.”', ['aquela', 'esta', 'essa'], 'Além fica longe: aquela.'),
        q(2, '“Estes são os __ livros! Eu comprei-os.”', ['meus', 'meu', 'nossa'], 'Livros é masculino e plural: meus.'),
        q(2, 'Em “escolheu entre três pinheiros”, o quantificador numeral é…', ['três', 'pinheiros', 'escolheu'], '“Três” diz quantos são.'),
        q(2, '“Lavínia, o que estás __?”', ['a ver', 'haver', 'à ver'], '“A ver” é olhar. “Haver” é existir.'),
        q(2, '“Deve __ estrelas naquela caixa.”', ['haver', 'a ver', 'à ver'], '“Haver” quer dizer existir: deve existir.')
      ], [
        grupos(0, 'Afirmativa ou negativa?', { 'Afirmativa': ['Gosto de neve.', 'O avô chegou.'], 'Negativa': ['Não tenho sono.', 'Ela nunca mente.'] }, '“Não” e “nunca” tornam a frase negativa.'),
        pares(1, 'Liga o lugar ao determinante.', [['aqui', 'este'], ['aí', 'esse'], ['ali', 'aquele']], 'Este perto de mim, esse perto de ti, aquele longe.'),
        toca(2, 'Toca nos dois advérbios.', 'Hoje o pinheiro *não caiu e ficou *bastante bonito.', '“Não” e “bastante” são advérbios.')
      ]),

    sala('pt-tempos', 'Ontem, hoje e amanhã', 'O relógio', 'antes, agora e depois', 4,
      'Fiquei preso dentro de um relógio enorme. Já não sei se é ontem, hoje ou amanhã!',
      [['A linha do tempo', [
        ['*ontem → agora → amanhã', 'Antes: já aconteceu. É a anterioridade, o passado.'],
        ['ontem → *agora → amanhã', 'Ao mesmo tempo que falo: simultaneidade, o presente.'],
        ['ontem → agora → *amanhã', 'Depois: ainda vai acontecer. É a posterioridade, o futuro.']]],
      ['O verbo muda', [
        ['Ontem *nevou', 'Passado, ou pretérito perfeito.'],
        ['Agora *neva', 'Presente.'],
        ['Amanhã *nevará', 'Futuro. Há palavras que ajudam: ontem, hoje, para a semana.']]]],
      [
        q(0, '“Ontem, começou a nevar.” Isto é…', ['anterioridade', 'simultaneidade', 'posterioridade'], '“Ontem” já passou.'),
        q(0, '“Para a semana, haverá outra tempestade.”', ['posterioridade', 'anterioridade', 'simultaneidade'], 'Ainda vai acontecer.'),
        q(0, '“Agora, os meninos brincam na neve.”', ['simultaneidade', 'anterioridade', 'posterioridade'], 'Acontece neste momento.'),
        q(1, '“Na semana passada, os esquilos __ no bosque.”', ['perderam-se', 'perdem-se', 'perder-se-ão'], 'Já passou: perderam-se.'),
        q(1, '“Hoje, __ um dia muito chuvoso.”', ['está', 'esteve', 'estará'], 'Hoje, agora: está.'),
        q(1, '“No próximo mês, __ um baile de Carnaval.”', ['haverá', 'houve', 'há'], 'É no futuro: haverá.'),
        q(1, 'Que frase está no futuro?', ['Os aldeões arranjarão as cercas.', 'O esquilo ficou com frio.', 'Os meninos patinam no gelo.'], '“Arranjarão” é futuro.'),
        q(0, '“A Maria lê bem porque já aprendeu.” O que aconteceu primeiro?', ['Aprendeu', 'Lê bem', 'Ao mesmo tempo'], 'Primeiro aprendeu, depois lê bem.')
      ], [
        grupos(1, 'Arruma no tempo certo.', { 'Passado': ['saltei', 'choveu'], 'Presente': ['salto', 'chove'], 'Futuro': ['saltarei', 'choverá'] }, 'Junta “ontem”, “agora” ou “amanhã” e vê qual soa bem.'),
        ordem(0, 'Do mais antigo para o mais novo.', ['No inverno passado', 'Ontem', 'Agora', 'Logo à tarde', 'Para a semana'], 'Vai do passado ao futuro.'),
        pares(1, 'Liga a palavra ao verbo que combina.', [['Ontem', 'brinquei'], ['Agora', 'brinco'], ['Amanhã', 'brincarei']], 'A palavra do tempo manda no verbo.')
      ]),

    sala('pt-regulares', 'Verbos regulares', 'A biblioteca', 'conjugações, radical e terminações', 4,
      'Uma estante caiu e tapou a porta da biblioteca. Cada verbo certo arruma um livro.',
      [['As três conjugações', [
        ['cant*ar', 'Verbos que acabam em ar: 1.ª conjugação.'],
        ['com*er', 'Acabam em er: 2.ª conjugação.'],
        ['part*ir', 'Acabam em ir: 3.ª conjugação.']]],
      ['Radical', [
        ['*cant o · *cant as · *cant a', 'O radical é o pedaço que fica. Num verbo regular, nunca muda.'],
        ['cant *ei · cant *aste · cant *ou', 'Pretérito perfeito de cantar: cantei, cantaste, cantou, cantámos, cantastes, cantaram.'],
        ['cantar *ei · cantar *ás · cantar *á', 'Futuro: cantarei, cantarás, cantará, cantaremos, cantareis, cantarão.']]]],
      [
        q(1, 'Num verbo regular, o radical…', ['mantém-se sempre igual', 'muda em todas as pessoas', 'desaparece no futuro'], 'Falo, falaste, falarei: o “fal” não muda.'),
        q(0, 'Os verbos podem ser flexionados em…', ['pessoa, número, tempo e modo', 'cor, forma e tamanho', 'sujeito e predicado'], 'Eu ou nós, um ou muitos, ontem ou amanhã.'),
        q(0, '“Escrever” é de que conjugação?', ['2.ª', '1.ª', '3.ª'], 'Acaba em er.'),
        q(1, '“Nós __ o concurso de poesia.” (futuro)', ['ganharemos', 'ganhámos', 'ganhamos'], 'Futuro de nós acaba em “emos” depois do r: ganharemos.'),
        q(1, '“Tu __ um texto.” (futuro de escrever)', ['escreverás', 'escreveste', 'escreves'], 'Futuro de tu: escreverás.'),
        q(1, '“Eu __ uma paisagem.” (futuro de pintar)', ['pintarei', 'pintei', 'pinto'], 'Futuro de eu: pintarei.'),
        q(1, 'Que grupo está todo no presente?', ['mete, lavas, pinto, cantamos', 'parto, mordeu, ri, lavas', 'mete, chove, decidirá, ri'], '“Mordeu” é passado e “decidirá” é futuro.'),
        q(1, '“eu falei, tu comeste, ela comprou” estão no…', ['pretérito perfeito', 'presente', 'futuro'], 'Tudo já aconteceu.')
      ], [
        grupos(0, 'Que conjugação é?', { '1.ª (ar)': ['dançar', 'falar'], '2.ª (er)': ['vencer', 'beber'], '3.ª (ir)': ['subir', 'partir'] }, 'Olha para as duas últimas letras.'),
        ordem(1, 'Presente de “falar”: eu, tu, ele, nós, vós, eles.', ['falo', 'falas', 'fala', 'falamos', 'falais', 'falam'], 'Falo, falas, fala, falamos, falais, falam.'),
        toca(1, 'Toca nos dois verbos.', 'A Beatriz *leu o poema e a turma *adorou.', '“Leu” e “adorou” são as formas verbais.')
      ]),

    sala('pt-irregulares', 'Verbos irregulares', 'A praia', 'ser, ir, ter, dizer, fazer, pôr…', 3,
      'A maré está a subir e eu já não sei nadar, sou um zombie! Os verbos teimosos são a saída.',
      [['Os teimosos', [
        ['eu *posso · ela *pode', 'Num verbo irregular o radical muda.'],
        ['*sou · *és · *é · *somos · *sois · *são', 'Presente do verbo ser.'],
        ['*vou · *vais · *vai · *vamos · *ides · *vão', 'Presente do verbo ir.']]],
      ['Mais teimosos', [
        ['*digo · *disse · *direi', 'Dizer: presente, pretérito perfeito e futuro.'],
        ['*faço · *fiz · *farei', 'Fazer também muda bastante.'],
        ['*ponho · *pões · *põe', 'Pôr. E ter: tenho, tens, tem, temos, tendes, têm.']]]],
      [
        q(0, 'Nos verbos irregulares, o radical…', ['sofre alterações', 'fica sempre igual', 'não existe'], 'Faço, fiz, farei: muda muito.'),
        q(1, '“Eu __ sempre os trabalhos de casa.” (fazer, presente)', ['faço', 'fazo', 'fiz'], 'Eu faço.'),
        q(0, '“A que horas __ o programa?” (ser, presente)', ['é', 'são', 'és'], '“O programa” é ele: é.'),
        q(1, '“Eu __ muito jeito para desenhar.” (ter, presente)', ['tenho', 'tem', 'tive'], 'Eu tenho.'),
        q(1, '“Ela __ a mesa para o almoço.” (pôr, presente)', ['põe', 'pôr', 'ponhe'], 'Ela põe.'),
        q(0, '“O Pedro __ ajuda ao Sr. João.” (pedir, presente)', ['pede', 'peça', 'pedi'], 'Eu peço, mas ele pede.'),
        q(1, '“O Pedro __ como fez o cartaz.” (dizer, pretérito perfeito)', ['disse', 'dizeu', 'diz'], 'Dizer no passado: disse.'),
        q(1, '“Só o Sr. João __ quem tem razão.” (dizer, futuro)', ['dirá', 'dizerá', 'disse'], 'No futuro o “z” desaparece: dirá.')
      ], [
        grupos(0, 'Regular ou irregular?', { 'Regular': ['cantar', 'beber', 'jogar'], 'Irregular': ['ser', 'fazer', 'ir'] }, 'Conjuga “eu”: se o radical muda, é irregular.'),
        pares(1, 'Liga o presente ao passado.', [['eu faço', 'eu fiz'], ['eu digo', 'eu disse'], ['eu tenho', 'eu tive'], ['eu vou', 'eu fui']], 'São formas que convém saber de cor.'),
        ordem(0, 'Presente de “ir”: eu, tu, ele, nós, vós, eles.', ['vou', 'vais', 'vai', 'vamos', 'ides', 'vão'], 'Vou, vais, vai, vamos, ides, vão.')
      ]),

    sala('pt-orto', 'Ortografia', 'O bosque gelado', 'sem ou cem, vêm ou veem, am ou ão', 3,
      'Perdi-me num bosque coberto de neve. As pegadas certas são as palavras bem escritas.',
      [['Soam igual', [
        ['*sem frio · *cem pinheiros', 'Sem é a falta de algo. Cem é o número 100.'],
        ['a tua *vez · tu *vês', 'Vez é a altura de fazer. Vês é do verbo ver.'],
        ['ele *tem · eles *têm', 'O chapéu aparece quando são muitos.']]],
      ['Vêm e veem', [
        ['eles *vêm → vir', 'Vêm, com chapéu: chegam.'],
        ['eles *veem → ver', 'Veem, com dois e: olham.']]],
      ['am ou ão', [
        ['Ontem salt*aram', 'Passado acaba em am.'],
        ['Amanhã saltar*ão', 'Futuro acaba em ão.']]]],
      [
        q(0, '“__ dúvida que a neve é bonita.”', ['Sem', 'Cem', 'Sen'], 'Sem dúvida: não há dúvida.'),
        q(0, '“Há __ pinheiros no bosque.” (100)', ['cem', 'sem', 'sen'], 'O número escreve-se com c.'),
        q(0, '“É a tua __ de saltar.”', ['vez', 'vês', 'ves'], 'Vez é a altura de cada um.'),
        q(0, '“Os animais __ de recolher comida.”', ['têm', 'tem', 'teem'], 'Os animais são muitos: têm.'),
        q(1, '“Alguns aldeões __ este trabalho todo.” (ver)', ['veem', 'vêm', 'vem'], 'Ver: eles veem.'),
        q(1, '“Quando __ as tempestades, eles estão prontos.” (vir)', ['vêm', 'veem', 'vem'], 'As tempestades chegam: vêm.'),
        q(2, '“Amanhã os esquilos saltar__ alegres.”', ['ão', 'am'], 'Amanhã é futuro: saltarão.'),
        q(2, '“Para as crianças, a neve foi uma diver__.”', ['são', 'ção'], 'Diversão escreve-se com são.')
      ], [
        grupos(2, 'Como acaba?', { '…ção': ['esta__', 'povoa__', 'can__'], '…são': ['diver__', 'televi__', 'confu__'] }, 'Estação, povoação, canção. Diversão, televisão, confusão.'),
        pares(0, 'Liga o que falta: pre, per, ter ou fer.', [['__ça-feira', 'ter'], ['__feito', 'per'], ['__parou', 'pre'], ['__veu', 'fer']], 'Terça-feira, perfeito, preparou, ferveu.'),
        ordem(2, 'Monta a frase.', ['Ontem', 'os meninos', 'patinaram', 'no gelo.'], 'Ontem é passado: patinaram, com am.')
      ]),

    sala('pt-grupos', 'Grupo nominal e grupo verbal', 'O desfile', 'GN e GV', 3,
      'Meteram-me no desfile de Carnaval e não consigo sair. Separa as frases para abrir caminho!',
      [['Duas partes', [
        ['*A *minha *turma | desfilou', 'Grupo nominal, GN: a palavra principal é o nome, turma.'],
        ['A minha turma | *desfilou *na *rua', 'Grupo verbal, GV: a palavra principal é o verbo, desfilou.'],
        ['*Os *meninos | brincam', 'O verbo acompanha o nome: os meninos brincam, o menino brinca.']]],
      ['Pronomes', [
        ['O Pedro e os pais → *eles', 'Posso trocar o GN por um pronome.'],
        ['Eu e o meu amigo → *nós', 'Se eu também estou, é nós.'],
        ['Tu e o Gabriel → *vós', 'Se é contigo e com outro, é vós.']]]],
      [
        q(0, 'Qual é a palavra principal do grupo nominal?', ['O nome', 'O verbo', 'O advérbio'], 'GN, de nominal: manda o nome.'),
        q(0, 'Qual é a palavra principal do grupo verbal?', ['O verbo', 'O nome', 'O determinante'], 'GV, de verbal: manda o verbo.'),
        q(0, 'Em “Toda a escola participará no desfile”, o GN é…', ['Toda a escola', 'participará', 'no desfile'], 'É de quem se fala.'),
        q(0, '“__ vão ao cinema.”', ['A Beatriz e a amiga', 'Ela', 'A família'], '“Vão” pede mais do que uma pessoa.'),
        q(0, '“__ caminhamos na serra.”', ['Eu e o meu amigo', 'As pessoas', 'Ele'], '“Caminhamos” é nós.'),
        q(1, '“O Pedro e os pais foram à serra.” Troca por um pronome.', ['Eles foram à serra.', 'Vós foram à serra.', 'Nós foram à serra.'], 'São eles, não entro eu nem tu.'),
        q(1, '“Tu e o teu primo ides para casa.”', ['Vós ides para casa.', 'Eles ides para casa.', 'Nós ides para casa.'], 'Tu e outro: vós.'),
        q(1, '“A cadela da Laura chama-se Smile.”', ['Ela chama-se Smile.', 'Ele chama-se Smile.', 'Elas chama-se Smile.'], 'A cadela é feminino e uma só: ela.')
      ], [
        grupos(0, 'GN ou GV?', { 'Grupo nominal': ['O fato novo', 'A avó da Clara', 'Os palhaços'], 'Grupo verbal': ['fez uma máscara.', 'vão ao museu.', 'fica bem.'] }, 'O GN tem o nome. O GV tem o verbo.'),
        pares(0, 'Liga o GN ao GV.', [['A festa', 'terá música.'], ['As colegas', 'trabalham juntas.'], ['Eu e os meus pais', 'fomos ao desfile.'], ['Tu', 'fizeste a máscara.']], 'O verbo tem de combinar com quem faz.'),
        pares(1, 'Liga ao pronome.', [['A mãe', 'ela'], ['Os primos', 'eles'], ['Eu e a Luísa', 'nós'], ['Tu e o pai', 'vós']], 'Ela, eles, nós, vós.')
      ]),

    sala('pt-sujeito', 'Sujeito e predicado', 'O circo', 'quem faz e o que faz', 3,
      'Os palhaços fecharam-me na jaula do circo e perderam a chave. Descobre quem fez o quê!',
      [['Duas perguntas', [
        ['*A *mãe comprou um disfarce', 'Quem comprou? A mãe. É o sujeito.'],
        ['A mãe *comprou *um *disfarce', 'O que fez a mãe? Comprou um disfarce. É o predicado.'],
        ['Os palhaços *riram', 'O verbo concorda sempre com o sujeito.']]],
      ['Sujeito escondido no fim', [
        ['Disfarçou-se bem *o *João', 'O sujeito nem sempre vem no início.'],
        ['*Quem se disfarçou? *O *João', 'Faz a pergunta “quem?” e encontras sempre.']]]],
      [
        q(0, 'Em “A polícia orientou o desfile”, o sujeito é…', ['A polícia', 'o desfile', 'orientou o desfile'], 'Quem orientou? A polícia.'),
        q(0, 'Em “Os alunos desfilaram primeiro”, o predicado é…', ['desfilaram primeiro', 'Os alunos', 'primeiro'], 'O que fizeram? Desfilaram primeiro.'),
        q(0, 'Como encontras o sujeito?', ['Pergunto “quem?” ou “o quê?”', 'Pergunto “quando?”', 'Procuro a última palavra'], 'Quem faz a ação.'),
        q(0, '“A turma __ uma atividade divertida.”', ['fez', 'fizeram', 'fizemos'], '“A turma” é uma só: fez.'),
        q(0, '“O Matias e o amigo __ ao parque.”', ['vão', 'vai', 'vou'], 'São dois: vão.'),
        q(1, 'Em “Encontrou-se com as amigas, a Beatriz”, o sujeito é…', ['a Beatriz', 'as amigas', 'Encontrou-se'], 'Quem se encontrou? A Beatriz.'),
        q(1, 'Em que frase o sujeito não está no início?', ['Vamos passear, eu e os primos.', 'O Miguel atrasou-se.', 'A banda tocou bem.'], '“Eu e os primos” está no fim.'),
        q(0, '“O rapaz alto pôs uma cabeleira.” Troca o sujeito.', ['Ele pôs uma cabeleira.', 'Ela pôs uma cabeleira.', 'Eles pôs uma cabeleira.'], 'Um rapaz: ele.')
      ], [
        toca(0, 'Toca em todas as palavras do sujeito.', '*Os *palhaços *divertidos animaram o desfile.', 'Quem animou? Os palhaços divertidos.'),
        toca(0, 'Toca em todas as palavras do predicado.', 'O Pedro e a mãe *compraram *muitas *serpentinas.', 'O que fizeram? Compraram muitas serpentinas.'),
        pares(0, 'Liga o sujeito ao predicado.', [['A minha turma', 'será a última.'], ['Tu', 'foste simpático.'], ['Tu e o teu amigo', 'fostes divertidos.'], ['Os atores', 'foram aplaudidos.']], 'Repara no fim do verbo.')
      ]),

    sala('pt-conectores', 'Conectores', 'A ponte', 'palavras que ligam ideias', 2,
      'A ponte está partida ao meio e a minha paciência também. Liga as ideias para eu passar!',
      [['O que são', [
        ['Ideia *+ *conector *+ ideia', 'Os conectores são palavras que ligam ideias ou frases.'],
        ['porque · pois · *causa', 'Também: dado que, uma vez que, devido a.'],
        ['mas · contudo · *contraste', 'Também: no entanto.']]],
      ['Mais tipos', [
        ['quando · enquanto · *tempo', 'Também: assim que, logo que, depois, finalmente.'],
        ['e · também · *adição', 'Também: além disso.'],
        ['para · a fim de · *objetivo', 'Dizem para que serve. “Ou seja” serve para explicar.']]]],
      [
        q(0, '“Tirou boas notas __ estudou bastante.”', ['dado que', 'contudo', 'a fim de'], 'É a causa: porque estudou.'),
        q(0, '“Magoou-se num joelho, __ fez a caminhada.”', ['contudo', 'dado que', 'porque'], 'Há um contraste: mesmo magoado, fez.'),
        q(1, '“Treinou muito __ ficar bem classificado.”', ['a fim de', 'contudo', 'mas'], 'Diz o objetivo.'),
        q(1, '“Ficaram contentes __ chegaram.”', ['assim que', 'ou seja', 'contudo'], '“Assim que” indica o momento.'),
        q(0, '“mas, contudo, no entanto” mostram…', ['contraste', 'causa', 'tempo'], 'Uma ideia vai contra a outra.'),
        q(1, '“além disso, também, e” mostram…', ['adição', 'contraste', 'causa'], 'Juntam mais uma coisa.'),
        q(1, '“Ganhou o jogo, __, mostrou saber mais.”', ['ou seja', 'mas', 'enquanto'], 'Explica por outras palavras.'),
        q(0, 'Que conector pode trocar com “porque”?', ['uma vez que', 'logo que', 'no entanto'], 'Os dois mostram a causa.')
      ], [
        grupos(0, 'Arruma os conectores.', { 'Causa': ['porque', 'devido a'], 'Contraste': ['mas', 'contudo'], 'Tempo': ['quando', 'logo que'] }, 'Causa: porquê. Contraste: ao contrário. Tempo: quando.'),
        ordem(1, 'Põe a manhã da turma por ordem.', ['Quando chegaram,', 'ouviram o professor.', 'Em seguida,', 'começaram as atividades.', 'Finalmente,', 'viram um filme.'], 'Os conectores de tempo mostram a ordem.'),
        toca(0, 'Toca nos dois conectores.', 'Queria brincar, *mas ficou em casa *porque chovia.', '“Mas” é contraste, “porque” é causa.')
      ]),

    sala('pt-final', 'A infância do Manel', 'O castanheiro', 'o grande teste final', 2,
      'O soro está no cimo do castanheiro. É a última sala e já quase não me aguento. Não me deixes ficar zombie!',
      [['O Manel', [
        ['*Manel · única criança da aldeia', 'Por ser a única criança, habituou-se a falar com a Natureza.'],
        ['*liberdade + *beleza do vale', 'Gostava da escola, mas nada lhe dava mais prazer do que isto.'],
        ['ovelhas · pássaros · *borboletas · formigas', 'Os animais eram os amigos dele. À tarde deitava-se à sombra do castanheiro.']]],
      ['Antes de entrar', [
        ['*texto · *verbos', 'Lembra-te: ontem, agora e amanhã.'],
        ['*sujeito · *predicado · *conectores', 'Quem faz, o que faz e o que liga as ideias. Coragem!']]]],
      [
        q(0, 'Porque é que o Manel falava com a Natureza?', ['Era a única criança da aldeia', 'Não gostava da escola', 'Os animais sabiam falar'], 'Não tinha outras crianças na aldeia.'),
        q(0, '“Nada lhe dava mais prazer” quer dizer…', ['era o que mais gostava', 'era o que menos gostava', 'nunca tinha experimentado'], 'Era a coisa preferida dele.'),
        q(0, 'Onde se deitava o Manel à tarde?', ['À sombra do castanheiro', 'Ao pé do rio', 'No telhado'], 'Depois do almoço, a ver as nuvens.'),
        q(0, 'O que levava o Manel nos bolsos?', ['Grãos e migalhas', 'Berlindes', 'Castanhas'], 'Eram para as formigas.'),
        q(1, '“achará” é que tempo do verbo achar?', ['Futuro', 'Presente', 'Pretérito perfeito'], 'Amanhã ele achará.'),
        q(1, '“Ele sonha com o mar.” No pretérito perfeito fica…', ['Ele sonhou com o mar.', 'Ele sonhará com o mar.', 'Ele sonha com o mar.'], 'Passado: sonhou.'),
        q(1, '“Ontem as folhas rolaram.” No futuro fica…', ['Amanhã as folhas rolarão.', 'Amanhã as folhas rolaram.', 'Amanhã as folhas rolam.'], 'Futuro acaba em ão.'),
        q(1, 'Em “O cordeirinho brinca sozinho”, o verbo é…', ['brinca', 'sozinho', 'cordeirinho'], 'É a palavra que diz a ação.')
      ], [
        pares(0, 'Liga o animal ao que fazia.', [['cordeirinhos', 'saltavam para o colo'], ['pássaros', 'pousavam na mão'], ['borboletas', 'esvoaçavam à volta'], ['formigas', 'comiam migalhas']], 'Cada amigo tinha o seu hábito.'),
        grupos(1, 'Que tempo é?', { 'Presente': ['achamos', 'saltam'], 'Pretérito perfeito': ['houve', 'fui'], 'Futuro': ['gostará', 'trarás'] }, 'Junta “agora”, “ontem” ou “amanhã”.'),
        toca(1, 'Toca na forma verbal intrusa: não está no passado.', 'gostei foste achou estivemos *haverá', '“Haverá” é futuro, as outras são do passado.')
      ])
  ];

  /* gravação de cada pergunta e desafio: voz/<sala>-p<n>.mp3 e -d<n>.mp3 */
  missoes.forEach(s => { s.perguntas.forEach((p, i) => p.som = s.id + '-p' + i); s.desafios.forEach((p, i) => p.som = s.id + '-d' + i) });

  MATERIAS.push({ id: 'pt', ano: 3, curto: 'Português', personagem: 'camoes', titulo: 'Português: o soro do Camões zombie',
    info: 'Matéria do caderno de atividades, fichas 29 a 42. São 10 salas e cada uma dá uma dose do soro.', missoes });
}
