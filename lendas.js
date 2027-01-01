/* A Sala dos Cavaleiros: abre quando se ganham todas as salas de todas as matérias do ano. */
const CAVALEIROS = {
  racionais: ['Sir Aritmo', 'guardião dos Números', '#1763c6', '÷'],
  fq: ['Dama Átoma', 'guardiã dos Elementos', '#17655a', '⚛'],
  pt: ['Dom Verso', 'guardião das Palavras', '#8a2f6b', '✒'],
  m3: ['Sir Nónio', 'guardião das Contas', '#c8243f', '×']
};
const venceuTudo = () => { const l = materias(); return l.length > 0 && l.every(M => M.missoes.every(s => save.cups[s.id])) };
/* uma vez ganha, a sala não volta a fechar, mesmo que mais tarde entrem matérias novas */
const lendaDe = () => (save.lenda || {})[conta.ano];
function abrirSala() {
  if (lendaDe() || !venceuTudo()) return;
  save.lenda = { ...save.lenda, [conta.ano]: Date.now() }; persist();
}
function cavaleiro(cor, sinal) {
  const L = 'stroke="#1a1c3a" stroke-width="3" stroke-linejoin="round"';
  return `<svg viewBox="0 0 100 150" aria-hidden="true"><path d="M26 66 L12 140 H88 L74 66Z" fill="${cor}" ${L}/><path d="M32 70 H68 L72 116 H28Z" fill="#b9c0cc" ${L}/><path d="M36 116 V146 H47 V120 H53 V146 H64 V116Z" fill="#8d93a3" ${L}/>
  <path d="M30 42 Q30 16 50 16 Q70 16 70 42 V66 H30Z" fill="#d8dbe2" ${L}/><path d="M36 40 H64 V48 H36Z M48 48 H52 V62 H48Z" fill="#1a1c3a"/><path d="M50 16 Q52 0 74 6 Q62 10 60 20Z" fill="${cor}" ${L}/>
  <path d="M8 76 H36 V96 Q36 114 22 122 Q8 114 8 96Z" fill="#ffd23f" ${L}/><text x="22" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="${cor}">${sinal}</text>
  <path d="M84 20 L90 32 V100 H78 V32Z" fill="#eef2f7" ${L}/><path d="M72 100 H96 V108 H72Z M81 108 H87 V124 H81Z" fill="#ffc61a" ${L}/></svg>`;
}
function monumento(nome, quando) {
  const t = (y, s, txt) => `<text x="160" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="#3a2f10" font-family="Georgia,serif">${txt}</text>`;
  return `<svg class="monumento" viewBox="0 0 320 250" role="img" aria-label="Monumento com o nome ${nome}"><path d="M160 4 L178 44 H142Z" fill="#ffc61a" stroke="#1a1c3a" stroke-width="3"/>
  <path d="M40 220 V80 Q40 44 160 44 Q280 44 280 80 V220Z" fill="#d9cfae" stroke="#1a1c3a" stroke-width="4"/><path d="M20 220 H300 V246 H20Z" fill="#a99d78" stroke="#1a1c3a" stroke-width="4"/>
  ${t(86, 15, 'Em honra e memória')}${t(108, 13, 'de quem venceu todas as salas')}${t(148, 30, nome)}${t(178, 13, 'Cavaleiro do Poder Universal')}${t(204, 12, new Date(quando).toLocaleDateString('pt-PT'))}</svg>`;
}
function verSalaLendas() {
  const nome = esc(conta.alcunha || 'Visitante'), lista = materias().map(M => CAVALEIROS[M.id]).filter(Boolean);
  return topbar() + `<div class="center lendas"><h2>A Sala dos Cavaleiros do Poder Universal</h2>
  <div class="cavaleiros">${lista.map(([n, titulo, cor, sinal]) => `<figure>${cavaleiro(cor, sinal)}<figcaption><b>${n}</b><small>${titulo}</small></figcaption></figure>`).join('')}</div>
  ${monumento(nome, lendaDe())}
  <div class="card"><p>“Aqui ficam os nomes de quem não desistiu. Errou, voltou a tentar e aprendeu. Os Cavaleiros recebem-te como igual, <b>${nome}</b>.”</p></div>
  <div class="card"><h3>Novo patamar desbloqueado: Lendário</h3><p>No jogo do castelo ganhaste um herói novo, o <b>Cavaleiro</b>, e podes ligar o <b>Patamar Lendário</b>: só perguntas difíceis, vilões mais rápidos e pontos a dobrar.</p>
  <button class="go" data-a="cx" data-v="abrir" data-i="salto">Ir para o castelo</button></div></div>`;
}
