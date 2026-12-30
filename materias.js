/*
  MATÉRIAS DO JOGO
  Para juntar matéria nova, copia um bloco inteiro de MATERIAS e muda o conteúdo.
  Frações escrevem-se {3/4}. Na lista "o" a PRIMEIRA resposta é a certa (o jogo baralha).
  "q" = pergunta, "m" = conta em destaque, "e" = explicação,
  "sala" = nome da sala de fuga, "historia" = quadradinhos da banda desenhada [humor, fala, conta], "v" = valor certo (só para verificação).
*/
/* IDEIA PARA O CAPÍTULO 2: prémio por acabar o 1.º é uma personagem nova, um lobisomem.
   O jogador acerta desafios para lhe arranjar a poção que o faz voltar a ser pessoa. */
const PROPS = {
  com: "Comutativa", ass: "Associativa", dis: "Distributiva",
  neu: "Elemento neutro (1)", abs: "Elemento absorvente (0)", inv: "Elemento inverso"
};

const MATERIAS = [{
  id: "racionais",
  nome: "Números racionais",
  info: "Matemática · 8.º ano · páginas 26 e 27",
  missoes: [
  {
    id: "propriedades",
    licoes: [["com", "Comutativa", [["2@a × 5@b = 10@r", "Temos 2 vezes 5. Dá 10."], ["*5@b × *2@a = 10@r", "Os dois números TROCAM de lugar. Continua a dar 10."]]], ["ass", "Associativa", [["(@p *2 × *3 )@q × 4", "Primeiro juntamos o 2 com o 3."], ["*6 × 4 = 24", "6 vezes 4 dá 24."], ["2 × (@p *3 × *4 )@q", "Agora os parênteses saltam para o 3 e o 4. Os números não saíram do sítio."], ["2 × *12 = 24", "Dá 24 outra vez. Só mudou quem se junta primeiro."]]], ["dis", "Distributiva", [["*2@a × ( 3 + 4 )", "O 2 está à porta. Tem de cumprimentar TODOS os que estão lá dentro."], ["*2@a × 3 + *2@b<a ×@y<× 4", "O 2 faz uma cópia: uma para o 3 e outra para o 4."], ["6 + 8", "2 × 3 = 6 e 2 × 4 = 8."], ["*14", "Total: 14. É o mesmo que 2 × 7."]]], ["dis", "Distributiva com sinal", [["*−3@a × ( 2 + {1/3} )", "Cuidado: o sinal menos vai junto com o 3."], ["*−3@a × 2 + *(−3)@b<a ×@y<× {1/3}", "O −3 multiplica o 2 e também o {1/3}."], ["−6 + (−1)", "−3 × 2 = −6 e −3 × {1/3} = −1."], ["*−7", "Resultado: −7."]]], ["dis", "Ao contrário: em evidência", [["*{5/7}@a × 2 + *{5/7}@b × 3", "O {5/7} aparece duas vezes."], ["*{5/7}@a × ( 2 + 3 )", "Fica só um {5/7}, cá fora."], ["{5/7}@a × *5", "Somamos o que está dentro."], ["*{25/7}", "Feito, e com menos contas."]]], ["neu", "Elemento neutro", [["*1@u × (−7)@n", "Multiplicar por 1 é ter UMA vez o número."], ["*(−7)@n", "Fica tudo igual. O 1 não muda nada."]]], ["abs", "Elemento absorvente", [["(−2,4)@n × *0@z", "Zero vezes qualquer coisa..."], ["*0@z", "O zero engole tudo. Dá sempre 0."]]], ["inv", "Elemento inverso", [["{2/3}@a", "Qual é o inverso de {2/3}?"], ["{2/3}@a × *{3/2}@b<a", "Viramos a fração ao contrário."], ["*{6/6}", "2 × 3 em cima e 3 × 2 em baixo."], ["*1", "Um número vezes o seu inverso dá sempre 1."]]]],
    sala: "A Biblioteca Trancada",
    historia: [["ola", "Para abrir esta porta tenho de descobrir os truques da multiplicação. Chamam-se propriedades.", ""], ["ideia", "Comutativa: trocam de lugar. Associativa: mudam só os parênteses.", "2 × 5 = 5 × 2"], ["ideia", "Distributiva: o de fora multiplica TODOS os de dentro.", "2 × (3 + 4) = 2 × 3 + 2 × 4"], ["feliz", "O 1 não muda nada, o 0 apaga tudo e o inverso dá sempre 1.", "{2/3} × {3/2} = 1"]],
    nome: "Detetive das propriedades",
    desc: "Que propriedade foi usada?",
    ajuda: [
      ["Comutativa", "Trocam de lugar.", "2 × 5 = 5 × 2"],
      ["Associativa", "Os números ficam na mesma ordem, mudam os parênteses.", "(2 × 3) × 4 = 2 × (3 × 4)"],
      ["Distributiva", "O número de fora multiplica cada parcela de dentro.", "2 × (3 + 4) = 2 × 3 + 2 × 4"],
      ["Elemento neutro", "Multiplicar por 1 não muda nada.", "1 × 7 = 7"],
      ["Elemento absorvente", "Multiplicar por 0 dá sempre 0.", "0 × 7 = 0"],
      ["Elemento inverso", "Um número vezes o seu inverso dá 1.", "{2/3} × {3/2} = 1"]
    ],
    perguntas: [
      {m:"{2/5} × (−7) = −7 × {2/5}", p:"com", e:"Os dois fatores só trocaram de lugar."},
      {m:"(4 × (−{1/5})) × 5 = 4 × ((−{1/5}) × 5)", p:"ass", e:"A ordem é a mesma, só os parênteses mudaram de sítio."},
      {m:"−3 × (2 + {1/3}) = −3 × 2 + (−3) × {1/3}", p:"dis", e:"O −3 multiplicou o 2 e multiplicou o {1/3}."},
      {m:"1 × (−{5/8}) = −{5/8}", p:"neu", e:"Multiplicar por 1 deixa o número igual."},
      {m:"0 × (−2,4) = 0", p:"abs", e:"Qualquer número vezes 0 dá 0."},
      {m:"−7 × (−{1/7}) = 1", p:"inv", e:"−{1/7} é o inverso de −7, por isso o produto é 1."},
      {m:"−{3/4} × (−{4/3}) = 1", p:"inv", e:"São inversos: vira a fração e mantém o sinal."},
      {m:"5 × (−{1/2} + 4) = −{5/2} + 20", p:"dis", e:"O 5 multiplicou as duas parcelas."},
      {m:"−{9/4} × 0 = 0", p:"abs", e:"O 0 «engole» tudo: é o absorvente."},
      {m:"−{2/3} × 6 = 6 × (−{2/3})", p:"com", e:"Só houve troca de lugar."},
      {m:"{5/7} × 2 + {5/7} × 3 = {5/7} × (2 + 3)", p:"dis", e:"É a distributiva ao contrário: pôs-se o {5/7} em evidência."},
      {m:"((−2) × 9) × {1/9} = (−2) × (9 × {1/9})", p:"ass", e:"Mudaram os parênteses para juntar o 9 com o seu inverso."}
    ]
  },
  {
    id: "sinais",
    licoes: [["", "Regra dos sinais", [["(−2) × (−3) = *+6", "Sinais iguais: o resultado é positivo."], ["(−2) × *3 = *−6", "Sinais diferentes: o resultado é negativo."], ["2 × *(−3) = *−6", "Também são diferentes: negativo."]]], ["", "Multiplicar frações", [["{2/3}@a × {4/5}@b", "Não é preciso o mesmo denominador."], ["*{2×4/3×5}@a", "Cima com cima, baixo com baixo."], ["*{8/15}@a", "Já está."]]], ["", "Dividir frações", [["{1/2}@a :@o {3/4}@b", "Meio a dividir por três quartos."], ["{1/2}@a *×@o *{4/3}@b", "A primeira fica igual. A divisão passa a vezes e a SEGUNDA vira-se."], ["*{4/6}", "Agora é uma multiplicação normal."], ["*{2/3}", "Simplificamos por 2."]]], ["", "Simplificar", [["{4/6}@a", "4 e 6 dividem-se os dois por 2."], ["*{4:2/6:2}@a", "Fazemos a mesma divisão em cima e em baixo."], ["*{2/3}@a", "Vale o mesmo, com números mais pequenos."]]]],
    sala: "O Laboratório dos Sinais",
    historia: [["ola", "Neste laboratório, um sinal trocado faz tudo explodir!", ""], ["ideia", "Sinais iguais dão mais. Sinais diferentes dão menos.", "(−2) × (−3) = 6"], ["ideia", "Multiplicar frações: cima com cima, baixo com baixo.", "{2/3} × {4/5} = {8/15}"], ["feliz", "Dividir? Vira a segunda fração e multiplica.", "{1/2} : {3/4} = {1/2} × {4/3}"]],
    nome: "Sinais, frações e inversos",
    desc: "Multiplicar e dividir sem cair nas armadilhas",
    ajuda: [
      ["Sinais", "Sinais iguais dão +. Sinais diferentes dão −.", "(−2) × (−3) = 6"],
      ["Multiplicar frações", "Cima com cima, baixo com baixo.", "{2/3} × {4/5} = {8/15}"],
      ["Dividir frações", "Multiplica pelo inverso da segunda.", "{1/2} : {3/4} = {1/2} × {4/3}"],
      ["Simplificar", "Divide em cima e em baixo pelo mesmo número.", "{4/6} = {2/3}"]
    ],
    perguntas: [
      {m:"(−{2/3}) × (−{3/5})", o:["{2/5}","−{2/5}","{5/8}","{9/10}"], v:"(-2/3)*(-3/5)", e:"Menos com menos dá mais. {6/15} simplifica para {2/5}."},
      {m:"{3/4} × (−8)", o:["−6","6","−{3/32}","−{32/3}"], v:"(3/4)*(-8)", e:"3 × 8 = 24, a dividir por 4 dá 6. Sinais diferentes: fica negativo."},
      {m:"{1/2} : (−{3/4})", o:["−{2/3}","{2/3}","−{3/8}","−{3/2}"], v:"(1/2)/(-3/4)", e:"Passa a {1/2} × (−{4/3}) = −{4/6} = −{2/3}."},
      {m:"(−6) : (−{1/2})", o:["12","−12","3","{1/12}"], v:"(-6)/(-1/2)", e:"(−6) × (−2) = 12. Quantas metades há em 6? São 12."},
      {q:"Qual é o inverso de −{2/7}?", o:["−{7/2}","{7/2}","{2/7}","−{2/7}"], v:"-7/2", e:"Para o inverso vira-se a fração. O sinal fica igual."},
      {q:"Qual é o inverso de 5?", o:["{1/5}","−5","−{1/5}","5"], v:"1/5", e:"5 × {1/5} = 1. Não confundas com o simétrico, que é −5."},
      {m:"(−1) × (−1) × (−1)", o:["−1","1","−3","3"], v:"(-1)*(-1)*(-1)", e:"Três sinais menos (número ímpar) dão resultado negativo."},
      {m:"−{5/6} × {3/10}", o:["−{1/4}","{1/4}","−{25/9}","−{8/16}"], v:"(-5/6)*(3/10)", e:"−{15/60} simplifica para −{1/4}."},
      {m:"{2/5} : 4", o:["{1/10}","{8/5}","10","{2/9}"], v:"(2/5)/4", e:"Dividir por 4 é multiplicar por {1/4}: {2/20} = {1/10}."},
      {m:"(−{7/3}) × 0 × (−9)", o:["0","21","−21","1"], v:"(-7/3)*0*(-9)", e:"Há um 0 na multiplicação, por isso dá 0."}
    ]
  },
  {
    id: "prioridades",
    licoes: [["", "× antes de +", [["2 + 3@a ×@x (−4)@b", "Há uma soma e uma multiplicação."], ["2 + *3@a *×@x *(−4)@b", "A multiplicação passa à frente."], ["2 + *(−12)@a", "Trocamos esse bocado pelo resultado. O resto copia-se igual."], ["*−10", "Só agora se faz a soma."]]], ["", "Parênteses primeiro", [["*( *2 *+ *3 *) × 4", "Os parênteses são a porta VIP: entram primeiro."], ["*5 × 4", "2 + 3 = 5."], ["*20", "E só depois multiplicamos."]]], ["", "Da esquerda para a direita", [["*8 *: *2 × 4", "Divisão e multiplicação empatam. Começa a da esquerda."], ["*4@r × 4", "8 : 2 = 4."], ["*16", "4 × 4 = 16. Se começasses pelo 2 × 4, davas 1. Errado!"]]]],
    sala: "A Sala dos Relógios",
    historia: [["ola", "Aqui os relógios só andam se fizeres as contas pela ordem certa.", ""], ["ideia", "Primeiro, sempre, o que está dentro dos parênteses.", "(2 + 3) × 4 = 5 × 4"], ["ideia", "Depois × e :, da esquerda para a direita.", "8 : 2 × 4 = 16"], ["feliz", "Só no fim + e −, também da esquerda para a direita.", "2 + 3 × 4 = 14"]],
    nome: "Por onde começo?",
    desc: "Qual é o primeiro passo?",
    ajuda: [
      ["1.º", "Parênteses.", "(2 + 3)"],
      ["2.º", "Multiplicações e divisões, da esquerda para a direita.", "8 : 2 × 4"],
      ["3.º", "Adições e subtrações, da esquerda para a direita.", "7 − 2 + 1"]
    ],
    perguntas: [
      {q:"O que se calcula primeiro?", m:"2 + 3 × (−4)", o:["3 × (−4)","2 + 3","2 + (−4)","Tanto faz"], e:"A multiplicação vem antes da adição."},
      {q:"O que se calcula primeiro?", m:"(1 − {3/2}) × 4", o:["1 − {3/2}","{3/2} × 4","1 × 4","1 − 4"], e:"Parênteses primeiro, sempre."},
      {q:"O que se calcula primeiro?", m:"6 : 2 × 3", o:["6 : 2","2 × 3","Tanto faz","6 × 3"], e:"Divisão e multiplicação têm a mesma prioridade: manda a ordem, da esquerda para a direita."},
      {q:"O que se calcula primeiro?", m:"5 − {1/2} : {1/4}", o:["{1/2} : {1/4}","5 − {1/2}","5 − {1/4}","5 : {1/4}"], e:"A divisão vem antes da subtração."},
      {q:"O que se calcula primeiro?", m:"10 − 4 + 3", o:["10 − 4","4 + 3","Tanto faz","10 + 3"], e:"Só há somas e subtrações: da esquerda para a direita."},
      {q:"O que se calcula primeiro?", m:"{2/3} × (5 − 2) : 4", o:["5 − 2","{2/3} × 5","2 : 4","{2/3} × 2"], e:"Os parênteses passam à frente de tudo."},
      {q:"Quanto dá?", m:"8 : 2 × 4", o:["16","1","8","4"], v:"8/2*4", e:"Primeiro 8 : 2 = 4, depois 4 × 4 = 16."},
      {q:"Quanto dá?", m:"2 + 3 × (−4)", o:["−10","−20","10","14"], v:"2+3*(-4)", e:"Primeiro 3 × (−4) = −12. Depois 2 − 12 = −10."}
    ]
  },
  {
    id: "passos",
    licoes: [["", "Mesmo denominador", [["{1/2}@a + {1/3}@b", "Meios e terços não se somam assim."], ["*{3/6}@a + *{2/6}@b", "Passamos os dois a sextos."], ["*{5/6}", "Somamos só os de cima."]]], ["", "Uma resolução completa", [["( −{5/6} + {1/3}@b ) : {3/2}@d", "Passo 1: olhar para os parênteses."], ["( −{5/6} + *{2/6}@b ) : {3/2}@d", "O {1/3} passa a {2/6}."], ["*−{1/2}@r : {3/2}@d", "−5 + 2 = −3, e −{3/6} é −{1/2}."], ["−{1/2}@r *× *{2/3}@d", "Dividir é multiplicar pelo inverso."], ["*−{1/3}", "−{2/6} simplifica para −{1/3}. Escada subida!"]]]],
    sala: "A Escadaria Secreta",
    historia: [["ola", "Esta escada só se sobe degrau a degrau. Quem salta um passo, cai!", ""], ["ideia", "Em cada linha faz uma conta e copia o resto igual.", ""], ["ideia", "Para somar frações, o número de baixo tem de ser igual.", "{1/2} + {1/3} = {3/6} + {2/6}"], ["feliz", "Na divisão, só se vira a fração que vem depois dos dois pontos.", "{1/4} : {3/2} = {1/4} × {2/3}"]],
    nome: "Passo a passo",
    desc: "Escolhe a linha seguinte da resolução",
    ordem: true,
    ajuda: [
      ["Uma coisa de cada vez", "Em cada linha faz só um passo e copia o resto igual.", ""],
      ["Mesmo denominador", "Para somar ou subtrair frações, o número de baixo tem de ser igual.", "{1/2} = {3/6}"],
      ["Dividir", "Troca por multiplicação pelo inverso.", ": {3/2} → × {2/3}"]
    ],
    perguntas: [
      {q:"Expressão A · passo 1", m:"(−{3/4} + {1/2}) : {5/4}", o:["(−{3/4} + {2/4}) : {5/4}","(−{3/4} + {1/4}) : {5/4}","−{3/4} + {1/2} × {4/5}","(−{4/6}) : {5/4}"], e:"Começa nos parênteses: {1/2} é o mesmo que {2/4}."},
      {q:"Expressão A · passo 2", m:"(−{3/4} + {2/4}) : {5/4}", o:["−{1/4} : {5/4}","−{5/4} : {5/4}","{1/4} : {5/4}","−{1/8} : {5/4}"], e:"−3 + 2 = −1. O denominador fica 4."},
      {q:"Expressão A · passo 3", m:"−{1/4} : {5/4}", o:["−{1/4} × {4/5}","−4 × {5/4}","−{1/4} × {5/4}","−{4/1} × {4/5}"], e:"Dividir é multiplicar pelo inverso do divisor. Só se vira a segunda fração."},
      {q:"Expressão A · resultado", m:"−{1/4} × {4/5}", o:["−{1/5}","{1/5}","−{5/16}","−{5/9}"], v:"(-1/4)*(4/5)", e:"−{4/20} = −{1/5}."},
      {q:"Expressão B · passo 1", m:"{2/7} × (−5) + {5/7} × (−5)", o:["−5 × ({2/7} + {5/7})","−5 × ({2/7} × {5/7})","−10 × ({2/7} + {5/7})","{7/14} × (−5)"], e:"O −5 aparece nas duas parcelas: põe-se em evidência (distributiva)."},
      {q:"Expressão B · resultado", m:"−5 × ({2/7} + {5/7})", o:["−5","5","−{35/49}","−10"], v:"-5*(2/7+5/7)", e:"{7/7} = 1 e −5 × 1 = −5. O 1 é o elemento neutro."},
      {q:"Expressão C · passo 1", m:"4 × (−{2/9}) × {1/4}", o:["4 × {1/4} × (−{2/9})","4 × {1/4} × {2/9}","−{8/9} × 4","4 × (−{2/9} + {1/4})"], e:"Pela comutativa junta-se o 4 ao seu inverso."},
      {q:"Expressão C · resultado", m:"4 × {1/4} × (−{2/9})", o:["−{2/9}","{2/9}","−{8/9}","−{1/18}"], v:"4*(1/4)*(-2/9)", e:"4 × {1/4} = 1 e 1 × (−{2/9}) = −{2/9}."}
    ]
  },
  {
    id: "final",
    licoes: [["", "Expressão 1", [["−{3/2} + {1/4} : (−{1/2})", "Primeiro procuramos × e :."], ["−{3/2} + *{1/4} *× *(−2)", "O inverso de −{1/2} é −2."], ["−{3/2} + *(−{1/2})", "{1/4} × (−2) = −{1/2}."], ["*−2", "Por fim a soma: −{4/2} = −2."]]], ["", "Expressão 2", [["*( *1 *− *5 *) × {1/8} − 2 × (−1)", "Parênteses primeiro."], ["*(−4) *× *{1/8} − *2 *× *(−1)", "Depois as duas multiplicações."], ["−{1/2} − *(−2)", "Menos um número negativo..."], ["−{1/2} *+ *2", "...passa a mais."], ["*{3/2}", "{4/2} menos {1/2} dá {3/2}."]]]],
    sala: "A Grande Porta",
    historia: [["ola", "A última porta! Junta tudo o que aprendeste.", ""], ["ideia", "Parênteses. Depois × e :. Por fim + e −.", ""], ["ideia", "Escreve no caderno, um passo por linha. Eu também faço assim.", ""], ["feliz", "Se escapar daqui, nem a guilhotina me apanha!", ""]],
    nome: "Desafio final",
    desc: "Expressões completas, como no teste",
    ajuda: [
      ["Antes de responder", "Faz as contas no caderno. Uma linha por passo.", ""],
      ["Ordem", "Parênteses, depois × e :, no fim + e −.", ""]
    ],
    perguntas: [
      {m:"−{7/2} + {1/2} : (−{1/4})", o:["−{11/2}","12","−{3/2}","−{29/8}"], v:"-7/2+(1/2)/(-1/4)", e:"Primeiro a divisão: {1/2} × (−4) = −2. Depois −{7/2} − 2 = −{11/2}."},
      {m:"−5 × 2 : (−{1/3})", o:["30","−30","{10/3}","−{10/3}"], v:"-5*2/(-1/3)", e:"−10 : (−{1/3}) = −10 × (−3) = 30."},
      {m:"−2 + (−6) × (−{1/3})", o:["0","{8/3}","−4","4"], v:"-2+(-6)*(-1/3)", e:"(−6) × (−{1/3}) = 2 e −2 + 2 = 0."},
      {m:"(1 − 4) × {1/9} − 3 × (−1)", o:["{8/3}","−{10/3}","{10/3}","−{8/3}"], v:"(1-4)*(1/9)-3*(-1)", e:"−3 × {1/9} = −{1/3}. Depois −{1/3} + 3 = {8/3}."},
      {m:"−1 × {1/3} : (−2 + {1/3})", o:["{1/5}","−{1/5}","{5/9}","−{1/7}"], v:"-1*(1/3)/(-2+1/3)", e:"Parênteses: −{5/3}. Depois −{1/3} : (−{5/3}) = {1/5}."},
      {m:"−{4/5} × 0 + {1/3} : (−1 + {1/2})", o:["−{2/3}","{2/3}","−{1/6}","−{22/15}"], v:"-4/5*0+(1/3)/(-1+1/2)", e:"A primeira parte dá 0. Depois {1/3} : (−{1/2}) = −{2/3}."},
      {m:"(−{2/3} + {1/6}) × (−4)", o:["2","−2","{10/3}","−{10/3}"], v:"(-2/3+1/6)*(-4)", e:"Parênteses: −{4/6} + {1/6} = −{1/2}. Depois × (−4) = 2."},
      {m:"{3/5} × (−7) + {2/5} × (−7)", o:["−7","7","−14","−{6/25}"], v:"3/5*(-7)+2/5*(-7)", e:"Distributiva: −7 × ({3/5} + {2/5}) = −7 × 1."}
    ]
  }]
}];
