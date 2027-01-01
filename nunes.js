/* Pedro Nunes em desenho. g: 0 livre, 1 a 4 cada vez mais gelado. */
function nunes(h, g = 1) {
  const L = 'stroke="#1a1c3a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const feliz = h === 'feliz', medo = h === 'medo' || h === 'zanga';
  const gelo = g ? `<path d="M24 200 V${[0, 150, 112, 74, 14][g]} L52 ${[0, 138, 100, 62, 4][g]} L78 ${[0, 152, 114, 76, 16][g]} L110 ${[0, 136, 98, 58, 2][g]} L142 ${[0, 150, 112, 72, 12][g]} L176 ${[0, 140, 102, 64, 6][g]} V200Z" fill="#bfe9ff" opacity=".55" stroke="#5aa9d6" stroke-width="3"/>` : '';
  return `<g><path d="M40 200 Q48 146 100 144 Q152 146 160 200Z" fill="#2f3a6b" ${L}/><path d="M74 148 L100 172 L126 148" fill="#fff" ${L}/>
  <ellipse cx="100" cy="98" rx="44" ry="52" fill="${g > 2 ? '#d5e4f2' : '#f2c9a8'}" ${L}/>
  <path d="M52 74 Q52 32 100 32 Q148 32 148 74 Q124 62 100 62 Q76 62 52 74Z" fill="#8a2f3f" ${L}/><circle cx="140" cy="38" r="9" fill="#ffd23f" ${L}/>
  <path d="M58 106 Q60 174 100 178 Q140 174 142 106 Q128 132 112 128 Q100 122 88 128 Q72 132 58 106Z" fill="#c9ced9" ${L}/>
  <circle cx="82" cy="90" r="${medo ? 9 : 6}" fill="#fff" ${L}/><circle cx="118" cy="90" r="${medo ? 9 : 6}" fill="#fff" ${L}/><circle cx="82" cy="91" r="3" fill="#1a1c3a"/><circle cx="118" cy="91" r="3" fill="#1a1c3a"/>
  <path d="M70 ${medo ? 78 : 76} Q82 ${medo ? 68 : 72} 92 78 M130 ${medo ? 78 : 76} Q118 ${medo ? 68 : 72} 108 78" fill="none" stroke="#7d838f" stroke-width="5" stroke-linecap="round"/>
  <path d="M99 94 Q92 112 100 114" fill="none" ${L}/>
  <path d="${feliz ? 'M86 134 Q100 152 114 134Z' : medo ? 'M90 142 Q100 132 110 142 Q100 156 90 142Z' : 'M88 140 Q100 146 112 140'}" fill="${feliz || medo ? '#6a2530' : 'none'}" ${L}/>
  ${h === 'ideia' ? `<path d="M158 196 L176 112 M158 112 L190 120 L164 158Z" fill="none" ${L}/>` : ''}
  ${gelo}</g>`;
}
const retratoNunes = (h, g) => `<svg viewBox="0 0 200 200" role="img" aria-label="Pedro Nunes${g ? ' no gelo' : ' livre'}">${nunes(h, g)}</svg>`;
const geloDe = (erros, vidas) => erros ? 1 + Math.min(3, Math.ceil(erros / vidas * 3)) : 1;

function cenaNunes(k, erros, abertas, total, h, vidas) {
  const cores = ['#1f5673', '#2a6f8f', '#33507a', '#4a6a99', '#1f6a70', '#3d5a6b', '#5b4a80', '#2f6b5f', '#37508a', '#16425b'];
  const luzes = Array.from({ length: total }, (_, i) => `<circle cx="${304 + (i % 4) * 22}" cy="${112 + (i / 4 | 0) * 24}" r="8" fill="${i < abertas ? '#58e07a' : '#1d3547'}" stroke="#000" stroke-width="2"/>`).join('');
  const neve = Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 59) % 210}" r="${2 + i % 3}" fill="#fff" opacity=".6"/>`).join('');
  return `<div class="cena"><svg viewBox="0 0 400 250" role="img" aria-label="Pedro Nunes preso no gelo. Cadeados abertos: ${abertas} de ${total}. Erros: ${erros} de ${vidas}.">
  <rect width="400" height="250" fill="${cores[k % 10]}"/>${neve}<path d="M0 214 Q100 204 200 214 T400 214 V250 H0Z" fill="#e8f6ff"/>
  <path d="M290 214V70Q335 30 380 70V214Z" fill="#7fb7d9" stroke="#000" stroke-width="4"/>${luzes}<text x="335" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">SAÍDA</text>
  <g transform="translate(18 24)"><rect width="62" height="60" rx="6" fill="#fff" stroke="#000" stroke-width="3"/><text x="31" y="24" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#1a1c3a">gelo</text><text x="31" y="50" text-anchor="middle" font-size="22" font-weight="800" font-family="sans-serif" fill="#1763c6">${erros}/${vidas}</text></g>
  <g transform="translate(96 30) scale(.92)">${nunes(h, erros >= vidas ? 4 : geloDe(erros, vidas))}</g></svg></div>`;
}
const nonio = () => `<svg class="epopeia" viewBox="0 0 100 100" role="img" aria-label="Taça do Nónio"><path d="M26 14H74V36Q74 62 50 64Q26 62 26 36Z M42 62H58L55 76H45Z M30 76H70V90H30Z" fill="#ffc61a" stroke="#1a1c3a" stroke-width="3"/><path d="M26 20H12Q12 44 30 46M74 20H88Q88 44 70 46" fill="none" stroke="#ffc61a" stroke-width="6"/><path d="M36 44 A16 16 0 0 1 64 44Z M50 44 L58 32" fill="#fff" stroke="#1a1c3a" stroke-width="2.5"/></svg>`;
