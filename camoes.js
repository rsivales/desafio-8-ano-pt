/* Camões em desenho. z: 0 curado, 1 a 4 cada vez mais zombie e esfomeado. */
function camoes(h, z = 1) {
  const L = 'stroke="#1a1c3a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const v = Math.max(0, Math.min(z, 4)), feliz = h === 'feliz', medo = h === 'medo';
  const pele = ['#f2c9a8', '#cddcaf', '#b5d28c', '#9cc46f', '#86b355'][v];
  const boca = v === 4 ? 'M72 130 Q100 118 128 130 Q122 168 100 168 Q78 168 72 130Z' : v === 3 ? 'M80 134 Q100 124 120 134 Q114 158 100 158 Q86 158 80 134Z'
    : v ? (feliz ? 'M84 134 Q100 152 116 134Z' : 'M86 142 q7 -8 14 0 q7 8 14 0') : 'M86 136 Q100 150 114 136';
  const gola = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${58 + i * 12}" cy="${164 + (i > 1 && i < 6 ? 6 : 0)}" r="11" fill="#fff" ${L}/>`).join('');
  return `<g>
  <path d="M36 200 Q44 156 100 154 Q156 156 164 200Z" fill="#7a2338" ${L}/>
  <path d="M54 92 Q50 44 100 42 Q150 44 146 92 Q150 120 138 126 L62 126 Q50 120 54 92Z" fill="#7a4b2a" ${L}/>
  <ellipse cx="100" cy="104" rx="42" ry="54" fill="${pele}" ${L}/>
  <path d="M58 82 Q66 46 100 48 Q136 46 142 82 Q122 62 100 68 Q78 62 58 82Z" fill="#7a4b2a" ${L}/>
  <path d="M60 58 q10 -26 24 -16 q16 -22 32 0 q14 -10 24 16" fill="none" stroke="#2f7d46" stroke-width="7" stroke-linecap="round"/>
  ${[62, 76, 90, 110, 124, 138].map((x, i) => `<ellipse cx="${x}" cy="${[52, 40, 36, 36, 40, 52][i]}" rx="9" ry="5" transform="rotate(${x < 100 ? -35 : 35} ${x} ${[52, 40, 36, 36, 40, 52][i]})" fill="#46a564" ${L}/>`).join('')}
  <circle cx="82" cy="98" r="${v > 2 || medo ? 10 : 7}" fill="${v > 2 ? '#ffe94a' : '#fff'}" ${L}/><circle cx="83" cy="99" r="${v > 2 ? 2.5 : 3.5}" fill="#1a1c3a"/>
  <path d="M104 92 q14 -8 28 0 q-2 20 -14 20 q-12 0 -14 -20Z M106 94 L66 70 M130 94 L142 88" fill="#1a1c3a" ${L}/>
  <path d="${v > 2 ? 'M68 80 L94 90' : medo ? 'M70 86 L90 78' : 'M70 84 Q81 78 92 83'}" fill="none" stroke="#5a3418" stroke-width="5" stroke-linecap="round"/>
  <path d="M99 102 Q93 120 98 123 L106 122" fill="none" stroke="#1a1c3a" stroke-width="2.5" stroke-linecap="round"/>
  ${v > 3 ? '' : '<path d="M72 130 Q86 118 100 126 Q114 118 128 130 Q112 130 100 132 Q88 130 72 130Z" fill="#6b3f22"/>'}
  <path d="${boca}" fill="${v > 2 || (feliz && v) ? '#4a1420' : 'none'}" ${L}/>
  ${v > 2 ? `<path d="M86 ${v === 4 ? 126 : 130} l7 1 -3 10z M108 ${v === 4 ? 126 : 130} l7 -1 -2 11z" fill="#fff" stroke="#1a1c3a" stroke-width="1.5"/><path d="M114 156 q-2 16 3 17 q5 -1 1 -17" fill="#9fdcff" stroke="#1a1c3a" stroke-width="1.5"/>` : ''}
  <path d="M86 150 Q100 164 114 150 Q110 168 100 176 Q90 168 86 150Z" fill="#6b3f22" ${v > 2 ? 'opacity="0"' : L}/>
  ${v ? '<path d="M60 112 l18 8 M63 118 l4 -8 M70 121 l4 -8" fill="none" stroke="#1a1c3a" stroke-width="2.5"/>' : ''}
  ${v > 1 ? '<ellipse cx="82" cy="100" rx="15" ry="13" fill="#4d6b3a" opacity=".3"/><path d="M118 130 l14 -4 M121 124 l3 9 M128 122 l3 9" fill="none" stroke="#1a1c3a" stroke-width="2.5"/>' : ''}
  ${gola}
  ${h === 'ideia' ? `<path d="M168 196 Q150 150 190 104 Q188 140 176 168Z" fill="#fff" ${L}/><path d="M168 196 L186 116" fill="none" stroke="#1a1c3a" stroke-width="2"/>` : ''}
  </g>`;
}
const retratoCamoes = (h, z) => `<svg viewBox="0 0 200 200" role="img" aria-label="Camões${z === 0 ? ' curado' : ' zombie'}">${camoes(h, z)}</svg>`;

/* quanto mais erros, mais zombie */
const fomeCamoes = (erros, vidas) => erros ? 1 + Math.min(3, Math.ceil(erros / vidas * 3)) : 1;

/* A sala: porta com cadeados, o Camões, a barriga a dar horas e as doses de soro já ganhas */
function cenaCamoes(k, erros, abertas, total, h, vidas, doses) {
  const cores = ['#5b3f63', '#2f5d46', '#3f4f7a', '#6d4a2f', '#1f6a7a', '#54708a', '#7a3f5a', '#8a3b2e', '#3d5a6b', '#35602f'];
  const luzes = Array.from({ length: total }, (_, i) => `<circle cx="${304 + (i % 4) * 22}" cy="${112 + (i / 4 | 0) * 24}" r="8" fill="${i < abertas ? '#58e07a' : '#3a2a20'}" stroke="#000" stroke-width="2"/>`).join('');
  const fundo = Array.from({ length: 18 }, (_, i) => `<text x="${(i * 71) % 390}" y="${24 + (i * 53) % 180}" font-size="22" fill="#fff" opacity=".1">${'❦✶♪✒'[i % 4]}</text>`).join('');
  const fome = erros / vidas;
  return `<div class="cena"><svg viewBox="0 0 400 250" role="img" aria-label="Camões zombie preso na sala. Cadeados abertos: ${abertas} de ${total}. Erros: ${erros} de ${vidas}.">
  <rect width="400" height="250" fill="${cores[k % 10]}"/>${fundo}<path d="M0 214H400V250H0Z" fill="#2a1f2b"/>
  <path d="M290 214V70Q335 30 380 70V214Z" fill="#6d4c33" stroke="#000" stroke-width="4"/>${luzes}
  <text x="335" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">SAÍDA</text>
  <g transform="translate(14 22)"><rect width="78" height="62" rx="8" fill="#fff" stroke="#000" stroke-width="3"/><text x="39" y="22" text-anchor="middle" font-size="13" font-family="sans-serif" fill="#1a1c3a">fome ${erros}/${vidas}</text><rect x="9" y="32" width="60" height="16" rx="8" fill="#e4e4ee" stroke="#000" stroke-width="2"/><rect x="9" y="32" width="${60 * Math.max(.08, fome)}" height="16" rx="8" fill="${fome > .5 ? '#c8243f' : fome ? '#f2a01c' : '#58b86a'}"/></g>
  <g transform="translate(96 30) scale(.94)"><g class="${erros >= vidas ? 'ataque' : erros ? 'treme' : ''}">${camoes(h, fomeCamoes(erros, vidas))}</g></g>
  ${erros ? `<g transform="translate(20 100)"><rect width="66" height="26" rx="13" fill="#fff" stroke="#000" stroke-width="2"/><text x="33" y="18" text-anchor="middle" font-size="13" font-weight="800" font-family="sans-serif" fill="#1a1c3a">${erros > 1 ? 'GRRAU!' : 'roooonc'}</text></g>` : ''}
  <g transform="translate(14 160)"><path d="M14 4h18v14l12 26q3 9-8 9H10q-11 0-8-9l12-26z" fill="#eaf8ff" stroke="#000" stroke-width="3"/><path d="M${12 - doses / 2} ${48 - doses * 2.6}h${22 + doses} L40 48H6z" fill="#a06bff" opacity="${doses ? 1 : 0}"/><text x="23" y="70" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#fff">soro ${doses}/10</text></g>
  </svg></div>`;
}

/* Sala perdida: dentadas no ecrã, sem sangue */
function dentada() {
  const d = document.createElement('div'); d.className = 'sangue'; d.setAttribute('aria-hidden', 'true');
  const marca = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>` + Array.from({ length: 10 }, (_, i) => `<circle cx="${x + Math.cos(i * .63) * r}" cy="${y + Math.sin(i * .63) * r}" r="${r / 4}"/>`).join('');
  d.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><g fill="#3d2352">${marca(4, 8, 17)}${marca(96, 26, 20)}${marca(10, 90, 19)}${marca(88, 96, 16)}</g></svg><b>NHAC!</b>`;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

/* Os Lusíadas, Canto I, primeira estrofe (domínio público) */
const POEMA = ['As armas e os barões assinalados,', 'Que da ocidental praia Lusitana,', 'Por mares nunca de antes navegados,', 'Passaram ainda além da Taprobana,',
  'Em perigos e guerras esforçados,', 'Mais do que prometia a força humana,', 'E entre gente remota edificaram', 'Novo Reino, que tanto sublimaram;'];

const tacaEpopeia = () => `<svg class="epopeia" viewBox="0 0 200 220" role="img" aria-label="Taça da Epopeia">
  <path d="M50 30h100v34q0 52-50 62q-50-10-50-62z" fill="#ffc61a" stroke="#000" stroke-width="4"/>
  <path d="M50 44H26q-2 40 34 46M150 44h24q2 40-34 46" fill="none" stroke="#e0a400" stroke-width="9" stroke-linecap="round"/>
  <path d="M90 126h20v34H90z" fill="#e0a400" stroke="#000" stroke-width="4"/><path d="M56 160h88v30H56z" fill="#7a2338" stroke="#000" stroke-width="4"/>
  <text x="100" y="180" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="sans-serif">EPOPEIA</text>
  <path d="M68 56q10-10 32 2q22-12 32-2v34q-10-10-32 2q-22-12-32-2z M100 58v34" fill="#fff" stroke="#000" stroke-width="3"/>
  ${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${30 + i * 9}" cy="${28 - i * 6}" rx="11" ry="6" transform="rotate(${-55 + i * 14} ${30 + i * 9} ${28 - i * 6})" fill="#46a564" stroke="#000" stroke-width="2"/><ellipse cx="${170 - i * 9}" cy="${28 - i * 6}" rx="11" ry="6" transform="rotate(${55 - i * 14} ${170 - i * 9} ${28 - i * 6})" fill="#46a564" stroke="#000" stroke-width="2"/>`).join('')}</svg>`;

/* Final: a injeção, o Camões curado, o poema e a taça */
const curaCamoes = nome => `<div class="card center soro" style="width:100%"><h3>O soro fez efeito!</h3>
  <div class="muda"><div class="antes">${retratoCamoes('medo', 4)}</div><div class="depois">${retratoCamoes('ideia', 0)}</div></div>
  <svg class="seringa" viewBox="0 0 160 40" aria-hidden="true"><path d="M2 20h30M32 8h86v24H32zM118 20h22M140 8v24M14 20H2" fill="#eaf8ff" stroke="#1a1c3a" stroke-width="4"/><path d="M34 10h56v20H34z" fill="#a06bff"/></svg>
  <p class="poema">${POEMA.join('<br>')}</p><p><small>Luís de Camões, Os Lusíadas, Canto I</small></p>
  <button class="ver" data-a="poema">▶ Ouvir o Camões outra vez</button>
  <p><b>Estou curado! Venceste a tua epopeia${nome}.</b></p>${tacaEpopeia()}<h3>Taça da Epopeia</h3></div>`;
