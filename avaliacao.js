/* Avaliação de entrada e de evolução. Gerado a partir do motor de raciocínio; tudo fica dentro desta função. */
(()=>{
// Bancos de palavras. Formato: [pergunta|certa|errada|errada|errada]. Índices: 0 = 6-8 anos, 1 = 9-12, 2 = adultos.
const B=s=>s.trim().split("\n").map(l=>l.split("|"));
const BANK={
corr:[B(`abelha|colmeia|ninho|toca|curral
pássaro|ninho|colmeia|aquário|canil
cão|casota|ninho|colmeia|teia
aranha|teia|toca|casota|concha
peixe|água|areia|árvore|ar
vaca|leite|ovos|lã|mel
galinha|ovos|leite|lã|seda
ovelha|lã|mel|ovos|penas
padeiro|pão|sapatos|livros|mesas
pintor|pincel|martelo|agulha|colher
médico|hospital|escola|quinta|estádio
professor|escola|hospital|padaria|aeroporto`),
B(`piloto|avião|comboio|navio|autocarro
carpinteiro|madeira|tecido|barro|vidro
oleiro|barro|ferro|couro|papel
termómetro|temperatura|distância|peso|tempo
balança|peso|altura|calor|velocidade
bússola|direção|hora|peso|volume
raiz|planta|alicerce|telhado|janela
capitão|navio|maestro|turma|lago
astrónomo|estrelas|rochas|insetos|moedas
biblioteca|livros|quadros|remédios|ferramentas
pulmões|respirar|digerir|ouvir|andar
vinha|uvas|azeitonas|laranjas|castanhas`),
B(`semente|árvore|ovo|casca|ninho
rascunho|texto|maqueta|martelo|cimento
vacina|prevenção|remédio|farmácia|febre
escassez|preço alto|excesso|armazém|lucro
bússola|orientação|estatuto|associação|sócio
catalisador|reação|incentivo|laboratório|prémio
gota|oceano|grão|pão|calor
sintoma|doença|indício|juiz|tribunal
prólogo|livro|abertura|plateia|bilhete
leme|navio|volante|estrada|combustível
premissa|conclusão|alicerce|tinta|janela
síntese|resumo|análise|cópia|índice`)],
sin:[B(`contente|alegre|zangado|cansado|calado
rápido|veloz|lento|pesado|baixo
bonito|belo|feio|velho|duro
grande|enorme|fino|curto|leve
começar|iniciar|acabar|parar|sair
casa|lar|rua|carro|jardim
medo|receio|alegria|fome|sono
olhar|ver|ouvir|cheirar|tocar
esperto|inteligente|distraído|triste|alto
calmo|sossegado|agitado|barulhento|zangado
oferecer|dar|tirar|pedir|guardar
falar|conversar|calar|correr|dormir`),
B(`corajoso|valente|medroso|teimoso|tímido
generoso|dadivoso|avarento|ingrato|vaidoso
antigo|remoto|recente|moderno|breve
auxiliar|ajudar|impedir|ignorar|exigir
escasso|raro|abundante|vasto|denso
veloz|célere|vagaroso|pesado|frágil
enigma|mistério|resposta|regra|verdade
persistir|insistir|desistir|hesitar|adiar
habitual|costumeiro|invulgar|súbito|raro
exausto|fatigado|desperto|ansioso|sereno
notável|extraordinário|banal|discreto|confuso
refletir|ponderar|reagir|decorar|copiar`),
B(`efémero|passageiro|duradouro|antigo|denso
prolixo|palavroso|conciso|obscuro|preciso
mitigar|atenuar|agravar|adiar|omitir
corroborar|confirmar|refutar|omitir|supor
inócuo|inofensivo|nocivo|ineficaz|amargo
perspicaz|sagaz|obtuso|prudente|loquaz
idóneo|apto|inepto|isento|alheio
profícuo|proveitoso|estéril|abundante|extenso
tácito|implícito|expresso|breve|firme
recrudescer|intensificar-se|abrandar|regressar|reiniciar
parcimónia|moderação|desperdício|generosidade|lentidão
ubíquo|omnipresente|raro|ambíguo|único`)],
ant:[B(`alto|baixo|grande|magro|longe
quente|frio|morno|seco|claro
dia|noite|sol|tarde|luz
abrir|fechar|entrar|partir|puxar
cheio|vazio|pesado|largo|muito
novo|velho|jovem|pequeno|limpo
subir|descer|saltar|correr|voar
alegre|triste|calmo|cansado|zangado
longe|perto|fora|atrás|cedo
forte|fraco|duro|rápido|gordo
limpo|sujo|molhado|roto|escuro
entrar|sair|voltar|ficar|andar`),
B(`antigo|moderno|velho|raro|usado
generoso|avarento|bondoso|rico|calmo
ampliar|reduzir|esticar|copiar|somar
chegada|partida|vinda|viagem|paragem
permitir|proibir|deixar|pedir|aceitar
sincero|falso|direto|tímido|sério
abundância|escassez|fartura|riqueza|excesso
construir|demolir|reparar|erguer|pintar
otimista|pessimista|realista|alegre|sonhador
aceitar|recusar|receber|concordar|esperar
vitória|derrota|empate|prémio|disputa
rígido|flexível|duro|firme|liso`),
B(`efémero|perene|fugaz|breve|recente
prolixo|conciso|extenso|verboso|vago
altruísta|egoísta|solidário|modesto|ingénuo
convergir|divergir|confluir|reunir|alinhar
implícito|explícito|tácito|subtil|vago
tangível|intangível|palpável|concreto|visível
frugal|esbanjador|sóbrio|poupado|discreto
louvar|censurar|enaltecer|premiar|citar
árido|fértil|seco|vasto|ermo
apatia|entusiasmo|indiferença|inércia|cansaço
ratificar|anular|confirmar|validar|adiar
anuência|recusa|aprovação|acordo|licença`)],
fora:[B(`maçã|banana|pera|cenoura
cão|gato|coelho|mesa
azul|verde|amarelo|bola
camisa|calças|casaco|prato
carro|comboio|autocarro|cadeira
piano|viola|flauta|martelo
rosa|margarida|tulipa|pardal
garfo|colher|faca|sapato
leão|tigre|lobo|sardinha
um|três|cinco|gato
mão|pé|nariz|janela
sol|lua|estrela|sapo`),
B(`Lisboa|Porto|Faro|Algarve
sardinha|dourada|atum|golfinho
cobre|ferro|ouro|madeira
Marte|Vénus|Júpiter|Lua
violino|harpa|guitarra|trompete
triângulo|quadrado|pentágono|esfera
Tejo|Douro|Guadiana|Estrela
correr|saltar|nadar|azul
quilo|grama|tonelada|litro
coração|fígado|pulmão|fémur
soneto|romance|conto|pincel
somar|subtrair|dividir|medir`),
B(`metáfora|hipérbole|ironia|vírgula
dólar|euro|iene|inflação
mercúrio|bromo|água|ferro
sonata|sinfonia|concerto|fresco
dedução|indução|abdução|sedução
advérbio|adjetivo|pronome|predicado
Renascimento|Barroco|Romantismo|Feudalismo
ativo|passivo|capital próprio|cliente
mitose|meiose|fissão binária|osmose
alvará|licença|autorização|coima
mediana|moda|média|amplitude
camelo|lhama|alpaca|cavalo`)],
orto:[B(`gato|gatu|guato|gáto
escola|iscola|escóla|esquola
chave|xave|chavi|cháve
queijo|queijjo|keijo|queigo
passarinho|pasarinho|passarinio|paçarinho
janela|ganela|janella|jamela
girafa|jirafa|girrafa|guirafa
cavalo|cavâlo|cavallo|cavalu
casa|caza|caça|cassa
amigo|amiguo|hamigo|amígo
bicicleta|bicecleta|biscicleta|bicicreta
chuva|xuva|chúva|chuba`),
B(`exceção|excessão|eceção|excepsão
ansiedade|anciedade|ansiadade|ancedade
privilégio|previlégio|privilêgio|priviléjio
através|atravéz|atravez|a través
sobrancelha|sombrancelha|sobrancelia|sobrançelha
beneficência|beneficiência|benificência|beneficênsia
empecilho|impecilho|empecílio|empesilho
analisar|analizar|analissar|anelisar
pesquisa|pesquiza|pesquissa|pesqueza
discussão|discução|discusão|disscussão
obsessão|obcessão|obsecção|obssessão
cabeleireiro|cabelereiro|cabeleirero|cabelerero`),
B(`reivindicar|reinvindicar|reivendicar|reinvidicar
prazerosamente|prazeirosamente|prazerozamente|prazerosamênte
rubrica|rúbrica|rubríca|rubriqua
interveio|interviu|interveu|intreveio
meteorologia|metereologia|meteriologia|meterologia
há anos que não vou|à anos que não vou|á anos que não vou|ah anos que não vou
houve muitas dúvidas|houveram muitas dúvidas|ouve muitas dúvidas|houveu muitas dúvidas
se calhar|se calha|secalhar|se-calhar
de repente|derrepente|de-repente|de repentemente
supérfluo|supérfulo|supérflo|superfulo
hesitar|exitar|hezitar|esitar
espontâneo|expontâneo|espontânio|expontânio`)],
frase:[B(`O peixe nada no ___.|mar|céu|bolso|sapato
À noite vemos a ___.|lua|relva|sopa|mochila
Comemos a sopa com uma ___.|colher|chave|escova|régua
Quando chove, levo o ___.|guarda-chuva|pijama|balde|lápis
O pássaro tem duas ___.|asas|rodas|portas|velas
Para escrever uso um ___.|lápis|garfo|pente|copo
O bebé dorme no ___.|berço|forno|telhado|balde
A vaca dá ___.|leite|sumo|mel|pão
No inverno faz ___.|frio|areia|música|tinta
Lavo os dentes com a ___.|escova|esponja|vassoura|toalha
O cão ___ quando está contente.|abana a cauda|bate as asas|põe um ovo|muda de cor
Depois de segunda vem ___.|terça|sábado|domingo|quinta`),
B(`Estudou muito, ___ passou no teste.|por isso|embora|contudo|porém
Saiu de casa ___ estivesse a chover.|embora|porque|logo|pois
Quero ir à praia, ___ tenho de arrumar o quarto.|mas|portanto|porque|quando
Leva o casaco, ___ vai fazer frio.|porque|embora|mas|nem
Nem comeu ___ bebeu.|nem|mas|ou|pois
Avisa-me ___ chegares.|quando|porém|portanto|contudo
Se eu ___ tempo, ajudava-te.|tivesse|tenho|terei|tinha tido
Ela pediu que nós ___ cedo.|chegássemos|chegamos|chegaremos|chegávamos
Os alunos ___ o trabalho ontem.|entregaram|entregam|entregarão|entregue
A equipa ___ o jogo amanhã.|vai disputar|disputou|disputava|disputara
Fala baixo para não ___ o bebé.|acordar|adormecer|embalar|deitar
O rio ___ até ao mar.|corre|voa|trepa|salta`),
B(`O relatório é claro; ___, faltam dados.|contudo|portanto|porquanto|assim
___ o preço tenha descido, não houve propostas.|Ainda que|Porque|Logo que|Uma vez que
A proposta foi aceite, ___ todos os sócios concordaram.|visto que|embora|ainda que|salvo se
Aceito, ___ o prazo seja alargado.|desde que|apesar de|visto que|tal como
Se ele ___ a verdade, teria agido de outra forma.|soubesse|sabe|saberá|saiba
Quando ___ os documentos, assinamos.|tivermos|temos|tínhamos|teremos tido
O juiz ___ o pedido por falta de provas.|indeferiu|deferiu|auferiu|inferiu
Os dados ___ a hipótese inicial.|corroboram|corroem|derrogam|prescrevem
A medida visa ___ os efeitos da crise.|mitigar|recrudescer|propalar|coadunar
O contrato ___ no final do ano.|caduca|prescinde|abdica|preterirá
Não se pode ___ dessa amostra uma regra geral.|inferir|inserir|deferir|aferrar
Agiu com ___ e evitou o conflito.|diplomacia|veemência|displicência|soberba`)]};
const ORDER=[[["Semente","Rebento","Flor","Fruto"],["Acordar","Tomar o pequeno-almoço","Ir para a escola","Deitar"],["Ovo","Pinto","Galinha jovem","Galinha adulta"],["Primavera","Verão","Outono","Inverno"],["Formiga","Gato","Cavalo","Elefante"],["Bebé","Criança","Adulto","Idoso"]],
[["Semana","Mês","Ano","Século"],["Milímetro","Centímetro","Metro","Quilómetro"],["Mercúrio","Vénus","Terra","Marte"],["Rua","Cidade","País","Continente"],["Ideia","Rascunho","Revisão","Publicação"],["Segundo","Minuto","Hora","Dia"]],
[["Pré-história","Antiguidade","Idade Média","Idade Moderna"],["Problema","Hipótese","Experiência","Conclusão"],["Proposta","Contrato-promessa","Escritura","Registo definitivo"],["Célula","Tecido","Órgão","Sistema"],["Gutenberg","Máquina a vapor","Telefone","Internet"],["Raramente","Às vezes","Frequentemente","Sempre"]]];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
function sh(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
function mc(q,b,right,wrong,why){const o=sh([right,...[...new Set(wrong)].filter(x=>x!==right).slice(0,3)]);return{t:"mc",q,b,o,a:[o.indexOf(right)],why}}
function near(x){const s=new Set();while(s.size<3){const v=x+pick([-1,1])*ri(1,Math.max(3,Math.round(x*.1)));if(v>=0&&v!==x)s.add(v)}return[...s].map(String)}
const big=s=>`<div class="big">${s}</div>`;
const EM=["🍎","🐶","⭐","🚗","🌸","⚽","🐟","🎈","🍌","🌙","🐝","🔑","🍄","🎩","🐢","☂️"];
// escolhe do banco sem repetir dentro do mesmo teste
let used=new Set();
function from(list){let f=list.filter(x=>!used.has(x));if(!f.length){used=new Set();f=list}const x=pick(f);used.add(x);return x}

function corr(L){const p=from(BANK.corr[L]),[a,r,...w]=p;if(L<2)return mc(`O que combina com «${a}»?`,"",r,w,`«${a}» liga-se a «${r}».`);
const[c,d]=pick(BANK.corr[L].filter(x=>x!==p));return mc(`«${c}» está para «${d}» como «${a}» está para…`,"",r,w,`A relação de «${c}» com «${d}» é a mesma de «${a}» com «${r}».`)}
const word=(k,q)=>L=>{const[a,r,...w]=from(BANK[k][L]);return mc(q(a),"",r,w,`A resposta é «${r}».`)};
const sin=word("sin",a=>`Que palavra quer dizer quase o mesmo que «${a}»?`),ant=word("ant",a=>`Qual é o contrário de «${a}»?`),frase=word("frase",a=>`Completa: ${a}`);
function fora(L){const[a,b,c,x]=from(BANK.fora[L]);return mc("Qual não pertence ao grupo?","",x,[a,b,c],`«${a}», «${b}» e «${c}» têm algo em comum que «${x}» não tem.`)}
function orto(L){const[r,...w]=from(BANK.orto[L]);return mc("Qual está bem escrito?","",r,w,`A forma correta é «${r}».`)}

function difs(L){const cols=[3,4,5][L],n=cols*cols,k=[2,3,4][L];const a=Array.from({length:n},()=>pick(EM)),b=a.slice(),ch=sh([...a.keys()]).slice(0,k);ch.forEach(i=>b[i]=pick(EM.filter(e=>e!==a[i])));
return{t:"tap",q:`Encontra as ${k} diferenças. Toca nelas no quadro de baixo.`,b:`<div class="cells" style="--c:${cols}">${a.map(e=>`<span>${e}</span>`).join("")}</div>`,cells:b,cols,a:ch,why:"As diferenças ficam marcadas a verde."}}
const HIDE=[["🐸",["🍀","🌿","🥝","🥦","🍃","🐛"]],["🐠",["🐙","🦀","🐚","🌊","🪸","🐡"]],["🐞",["🌷","🌹","🍓","🍒","🍅","🌺"]],["🦉",["🌲","🌳","🍂","🍁","🌰","🐿️"]]];
function hide(L){const[t,others]=pick(HIDE),cols=[5,6,7][L],n=cols*[5,7,8][L],k=ri(3,[4,5,6][L]);const cells=sh([...Array(k).fill(t),...Array.from({length:n-k},()=>pick(others))]);
return{t:"tap",q:`Há ${t} escondidos na imagem. Toca em todos.`,b:"",cells,cols,a:cells.map((e,i)=>e===t?i:-1).filter(i=>i>=0),why:`Eram ${k}.`}}

const norm=p=>{const m=[0,1,2].map(d=>Math.min(...p.map(a=>a[d]||0)));return p.map(a=>a.map((v,d)=>v-m[d])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||(a[2]||0)-(b[2]||0))};
const key=p=>JSON.stringify(norm(p));
// em ecrã (y para baixo), (x,y)->(-y,x) roda 90° no sentido dos ponteiros
const rot=(p,n)=>{for(let i=0;i<n;i++)p=p.map(([x,y,z])=>z===undefined?[-y,x]:[-y,x,z]);return norm(p)},flip=p=>norm(p.map(([x,y,z])=>z===undefined?[-x,y]:[-x,y,z]));
const PIECES=[[[0,0],[0,1],[0,2],[1,2]],[[0,0],[0,1],[1,0],[1,1],[0,2]],[[1,0],[2,0],[0,1],[1,1],[1,2]],[[0,0],[0,1],[0,2],[0,3],[1,3]],[[0,0],[1,0],[1,1],[1,2],[2,2],[2,3]]];
function svg2(p){const W=Math.max(...p.map(a=>a[0]))+1,H=Math.max(...p.map(a=>a[1]))+1;return`<svg viewBox="0 0 110 110" width="96" height="96">`+p.map(([x,y])=>`<rect x="${55-W*9+x*18}" y="${55-H*9+y*18}" width="18" height="18" class="f1"/>`).join("")+`<circle cx="${55-W*9+p[0][0]*18+9}" cy="${55-H*9+p[0][1]*18+9}" r="4" class="dot"/></svg>`}
function rot2(L){const p=norm(pick(PIECES.slice(...[[0,2],[0,4],[1,5]][L])));const turns=[pick([1]),pick([1,3]),pick([1,2,3])][L];
const cw=pick([true,false]),deg=turns*90,n=cw?turns:(4-turns)%4;const right=svg2(rot(p,n));
const wrong=[0,1,2,3].filter(i=>i!==n).map(i=>svg2(rot(p,i))).concat(svg2(rot(flip(p),n)));
return mc(`Roda a peça ${deg}° ${cw?"no sentido dos ponteiros do relógio ↻":"no sentido contrário aos ponteiros ↺"}. Como fica?`,svg2(p),right,sh(wrong),"Segue a bolinha: mostra para onde foi aquele canto.")}
const r2=L=>rot2(L);
function cubes(n){const p=[[0,0,0]];while(p.length<n){const c=pick(p).slice(),d=ri(0,2);c[d]+=d===2?1:pick([1,-1]);if(!p.some(a=>a.join()===c.join()))p.push(c)}return norm(p)}
function iso(p){const s=13,pr=(x,y,z)=>[(x-y)*s*.87,(x+y)*s*.5-z*s];const pts=[],polys=[];
for(const[x,y,z]of p.slice().sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2]))){const f=(c,v)=>{const q=v.map(([i,j,k])=>pr(x+i,y+j,z+k));pts.push(...q);polys.push(`<polygon class="${c}" points="${q.map(a=>a.map(n=>n.toFixed(1))).join(" ")}"/>`)};
f("f1",[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]);f("f2",[[0,1,0],[1,1,0],[1,1,1],[0,1,1]]);f("f3",[[1,0,0],[1,1,0],[1,1,1],[1,0,1]])}
const xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;return`<svg viewBox="${cx-48} ${cy-48} 96 96" width="120" height="120">${polys.join("")}</svg>`}
function rot3(L){for(;;){const p=cubes([4,5,6][L]);const R=[0,1,2,3].map(i=>rot(p,i)),M=[0,1,2,3].map(i=>rot(flip(p),i));
if(new Set(R.map(key)).size<4||M.some(m=>R.some(r=>key(r)===key(m))))continue;const o=sh(M).map(iso),right=iso(R[ri(1,3)]);if(new Set([right,...o.slice(0,3)]).size<4||iso(p)===right)continue;
return mc("Qual é a mesma construção, só que rodada sobre a mesa? As outras estão ao espelho.",iso(p),right,o,"A certa obtém-se só a rodar. As outras precisavam de um espelho.")}}

function puz(L){const n=[4,5,6][L];const kind=ri(0,2),a=ri(1,3),b=ri(1,3),m=[3,3,4][L];const val=(x,y)=>(kind===0?x*a+y*b:kind===1?Math.max(Math.abs(2*x-n+1),Math.abs(2*y-n+1))*a+b:(x+y)*a+x*y*b)%m;
const hx=ri(1,n-2),hy=ri(1,n-2);const tile=(g,w,hole)=>{let s=`<svg viewBox="0 0 ${w*20} ${w*20}" width="${w===2?76:200}" height="${w===2?76:200}">`;for(let y=0;y<w;y++)for(let x=0;x<w;x++){const h=hole&&x>=hx&&x<hx+2&&y>=hy&&y<hy+2;s+=`<rect x="${x*20}" y="${y*20}" width="20" height="20" class="${h?"hole":"c"+g(x,y)}"/>`}return s+"</svg>"};
const piece=[0,1].map(y=>[0,1].map(x=>val(hx+x,hy+y)));const draw=v=>tile((x,y)=>v[y][x],2);const right=draw(piece),w=new Set();let g=0;
while(w.size<3&&g++<300){const v=piece.map(r=>r.slice());v[ri(0,1)][ri(0,1)]=ri(0,m-1);if(g>5)v[ri(0,1)][ri(0,1)]=ri(0,m-1);const d=draw(v);if(d!==right)w.add(d)}
return mc("Que peça completa o puzzle?",tile(val,n,true),right,[...w],"A peça tem de continuar o desenho nos quatro lados.")}

function order(L){let items;if(Math.random()<.5){items=from(ORDER[L]);return{t:"order",q:"Toca pela ordem certa, do primeiro ao último (do mais pequeno ao maior).",b:"",o:sh(items),a:items,why:`A ordem é: ${items.join(" → ")}.`}}
const s=new Set();while(s.size<[4,5,6][L])s.add(L===2?ri(-50,50):ri(1,[20,200][L]));const desc=L>0&&Math.random()<.5;items=[...s].sort((x,y)=>desc?y-x:x-y).map(String);
return{t:"order",q:`Toca nos números do ${desc?"maior para o menor":"menor para o maior"}.`,b:"",o:sh(items),a:items,why:`A ordem é: ${items.join(" → ")}.`}}

function clockSvg(h,m){const pt=(a,r)=>[60+r*Math.sin(a),60-r*Math.cos(a)];let s=`<svg viewBox="0 0 120 120" width="150" height="150"><circle cx="60" cy="60" r="56" class="face"/>`;
for(let i=1;i<=12;i++){const[x,y]=pt(i*Math.PI/6,44);s+=`<text x="${x}" y="${y+4}" text-anchor="middle">${i}</text>`}
for(const[a,r,w]of[[(h%12+m/60)*Math.PI/6,26,5],[m*Math.PI/30,40,3]]){const[x,y]=pt(a,r);s+=`<line x1="60" y1="60" x2="${x}" y2="${y}" stroke-width="${w}"/>`}return s+"</svg>"}
const hm=t=>{t=(t%720+720)%720;return(Math.floor(t/60)||12)+":"+String(t%60).padStart(2,"0")};
function clock(L){const h=ri(1,12),m=L===0?pick([0,30]):L===1?pick([0,15,30,45]):ri(0,11)*5,t=(h%12)*60+m,add=[0,pick([15,30,45,60]),pick([95,140,175,-85,-130])][L],r=t+add;
return mc(L===0?"Que horas são?":`Que horas ${add<0?"eram há":"serão daqui a"} ${Math.abs(add)} minutos?`,clockSvg(h,m),hm(r),[hm(r+60),hm(r-60),hm(r+30),hm(r-15)],`O relógio marca ${hm(t)}; a resposta é ${hm(r)}.`)}

function series(L){if(L===0){const[a,b,c]=sh(EM),u=pick([[a,b],[a,a,b],[a,b,c],[a,b,b]]),s=Array.from({length:u.length*2+ri(1,2)},(_,i)=>u[i%u.length]);return mc("O que vem a seguir?",big(s.join(" ")+" ❓"),u[s.length%u.length],[a,b,c,pick(EM)].concat(EM),`O grupo que se repete é ${u.join(" ")}.`)}
const a=ri(2,9),d=ri(2,8),t=pick(L===1?["add","inc","mul"]:["alt","fib","muladd","sq"]);let v=a;const s=[];
for(let i=0;i<6;i++){if(t==="add")s.push(a+d*i);if(t==="mul")s.push(a*2**i);if(t==="inc"){s.push(v);v+=d+i}if(t==="alt"){s.push(v);v+=i%2?-d:d+5}if(t==="fib")s.push(i<2?a+d*i:s[i-1]+s[i-2]);if(t==="muladd"){s.push(v);v=v*2+d}if(t==="sq")s.push((a+i)**2-d)}
const x=s.pop();return mc("Que número vem a seguir?",big(s.join(", ")+", ?"),String(x),near(x),{add:`Soma sempre ${d}.`,mul:"Cada número é o dobro do anterior.",inc:"O salto cresce 1 de cada vez.",alt:`Alterna entre somar ${d+5} e tirar ${d}.`,fib:"Cada número é a soma dos dois anteriores.",muladd:`Dobra e soma ${d}.`,sq:`São quadrados seguidos menos ${d}.`}[t])}
function calc(L){const n=pick(["A Rita","O Tomás","A Inês","O Duarte"]);let q,x;const t=ri(0,2);
if(L===0){const a=ri(6,15),b=ri(2,5);[q,x]=[[`${n} tinha ${a} cromos e deu ${b}. Quantos tem?`,a-b],[`${n} tem ${a} berlindes e ganha ${b}. Quantos tem?`,a+b],[`Há ${b} pratos com 2 bolachas cada. Quantas bolachas são?`,b*2]][t]}
else if(L===1){const a=ri(3,9),b=ri(4,12);[q,x]=[[`${a} caixas com ${b} lápis cada. Quantos lápis são?`,a*b],[`${n} repartiu ${a*b} gomas por ${a} amigos, em partes iguais. Quantas recebeu cada um?`,b],[`${n} comprou ${a} cadernos a ${b} € cada e pagou com 150 €. Quanto recebe de troco?`,150-a*b]][t]}
else{const p=ri(2,9)*100,c=pick([10,20,25,50]),k=ri(3,8),h=ri(2,6);[q,x]=[[`Um artigo de ${p} € tem ${c}% de desconto. Quanto custa?`,p-p*c/100],[`${k} pessoas fazem ${k*h*3} tarefas em ${h} horas. Ao mesmo ritmo, quantas fazem ${k*2} pessoas em ${h} horas?`,k*h*6],[`Um preço de ${p} € subiu ${c}%. Qual é o novo preço?`,p+p*c/100]][t]}
return mc(q,"",String(x),near(x),`A conta dá ${x}.`)}
function matrix(L){const SH=[a=>`<circle cx="0" cy="0" r="11" ${a}/>`,a=>`<rect x="-10" y="-10" width="20" height="20" ${a}/>`,a=>`<path d="M0 -12L12 10H-12Z" ${a}/>`];
const draw=([s,n,f])=>{const pos=[[[35,35]],[[20,35],[50,35]],[[35,19],[19,50],[51,50]]][n],a=`class="s${f}"`;return`<svg viewBox="0 0 70 70" width="70" height="70">${pos.map(([x,y])=>`<g transform="translate(${x} ${y})">${SH[s](a)}</g>`).join("")}</svg>`};
const o=[ri(0,2),ri(0,2),ri(0,2)],d=[pick([1,2]),pick([1,2])];const cell=(r,c)=>[(o[0]+d[0]*r+(L?c:0))%3,L?(o[1]+c+(L>1?d[1]*r:0))%3:o[1],L>1?(o[2]+c+2*r)%3:(L?o[2]:(o[2]+c)%3)];
let h='<div class="matrix">';for(let r=0;r<3;r++)for(let c=0;c<3;c++)h+=`<div>${r===2&&c===2?"<b>?</b>":draw(cell(r,c))}</div>`;const ok=cell(2,2),w=[];for(const k of sh([0,1,2]))for(const e of[1,2]){const v=ok.slice();v[k]=(v[k]+e)%3;w.push(draw(v))}
return mc("Que figura completa o quadro?",h+"</div>",draw(ok),sh(w),"Olha para cada linha: a forma, a quantidade e o preenchimento seguem uma regra.")}
function mem(L){const n=[3,5,7][L],pool=L===2?"123456789".split(""):EM,s=sh(pool).slice(0,n),rev=L===2,t=(rev?s.slice().reverse():s).join(" "),w=new Set();while(w.size<3){const a=t.split(" "),i=ri(0,n-2);if(Math.random()<.6)[a[i],a[i+1]]=[a[i+1],a[i]];else a[i]=pick(pool.filter(e=>!s.includes(e)));if(a.join(" ")!==t)w.add(a.join(" "))}
return{...mc(rev?"Qual é a sequência pela ordem inversa?":"Que sequência viste?","",t,[...w],`Viste: ${s.join(" ")}.`),flash:s.join(" ")}}
function grupo(L){const[a,b]=pick([["🐱","🐯"],["🍏","🍐"],["🌕","🌝"],["🙂","🙃"],["🕐","🕑"]]),n=ri(2,5),len=[12,24,36][L],s=sh([...Array(n).fill(b),...Array(len-n).fill(a)]);
return mc(`Quantos ${b} há aqui?`,`<div class="cells plain" style="--c:6">${s.map(e=>`<span>${e}</span>`).join("")}</div>`,String(n),[1,2,3,4,5,6].map(String).sort(()=>Math.random()-.5),`Eram ${n}.`)}

const AREAS=["Lógica","Números","Linguagem","Visão espacial","Memória","Atenção"];
// [id, nome, área, gerador, idades]
const TESTS=[["corr","Correspondências",2,corr],["fora","O intruso",0,fora],["series","Sequências",0,series],["matrix","Matrizes",0,matrix],["order","Pôr por ordem",0,order],["calc","Problemas",1,calc],["clock","O relógio",1,clock],
["sin","Sinónimos",2,sin],["ant","Contrários",2,ant],["orto","Escrever bem",2,orto],["frase","Completar frases",2,frase],["rot2","Rodar peças",3,r2],["rot3","Construções 3D",3,rot3],["puz","Puzzles",3,puz],["mem","Memória",4,mem],["difs","Diferenças",5,difs],["hide","Coisas escondidas",5,hide],["grupo","Contar sem falhar",5,grupo]];
const AGES=["6 a 8 anos","9 a 12 anos","13 anos ou mais"];
/* ---- avaliação: à entrada do ano letivo e depois de CADA salas diferentes ganhas ---- */
const CADA=10;
const PLANO=[['series','matrix'],['calc','clock'],['ant','orto'],['rot2','puz'],['mem','mem'],['difs','grupo']]; /* 2 de cada: 4 por área */
const DICAS=[
 'Jogos de padrões e de estratégia. Nas salas, pensar na regra antes de responder.',
 'As salas de Matemática, no modo treino e sem pressa.',
 'Ler 15 minutos por dia e contar a história por palavras próprias.',
 'Puzzles, construções com peças, desenhar mapas.',
 'Repetir em voz alta e de trás para a frente: listas, números, caminhos.',
 'Rever antes de responder. Sessões curtas, sem televisão nem telefone ao lado.'];
const letivo=()=>{const t=new Date(),y=t.getFullYear()-(t.getMonth()<8?1:0);return y+'/'+(y+1)};
const feitas=()=>(save.aval||[]).filter(x=>x.ano===conta.ano&&x.al===letivo());
const ganhas=d=>new Set((save.log||[]).filter(x=>x.f&&x.d>d&&materias().some(M=>M.missoes.some(s=>s.id===x.id))).map(x=>x.id)).size;
function estado(){const l=feitas();if(!l.length)return{due:'entrada',l};const g=ganhas(l[l.length-1].d);return{due:g>=CADA?'evolucao':null,g,l}}
const el=(s,f)=>app.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
const mostra=h=>{app.innerHTML='<div class="av">'+h+'</div>';scrollTo(0,0)};
let run=null;
const voltar=()=>{run=null;S={view:'home'};render()};

function cartao(){
  const e=estado();
  if(e.due==='entrada')return jogou()
    ?`<div class="card"><h3>Queres continuar a jogar?</h3><p>Faz primeiro a avaliação: 24 desafios, cerca de 10 minutos, sem nota. Os jogos voltam a abrir no fim.</p><button class="go" onclick="Avaliacao.comecar()">Fazer a avaliação</button></div>`
    :`<div class="card"><h3>Queres saber onde és forte?</h3><p>24 desafios, cerca de 10 minutos, sem nota. Podes fazer agora ou depois do primeiro jogo.</p><button class="go" onclick="Avaliacao.comecar()">Fazer agora</button></div>`;
  if(e.due)return `<div class="card"><h3>Já ganhaste ${e.g} salas</h3><p>Está na altura de ver o que evoluíste.</p><button class="go" onclick="Avaliacao.comecar()">Fazer a avaliação de evolução</button><button class="ver" onclick="Avaliacao.relatorio()">🧭 As minhas áreas</button></div>`;
  return `<div class="bar"><span>Próxima avaliação: <b>${e.g} de ${CADA}</b> salas</span><button class="pill" onclick="Avaliacao.relatorio()">🧭 As minhas áreas</button></div><div class="track"><i style="width:${e.g/CADA*100}%"></i></div>`;
}

function comecar(){
  if(!estado().due)return voltar(); /* fora de tempo não há teste */
  used=new Set();const L=conta.ano===3?0:2;
  const items=sh(PLANO.flatMap((ids,k)=>ids.flatMap(id=>{const t=TESTS.find(t=>t[0]===id);return [0,1].map(()=>({k,...t[3](L)}))})));
  run={i:0,res:AREAS.map(()=>[0,0]),t:Date.now(),items};S={view:'aval'};pergunta();
}
function pergunta(){
  const it=run.items[run.i];
  const topo=`<div class="bar"><button class="pill" id="sair">Sair sem guardar</button><b>${run.i+1} de ${run.items.length}</b></div><div class="track"><i style="width:${run.i/run.items.length*100}%"></i></div>`;
  const liga=()=>{app.querySelector('#sair').onclick=voltar};
  if(it.flash&&!it.visto){mostra(topo+`<div class="card"><h2>Decora esta sequência</h2><div class="big">${it.flash}</div><button class="go" id="visto">Já decorei</button></div>`);liga();el('#visto',()=>{it.visto=1;pergunta()});return}
  let corpo='',sel=[];
  if(it.t==='mc')corpo=`${it.b}<div class="opts">${it.o.map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}</div>`;
  if(it.t==='tap')corpo=`${it.b}<div class="cells" style="--c:${it.cols}">${it.cells.map((c,j)=>`<button data-c="${j}" aria-pressed="false">${c}</button>`).join('')}</div><button class="go" id="feito">Já está</button>`;
  mostra(topo+`<div class="card"><h2>${it.q}</h2>${corpo}</div>`);liga();
  el('[data-j]',b=>responde(+b.dataset.j===it.a[0]));
  el('[data-c]',b=>{const j=+b.dataset.c;sel=sel.includes(j)?sel.filter(x=>x!==j):sel.concat(j);b.setAttribute('aria-pressed',sel.includes(j))});
  el('#feito',()=>responde(sel.length===it.a.length&&sel.every(j=>it.a.includes(j))));
}
function responde(ok){
  const r=run.res[run.items[run.i].k];r[1]++;if(ok)r[0]++;
  if(++run.i<run.items.length)return pergunta();
  save.aval=[...(save.aval||[]),{d:Date.now(),al:letivo(),ano:conta.ano,res:run.res,s:Math.round((Date.now()-run.t)/1000)}].slice(-40);
  persist();run=null;relatorio();
}
function relatorio(){
  S={view:'aval'};const l=feitas(),u=l[l.length-1];
  if(!u)return voltar();
  const p=l.length>1?l[0]:null, tot=x=>x.res.reduce((a,r)=>a+r[0],0);
  const ordem=AREAS.map((_,k)=>k).sort((a,b)=>u.res[a][0]/u.res[a][1]-u.res[b][0]/u.res[b][1]);
  const treinar=ordem.filter(k=>u.res[k][0]<u.res[k][1]).slice(0,2);
  const salas=materias().map(M=>{const j=(save.log||[]).filter(x=>M.missoes.some(s=>s.id===x.id)),n=j.reduce((a,x)=>a+x.n,0);return [M.curto||'Matemática',n?Math.round(j.reduce((a,x)=>a+x.c,0)/n*100)+'% certas':'ainda sem jogos']});
  mostra(`<div class="bar"><button class="pill" id="sair">← Início</button><b>Ano letivo ${u.al}</b></div><h2>As minhas áreas</h2>
  <div class="card">${AREAS.map((a,k)=>`<div class="item"><b>${a}</b><span>${p?`Entrada ${p.res[k][0]} de ${p.res[k][1]} · agora `:''}${u.res[k][0]} de ${u.res[k][1]}</span><div class="track"><i style="width:${u.res[k][0]/u.res[k][1]*100}%"></i></div></div>`).join('')}
  <p>Total: ${p?`entrada ${tot(p)}, agora `:''}<b>${tot(u)} de 24</b>. Uma diferença de 1 resposta numa área pode ser só sorte ou cansaço.</p></div>
  ${treinar.length?`<div class="card"><h3>A trabalhar a seguir</h3>${treinar.map(k=>`<p><b>${AREAS[k]}:</b> ${DICAS[k]}</p>`).join('')}</div>`:''}
  <div class="card"><h3>Nas matérias</h3>${salas.map(([n,v])=>`<div class="item"><b>${n}</b><span>${v}</span></div>`).join('')}</div>
  <p>Isto orienta o estudo. Não é um teste de QI nem um diagnóstico.</p>`);
  el('#sair',voltar);
}
/* à entrada é opcional; depois do primeiro jogo passa a obrigatória */
const DESDE=new Date(2027,0,1).getTime();
const desde=()=>Math.max(DESDE,new Date(+letivo().slice(0,4),8,1).getTime());
const jogou=()=>(save.jogou||0)>=desde()||(save.log||[]).some(x=>x.d>=desde());
window.Avaliacao={cartao,comecar,relatorio,pendente:()=>estado().due==='entrada'&&jogou()};
})();
