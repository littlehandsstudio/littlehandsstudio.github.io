{
const $ = id => document.getElementById(id);
const TXT = {
 pt: { conhecer: 'Conhecer o jogo', loja: 'Google Play', logoEstudio: 'Logo do estúdio', logoJogo: 'Logo de ', copiado: 'Copiado' },
 en: {
  nJogos: 'Games', nEstudio: 'Studio', nContato: 'Contact',
  h1: 'Little hands, big plans.', sub: 'We are an independent Brazilian studio. We make mobile games, each with a world of its own.', ver: 'See the games',
  jT: 'Our games', conhecer: 'Explore the game', loja: 'Google Play',
  eT: 'The studio', eP: 'Little Hands Studio is small, independent and made in Brazil. We draw, code and test every game on the phone, which is where it will be played.',
  iT: 'Press and creators', iP: 'Feel free to use these files in videos, articles and streams.', logoEstudio: 'Studio logo', logoJogo: 'Logo: ',
  cT: 'Talk to us', cP: 'Found a bug, want to make a video or have an idea? Write to us.', copiar: 'Copy', copiado: 'Copied', priv: 'Privacy policy'
 },
 es: {
  nJogos: 'Juegos', nEstudio: 'Estudio', nContato: 'Contacto',
  h1: 'Manos pequeñas, planes grandes.', sub: 'Somos un estudio brasileño independiente. Creamos juegos de celular, cada uno con su propio mundo.', ver: 'Ver los juegos',
  jT: 'Nuestros juegos', conhecer: 'Conocer el juego', loja: 'Google Play',
  eT: 'El estudio', eP: 'Little Hands Studio es pequeño, independiente y hecho en Brasil. Dibujamos, programamos y probamos cada juego en el celular, que es donde se va a jugar.',
  iT: 'Prensa y creadores', iP: 'Puedes usar estos archivos en videos, notas y transmisiones.', logoEstudio: 'Logo del estudio', logoJogo: 'Logo de ',
  cT: 'Habla con nosotros', cP: '¿Encontraste un error, quieres hacer un video o tienes una idea? Escríbenos.', copiar: 'Copiar', copiado: 'Copiado', priv: 'Política de privacidad'
 }
};
Site.iniciar(TXT, () => {
 const t = Site.txt;
 $('estante').innerHTML = JOGOS.map(j => `<article style="--fundo:${j.fundo}"><img class="capa" src="${j.capa}" width="1600" height="900" alt=""><div class="sobre"><h3><img src="${j.logo}" alt="${j.nome}"></h3><p>${j[Site.lingua]}</p><div class="acoes"><a class="botao" href="${j.pagina}">${t.conhecer}</a><a class="outro" href="${j.loja}">${t.loja}</a></div></div></article>`).join('');
 $('arquivos').innerHTML = `<li><a href="assets/marca/little-hands-studio.png" target="_blank" rel="noopener">${t.logoEstudio}</a></li>` + JOGOS.map(j => `<li><a href="${j.logoImprensa}" target="_blank" rel="noopener">${t.logoJogo}${j.nome}</a></li>`).join('');
});
$('copiar').onclick = async e => {
 try { await navigator.clipboard.writeText('littlehands.gg@gmail.com'); e.target.textContent = Site.txt.copiado; } catch {}
};

/* ---------- a mão da abertura: cada dedo estica na direção do ponteiro; tocar faz som ---------- */
const mao = $('mao'), NS = 'http://www.w3.org/2000/svg';
const DEDOS = [
 { x: 608, y: 236, nota: 392, d: s => `M574 ${262 - s} 608 ${236 - s} 642 ${262 - s}V610L830 723V816L574 662Z` },
 { x: 702, y: 72, nota: 523.25, d: s => `M668 ${98 - s} 702 ${72 - s} 736 ${98 - s}V615L668 574Z` },
 { x: 796, y: 43, nota: 587.33, d: s => `M762 ${69 - s} 796 ${43 - s} 830 ${69 - s}V672L762 631Z` },
 { x: 890, y: 96, nota: 659.25, d: s => `M856 ${122 - s} 890 ${96 - s} 924 ${122 - s}V361L856 320Z` },
 { x: 1055, y: 316, nota: 783.99, d: s => `M856 362 924 403V545H968V424L${1020 + s * .4} ${318 - s * .9} ${1082 + s * .4} ${314 - s * .9} ${1090 + s * .4} ${329 - s * .9} 1038 466V706L968 748V620H924V776L856 817Z` }
].map(o => {
 const p = document.createElementNS(NS, 'path'); p.setAttribute('d', o.d(0)); p.setAttribute('fill', 'url(#metal)'); mao.append(p);
 return { ...o, p, s: 0, v: 0, salto: 0 };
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
DEDOS.forEach(o => o.p.addEventListener('pointerdown', () => { o.salto = 1; toca(o.nota); }));

if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
 const area = $('inicio');
 let px = null, visto = 0, naTela = true, antes = 0;
 area.addEventListener('pointermove', e => {
  const r = mao.getBoundingClientRect(); px = 548 + (e.clientX - r.left) / r.width * 574; visto = performance.now();
 });
 const quadro = t => {
  if (!naTela) return;
  const dt = Math.min(.033, (t - antes) / 1000 || .016); antes = t;
  const guiado = px !== null && t - visto < 2500, onda = (t / 1000) % 5;
  DEDOS.forEach((o, i) => {
   let alvo = guiado ? Math.max(0, 1 - Math.abs(px - o.x) / 190) * 96 : Math.max(0, 1 - Math.abs(onda - .4 - i * .16) / .3) * 60;
   if (o.salto > 0) { alvo = 120; o.salto -= dt * 6; }
   o.v += ((alvo - o.s) * 190 - o.v * 15) * dt; o.s += o.v * dt;
   o.p.setAttribute('d', o.d(o.s.toFixed(1)));
  });
  requestAnimationFrame(quadro);
 };
 new IntersectionObserver(([e]) => { const era = naTela; naTela = e.isIntersecting; if (naTela && !era) requestAnimationFrame(quadro); }).observe(area);
 requestAnimationFrame(quadro);
}
}
