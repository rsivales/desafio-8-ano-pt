/*
  Matemática do 3.º ano. Personagem: Pedro Nunes, o matemático português do nónio, preso no gelo.
  As contas são geradas de novo cada vez que se abre o jogo, por isso não dá para decorar as respostas.
  A primeira opção é a certa. `d` é a dica do Velho Mago. Temas a confirmar com o manual da escola.
*/
{
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const um = l => l[r(0, l.length - 1)];
  /* três respostas erradas diferentes da certa e entre si */
  const ops = (certa, erradas) => {
    const s = new Set([String(certa)]);
    for (const x of erradas) if (s.size < 4 && String(x) !== String(certa) && !(typeof x === 'number' && x < 0)) s.add(String(x));
    for (let i = 1; s.size < 4; i++) s.add(typeof certa === 'number' ? String(certa + i * 3) : certa + ' '.repeat(i));
    return [...s];
  };
  const q = (l, pergunta, certa, erradas, e, d, m) => ({ l, q: pergunta, o: ops(certa, erradas), e, d, m });
  const dec = n => (n / 10).toFixed(1).replace('.', ',');
  const pares = (l, pergunta, lista, e) => ({ t: 'pares', l, q: pergunta, pares: lista, e });
  const grupos = (l, pergunta, g, e) => ({ t: 'grupos', l, q: pergunta, grupos: g, e });
  const ordem = (l, pergunta, itens, e) => ({ t: 'ordem', l, q: pergunta, itens, e });
  const varias = (n, f) => { const vistas = new Set(), l = []; for (let i = 0; l.length < n && i < 200; i++) { const x = f(i), k = x.q + '|' + (x.m || ''); if (!vistas.has(k)) { vistas.add(k); l.push(x) } } return l };
  const sala = (id, nome, salaNome, vidas, historia, licoes, perguntas, desafios) =>
    ({ id, nome, sala: salaNome, desc: nome.toLowerCase(), vidas, historia: [['ola', historia]], licoes: licoes.map(([t, f]) => [null, t, f]), perguntas, desafios });
  const distintos = (n, a, b) => { const s = new Set(); while (s.size < n) s.add(r(a, b)); return [...s] };

  const numeros = i => {
    const n = r(1, 9) * 1000 + r(1, 9) * 100 + r(0, 99), s = String(n), casas = ['milhares', 'centenas', 'dezenas', 'unidades'], k = r(0, 3);
    if (i % 3 === 0) return q(0, `No número ${n}, qual é o algarismo das ${casas[k]}?`, +s[k], [+s[(k + 1) % 4], +s[(k + 2) % 4], +s[(k + 3) % 4], (+s[k] + 1) % 10, (+s[k] + 2) % 10, (+s[k] + 5) % 10], `${n} tem ${s[0]} milhares, ${s[1]} centenas, ${s[2]} dezenas e ${s[3]} unidades.`, 'Conta as casas da direita para a esquerda: unidades, dezenas, centenas, milhares.');
    if (i % 3 === 1) return q(1, 'Que número é este?', n, [n + 1000, +(s[0] + s[2] + s[1] + s[3]), +(s[0] + s[1] + s[3] + s[2]), n + 100], `Junta tudo: ${s[0] * 1000} + ${s[1] * 100} + ${s[2] * 10} + ${+s[3]} = ${n}.`, 'Começa pelos milhares e segue até às unidades.', `${s[0] * 1000} + ${s[1] * 100} + ${s[2] * 10} + ${+s[3]}`);
    return q(1, `Quanto vale o algarismo ${s[1]} em ${n}?`, s[1] * 100, [+s[1], s[1] * 10, s[1] * 1000, 100], `O ${s[1]} está nas centenas: vale ${s[1] * 100}.`, 'Vê em que casa está o algarismo.');
  };
  const ordenar = i => {
    const n = r(1050, 9940);
    if (i % 3 === 0) { const l = distintos(4, 1000, 9999); const max = Math.max(...l); return q(0, 'Qual é o maior número?', max, l.filter(x => x !== max), `${max} é o maior: compara primeiro os milhares, depois as centenas.`, 'Compara primeiro o algarismo dos milhares.') }
    const casa = i % 3 === 1 ? 10 : 100, nome = casa === 10 ? 'dezena' : 'centena', c = Math.round(n / casa) * casa;
    return q(1, `Arredonda ${n} à ${nome} mais próxima.`, c, [c + casa, c - casa, Math.floor(n / casa) * casa === c ? c + 2 * casa : c - 2 * casa, n], `${n} fica mais perto de ${c}.`, `Olha para o algarismo a seguir: de 5 para cima, arredonda-se para cima.`);
  };
  const somas = i => {
    const a = r(1200, 6000), b = r(150, Math.min(2900, a - 200));
    if (i % 4 === 0) return q(0, 'Quanto dá?', a + b, [a + b + 100, a + b - 10, a + b + 10, a + b - 100], `${a} + ${b} = ${a + b}.`, 'Soma primeiro as unidades e não te esqueças do transporte.', `${a} + ${b}`);
    if (i % 4 === 1) return q(1, 'Quanto dá?', a - b, [a - b + 100, a - b - 10, a - b + 10, a + b], `${a} − ${b} = ${a - b}.`, 'Confirma ao contrário: o resultado mais o que tiraste tem de dar o primeiro número.', `${a} − ${b}`);
    if (i % 4 === 2) return q(1, 'Que número falta?', b, [b + 100, b - 10, a + b, b + 10], `${a + b} − ${a} = ${b}.`, 'Faz a operação ao contrário.', `${a} + ? = ${a + b}`);
    const x = r(21, 45) * 10, y = r(5, 20) * 10;
    return q(0, `A Rita tinha ${x} cromos e deu ${y}. Com quantos ficou?`, x - y, [x + y, x - y + 10, x - y - 10, y], `Deu, por isso tira-se: ${x} − ${y} = ${x - y}.`, '“Deu” quer dizer que fica com menos.');
  };
  const tabuada = (min, max, l0) => i => {
    const a = r(min, max), b = r(2, 10);
    if (i % 4 === 3) return q(l0 + 1, 'Que número falta?', b, [b + 1, b - 1, b + 2, a], `${a} × ${b} = ${a * b}.`, `Diz a tabuada do ${a} até chegares a ${a * b}.`, `${a} × ? = ${a * b}`);
    if (i % 4 === 2) return q(l0 + 1, `Há ${b} caixas com ${a} lápis cada uma. Quantos lápis há?`, a * b, [a + b, a * b + a, a * b - a, a * b + 1], `${b} vezes ${a}: ${b} × ${a} = ${a * b}.`, 'Grupos iguais pedem uma multiplicação.');
    return q(l0, 'Quanto dá?', a * b, [a * (b + 1), a * (b - 1), a * b + 1, a + b], `${a} × ${b} = ${a * b}.`, `Conta de ${a} em ${a}, ${b} vezes.`, `${a} × ${b}`);
  };
  const grandes = i => {
    if (i % 3 === 0) { const a = r(3, 87), m = um([10, 100]); return q(1, 'Quanto dá?', a * m, [a * m * 10, a * m / 10, a + m, a * m + m], `Vezes ${m}: cada algarismo sobe ${m === 10 ? 'uma casa' : 'duas casas'}.`, `Vezes ${m} acrescenta ${m === 10 ? 'um zero' : 'dois zeros'}.`, `${a} × ${m}`) }
    return tabuada(6, 9, 0)(i);
  };
  const divisao = i => {
    const d = r(2, 9), c = r(2, 10), t = d * c;
    if (i % 3 === 0) return q(1, `${t} rebuçados para ${d} amigos, em partes iguais. Quantos leva cada um?`, c, [c + 1, c - 1, t - d, d === c ? c + 2 : d], `${t} : ${d} = ${c}, porque ${d} × ${c} = ${t}.`, `Que número vezes ${d} dá ${t}?`);
    if (i % 3 === 1) { const resto = r(1, d - 1); return q(1, `Qual é o resto de ${t + resto} : ${d}?`, resto, [0, resto + 1, c, d], `${d} × ${c} = ${t} e sobram ${resto}.`, 'O resto é o que sobra, e é sempre mais pequeno do que o divisor.') }
    return q(0, 'Quanto dá?', c, [c + 1, c - 1, c + 2, t - d], `${t} : ${d} = ${c}, porque ${d} × ${c} = ${t}.`, `Usa a tabuada do ${d}.`, `${t} : ${d}`);
  };
  const fracoes = i => {
    const d = um([2, 3, 4, 5, 6, 8, 10]), n = r(1, d - 1);
    if (i % 4 === 0) return q(0, `Uma piza está partida em ${d} fatias iguais. Comeste ${n}. Que fração comeste?`, `{${n}/${d}}`, [`{${d - n}/${d}}`, `{${d}/${n}}`, `{${n}/${d + 1}}`, `{${n + 1}/${d}}`], `Em baixo, as fatias ao todo (${d}). Em cima, as que comeste (${n}).`, 'O número de baixo diz em quantas partes se dividiu.');
    if (i % 4 === 1) { const c = r(2, 9), t = c * d; return q(1, `Quanto é um ${({ 2: 'meio', 3: 'terço', 4: 'quarto', 5: 'quinto', 6: 'sexto', 8: 'oitavo', 10: 'décimo' })[d]} de ${t}?`, c, [c + 1, t - d, d, t - c], `Reparte ${t} por ${d}: dá ${c}.`, `Divide por ${d}.`) }
    if (i % 4 === 2) { const [a, b] = distintos(2, 2, 10).sort((x, y) => x - y); return q(1, 'Qual é a maior fração?', `{1/${a}}`, [`{1/${b}}`, `{1/${b + 1}}`, `{1/${b + 2}}`], `Quanto menos partes, maior é cada uma: {1/${a}} é maior.`, 'Pensa numa piza: preferes dividir por menos ou por mais pessoas?') }
    return q(0, 'Que fração é igual a uma unidade inteira?', `{${d}/${d}}`, [`{1/${d}}`, `{${d - 1}/${d}}`, `{${d}/${d * 2}}`, `{${d}/${d + 1}}`], `${d} partes em ${d} é o bolo todo.`, 'Inteiro é ter as partes todas.');
  };
  const decimais = i => {
    const n = r(1, 9), a = r(11, 59), b = r(2, 38);
    if (i % 4 === 0) return q(0, 'Escreve em número decimal.', `0,${n}`, [`${n},0`, `0,0${n}`, `${n},1`, `1,${n}`], `{${n}/10} são ${n} décimas: 0,${n}.`, 'A primeira casa depois da vírgula é a das décimas.', `{${n}/10}`);
    if (i % 4 === 1) return q(0, 'Quanto dá?', dec(a + b), [dec(a + b + 10), dec(a + b - 1), dec(a + b + 1), String(a + b)], `Alinha as vírgulas: ${dec(a)} + ${dec(b)} = ${dec(a + b)}.`, 'Soma as décimas com as décimas.', `${dec(a)} + ${dec(b)}`);
    if (i % 4 === 2) { const p = r(2, 8), c = r(1, 9) * 10, pago = 10, troco = pago * 100 - (p * 100 + c), f = x => (x / 100).toFixed(2).replace('.', ',') + ' €'; return q(1, `Um livro custa ${f(p * 100 + c)}. Pagas com ${pago} €. Quanto é o troco?`, f(troco), [f(troco + 100), f(troco - 10), f(troco + 10), f(p * 100 + c)], `${f(pago * 100)} − ${f(p * 100 + c)} = ${f(troco)}.`, 'O troco é o que deste menos o preço.') }
    const euros = r(1, 2), m = (euros - 1) * 100 + r(2, 9) * 10 - r(0, 1) * 5, falta = euros * 100 - m;
    return q(1, `Quantos cêntimos faltam para ${euros} €, se tens ${m} cêntimos?`, falta, [falta + 10, Math.abs(falta - 10), falta + 100, m], `${euros} € são ${euros * 100} cêntimos: ${euros * 100} − ${m} = ${falta}.`, 'Lembra-te: 1 € = 100 cêntimos.');
  };
  const medidas = i => {
    const k = i % 5;
    if (k === 0) { const h = r(2, 5); return q(0, `Quantos minutos são ${h} horas?`, h * 60, [h * 100, h * 30, h + 60, h * 60 + 30], `Cada hora tem 60 minutos: ${h} × 60 = ${h * 60}.`, '1 hora são 60 minutos.') }
    if (k === 1) { const h = r(8, 17), m = um([10, 15, 20]), d = um([25, 30, 35, 45]), fim = h * 60 + m + d, f = x => `${Math.floor(x / 60)}h${String(x % 60).padStart(2, '0')}`; return q(0, `O filme começa às ${f(h * 60 + m)} e dura ${d} minutos. A que horas acaba?`, f(fim), [f(fim + 10), f(fim - 10), f(fim + 60)], `${f(h * 60 + m)} mais ${d} minutos dá ${f(fim)}.`, 'Soma primeiro até à hora certa e depois o resto.') }
    if (k === 2) { const m = r(2, 9); return q(0, `Quantos centímetros são ${m} metros?`, m * 100, [m * 10, m * 1000, m + 100], `1 m = 100 cm, por isso ${m} m = ${m * 100} cm.`, '1 metro são 100 centímetros.') }
    const a = r(3, 12), b = r(2, 9);
    if (k === 3) return q(1, `Um retângulo tem ${a} cm de comprimento e ${b} cm de largura. Qual é o perímetro?`, `${2 * (a + b)} cm`, [`${a + b} cm`, `${a * b} cm`, `${2 * a + b} cm`, `${2 * (a + b) + 2} cm`], `Perímetro é a volta toda: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm.`, 'Soma os quatro lados.');
    return q(1, `Um retângulo tem ${a} quadradinhos de comprimento e ${b} de largura. Quantos quadradinhos tem ao todo (a área)?`, a * b, [a + b, 2 * (a + b), a * b + a, a * b - b], `${b} filas de ${a}: ${a} × ${b} = ${a * b}.`, 'Conta as filas e quantos há em cada fila.');
  };
  const FIG = [['triângulo', 3], ['quadrado', 4], ['pentágono', 5], ['hexágono', 6], ['octógono', 8]];
  const figuras = i => {
    const k = i % 5, [f, n] = um(FIG);
    if (k === 0) return q(0, `Quantos lados tem um ${f}?`, n, [n + 1, n - 1, n + 2], `O ${f} tem ${n} lados e ${n} vértices.`, 'Pensa no nome: tri são três, penta são cinco, hexa são seis.');
    if (k === 1) return um([q(0, 'Um ângulo reto mede…', '90 graus', ['45 graus', '180 graus', '100 graus'], 'É o canto de uma folha.', 'É como o canto de um quadrado.'), q(0, 'Um ângulo agudo é…', 'menor do que um ângulo reto', ['maior do que um ângulo reto', 'igual a um ângulo reto', 'uma volta inteira'], 'Agudo é “bicudo”: mais fechado do que o reto.', 'Um bico afiado é muito fechado.'), q(0, 'Quantas faces tem um cubo?', 6, [4, 8, 12], 'Pensa num dado: tem 6 faces.', 'Pensa num dado.'), q(0, 'Qual destes sólidos rola?', 'A esfera', ['O cubo', 'O paralelepípedo', 'A pirâmide'], 'A esfera é redonda por todos os lados.', 'Pensa numa bola.')]);
    const moda = r(2, 9), l = [moda, moda, moda, ...distintos(3, 10, 19)].sort(() => Math.random() - .5);
    if (k === 2) return q(1, 'Qual é a moda?', moda, l.filter(x => x !== moda), `A moda é o que aparece mais vezes: o ${moda}.`, 'Procura o número que se repete mais.', l.join(', '));
    if (k === 3) { const v = r(2, 5), a = r(6, 9); return q(1, `Num saco há ${a} bolas vermelhas e ${v} azuis. Tiras uma sem ver. O que é mais provável sair?`, 'Vermelha', ['Azul', 'É igual', 'Verde'], `Há mais vermelhas (${a}) do que azuis (${v}).`, 'Há mais de que cor?') }
    const t = distintos(3, 3, 20);
    return q(1, `Num gráfico: Ana ${t[0]} livros, Rui ${t[1]}, Eva ${t[2]}. Quantos livros leram ao todo?`, t[0] + t[1] + t[2], [t[0] + t[1], t[0] + t[1] + t[2] + 2, Math.max(...t)], `${t[0]} + ${t[1]} + ${t[2]} = ${t[0] + t[1] + t[2]}.`, 'Ao todo pede uma soma.');
  };

  const contas = (n, f) => distintos(n, 2, 9).map(x => [`${f} × ${x}`, String(f * x)]);
  const missoes = [
    sala('m3-numeros', 'Números até 10 000', 'A gruta gelada', 4, 'Fiquei preso num bloco de gelo! Cada resposta certa racha um bocadinho.',
      [['As casas', [['*4 *3 *2 *7', 'Da direita para a esquerda: unidades, dezenas, centenas e milhares.'], ['4000 + 300 + 20 + 7 → *4327', 'Juntando o valor de cada casa aparece o número.']]],
       ['Decompor', [['*4327', 'Quatro milhares, três centenas, duas dezenas e sete unidades.'], ['o 3 vale *300', 'O valor depende do sítio onde o algarismo está.']]]],
      varias(16, numeros), [pares(0, 'Liga o número à decomposição.', [['2050', '2000 + 50'], ['2005', '2000 + 5'], ['2500', '2000 + 500'], ['5200', '5000 + 200']], 'O zero guarda o lugar da casa vazia.'), ordem(1, 'Ordena do menor para o maior.', ['987', '1009', '1090', '1900', '9001'], 'Primeiro quem tem menos algarismos.')]),
    sala('m3-ordenar', 'Comparar e arredondar', 'A ponte de neve', 4, 'A ponte é fina. Arruma os números pela ordem certa para passarmos.',
      [['Comparar', [['*5210 > 4999', 'Primeiro comparam-se os milhares.'], ['5210 *< 5300', 'Se os milhares são iguais, comparam-se as centenas.']]], ['Arredondar', [['47 → *50', 'De 5 para cima, arredonda-se para cima.'], ['43 → *40', 'Abaixo de 5, arredonda-se para baixo.']]]],
      varias(16, ordenar), [ordem(0, 'Ordena do maior para o menor.', ['8100', '8010', '1800', '1080'], 'Compara milhares e depois centenas.'), grupos(0, 'Maior ou menor do que 5000?', { 'Menor': ['499', '4999', '4050'], 'Maior': ['5001', '9000', '5100'] }, 'Olha para os milhares.')]),
    sala('m3-somas', 'Somar e subtrair', 'O lago congelado', 4, 'O gelo estala! Faz as contas com calma.',
      [['Somar', [['*1250 + *340', 'Alinha unidades com unidades.'], ['*1590', 'Soma casa a casa, da direita para a esquerda.']]], ['Subtrair', [['*800 − *350', 'Subtrair é tirar ou ver quanto falta.'], ['450 + 350 = *800', 'A soma confirma a subtração.']]]],
      varias(16, somas), [pares(0, 'Liga a conta ao resultado.', [['600 + 400', '1000'], ['750 + 150', '900'], ['1000 − 250', '750'], ['500 − 125', '375']], 'Soma e subtrai por partes.'), ordem(1, 'Ordena os resultados do menor para o maior.', ['100 + 50', '400 − 200', '150 + 150', '900 − 500'], '150, 200, 300 e 400.')]),
    sala('m3-tab1', 'Tabuadas do 2 ao 5', 'A torre de cristal', 4, 'Cada degrau da torre é uma conta de multiplicar.',
      [['Grupos iguais', [['3 + 3 + 3 + 3', 'Quatro grupos de três.'], ['*4 × 3 = *12', 'A multiplicação é uma soma repetida.']]], ['Truques', [['6 × 5 = *30', 'Na tabuada do 5, o resultado acaba em 0 ou 5.'], ['6 × 4 → 12 → *24', 'Vezes 4 é o dobro do dobro.']]]],
      varias(16, tabuada(2, 5, 0)), [pares(0, 'Liga.', contas(4, 4), 'Tabuada do 4.'), ordem(1, 'Ordena os resultados.', ['2 × 3', '3 × 3', '5 × 2', '4 × 3'], '6, 9, 10 e 12.')]),
    sala('m3-tab2', 'Tabuadas do 6 ao 9', 'O salão dos espelhos', 3, 'Estas tabuadas são as mais traiçoeiras. E o gelo já me chega ao pescoço!',
      [['Do 9', [['9 × 4 = 40 − *4', 'Vezes 9 é vezes 10 menos uma vez o número.'], ['*36', 'Os algarismos de 36 somam 9.']]], ['Por 10 e 100', [['7 × 10 = *70', 'Vezes 10 acrescenta um zero.'], ['7 × 100 = *700', 'Vezes 100 acrescenta dois zeros.']]]],
      varias(16, grandes), [pares(0, 'Liga.', contas(4, 7), 'Tabuada do 7.'), pares(1, 'Liga.', contas(4, 8), 'Tabuada do 8: o dobro do 4.')]),
    sala('m3-divisao', 'Dividir', 'A despensa de gelo', 3, 'Há bolachas congeladas! Reparte-as em partes iguais.',
      [['Repartir', [['12 bolachas → 3 amigos', 'Dividir é repartir em partes iguais.'], ['12 : 3 = *4', 'Cada um fica com quatro.']]], ['Resto', [['13 : 3', 'Quatro para cada um.'], ['sobra *1', 'O que sobra chama-se resto.']]]],
      varias(16, divisao), [pares(0, 'Liga a divisão ao resultado.', [['18 : 2', '9'], ['24 : 4', '6'], ['35 : 5', '7'], ['64 : 8', '8']], 'Pensa na multiplicação ao contrário.'), grupos(1, 'Dá resto ou não?', { 'Sem resto': ['20 : 4', '30 : 5', '18 : 6'], 'Com resto': ['21 : 4', '32 : 5', '20 : 6'] }, 'Sem resto quando está na tabuada.')]),
    sala('m3-fracoes', 'Frações', 'A pizaria polar', 3, 'Parti a piza em partes iguais, mas congelou. Que parte é que é tua?',
      [['Partes', [['*1 de *4 partes', 'Em baixo, em quantas partes se dividiu.'], ['{1/4}', 'Em cima, quantas partes se tomam. Lê-se um quarto.']]], ['Comparar', [['{1/2} > {1/4}', 'Meia piza é mais do que um quarto.'], ['{4/4} = *1', 'As partes todas fazem a unidade.']]]],
      varias(16, fracoes), [pares(0, 'Liga a fração ao nome.', [['{1/2}', 'um meio'], ['{1/3}', 'um terço'], ['{1/4}', 'um quarto'], ['{3/4}', 'três quartos']], 'São os nomes a saber de cor.'), ordem(1, 'Ordena da menor para a maior.', ['{1/10}', '{1/5}', '{1/3}', '{1/2}'], 'Mais partes, fatias mais pequenas.')]),
    sala('m3-decimais', 'Decimais e dinheiro', 'O mercado de inverno', 3, 'Preciso de comprar um cachecol. Faz-me as contas ao troco!',
      [['Décimas', [['{1/10} = *0,1', 'Uma unidade partida em dez dá décimas.'], ['*2,5', 'Duas unidades e cinco décimas.']]], ['Dinheiro', [['1 € = *100 cêntimos', 'A vírgula separa os euros dos cêntimos.'], ['5,00 € − 3,50 € = *1,50 €', 'O troco é o que sobra.']]]],
      varias(16, decimais), [ordem(0, 'Ordena do menor para o maior.', ['0,2', '0,9', '1,1', '2,0'], 'Compara primeiro a parte inteira.'), pares(0, 'Liga.', [['{1/2}', '0,5'], ['{2/10}', '0,2'], ['{10/10}', '1'], ['{15/10}', '1,5']], 'Dez décimas fazem uma unidade.')]),
    sala('m3-medidas', 'Tempo e medidas', 'A sala dos relógios gelados', 3, 'Os relógios pararam. Acerta o tempo e mede a sala.',
      [['Tempo', [['1 h = *60 min', 'Uma hora tem 60 minutos.'], ['meia hora = *30 min', 'E um quarto de hora são 15.']]], ['Perímetro e área', [['4 + 2 + 4 + 2 = *12', 'Perímetro é a volta à figura.'], ['4 × 2 = *8', 'Área é o espaço lá dentro, em quadradinhos.']]]],
      varias(15, medidas), [pares(0, 'Liga.', [['1 m', '100 cm'], ['1 km', '1000 m'], ['1 h', '60 min'], ['1 dia', '24 h']], 'Unidades de todos os dias.'), ordem(0, 'Ordena do mais curto para o mais longo.', ['1 cm', '50 cm', '1 m', '1 km'], 'Um metro são 100 centímetros.')]),
    sala('m3-figuras', 'Figuras e dados', 'O coração do glaciar', 3, 'É a última! Figuras, gráficos e sortes. Falta pouco para me libertares.',
      [['Figuras', [['triângulo *3 lados', 'Um polígono tem tantos vértices como lados.'], ['reto = *90 graus', 'Agudo é menor, obtuso é maior.']]], ['Dados', [['2, 5, *5, 7', 'A moda é o que aparece mais vezes: 5.'], ['certo, possível, *impossível', 'São formas de falar da probabilidade.']]]],
      varias(15, figuras), [pares(0, 'Liga a figura aos lados.', [['triângulo', '3'], ['quadrado', '4'], ['pentágono', '5'], ['hexágono', '6']], 'O nome ajuda.'), grupos(1, 'Num dado normal, é…', { 'Possível': ['sair 2', 'sair um par'], 'Impossível': ['sair 7', 'sair 0'] }, 'Um dado vai de 1 a 6.')])
  ];
  MATERIAS.push({ id: 'm3', ano: 3, curto: 'Matemática', personagem: 'nunes', titulo: 'Matemática: descongelar o Pedro Nunes',
    info: 'Números, contas, tabuadas, frações, medidas e figuras. São 10 salas e em cada uma o gelo derrete mais um bocado. As contas mudam cada vez que abres o jogo.', missoes });
}
