/* Contas, registo do progresso e ranking. A chave abaixo é pública: as tabelas só se leem pelas funções do servidor. */
const SB_URL = 'https://oaudxgofhrazmecxzebc.supabase.co';
const SB_KEY = 'sb_publishable_M9HwbmWlzkSt2WinNKI_zQ_A5ET3JIo';
const KEY = 'desafio-8ano-v1', SESSAO = 'desafio-conta';

const ler = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
const escrever = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };

async function rpc(nome, args) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${nome}`, { method: 'POST', headers: { apikey: SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error('servidor ' + r.status);
  return r.status === 204 ? null : r.json();
}

let conta = ler(SESSAO); /* {token, alcunha}, ou {convidado:true} */
const chave = () => conta && conta.token ? KEY + ':' + conta.alcunha.toLowerCase() : KEY;
const novo = () => ({ cups: {}, medals: {}, best: {}, log: [], lost: {}, mode: 'treino', som: true, musica: true, vampira: false, rec: {}, aval: [], t: 0 });

/* junta dois registos (iPad e servidor) sem perder nada */
function juntar(a, b) {
  a = { ...novo(), ...a }; b = { ...novo(), ...b };
  const [velho, fresco] = (a.t || 0) <= (b.t || 0) ? [a, b] : [b, a];
  const max = (x, y) => { const o = { ...x }; for (const k in y) o[k] = Math.max(o[k] || 0, y[k]); return o };
  const log = new Map([...(a.log || []), ...(b.log || [])].map(x => [x.d + x.id, x]));
  return { ...velho, ...fresco, cups: max(a.cups, b.cups), best: max(a.best, b.best), medals: { ...a.medals, ...b.medals },
    lost: { ...a.lost, ...b.lost }, aval: [...new Map([...(a.aval || []), ...(b.aval || [])].map(x => [x.d, x])).values()].sort((x, y) => x.d - y.d), rec: max(a.rec, b.rec), oficina: [...new Set([...(a.oficina || []), ...(b.oficina || [])])], lab: [...new Set([...(a.lab || []), ...(b.lab || [])])], log: [...log.values()].sort((x, y) => x.d - y.d).slice(-300) };
}
