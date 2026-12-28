{
const $ = id => document.getElementById(id);
const TXT = {
 pt: { conhecer: 'Conhecer o jogo', loja: 'Google Play', copiado: 'Copiado' },
 en: {
  nJogos: 'Games', nEstudio: 'Studio', nContato: 'Contact',
  h1: 'Little hands? In name only.', sub: 'We are an independent Brazilian studio. We make games, each with a world of its own.', ver: 'See the games',
  jT: 'Our games', conhecer: 'Explore the game', loja: 'Google Play',
  eT: 'The studio', eP: 'Little Hands comes from Mãozinha, “little hand” in Portuguese, the nickname of the person who founded the studio. The irony: those hands are huge.',
  eP2: 'We are independent and made in Brazil. We draw, code and test every game ourselves, from the first sketch to launch.',
  cT: 'Talk to us', cP: 'Found a bug, want to make a video or have an idea? Write to us.', copiar: 'Copy', copiado: 'Copied', priv: 'Privacy policy'
 },
 es: {
  nJogos: 'Juegos', nEstudio: 'Estudio', nContato: 'Contacto',
  h1: '¿Manos pequeñas? Solo en el nombre.', sub: 'Somos un estudio brasileño independiente. Creamos juegos, cada uno con su propio mundo.', ver: 'Ver los juegos',
  jT: 'Nuestros juegos', conhecer: 'Conocer el juego', loja: 'Google Play',
  eT: 'El estudio', eP: 'Little Hands viene de Mãozinha, “manita” en portugués, el apodo de quien creó el estudio. La ironía: tiene las manos enormes.',
  eP2: 'Somos independientes y hechos en Brasil. Dibujamos, programamos y probamos cada juego aquí, del primer boceto al lanzamiento.',
  cT: 'Habla con nosotros', cP: '¿Encontraste un error, quieres hacer un video o tienes una idea? Escríbenos.', copiar: 'Copiar', copiado: 'Copiado', priv: 'Política de privacidad'
 }
};
Site.iniciar(TXT, () => {
 const t = Site.txt;
 $('estante').innerHTML = JOGOS.map(j => `<article style="--cor:${j.cor}"><img class="capa" src="${j.capa}" width="1600" height="900" alt=""><div class="sobre"><h3><img src="${j.logo}" alt="${j.nome}"></h3><p>${j[Site.lingua]}</p><div class="acoes"><a class="botao" href="${j.pagina}">${t.conhecer}</a><a class="outro" href="${j.loja}">${t.loja}</a></div></div></article>`).join('');
});
$('copiar').onclick = async e => {
 try { await navigator.clipboard.writeText('littlehands.gg@gmail.com'); e.target.textContent = Site.txt.copiado; } catch {}
};

/* ---------- a mão da abertura: prata que reflete a luz na direção do ponteiro; tocar num dedo faz som ---------- */
const mao = $('mao'), NS = 'http://www.w3.org/2000/svg';
const DEDOS = [
 { x: 608, metal: 'prata', nota: 392, d: s => `M574 ${262 - s} 608 ${236 - s} 642 ${262 - s}V610L830 723V816L574 662Z` },
 { x: 702, metal: 'aco', nota: 523.25, d: s => `M668 ${98 - s} 702 ${72 - s} 736 ${98 - s}V615L668 574Z` },
 { x: 796, metal: 'aco', nota: 587.33, d: s => `M762 ${69 - s} 796 ${43 - s} 830 ${69 - s}V672L762 631Z` },
 { x: 890, metal: 'aco', nota: 659.25, d: s => `M856 ${122 - s} 890 ${96 - s} 924 ${122 - s}V361L856 320Z` },
 { x: 1055, metal: 'prata', nota: 783.99, d: s => `M856 362 924 403V545H968V424L${1020 + s * .4} ${318 - s * .9} ${1082 + s * .4} ${314 - s * .9} ${1090 + s * .4} ${329 - s * .9} 1038 466V706L968 748V620H924V776L856 817Z` }
].map(o => {
 const g = document.createElementNS(NS, 'g');
 const camadas = [`url(#${o.metal})`, 'url(#luz)'].map(cor => { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', cor); p.setAttribute('d', o.d(0)); g.append(p); return p; });
 camadas[1].setAttribute('stroke', 'rgb(255 255 255/.5)'); camadas[1].setAttribute('stroke-width', '1.5');
 mao.append(g);
 return { ...o, g, camadas, s: 0, v: 0, salto: 0 };
});
let som;
function toca(f) {
 try {
  som ??= new AudioContext();
  const o = som.createOscillator(), g = som.createGain(), t = som.currentTime;
  o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .7);
  o.connect(g).connect(som.destination); o.start(t); o.stop(t + .7);
 } catch {}
}
DEDOS.forEach(o => o.g.addEventListener('pointerdown', () => { o.salto = 1; toca(o.nota); }));

/* poeira de prata, como na abertura do estúdio */
const area = $('inicio'), tela = $('poeira'), c = tela.getContext('2d');
let W, H, graos = [];
function semeia() {
 const k = Math.min(devicePixelRatio || 1, 2);
 W = area.clientWidth; H = area.clientHeight; tela.width = W * k; tela.height = H * k; c.setTransform(k, 0, 0, k, 0, 0);
 const cx = W > 900 ? W * .72 : W * .5, cy = W > 900 ? H * .55 : H * .72, sorte = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
 graos = Array.from({ length: W > 900 ? 420 : 200 }, (_, i) => {
  const bolha = i % 24 === 0;
  return { x: cx + sorte() * W * .6, y: cy + sorte() * H * .75, r: bolha ? 3 + Math.random() * 6 : .5 + Math.random() * .8, a: bolha ? .06 + Math.random() * .16 : .2 + Math.random() * .6, v: 3 + Math.random() * 9, f: Math.random() * 7 };
 });
}
function pinta(t) {
 c.clearRect(0, 0, W, H); c.fillStyle = '#cdd6e8';
 for (const g of graos) {
  const y = ((g.y - t * g.v) % (H + 20) + H + 20) % (H + 20) - 10;
  c.globalAlpha = g.a * (.65 + .35 * Math.sin(t * .9 + g.f));
  c.beginPath(); c.arc(g.x + Math.sin(t * .25 + g.f) * 14, y, g.r, 0, 7); c.fill();
 }
}
semeia(); pinta(0);
new ResizeObserver(() => { if (area.clientWidth !== W || area.clientHeight !== H) { semeia(); pinta(0); } }).observe(area);

if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
 const luz = $('luz'), foco = { x: 700, y: 200 };
 let alvo = null, visto = 0, naTela = true, antes = 0;
 area.addEventListener('pointermove', e => {
  const m = mao.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); alvo = { x: p.x, y: p.y }; visto = performance.now();
 });
 const quadro = t => {
  if (!naTela) return;
  const dt = Math.min(.033, (t - antes) / 1000 || .016), guiado = alvo && t - visto < 3000; antes = t;
  /* sem ponteiro, a luz passeia devagar pela mão */
  const para = guiado ? alvo : { x: 820 + Math.cos(t / 2600) * 260, y: 330 + Math.sin(t / 1900) * 230 };
  const k = 1 - Math.exp(-dt * (guiado ? 9 : 2));
  foco.x += (para.x - foco.x) * k; foco.y += (para.y - foco.y) * k;
  luz.setAttribute('cx', foco.x.toFixed(1)); luz.setAttribute('cy', foco.y.toFixed(1));
  for (const o of DEDOS) {
   let sobe = guiado ? Math.max(0, 1 - Math.abs(alvo.x - o.x) / 170) * 34 : 0;
   if (o.salto > 0) { sobe = 70; o.salto -= dt * 6; }
   o.v += ((sobe - o.s) * 170 - o.v * 17) * dt; o.s += o.v * dt;
   const d = o.d(+o.s.toFixed(1)); if (d !== o.antes) { o.antes = d; for (const p of o.camadas) p.setAttribute('d', d); }
  }
  pinta(t / 1000);
  requestAnimationFrame(quadro);
 };
 new IntersectionObserver(([e]) => { const era = naTela; naTela = e.isIntersecting; if (naTela && !era) requestAnimationFrame(quadro); }).observe(area);
 requestAnimationFrame(quadro);
}
}
