/* Madame Curie em desenho. estado: 0 humana, 1 a 3 cada vez mais vampira. humor: ola, ideia, feliz, medo */
const L_ = 'stroke="#1a1c3a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

function curie(h, estado = 0) {
  const v = Math.min(estado, 3), feliz = h === 'feliz' && !v, medo = h === 'medo' && !v;
  const pele = ['#f2c9a8', '#e6d2c4', '#cfc6d6', '#b9b6cf'][v];
  const cabelo = v === 3 ? '#4a3d55' : '#b9b4ae';
  const sobr = v ? 'M70 74 L92 84 M130 74 L108 84' : medo ? 'M70 78 L90 70 M130 78 L110 70' : 'M70 76 Q81 70 92 75 M108 75 Q119 70 130 76';
  const boca = v === 3 ? 'M76 126 Q100 118 124 126 Q114 156 100 156 Q86 156 76 126Z'
    : v ? 'M86 132 Q100 126 114 132' : medo ? 'M91 132 Q100 126 109 132 Q100 144 91 132Z' : feliz ? 'M84 128 Q100 148 116 128Z' : 'M89 132 Q100 139 111 132';
  const presas = !v ? '' : v === 3 ? '<path d="M84 125 l5 17 6-19Z M105 123 l6 19 5-17Z" fill="#fff" stroke="#1a1c3a" stroke-width="1.5"/><path d="M88 142 q-3 8 1 9 q4-1 1-9 M112 142 q-3 12 1 13 q4-1 1-13" fill="#c1121f"/>'
    : `<path d="M90 130 l3 ${v * 5} 4 -${v * 5 + 1}Z M103 129 l4 ${v * 5 + 1} 3 -${v * 5}Z" fill="#fff" stroke="#1a1c3a" stroke-width="1.5"/>`;
  return `<g>
  ${v === 3 ? `<path d="M22 200 L34 96 L70 150 L130 150 L166 96 L178 200Z" fill="#7a0d1e" ${L_}/>` : ''}
  <path d="M40 200 Q46 152 100 148 Q154 152 160 200Z" fill="${v === 3 ? '#14111f' : '#2e3350'}" ${L_}/>
  <path d="M84 148 h32 v12 h-32z" fill="#e8e4da" ${L_}/><circle cx="100" cy="167" r="6" fill="#ffd23f" ${L_}/>
  <circle cx="100" cy="34" r="22" fill="${cabelo}" ${L_}/>
  <path d="M48 112 Q30 92 46 70 Q42 44 70 42 Q84 26 104 34 Q132 28 142 50 Q166 60 154 86 Q170 104 150 118 Q146 92 138 78 Q112 66 100 56 Q88 68 62 78 Q56 96 48 112Z" fill="${cabelo}" ${L_}/>
  <path d="M100 56 Q128 72 140 86 Q146 130 118 146 Q100 156 82 146 Q54 130 60 86 Q72 72 100 56Z" fill="${pele}" ${L_}/>
  <path d="M62 52 Q76 44 90 50 M118 46 Q132 46 140 58" fill="none" stroke="#8b857f" stroke-width="2"/>
  ${v > 1 ? '<ellipse cx="81" cy="94" rx="14" ry="11" fill="#6b4a7a" opacity=".45"/><ellipse cx="119" cy="94" rx="14" ry="11" fill="#6b4a7a" opacity=".45"/>' : ''}
  <circle cx="81" cy="91" r="${medo ? 9 : 7}" fill="${v === 3 ? '#ff2b2b' : '#fff'}" ${L_}/><circle cx="119" cy="91" r="${medo ? 9 : 7}" fill="${v === 3 ? '#ff2b2b' : '#fff'}" ${L_}/>
  <circle cx="82" cy="92" r="3" fill="${v ? '#b00016' : '#35507a'}"/><circle cx="118" cy="92" r="3" fill="${v ? '#b00016' : '#35507a'}"/>
  <path d="${sobr}" fill="none" stroke="${v === 3 ? '#1a1c3a' : '#8b857f'}" stroke-width="4" stroke-linecap="round"/>
  <path d="M99 94 Q93 112 97 116 L104 116" fill="none" stroke="#a9735c" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M70 112 q6 6 4 14 M130 112 q-6 6 -4 14" fill="none" stroke="#b58a72" stroke-width="1.5"/>
  <path d="${boca}" fill="${v === 3 || feliz || medo ? '#6e1424' : 'none'}" ${L_}/>${presas}
  ${h === 'ideia' && !v ? `<path d="M166 134 h16 v18 l14 30 q4 10 -8 10 h-28 q-12 0 -8 -10 l14 -30Z" fill="#dff7ff" ${L_}/><path d="M158 172 h32 l6 12 q2 6 -6 6 h-30 q-8 0 -5 -6Z" fill="#58e07a"/><circle cx="170" cy="162" r="4" fill="#58e07a"/><circle cx="178" cy="150" r="3" fill="#58e07a"/>` : ''}
  </g>`;
}
const retratoCurie = (h, estado) => `<svg viewBox="0 0 200 200" role="img" aria-label="Madame Curie${estado ? ' transformada em vampira' : ''}">${curie(h, estado)}</svg>`;

/* A masmorra: grades, porta com cadeados, a Curie e o frasco de soro */
function cenaCurie(k, erros, abertas, total, h, vidas) {
  const cores = ['#4a4f63', '#3f5550', '#514466', '#5a4d42', '#5c3b42', '#36475f'];
  const luzes = Array.from({ length: total }, (_, i) => `<circle cx="${304 + (i % 4) * 22}" cy="${112 + (i / 4 | 0) * 24}" r="8" fill="${i < abertas ? '#58e07a' : '#3a2a20'}" stroke="#000" stroke-width="2"/>`).join('');
  const tijolos = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<rect x="${c * 56 - (r % 2) * 28}" y="${r * 27}" width="54" height="25" rx="4" fill="#fff" opacity="${(r + c) % 3 ? .06 : .11}"/>`).join('')).join('');
  return `<div class="cena"><svg viewBox="0 0 400 250" role="img" aria-label="Madame Curie na masmorra. Cadeados abertos: ${abertas} de ${total}. Erros: ${erros} de ${vidas}.">
  <rect width="400" height="250" fill="${cores[k % 6]}"/>${tijolos}<path d="M0 214H400V250H0Z" fill="#211c26"/>
  <path d="M290 214V70Q335 30 380 70V214Z" fill="#6d4c33" stroke="#000" stroke-width="4"/>${luzes}
  <text x="335" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">SAÍDA</text>
  <g transform="translate(18 24)"><rect width="62" height="70" rx="6" fill="#fff" stroke="#000" stroke-width="3"/><text x="31" y="30" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#1a1c3a">erros</text><text x="31" y="58" text-anchor="middle" font-size="24" font-weight="800" font-family="sans-serif" fill="#c8243f">${erros}/${vidas}</text></g>
  <g transform="translate(92 34) scale(.92)"><g class="${erros >= vidas ? 'ataque' : erros ? 'treme' : ''}">${curie(h, erros)}</g></g>
  <path d="M30 108 v52 M46 108 v52 M62 108 v52 M22 118 h48 M22 152 h48" stroke="#1d1a22" stroke-width="5" stroke-linecap="round"/>
  </svg></div>`;
}

/* O ataque: ecrã com salpicos de sangue de desenho animado */
function sangue() {
  const d = document.createElement('div'); d.className = 'sangue'; d.setAttribute('aria-hidden', 'true');
  const r = (a, b) => a + Math.random() * (b - a);
  let s = '';
  for (let i = 0; i < 9; i++) {
    const x = r(5, 95), y = r(5, 75), t = r(5, 11);
    s += `<circle cx="${x}" cy="${y}" r="${t}"/>`;
    for (let j = 0; j < 7; j++) s += `<circle cx="${x + r(-t * 1.9, t * 1.9)}" cy="${y + r(-t * 1.9, t * 1.9)}" r="${r(.6, 2.6)}"/>`;
  }
  let p = '';
  for (let x = 0; x < 100; x += 7) p += `<path class="pinga" style="animation-delay:${r(0, .5)}s" d="M${x} -2 h8 v${r(8, 45)} q-4 6 -8 0z"/>`;
  d.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><g fill="#b3001b">${s}${p}</g></svg><b>NHAC!</b>`;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

/* O soro: a vampira volta a ser a cientista */
const soro = () => `<div class="card center soro"><h3>O soro da Madame Curie</h3>
  <div class="muda"><div class="antes">${retratoCurie('ola', 3)}</div><div class="depois">${retratoCurie('feliz', 0)}</div></div>
  <svg class="frasco" viewBox="0 0 60 80" aria-hidden="true"><path d="M22 6h16v20l14 36q4 12 -10 12H18Q4 74 8 62l14-36z" fill="#eaf8ff" ${L_}/><path d="M13 50h34l5 14q2 6-6 6H14q-8 0-5-6z" fill="#7be0ff"/></svg>
  <p>Uma gota de soro e a cientista está de volta. Agora já podemos recomeçar.</p></div>`;

/* Final: fora da masmorra, o cristal que brilha */
const cristal = () => `<div class="cena" style="width:100%"><svg viewBox="0 0 400 250" role="img" aria-label="A Madame Curie fora da masmorra, ao lado de um cristal radioativo que brilha">
  <rect width="400" height="250" fill="#0f1c3f"/>${[[30, 30], [80, 60], [140, 24], [210, 46], [300, 28], [360, 70], [250, 20]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="2" fill="#fff"/>`).join('')}
  <path d="M0 250V60h90q34 20 34 80v74H400v36z" fill="#2b2f42"/><path d="M26 214V118q26-30 52 0v96z" fill="#0b0d18" stroke="#000" stroke-width="3"/>
  <path d="M0 214H400V250H0Z" fill="#1f3a30"/>
  <g transform="translate(100 62) scale(.77)">${curie('feliz', 0)}</g>
  <g class="brilho"><circle cx="315" cy="166" r="56" fill="#58e07a" opacity=".18"/><circle cx="315" cy="166" r="36" fill="#58e07a" opacity=".25"/></g>
  <path d="M315 116l20 40-8 58h-24l-8-58z M290 160l12 14v40h-18l-6-34z M340 156l-12 18v40h20l6-36z" fill="#8dffb0" stroke="#0b3d22" stroke-width="3" stroke-linejoin="round"/>
  <path d="M315 116v98" stroke="#fff" stroke-width="2" opacity=".7"/>
  </svg></div>`;
