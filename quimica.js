/*
  FÍSICO-QUÍMICA · 8.º ano · com a Madame Curie
  Mesmo formato de materias.js. Marcas extra: H_{2} (índice), Ca^{2+} (carga), °O (bola de um átomo, °p °n °e).
  Cada passo de uma lição é [fichas, legenda]. Nas opções "o" a PRIMEIRA é a certa.
*/
MATERIAS.push({
  id: "fq", nome: "Físico-Química", curto: "Química", personagem: "curie",
  info: "Reações químicas · 8.º ano · páginas 9 a 125",
  missoes: [
  {
    id: "fq-corpusculos", sala: "A Torre do Nevoeiro", nome: "Corpúsculos e estados físicos", desc: "Agitação, estados e mudanças de estado",
    historia: [["ola", "O nevoeiro fechou a torre. Só se abre a porta a quem perceber do que é feita a matéria.", ""]],
    licoes: [["", "De que é feita a matéria", [["*corpúsculos", "Toda a matéria é feita de corpúsculos muito pequenos."], ["corpúsculos → *movimento", "Estão sempre a mexer e há espaço entre eles."], ["*mais °C → mais agitação", "Quanto maior a temperatura, maior a agitação."]]], ["", "Três estados", [["*sólido", "Muito juntos e arrumados: só vibram."], ["*líquido", "Próximos, mas já deslizam uns pelos outros."], ["*gasoso", "Muito afastados e livres."]]]],
    ajuda: [],
    perguntas: [
      {q:"De que é feita toda a matéria?", o:["De corpúsculos", "De uma massa contínua sem espaços", "Só de átomos parados", "De células"], e:"Toda a matéria é feita de corpúsculos."},
      {q:"Os corpúsculos da matéria estão…", o:["sempre em movimento", "parados", "em movimento só nos gases", "em movimento só se forem aquecidos"], e:"Mexem-se sempre, até nos sólidos."},
      {q:"Porque é que o chá dispersa o corante mais depressa quando está quente?", o:["Os corpúsculos agitam-se mais", "Os corpúsculos ficam maiores", "Há menos corpúsculos", "A água pesa menos"], e:"Mais temperatura, mais agitação."},
      {q:"Em que estado os corpúsculos só vibram à volta do mesmo sítio?", o:["Sólido", "Líquido", "Gasoso", "Em nenhum"], e:"Nos sólidos as forças entre eles são fortes."},
      {q:"Em que estado as forças entre os corpúsculos são muito fracas?", o:["Gasoso", "Sólido", "Líquido", "São iguais nos três"], e:"Por isso os gases se espalham."},
      {q:"Um material com forma variável e volume próprio está no estado…", o:["líquido", "sólido", "gasoso", "de plasma"], e:"O líquido toma a forma do recipiente."},
      {q:"A passagem de sólido a líquido chama-se…", o:["fusão", "vaporização", "condensação", "solidificação"], e:"O gelo funde."},
      {q:"A passagem de gás a líquido chama-se…", o:["condensação", "sublimação", "fusão", "deposição"], e:"É o que embacia o vidro frio."},
      {q:"A passagem direta de sólido a gás chama-se…", o:["sublimação", "deposição", "vaporização", "fusão"], e:"Não passa por líquido."},
      {q:"Quando o gelo funde, os corpúsculos de água…", o:["são os mesmos, mas movem-se mais livremente", "transformam-se noutros", "aumentam de tamanho", "desaparecem"], e:"Nas mudanças de estado os corpúsculos não mudam."},
      {q:"Uma seringa tapada com ar consegue ser comprimida porque…", o:["há espaço entre os corpúsculos", "os corpúsculos encolhem", "o ar não tem corpúsculos", "os corpúsculos saem pelo vidro"], e:"O espaço entre eles diminui."},
      {q:"Os corpúsculos podem ser…", o:["átomos, moléculas ou iões", "só átomos", "só moléculas", "grãos visíveis"], e:"São os três tipos que vais estudar a seguir."}
    ]
  },
  {
    id: "fq-gases", sala: "A Sala dos Balões", nome: "O estado gasoso", desc: "Pressão, volume e temperatura",
    historia: [["ola", "Um balão enorme tapa a saída. Tenho de perceber o que o faz inchar.", ""]],
    licoes: [["", "A pressão", [["*choques nas paredes", "Os corpúsculos do gás batem nas paredes sem parar."], ["p = *F ÷ A", "A pressão é a força por unidade de área."], ["*Pa", "A unidade é o pascal e mede-se com um manómetro."]]], ["", "Três relações", [["V desce → *p sobe", "Com a temperatura constante."], ["T sobe → *V sobe", "Com a pressão constante."], ["T sobe → *p sobe", "Com o volume constante."]]]],
    ajuda: [],
    perguntas: [
      {q:"A pressão de um gás num recipiente deve-se…", o:["aos choques dos corpúsculos nas paredes", "ao peso do recipiente", "à cor do gás", "ao tamanho dos corpúsculos"], e:"Cada choque faz uma pequena força."},
      {q:"Qual é a expressão da pressão?", o:["p = F ÷ A", "p = F × A", "p = A ÷ F", "p = F + A"], e:"Força a dividir pela área."},
      {q:"A unidade SI de pressão é o…", o:["pascal", "newton", "litro", "grau Celsius"], e:"1 Pa = 1 N/m²."},
      {q:"A pressão de um gás mede-se com um…", o:["manómetro", "termómetro", "dinamómetro", "cronómetro"], e:"O termómetro mede temperatura."},
      {q:"Uma força de 20 N numa área de 4 m² faz uma pressão de…", o:["5 Pa", "80 Pa", "24 Pa", "16 Pa"], e:"20 ÷ 4 = 5."},
      {q:"A temperatura constante, se o volume diminui, a pressão…", o:["aumenta", "diminui", "fica igual", "passa a zero"], e:"Há mais choques em menos área."},
      {q:"A pressão constante, se a temperatura sobe, o volume…", o:["aumenta", "diminui", "não muda", "passa a metade"], e:"O gás expande."},
      {q:"A volume constante, se a temperatura desce, a pressão…", o:["diminui", "aumenta", "não muda", "duplica"], e:"Choques menos fortes."},
      {q:"Um balão incha ao sol porque os corpúsculos…", o:["agitam-se mais e o gás ocupa mais espaço", "ficam maiores", "multiplicam-se", "ficam mais pesados"], e:"O tamanho e o número não mudam."},
      {q:"Também há pressão fora de um balão?", o:["Sim, a pressão atmosférica", "Não, só dentro", "Só no mar", "Só quando há vento"], e:"O ar também bate por fora."},
      {q:"Dois gases iguais, no mesmo volume, um a 20 °C e outro a 60 °C. Qual tem mais pressão?", o:["O que está a 60 °C", "O que está a 20 °C", "Têm a mesma", "Nenhum tem pressão"], e:"Mais agitação, choques mais fortes."},
      {q:"Tapas uma lata com vapor de água e metes em gelo. A lata amolga porque…", o:["a pressão dentro fica menor que a de fora", "o gelo é pesado", "a pressão dentro aumenta", "o metal derrete"], e:"Ganha a pressão atmosférica."}
    ]
  },
  {
    id: "fq-atomos", sala: "A Cela dos Átomos", nome: "Átomos e elementos", desc: "Protões, neutrões, eletrões e símbolos",
    historia: [["ola", "Fecharam-me numa masmorra. Para abrir esta cela tenho de saber do que são feitos os átomos.", ""]],
    licoes: [
      ["", "Dentro do átomo", [
        ["°p@a °p@b °n@c °n@d", "No centro está o núcleo, com protões e neutrões."],
        ["°e@e °p@a °p@b °n@c °n@d °e@f", "À volta, na nuvem eletrónica, andam os eletrões."],
        ["*°p@a *°p@b = *2+", "Cada protão tem uma carga positiva."],
        ["*°e@e *°e@f = *2−", "Cada eletrão tem uma carga negativa."],
        ["2+ + 2− = *0", "Há tantos protões como eletrões. Por isso o átomo é neutro."]]],
      ["", "Elementos e símbolos", [
        ["°p@a °p@b °p@c → *Li", "É o número de protões que diz qual é o elemento. Três protões: é lítio."],
        ["°p@a °p@b °p@c °p@d<c → *Be", "Com quatro protões já é outro elemento: o berílio."],
        ["*C *Cl", "O símbolo começa por maiúscula. A segunda letra, quando existe, é minúscula."],
        ["*3@n Cl", "O número antes do símbolo diz quantos átomos são. Aqui são três átomos de cloro."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Um símbolo químico representa…", o:["o elemento e um átomo desse elemento", "só o nome do elemento", "uma molécula", "uma mistura"], e:"Tem significado qualitativo (o elemento) e quantitativo (1 átomo)."},
      {q:"Qual é o símbolo do potássio?", o:["K", "P", "Po", "Pt"], e:"Vem do latim kalium. O P é o fósforo."},
      {q:"Átomo C: 5 protões e 5 neutrões. Átomo D: 5 protões e 6 neutrões. São…", o:["átomos diferentes do mesmo elemento", "átomos de elementos diferentes", "átomos iguais", "moléculas"], e:"O que conta para o elemento é o número de protões."},
      {q:"Onde estão os protões?", o:["No núcleo","Na nuvem eletrónica","Fora do átomo","Entre as moléculas"], e:"Protões e neutrões formam o núcleo."},
      {q:"Qual destas partículas não tem carga?", o:["Neutrão","Protão","Eletrão","Ião"], e:"O neutrão é neutro. O protão é positivo e o eletrão negativo."},
      {q:"Porque é que um átomo é eletricamente neutro?", o:["Tem tantos protões como eletrões","Não tem partículas com carga","Tem só neutrões","Tem mais neutrões que protões"], e:"As cargas positivas e negativas anulam-se."},
      {q:"Dois átomos são do mesmo elemento quando têm o mesmo número de…", o:["protões","neutrões","nucleões","moléculas"], e:"Os neutrões podem variar. Os protões não."},
      {q:"Um átomo de cloro tem 17 protões e 18 neutrões. Quantos nucleões tem?", o:["35","17","18","52"], e:"17 + 18 = 35."},
      {q:"Dois átomos de cloro podem ter números diferentes de…", o:["neutrões","protões","símbolo químico","elemento"], e:"Os protões são sempre 17. Os neutrões podem variar."},
      {q:"Um átomo tem 3 protões e 4 neutrões. Quantos eletrões tem?", o:["3","4","7","1"], e:"O átomo é neutro: tantos eletrões como protões."},
      {q:"Um átomo tem 5 protões e 6 neutrões. Quantos nucleões tem?", o:["11","5","6","16"], e:"Nucleões são os protões mais os neutrões: 5 + 6 = 11."},
      {q:"Qual é o símbolo do cálcio?", o:["Ca","C","CA","Cl"], e:"Primeira letra maiúscula, segunda minúscula."},
      {q:"Qual é o símbolo do sódio?", o:["Na","So","S","N"], e:"Na vem do latim natrium. S é o enxofre."},
      {q:"O que significa 3 C?", o:["Três átomos de carbono","Uma molécula com três carbonos","O elemento número três","Três átomos de cálcio"], e:"O número antes do símbolo conta átomos."},
      {q:"Qual destas partículas tem uma massa quase desprezável?", o:["Eletrão","Protão","Neutrão","Núcleo"], e:"O eletrão pesa muitíssimo menos do que o protão."}
    ]
  },
  {
    id: "fq-moleculas", sala: "O Corredor das Moléculas", nome: "Moléculas e substâncias", desc: "Fórmulas químicas e misturas",
    historia: [["ola", "Um corredor cheio de frascos. Só passo se souber ler as fórmulas.", ""]],
    licoes: [
      ["", "Moléculas e fórmulas", [
        ["°H@a °H@b", "Dois átomos de hidrogénio, cada um para seu lado."],
        ["*°H°H@m<a → H_{2}", "Ligam-se e formam uma molécula. O dois pequenino diz quantos átomos há lá dentro."],
        ["°H°O°H@w → H_{2}O", "Na molécula de água há dois átomos de hidrogénio e um de oxigénio."],
        ["*3@t H_{2}O", "O número grande, à frente, conta moléculas. Aqui são três moléculas de água."]]],
      ["", "Elementar, composta ou mistura", [
        ["°O°O@a °O°O@b °O°O@c", "Moléculas todas iguais, de um só elemento: é uma substância elementar."],
        ["°H°O°H@a °H°O°H@b °H°O°H@c", "Moléculas todas iguais, mas com elementos diferentes: é uma substância composta."],
        ["°H°O°H@a °O°O@b °H°O°H@c", "Corpúsculos diferentes juntos formam uma mistura. Uma mistura não tem fórmula."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Quantos átomos há ao todo em 2 H_{2}SO_{4}?", o:["14", "7", "9", "12"], e:"Cada molécula tem 2 + 1 + 4 = 7 átomos. São duas."},
      {q:"Num diagrama, todas as «bolinhas» são pares iguais de oxigénio. Representa…", o:["uma substância elementar", "uma substância composta", "uma mistura", "um átomo isolado"], e:"Corpúsculos todos iguais, feitos de um só elemento."},
      {q:"A substância elementar hélio, feita de átomos soltos, representa-se por…", o:["He", "He_{2}", "H_{e}", "2H"], e:"Quando a unidade é o átomo, usa-se o símbolo."},
      {q:"Quantos átomos tem a molécula de NH_{3}?", o:["4","3","1","2"], e:"Um de nitrogénio e três de hidrogénio."},
      {q:"Quantos átomos tem a molécula de CH_{4}?", o:["5","4","2","1"], e:"Um de carbono e quatro de hidrogénio."},
      {q:"Qual é a composição do ar, aproximadamente?", o:["78% de N_{2} e 21% de O_{2}","78% de O_{2} e 21% de N_{2}","50% de N_{2} e 50% de O_{2}","78% de CO_{2} e 21% de O_{2}"], e:"O nitrogénio é o gás mais abundante. O resto é 1%."},
      {q:"O que significa 4 H_{2}O?", o:["Quatro moléculas de água","Uma molécula com quatro águas","Quatro átomos de água","Oito moléculas de água"], e:"O número da frente conta moléculas."},
      {q:"Quantos átomos de oxigénio há em 3 O_{2}?", o:["6","3","2","5"], e:"3 moléculas × 2 átomos = 6."},
      {q:"O ozono, O_{3}, é uma molécula…", o:["triatómica","diatómica","tetratómica","monoatómica"], e:"Tem três átomos."},
      {q:"Qual destas é uma substância composta?", o:["CO_{2}","O_{2}","N_{2}","S_{8}"], e:"O CO_{2} tem dois elementos diferentes."},
      {q:"Qual destas é uma substância elementar?", o:["P_{4}","H_{2}O","HCl","NH_{3}"], e:"P_{4} só tem um elemento: fósforo."},
      {q:"Água com álcool é…", o:["uma mistura","uma substância composta","uma substância elementar","um átomo"], e:"Tem moléculas diferentes."},
      {q:"Qual é a fórmula de uma molécula com 2 átomos de carbono, 6 de hidrogénio e 1 de oxigénio?", o:["C_{2}H_{6}O","2C 6H O","CH_{6}O_{2}","C_{6}H_{2}O"], e:"O número de cada elemento vai em índice. O 1 não se escreve."},
      {q:"Na fórmula C_{3}H_{8}, quantos átomos há ao todo?", o:["11","8","3","24"], e:"3 + 8 = 11."}
    ]
  },
  {
    id: "fq-ioes", sala: "A Torre dos Iões", nome: "Iões", desc: "Catiões, aniões e cargas",
    historia: [["ola", "No cimo da torre há uma porta elétrica. Só abre a quem perceber os iões.", ""]],
    licoes: [
      ["", "Perder e ganhar eletrões", [
        ["Na@s °e@x", "O átomo de sódio tem um eletrão que larga com facilidade."],
        ["*Na^{+}@s → °e@x", "Perdeu um eletrão e ficou positivo. É um catião."],
        ["Cl@c ← °e@x", "O átomo de cloro aceita mais um eletrão."],
        ["*Cl^{−}@c", "Ganhou um eletrão e ficou negativo. É um anião."]]],
      ["", "Cargas e nomes", [
        ["*Ca^{2+}", "Dois mais: perdeu dois eletrões. É o ião cálcio."],
        ["*O^{2−}", "Dois menos: ganhou dois eletrões. É o ião óxido."],
        ["Cl^{−} F^{−} S^{2−}", "Os iões negativos de um só átomo acabam em eto: cloreto, fluoreto e sulfureto. A exceção é o óxido."],
        ["NH_{4}^{+} SO_{4}^{2−}", "Também há iões feitos de vários átomos, como o amónio e o sulfato."],
        ["NO_{3}^{−} CO_{3}^{2−} OH^{−}", "Muitos aniões com vários átomos acabam em ato ou ito: nitrato, carbonato, nitrito. O OH^{−} é o hidróxido."],
        ["Fe^{2+} · Fe^{3+}", "Quando um elemento tem várias cargas, o nome leva numeração romana: ferro (II) e ferro (III)."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Um átomo que perde eletrões transforma-se num…", o:["catião","anião","neutrão","átomo neutro"], e:"Perde cargas negativas, fica positivo."},
      {q:"O ião Cl^{−} resulta de um átomo que…", o:["ganhou 1 eletrão","perdeu 1 eletrão","ganhou 1 protão","perdeu 1 neutrão"], e:"Carga 1−: um eletrão a mais."},
      {q:"O ião Fe^{3+} resulta de um átomo que…", o:["perdeu 3 eletrões","ganhou 3 eletrões","ganhou 3 protões","perdeu 3 protões"], e:"Os protões não mudam. Saíram três eletrões."},
      {q:"Como se chama o ião O^{2−}?", o:["Ião óxido","Ião oxigénio","Ião oxigeneto","Ião dióxido"], e:"É a exceção à terminação -eto."},
      {q:"Como se chama o ião S^{2−}?", o:["Ião sulfureto","Ião sulfato","Ião sulfito","Ião enxofre"], e:"Ião negativo de um só átomo: termina em -eto."},
      {q:"Qual é o ião sulfato?", o:["SO_{4}^{2−}","SO_{3}^{2−}","S^{2−}","NO_{3}^{−}"], e:"SO_{3}^{2−} é o sulfito."},
      {q:"Qual destes é um ião poliatómico?", o:["NH_{4}^{+}","Na^{+}","Ca^{2+}","F^{−}"], e:"O amónio é feito de um N e quatro H."},
      {q:"O ião Al^{3+}…", o:["tem mais protões do que eletrões","é um anião","tem eletrões a mais","é triatómico"], e:"Carga positiva: faltam-lhe três eletrões."},
      {q:"Um átomo de cobre tem 29 eletrões. Quantos tem o ião Cu^{2+}?", o:["27","31","29","2"], e:"29 − 2 = 27."},
      {q:"Um átomo de flúor tem 9 eletrões. Quantos tem o ião F^{−}?", o:["10","8","9","1"], e:"Ganhou um: 9 + 1 = 10."},
      {q:"Porque é que a água com sal conduz a corrente?", o:["Tem iões que se movem","Tem moléculas neutras","Não tem partículas","Fica mais quente"], e:"Só há corrente com cargas livres para se mexerem."},
      {q:"Como se chama o ião Fe^{2+}?", o:["Ião ferro (II)","Ião ferro (III)","Ião ferreto","Ião ferrato"], e:"O número romano indica a carga."},
      {q:"Como se chama o ião NO_{3}^{−}?", o:["Ião nitrato","Ião nitrito","Ião amónio","Ião nitreto"], e:"NO_{2}^{−} é o nitrito."},
      {q:"Qual é o ião hidróxido?", o:["OH^{−}","H^{+}","O^{2−}","HCO_{3}^{−}"], e:"Um oxigénio e um hidrogénio, carga 1−."}
    ]
  },
  {
    id: "fq-sais", sala: "O Armazém dos Sais", nome: "Substâncias iónicas", desc: "Fórmulas e nomes dos sais",
    historia: [["ola", "Um armazém de sais. Cada porta tem uma fórmula incompleta.", ""]],
    licoes: [
      ["", "Somar até zero", [
        ["Na^{+}@a Cl^{−}@b", "O ião sódio é um mais. O ião cloreto é um menos."],
        ["*NaCl@n<a", "A soma das cargas é zero. Basta um de cada."],
        ["Ca^{2+}@c Cl^{−}@b", "O ião cálcio é dois mais. Um só cloreto não chega."],
        ["Ca^{2+}@c Cl^{−}@b Cl^{−}@d<b", "São precisos dois cloretos."],
        ["*CaCl_{2}@f<c", "Escreve-se o positivo primeiro e o número pequeno em baixo."]]],
      ["", "Dar o nome", [
        ["Na^{+}@p Cl^{−}@n", "Na fórmula, o ião positivo vem primeiro."],
        ["*cloreto@n2<n de@d *sódio@p2<p", "No nome é ao contrário: primeiro o negativo e depois o positivo. Cloreto de sódio."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Qual é a fórmula do cloreto de magnésio? (Mg^{2+}, Cl^{−})", o:["MgCl_{2}","MgCl","Mg_{2}Cl","ClMg"], e:"+2 precisa de dois −1."},
      {q:"Qual é a fórmula do nitrato de sódio? (Na^{+}, NO_{3}^{−})", o:["NaNO_{3}","Na_{3}NO","Na_{2}NO_{3}","NO_{3}Na"], e:"+1 e −1: um de cada."},
      {q:"Qual é a fórmula do sulfato de sódio? (Na^{+}, SO_{4}^{2−})", o:["Na_{2}SO_{4}","NaSO_{4}","Na(SO_{4})_{2}","Na_{4}SO_{2}"], e:"Dois sódios para um sulfato."},
      {q:"Qual é a fórmula do sulfato de alumínio? (Al^{3+}, SO_{4}^{2−})", o:["Al_{2}(SO_{4})_{3}","AlSO_{4}","Al_{3}(SO_{4})_{2}","Al(SO_{4})_{3}"], e:"2 × (+3) + 3 × (−2) = 0."},
      {q:"Como se chama o CaF_{2}?", o:["Fluoreto de cálcio","Cálcio de flúor","Fluoreto de carbono","Cloreto de cálcio"], e:"Primeiro o negativo, depois o positivo."},
      {q:"Como se chama o CaCO_{3}?", o:["Carbonato de cálcio","Carbono de cálcio","Bicarbonato de cálcio","Carbonato de carbono"], e:"CO_{3}^{2−} é o ião carbonato."},
      {q:"No sal K_{3}PO_{4}, qual é a proporção de iões positivos para negativos?", o:["3 : 1","1 : 3","1 : 1","3 : 4"], e:"Três potássios para um fosfato."},
      {q:"Uma substância iónica é, no total…", o:["eletricamente neutra","positiva","negativa","sempre elementar"], e:"As cargas anulam-se. E é sempre composta."},
      {q:"Qual é a fórmula do nitrato de ferro (III)? (Fe^{3+}, NO_{3}^{−})", o:["Fe(NO_{3})_{3}","FeNO_{3}","Fe_{3}NO_{3}","Fe(NO_{3})_{2}"], e:"+3 precisa de três −1."},
      {q:"Como se chama o CuSO_{4}, feito com Cu^{2+}?", o:["Sulfato de cobre (II)","Sulfato de cobre (I)","Sulfureto de cobre (II)","Sulfito de cobre (II)"], e:"O número romano é a carga do cobre."}
    ]
  },
  {
    id: "fq-reacoes", sala: "A Caldeira das Reações", nome: "Reações e Lavoisier", desc: "Reagentes, produtos e massa",
    historia: [["ola", "A caldeira está a ferver. Se eu não dominar as reações, isto explode.", ""]],
    licoes: [
      ["", "Reagentes e produtos", [
        ["°C@c +@m °O°O@o", "Antes da reação temos os reagentes: carbono e dioxigénio."],
        ["°C@c °O@x<o °O@y<o", "Os corpúsculos chocam e há ligações que se partem."],
        ["*°O°C°O@p<c", "Os mesmos átomos juntam-se de outra maneira. Nasce o dióxido de carbono, o produto."]]],
      ["", "Lei de Lavoisier", [
        ["12@a g +@m 32@b g", "Doze gramas de carbono e trinta e dois gramas de oxigénio."],
        ["12@a g +@m 32@b g =@i *44 g", "Formam quarenta e quatro gramas de dióxido de carbono."],
        ["reagentes *= produtos", "Lei de Lavoisier: num sistema fechado, a massa total não muda."]]],
      ["", "Como se dá por uma reação", [
        ["gás · sólido · *cor", "Pode formar-se um gás ou um sólido, mudar a cor ou o cheiro."],
        ["calor · *chama", "Pode libertar-se ou gastar-se energia."],
        ["*choques eficazes", "Só alguns choques entre corpúsculos partem ligações e formam outras."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"As substâncias que se gastam numa reação chamam-se…", o:["reagentes","produtos","misturas","catiões"], e:"Os reagentes consomem-se, os produtos formam-se."},
      {q:"Qual destas é uma evidência de reação química?", o:["Formação de um gás","Gelo a derreter","Partir um copo","Misturar areia e pedras"], e:"Forma-se uma substância nova."},
      {m:"Zinco + Ácido sulfúrico → Sulfato de zinco + Di-hidrogénio", q:"Quais são os produtos?", o:["Sulfato de zinco e di-hidrogénio","Zinco e ácido sulfúrico","Zinco e di-hidrogénio","Só o sulfato de zinco"], e:"Os produtos estão depois da seta."},
      {q:"Numa reação química, os átomos…", o:["são os mesmos, ligados de outra forma","são destruídos","transformam-se noutros elementos","aparecem do nada"], e:"Só há um rearranjo."},
      {m:"X + Y → Z", q:"60 g de X reagem com 90 g de Y. Quanto Z se forma?", o:["150 g","30 g","90 g","75 g"], e:"60 + 90 = 150 g."},
      {m:"X + Y → Z", q:"40 g de Y reagem com X e formam-se 66,5 g de Z. Quanto X se gastou?", o:["26,5 g","106,5 g","40 g","16,5 g"], e:"66,5 − 40 = 26,5 g."},
      {q:"Formaram-se 2 g de di-hidrogénio e 93 g de cloreto de magnésio. Que massa de reagentes se gastou?", o:["95 g","91 g","93 g","186 g"], e:"Massa dos reagentes = massa dos produtos: 2 + 93."},
      {q:"Gastaram-se 19 g de reagentes e saíram 0,4 g de um gás e um sal. Que massa de sal se formou?", o:["18,6 g","19,4 g","19 g","15 g"], e:"19 − 0,4 = 18,6 g."},
      {q:"Durante uma reação, a massa dos reagentes…", o:["diminui","aumenta","não muda","duplica"], e:"Os reagentes gastam-se. A massa TOTAL é que se mantém."},
      {q:"Para verificar a lei de Lavoisier quando há gases, o recipiente tem de estar…", o:["fechado","aberto","vazio","no frigorífico"], e:"Senão o gás foge e a balança engana."},
      {q:"Um choque entre corpúsculos que dá origem a produtos chama-se…", o:["choque eficaz","choque elástico","fusão","dissolução"], e:"Nem todos os choques resultam."},
      {q:"Numa equação química, (aq) quer dizer…", o:["dissolvido em água","gasoso","sólido","líquido puro"], e:"(s), (l), (g) e (aq)."}
    ]
  },
  {
    id: "fq-acerto", sala: "O Portão do Acerto", nome: "Acertar equações", desc: "Coeficientes e contagem de átomos",
    historia: [["ola", "Um portão com equações gravadas. Se as acertar, fico a um passo da saída.", ""]],
    licoes: [
      ["", "Acertar a água", [
        ["°H°O°H@a →@s °H°H@h +@m °O°O@o", "Assim está errado: há um oxigénio antes da seta e dois depois."],
        ["°H°O°H@a *°H°O°H@b<a →@s °H°H@h +@m °O°O@o", "Pomos duas moléculas de água. O oxigénio fica certo, mas agora falta hidrogénio."],
        ["°H°O°H@a °H°O°H@b →@s °H°H@h *°H°H@i<h +@m °O°O@o", "Com duas moléculas de hidrogénio ficam quatro átomos de cada lado."],
        ["2 H_{2}O →@s *2 H_{2} +@m O_{2}", "Pronto, a equação está acertada."]]],
      ["", "As regras", [
        ["CH_{4}@a +@m O_{2}@b →@s CO_{2}@c +@n H_{2}O@d", "Nunca se mexe nos números pequeninos, porque isso mudava a substância."],
        ["CH_{4}@a +@m *2 O_{2}@b →@s CO_{2}@c +@n *2 H_{2}O@d", "Só se acrescentam números grandes à frente. No fim, conta os átomos dos dois lados."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Qual está bem acertada?", o:["C + 2 H_{2} → CH_{4}","C + H_{2} → CH_{4}","C + H_{4} → CH_{4}","2 C + 2 H_{2} → CH_{4}"], e:"4 átomos de H de cada lado, e sem mudar fórmulas."},
      {q:"Qual está bem acertada?", o:["4 Al + 3 O_{2} → 2 Al_{2}O_{3}","2 Al + 3 O_{2} → Al_{2}O_{3}","Al + O_{2} → Al_{2}O_{3}","4 Al + 2 O_{2} → 2 Al_{2}O_{3}"], e:"4 Al e 6 O de cada lado."},
      {q:"Qual está bem acertada?", o:["4 K + O_{2} → 2 K_{2}O","K + O_{2} → K_{2}O","2 K + O_{2} → K_{2}O","4 K + 2 O_{2} → 2 K_{2}O"], e:"4 K e 2 O de cada lado."},
      {q:"Qual está bem acertada?", o:["C_{3}H_{8} + 5 O_{2} → 3 CO_{2} + 4 H_{2}O","C_{3}H_{8} + 3 O_{2} → 3 CO_{2} + 4 H_{2}O","C_{3}H_{8} + 5 O_{2} → CO_{2} + 4 H_{2}O","C_{3}H_{8} + 7 O_{2} → 3 CO_{2} + 8 H_{2}O"], e:"3 C, 8 H e 10 O de cada lado."},
      {q:"Qual é a equação da formação do amoníaco?", o:["N_{2} + 3 H_{2} → 2 NH_{3}","N_{2} + H_{2} → NH_{3}","N + 3 H → NH_{3}","N_{2} + 2 H_{2} → 2 NH_{3}"], e:"2 N e 6 H de cada lado. Os gases são diatómicos."},
      {q:"Qual está bem acertada?", o:["2 CO + O_{2} → 2 CO_{2}","CO + O_{2} → CO_{2}","CO + O → CO_{2} + O","2 CO + 2 O_{2} → 2 CO_{2}"], e:"2 C e 4 O de cada lado."},
      {q:"Metano com vapor de água dá dióxido de carbono e di-hidrogénio. Qual é a equação?", o:["CH_{4} + 2 H_{2}O → CO_{2} + 4 H_{2}","CH_{4} + H_{2}O → CO_{2} + 3 H_{2}","CH_{4} + 2 H_{2}O → CO_{2} + 2 H_{2}","CH_{4} + O_{2} → CO_{2} + 2 H_{2}"], e:"1 C, 8 H e 2 O de cada lado."},
      {m:"2 SO_{2} + O_{2} → 2 SO_{3}", q:"Quantos átomos de oxigénio há nos reagentes?", o:["6","4","3","2"], e:"2 × 2 + 2 = 6."},
      {m:"2 H_{2}O_{2} → 2 H_{2}O + O_{2}", q:"Se reagirem 10 moléculas de H_{2}O_{2}, o que se forma?", o:["10 de H_{2}O e 5 de O_{2}","10 de H_{2}O e 10 de O_{2}","5 de H_{2}O e 10 de O_{2}","20 de H_{2}O e 10 de O_{2}"], e:"A proporção é 2 : 2 : 1."},
      {m:"Ca + 2 HCl → H_{2} + CaCl_{2}", q:"Quantas moléculas de HCl reagem com um átomo de cálcio?", o:["2","1","3","4"], e:"O coeficiente antes do HCl é 2."},
      {q:"Para acertar uma equação podemos mudar…", o:["os coeficientes à frente das fórmulas","os índices das fórmulas","os símbolos químicos","o sentido da seta"], e:"Mudar um índice muda a substância."}
    ]
  },
  {
    id: "fq-combustao", sala: "A Fornalha", nome: "Combustões e poluição", desc: "Fogo, óxidos e ar",
    historia: [["ola", "Uma porta atrás de uma fornalha. Para passar, temos de perceber o fogo.", ""]],
    licoes: [
      ["", "O triângulo do fogo", [
        ["*combustível", "O combustível é o material que arde. Por exemplo, o gás, o álcool ou o carvão."],
        ["combustível@a +@m *comburente", "O comburente reage com o combustível. O mais comum é o dioxigénio."],
        ["combustível@a +@m comburente@b +@n *energia", "Juntos não chega. É preciso energia para começar, como a chama de um fósforo."],
        ["C_{3}H_{8} +@m 5 O_{2} →@s *3 CO_{2} +@n *4 H_{2}O", "Na combustão com dioxigénio formam-se óxidos. O propano dá dióxido de carbono e água."]]],
      ["", "Fogo e poluição", [
        ["lenta · *viva · explosiva", "Uma combustão pode ser lenta, viva ou explosiva, conforme a rapidez e a energia libertada."],
        ["SO_{2} SO_{3} NO NO_{2}", "Os óxidos de enxofre e de nitrogénio tornam a água da chuva mais ácida."],
        ["*CO_{2}", "O dióxido de carbono aumenta o efeito de estufa e aquece o planeta."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Numa combustão, o material que arde chama-se…", o:["combustível","comburente","produto","poluente"], e:"O comburente é o que reage com ele."},
      {q:"Qual destes é um comburente?", o:["Dioxigénio","Propano","Álcool etílico","Carvão"], e:"O dicloro também pode ser comburente."},
      {q:"O magnésio está em contacto com o ar e não arde. O que falta?", o:["Energia para iniciar a reação","Mais magnésio","Água","Dióxido de carbono"], e:"Combustível, comburente e energia: o triângulo do fogo."},
      {q:"Um copo tapa uma lamparina acesa e a chama apaga-se. Porquê?", o:["O dioxigénio esgotou-se","O álcool evaporou-se","O vidro arrefeceu a chama","Entrou água na chama"], e:"Sem comburente não há combustão."},
      {q:"Uma combustão que demora muito tempo e não tem chama é…", o:["lenta","viva","explosiva","impossível"], e:"A viva tem chama. A explosiva é muito rápida."},
      {q:"Qual é a equação certa da combustão do magnésio?", o:["2 Mg + O_{2} → 2 MgO","Mg + O_{2} → MgO","Mg + O → MgO_{2}","2 Mg + 2 O_{2} → 2 MgO"], e:"2 Mg e 2 O de cada lado."},
      {q:"Na combustão do propano formam-se…", o:["dióxido de carbono e água","dioxigénio e carbono","di-hidrogénio e carbono","óxido de magnésio e água"], e:"São os óxidos do carbono e do hidrogénio."},
      {q:"Qual é a equação certa da combustão do octaenxofre?", o:["S_{8} + 8 O_{2} → 8 SO_{2}","S_{8} + O_{2} → SO_{2}","S_{8} + 8 O_{2} → SO_{2}","S + 8 O_{2} → 8 SO_{2}"], e:"8 S e 16 O de cada lado."},
      {q:"Qual destes gases aumenta o efeito de estufa?", o:["CO_{2}","O_{2}","N_{2}","H_{2}"], e:"Vem da queima de combustíveis fósseis."},
      {q:"Os óxidos de enxofre e de nitrogénio provocam…", o:["chuva mais ácida","mais dioxigénio no ar","chuva sem água","menos poluição"], e:"E isso estraga florestas."},
      {q:"Qual destas NÃO é uma combustão?", o:["Dióxido de carbono + água → ácido carbónico","Carbono + dioxigénio → dióxido de carbono","Di-hidrogénio + dioxigénio → água","Enxofre + dioxigénio → dióxido de enxofre"], e:"Não há um combustível a reagir com um comburente."},
      {q:"Qual é o gás mais abundante no ar?", o:["Dinitrogénio","Dioxigénio","Dióxido de carbono","Árgon"], e:"Cerca de 78%."},
      {q:"Que percentagem do ar é dioxigénio, aproximadamente?", o:["21%","78%","1%","50%"], e:"Um pouco mais de um quinto."},
      {q:"A altas temperaturas, num motor, N_{2} + O_{2} → ?", o:["2 NO","N_{2}O_{2} sólido","2 NH_{3}","NO_{3}"], e:"Forma-se monóxido de nitrogénio, um poluente."}
    ]
  },
  {
    id: "fq-acidos", sala: "O Jardim das Cores", nome: "Ácidos, bases e pH", desc: "Indicadores e escala de pH",
    historia: [["ola", "Um jardim onde as flores mudam de cor. A porta só abre a quem souber ler essas cores.", ""]],
    licoes: [
      ["", "Os indicadores", [
        ["*ácida · neutra · básica", "Uma solução aquosa pode ter carácter ácido, neutro ou básico."],
        ["*tornesol", "O tornesol fica vermelho nos ácidos, arroxeado nas neutras e azul nas bases."],
        ["*fenolftaleína", "A fenolftaleína fica incolor nos ácidos e nas neutras, e rosa-carmim nas bases."],
        ["HCl H_{2}SO_{4} HNO_{3}", "Os ácidos do laboratório têm hidrogénio. São corrosivos: óculos e luvas."],
        ["NaOH KOH Ca(OH)_{2}", "Muitas bases são hidróxidos: têm o ião OH^{−}."]]],
      ["", "A escala de pH", [
        ["0 ··· *7 ··· 14", "A escala de Sorensen vai de 0 a 14, a 25 °C."],
        ["pH < *7", "Abaixo de 7 é ácida. Quanto menor o pH, mais ácida."],
        ["pH = *7", "Igual a 7 é neutra, como a água destilada."],
        ["pH > *7", "Acima de 7 é básica. Quanto maior o pH, mais básica."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Que cor toma o tornesol numa solução ácida?", o:["Vermelho","Azul","Incolor","Verde"], e:"Ácido: tornesol vermelho."},
      {q:"Que cor toma a fenolftaleína numa solução básica?", o:["Rosa-carmim","Incolor","Azul","Amarelo"], e:"Só muda de cor nas bases."},
      {q:"A fenolftaleína ficou incolor. A solução é…", o:["ácida ou neutra","de certeza ácida","de certeza neutra","básica"], e:"Incolor não distingue ácida de neutra."},
      {q:"Uma solução com pH = 3 é…", o:["ácida","básica","neutra","um sal"], e:"Menor do que 7: ácida."},
      {q:"Qual destas é a mais ácida?", o:["pH 2","pH 5","pH 7","pH 11"], e:"Quanto menor o pH, mais ácida."},
      {q:"Qual destas é a mais básica?", o:["pH 13","pH 9","pH 7","pH 1"], e:"Quanto maior o pH, mais básica."},
      {q:"Qual é o pH da água destilada a 25 °C?", o:["7","0","14","1"], e:"É neutra."},
      {q:"Qual destes é um ácido?", o:["HNO_{3}","NaOH","KOH","Ca(OH)_{2}"], e:"Os outros três são hidróxidos."},
      {q:"Qual é o ácido do vinagre?", o:["Ácido acético","Ácido cítrico","Ácido sulfúrico","Ácido clorídrico"], e:"O cítrico está no limão e na laranja."},
      {q:"Que ião têm os hidróxidos?", o:["OH^{−}","H^{+}","Cl^{−}","O^{2−}"], e:"É o ião hidróxido."},
      {q:"Qual destes é normalmente básico?", o:["Lixívia","Sumo de limão","Vinagre","Refrigerante de cola"], e:"A lixívia é uma base forte."},
      {q:"Para saber o valor do pH com mais rigor usa-se…", o:["um medidor de pH","uma balança","um termómetro","um manómetro"], e:"O indicador universal dá um valor aproximado."}
    ]
  },
  {
    id: "fq-neutralizacao", sala: "A Ponte do Equilíbrio", nome: "Reações ácido-base", desc: "Neutralização, sal e água",
    historia: [["ola", "Uma ponte que só fica direita quando ácido e base se equilibram. Vamos com calma, gota a gota.", ""]],
    licoes: [
      ["", "Neutralizar", [
        ["ácido + *base", "Quando juntamos uma base a um ácido, o pH sobe. Ao contrário, o pH desce."],
        ["ácido + base → *sal + água", "Esta reação chama-se neutralização."],
        ["HCl + NaOH → *NaCl + H_{2}O", "Ácido clorídrico com hidróxido de sódio dá cloreto de sódio e água."],
        ["HNO_{3} + KOH → *KNO_{3} + H_{2}O", "Aqui o sal é o nitrato de potássio."]]],
      ["", "No dia a dia", [
        ["*antiácido", "Um antiácido é uma base fraca que alivia o excesso de ácido no estômago."],
        ["*solos · *piscinas", "Corrige-se o pH dos solos, das piscinas, dos lagos e dos aquários."],
        ["hortênsias", "As hortênsias tendem a ficar azuis em solo ácido e rosa em solo básico."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Numa neutralização entre um ácido e uma base formam-se…", o:["um sal e água","um ácido e um gás","dois ácidos","só água"], e:"Ácido + base → sal + água."},
      {q:"Juntas uma base a um ácido. O pH…", o:["sobe","desce","não muda","fica sempre 0"], e:"A solução vai ficando menos ácida."},
      {q:"HCl + NaOH → ? + H_{2}O", o:["NaCl","NaOH","HCl","Cl_{2}"], e:"O sal é o cloreto de sódio."},
      {q:"Que sal se forma com HNO_{3} e KOH?", o:["Nitrato de potássio","Sulfato de potássio","Cloreto de potássio","Nitrato de sódio"], e:"O ácido dá o nitrato, a base dá o potássio."},
      {q:"Que sal se forma com H_{2}SO_{4} e NaOH?", o:["Sulfato de sódio","Sulfureto de sódio","Nitrato de sódio","Carbonato de sódio"], e:"Do ácido sulfúrico vêm sulfatos."},
      {q:"Qual está bem acertada?", o:["2 HNO_{3} + Ca(OH)_{2} → Ca(NO_{3})_{2} + 2 H_{2}O","HNO_{3} + Ca(OH)_{2} → CaNO_{3} + H_{2}O","2 HNO_{3} + Ca(OH)_{2} → Ca(NO_{3})_{2} + H_{2}O","HNO_{3} + Ca(OH)_{2} → Ca(NO_{3})_{2} + 2 H_{2}O"], e:"Conta H, N, O e Ca dos dois lados."},
      {q:"Como se pode obter o sal sólido depois da neutralização?", o:["Evaporando a água","Arrefecendo até desaparecer","Juntando mais água","Filtrando o ar"], e:"A água evapora e o sal fica."},
      {q:"Um antiácido para o estômago é…", o:["uma base fraca","um ácido forte","água pura","um combustível"], e:"Neutraliza parte do ácido."},
      {q:"Um solo está demasiado ácido. Para corrigir junta-se…", o:["uma substância básica","mais ácido","sumo de limão","vinagre"], e:"Por exemplo, cal."},
      {q:"A picada de vespa é alcalina. O que a ajuda a neutralizar?", o:["Uma solução ácida","Uma solução básica","Mais veneno","Sabão muito básico"], e:"Base neutraliza-se com ácido."},
      {q:"Com fenolftaleína numa base, vais juntando ácido. O que vês?", o:["O rosa desaparece","Fica cada vez mais rosa","Fica azul","Ferve"], e:"Sem base em excesso, fica incolor."},
      {q:"Quantidades certas de ácido e base fortes deixam a solução…", o:["neutra, pH 7","muito ácida","muito básica","sem água"], e:"Nenhum dos dois fica a sobrar."}
    ]
  },
  {
    id: "fq-precipitacao", sala: "A Gruta das Estalactites", nome: "Precipitação e águas duras", desc: "Solubilidade, precipitados e calcário",
    historia: [["ola", "Uma gruta cheia de pedra que cresceu devagarinho. O segredo está no que não se dissolve.", ""]],
    licoes: [
      ["", "Solúvel ou não", [
        ["*solúvel · pouco solúvel", "À temperatura ambiente os sais são sólidos. Uns dissolvem-se muito na água, outros quase nada."],
        ["*NO_{3}^{−} · Na^{+} K^{+} NH_{4}^{+}", "Os nitratos e quase todos os sais de sódio, potássio e amónio são solúveis."],
        ["AgCl CaCO_{3} BaSO_{4}", "Estes são pouco solúveis."],
        ["35 g em *100 mL", "Solubilidade é a massa máxima que se dissolve num certo volume. Depende da temperatura."]]],
      ["", "Precipitar", [
        ["NaCl + AgNO_{3} → *AgCl(s) + NaNO_{3}", "Duas soluções juntam-se e aparece um sólido branco: o precipitado."],
        ["2 KI + Pb(NO_{3})_{2} → *PbI_{2}(s) + 2 KNO_{3}", "Aqui o precipitado é amarelo."],
        ["*CaCO_{3}", "Estalactites, estalagmites, conchas e corais têm carbonato de cálcio."]]],
      ["", "Água dura", [
        ["*Ca^{2+} Mg^{2+}", "Água dura é a que tem muitos sais de cálcio e magnésio."],
        ["*calcário", "Faz pouca espuma e deixa calcário em canos e máquinas."],
        ["ferver · resinas", "Amacia-se, por exemplo, fervendo ou usando resinas de troca iónica."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"O sólido que se forma ao juntar duas soluções chama-se…", o:["precipitado","soluto","solvente","indicador"], e:"É um sal pouco solúvel."},
      {q:"Qual destes sais é pouco solúvel em água?", o:["AgCl","NaCl","KNO_{3}","NH_{4}Cl"], e:"O cloreto de prata é a exceção entre os cloretos."},
      {q:"Os nitratos são…", o:["todos solúveis","todos insolúveis","gases","ácidos"], e:"Regra muito útil."},
      {q:"Qual destes carbonatos é pouco solúvel?", o:["CaCO_{3}","Na_{2}CO_{3}","K_{2}CO_{3}","(NH_{4})_{2}CO_{3}"], e:"Sódio, potássio e amónio são as exceções solúveis."},
      {q:"NaCl + AgNO_{3} → ? + NaNO_{3}", o:["AgCl","NaAg","ClNO_{3}","Ag"], e:"AgCl precipita, branco."},
      {q:"Que cor tem o precipitado de iodeto de chumbo?", o:["Amarelo","Branco","Azul","Preto"], e:"Um amarelo muito vivo."},
      {q:"35 g de sal é o máximo em 100 mL. Quanto é isso por litro?", o:["350 g","35 g","3,5 g","135 g"], e:"1 L são dez vezes 100 mL."},
      {q:"As estalactites…", o:["pendem do teto","crescem do chão","são feitas de gelo","formam-se num dia"], e:"As estalagmites é que sobem do chão."},
      {q:"As águas duras têm muitos iões…", o:["cálcio e magnésio","sódio e cloro","hidrogénio e hélio","ferro e ouro"], e:"Ca^{2+} e Mg^{2+}."},
      {q:"Em que terrenos a água tende a ser mais dura?", o:["Calcários","Graníticos","Basálticos","Em nenhum"], e:"O calcário cede cálcio à água."},
      {q:"Um sinal de água dura é…", o:["o sabão fazer pouca espuma","a água ficar azul","a água não molhar","o sabão fazer espuma a mais"], e:"E aparece calcário."},
      {q:"O que ajuda a amaciar a água?", o:["Uma resina de troca iónica","Mais calcário","Cloreto de cálcio","Sulfato de magnésio"], e:"Troca Ca^{2+} e Mg^{2+} por outros iões."}
    ]
  },
  {
    id: "fq-velocidade", sala: "A Oficina do Tempo", nome: "Velocidade das reações", desc: "O que acelera e o que trava",
    historia: [["ola", "A última porta tem um relógio. Há reações que demoram milhões de anos e outras que rebentam. Eu tenho de mandar no tempo.", ""]],
    licoes: [
      ["", "Depressa e devagar", [
        ["carvão · ferrugem · *explosão", "Há reações muito lentas, lentas, rápidas e muito rápidas."],
        ["*rapidez", "A velocidade diz com que rapidez se gastam reagentes e se formam produtos."],
        ["início → fim", "Com o tempo há menos reagentes e a reação abranda."]]],
      ["", "Os fatores", [
        ["*temperatura ↑", "Os corpúsculos agitam-se mais e os choques são mais intensos e frequentes."],
        ["*concentração ↑", "Há mais corpúsculos no mesmo volume e chocam mais vezes."],
        ["*pedaços menores", "Há mais superfície em contacto."],
        ["*catalisador · inibidor", "O catalisador acelera e o inibidor atrasa. O catalisador não se gasta."]]]
    ],
    ajuda: [],
    perguntas: [
      {q:"Qual destas reações é muito lenta?", o:["A formação do carvão","A queima do butano","Uma explosão","O fósforo a acender"], e:"Demora milhões de anos."},
      {q:"Porque é que o frigorífico conserva os alimentos?", o:["A temperatura baixa atrasa as reações","Tira-lhes o oxigénio todo","Junta um catalisador","Aumenta a concentração"], e:"Menos agitação, menos choques eficazes."},
      {q:"Porque é que a panela de pressão cozinha mais depressa?", o:["A temperatura é mais alta","Os alimentos ficam maiores","Não há água","A temperatura é mais baixa"], e:"Mais temperatura, mais velocidade."},
      {q:"O que reage mais depressa com um ácido?", o:["Calcário em pó","Um bloco de calcário","Uma pedra grande de calcário","É tudo igual"], e:"Mais superfície de contacto."},
      {q:"Um ácido mais concentrado reage…", o:["mais depressa","mais devagar","à mesma velocidade","nunca"], e:"Mais corpúsculos, mais choques."},
      {q:"Um catalisador…", o:["acelera a reação e não se gasta","acelera e gasta-se todo","trava a reação","aumenta a massa dos produtos"], e:"No fim está lá como no início."},
      {q:"Um conservante num alimento funciona como…", o:["inibidor","catalisador","combustível","indicador"], e:"Atrasa as reações que o estragam."},
      {q:"Os antioxidantes servem para…", o:["atrasar a oxidação","acelerar a combustão","dar mais oxigénio","aumentar o pH a 14"], e:"A vitamina C é um exemplo."},
      {q:"A enzima amílase da saliva é um…", o:["catalisador biológico","inibidor","ácido forte","sal"], e:"Ajuda a digerir o amido."},
      {q:"Zinco e magnésio no mesmo ácido. O magnésio enche o balão primeiro. Porquê?", o:["A natureza do metal é diferente","O magnésio está mais frio","O balão é magnético","O zinco não é um metal"], e:"Também a natureza dos reagentes conta."},
      {q:"Com o passar do tempo, a maioria das reações…", o:["abranda","acelera sempre","mantém a mesma velocidade","volta ao início"], e:"Há cada vez menos reagentes."},
      {q:"Para a mesma quantidade de produto, a reação mais rápida é a que…", o:["demora menos tempo","demora mais tempo","usa mais recipientes","muda de cor"], e:"Menos tempo, mais velocidade."}
    ]
  }]
});
