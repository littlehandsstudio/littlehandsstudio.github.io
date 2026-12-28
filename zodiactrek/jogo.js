{
const $ = id => document.getElementById(id);
const TXT = {
 pt: {
  dicaMouse: 'Mova o mouse para guiar a fila. Cada estrela chama um herói.', dicaToque: 'Arraste para guiar a fila. Cada estrela chama um herói.', cheia: 'Fila completa! No jogo, os inimigos atiram de volta.',
  segredo: 'Ainda perdido no cosmos', segredoP: 'Encontre este signo no jogo para descobrir quem é.', oculto: 'em segredo'
 },
 en: {
  nJogo: 'The game', nHerois: 'Heroes', nModos: 'Modes',
  sub: 'A line of zodiac heroes against the whole cosmos.', baixar: 'Get it on Google Play',
  aviso: 'This page shows the new version of the game, coming soon. The store still has the previous one today.',
  lT: 'Every hero you save joins the line', lP: 'You steer the leader with your finger, and everyone behind attacks on their own. A longer line has more firepower, and more body to weave through the bullets.',
  r1: 'Rescue', r1p: 'Find the lost signs. Who you save decides how your line fights.',
  r2: 'Dodge', r2p: 'Bosses use the powers of each sign, and every strike warns on the ground before it lands.',
  r3: 'Evolve', r3p: 'Heroes grow stronger and change form. How? You find out by playing.',
  hT: 'Four have shown themselves', hP: 'The other eight signs are lost in the cosmos. They only appear when you find them in the game.',
  atq: 'Attack', pas: 'In the line', fP: 'Three forms you unlock by evolving.',
  segredo: 'Still lost in the cosmos', segredoP: 'Find this sign in the game to learn who it is.', oculto: 'secret',
  mT: 'Ways to play', m1: 'Campaign', m1p: 'Stage by stage to the bosses, one for each sign.', m2: 'Cosmic Edge', m2p: 'Pick powers and go as far as you can.',
  m3: 'Arena', m3p: 'Your line against three robot lines, for three minutes. Take the others down and keep the crown.', m4: 'Ghost Duel', m4p: 'Ninety seconds against another player’s recorded run.',
  gratis: 'Free on Android, in English, Portuguese and Spanish. Ads are optional: you only watch one if you want a bonus.', volta: 'Meet the studio', priv: 'Privacy policy',
  dicaMouse: 'Move the mouse to lead the line. Each star calls a hero.', dicaToque: 'Drag to lead the line. Each star calls a hero.', cheia: 'Full line! In the game, enemies shoot back.'
 },
 es: {
  nJogo: 'El juego', nHerois: 'Héroes', nModos: 'Modos',
  sub: 'Una fila de héroes del zodiaco contra el cosmos entero.', baixar: 'Descargar en Google Play',
  aviso: 'Esta página muestra la nueva versión del juego, que llega pronto. Hoy la tienda todavía tiene la anterior.',
  lT: 'Cada héroe salvado entra en la fila', lP: 'Guías al líder con el dedo, y los que vienen detrás atacan solos. Una fila más larga tiene más poder de fuego, y más cuerpo para esquivar las balas.',
  r1: 'Rescata', r1p: 'Encuentra los signos perdidos. A quién salvas decide cómo lucha tu fila.',
  r2: 'Esquiva', r2p: 'Los jefes usan los poderes de cada signo, y todo golpe avisa en el suelo antes de caer.',
  r3: 'Evoluciona', r3p: 'Los héroes se hacen más fuertes y cambian de forma. Cómo, lo descubres jugando.',
  hT: 'Cuatro ya se mostraron', hP: 'Los otros ocho signos están perdidos en el cosmos. Solo aparecen cuando los encuentras en el juego.',
  atq: 'Ataque', pas: 'En la fila', fP: 'Tres formas que liberas al evolucionar.',
  segredo: 'Aún perdido en el cosmos', segredoP: 'Encuentra este signo en el juego para descubrir quién es.', oculto: 'en secreto',
  mT: 'Formas de jugar', m1: 'Campaña', m1p: 'Fase a fase hasta los jefes, uno por cada signo.', m2: 'Confín Cósmico', m2p: 'Elige poderes y llega lo más lejos que puedas.',
  m3: 'Arena', m3p: 'Tu fila contra tres filas de robots, durante tres minutos. Derriba a las demás y quédate con la corona.', m4: 'Duelo Fantasma', m4p: 'Noventa segundos contra la partida grabada de otro jugador.',
  gratis: 'Gratis para Android, en español, portugués e inglés. Los anuncios son opcionales: solo ves uno si quieres un bono.', volta: 'Conoce el estudio', priv: 'Política de privacidad',
  dicaMouse: 'Mueve el mouse para guiar la fila. Cada estrella llama a un héroe.', dicaToque: 'Arrastra para guiar la fila. Cada estrella llama a un héroe.', cheia: '¡Fila completa! En el juego, los enemigos responden.'
 }
};
const toque = matchMedia('(pointer:coarse)').matches;
let heroi = 0, qtd = 5;

/* ---------- heróis: quem não tem título no herois.js aparece só em silhueta ---------- */
const arte = (h, n) => `assets/herois/${h.id}${n}.webp`;
$('lista').innerHTML = HEROIS.map(h => `<button${h.pt[1] ? '' : ' class="oculto"'} style="--cor:${h.cor}"><img src="${arte(h, 0)}" width="84" height="84" alt="" loading="lazy"><span></span></button>`).join('');
const botoes = [...$('lista').children];
function mostraHeroi() {
 const h = HEROIS[heroi], [nome, titulo, ataque, passiva] = h[Site.lingua], t = Site.txt;
 $('herois').style.setProperty('--cor', h.cor);
 $('herois').classList.toggle('escondido', !titulo);
 $('glifo').textContent = h.g + '\uFE0E';
 $('arte').src = arte(h, 0); $('arte').alt = titulo ? nome : `${nome}, ${t.oculto}`;
 $('nome').textContent = nome; $('epiteto').textContent = titulo || t.segredo;
 $('ataque').textContent = ataque || t.segredoP; $('passiva').textContent = passiva || '';
 $('formas').hidden = !titulo;
 if (titulo) $('formas').firstElementChild.innerHTML = [1, 2, 3].map(n => `<img src="${arte(h, n)}" width="92" height="92" alt="">`).join('');
 botoes.forEach((b, i) => { b.setAttribute('aria-pressed', i === heroi); b.lastChild.textContent = HEROIS[i][Site.lingua][0]; });
}
$('lista').onclick = e => { const b = e.target.closest('button'); if (b) { heroi = botoes.indexOf(b); mostraHeroi(); } };

function placar() {
 $('conta').textContent = `${qtd}/12`;
 $('dica').textContent = qtd === 12 ? Site.txt.cheia : toque ? Site.txt.dicaToque : Site.txt.dicaMouse;
}
Site.iniciar(TXT, () => {
 mostraHeroi(); placar();
 for (const i of document.querySelectorAll('[data-tela]')) i.src = `assets/telas/${Site.lingua}-${i.dataset.tela}.webp`;
});

/* o vídeo toca sozinho, sem som, só enquanto está na tela */
const video = $('video');
if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
 new IntersectionObserver(([e]) => { if (e.isIntersecting) video.play().catch(() => {}); else video.pause(); }, { threshold: .4 }).observe(video);

/* ---------- a fila da abertura ---------- */
const area = $('inicio'), tela = $('fila'), c = tela.getContext('2d');
const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORDEM = ['aries', 'leo', 'virgo', 'aquarius', 'cancer', 'scorpio', 'gemini', 'taurus', 'pisces', 'capricorn', 'libra', 'sagittarius'];
/* cada folha só é baixada quando o herói está perto de entrar na fila */
const FIG = ORDEM.map(() => new Image());
function carrega() { for (let i = 0; i < Math.min(12, qtd + 2); i++) if (!FIG[i].src) { FIG[i].onload = () => parado && desenha(0); FIG[i].src = `assets/andando/${ORDEM[i]}.webp`; } }
carrega();
const chegada = ORDEM.map(() => 0);
/* cada folha tem 4 passos em 3 direções: de frente, para a direita (espelhada vira esquerda) e de costas */
const QW = 192, QH = 212, PE = 202, vira = ORDEM.map(() => ({ linha: 0, lado: 1 }));
let andou = 0, parouEm = 0;
let W, H, alt, passo, zona, trilha = [], cab, ang, estrela, dedo = null, ultimo = 0, visto = true, antes = 0;

function mede() {
 const r = area.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
 W = r.width; H = r.height; tela.width = W * k; tela.height = H * k; c.setTransform(k, 0, 0, k, 0, 0);
 const fino = W <= 900, base = area.querySelector('.bloco').getBoundingClientRect().bottom - r.top;
 alt = fino ? Math.min(72, 38 + W * .05) : Math.min(86, H * .11); passo = alt * .72;
 zona = fino ? { x0: 50, x1: W - 50, y0: Math.min(base + alt, H - 220), y1: H - 112 }
             : { x0: Math.max(W * .5, area.querySelector('h1 img').getBoundingClientRect().right - r.left + alt), x1: W - 60, y0: 64 + alt, y1: H - 110 };
 /* começa já desenhada em S, dentro da zona livre */
 trilha = [];
 const w = zona.x1 - zona.x0, h = zona.y1 - zona.y0, voltas = fino ? 1 : 1.5;
 for (let i = 0; i <= 600; i++) {
  const u = i / 600;
  trilha.push({ x: zona.x0 + w * (.5 - .46 * Math.cos(u * Math.PI * 2 * voltas + 2.2)), y: zona.y0 + h * (.18 + .82 * u) });
 }
 cab = { ...trilha[0] }; ang = Math.PI;
 trilha = refaz(trilha); novaEstrela();
}
/* pontos a cada 4 px, para achar cada herói pela distância */
function refaz(p) {
 const o = [p[0]]; let sobra = 0;
 for (let i = 1; i < p.length; i++) {
  const a = p[i - 1], b = p[i], d = Math.hypot(b.x - a.x, b.y - a.y);
  for (let s = 4 - sobra; s <= d; s += 4) o.push({ x: a.x + (b.x - a.x) * s / d, y: a.y + (b.y - a.y) * s / d });
  sobra = (sobra + d) % 4;
 }
 return o;
}
function novaEstrela() {
 let p, n = 0;
 do p = { x: zona.x0 + Math.random() * (zona.x1 - zona.x0), y: zona.y0 + Math.random() * (zona.y1 - zona.y0) };
 while (Math.hypot(p.x - cab.x, p.y - cab.y) < alt * 1.8 && ++n < 20);
 estrela = p;
}
function brilho(x, y, r) {
 c.beginPath();
 for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * .24 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
 c.closePath(); c.fill();
}
function desenha(t) {
 c.clearRect(0, 0, W, H);
 const fim = Math.min(trilha.length - 1, Math.round((qtd - .4) * passo / 4));
 c.lineCap = c.lineJoin = 'round';
 c.beginPath(); c.moveTo(trilha[0].x, trilha[0].y);
 for (let i = 2; i <= fim; i += 2) c.lineTo(trilha[i].x, trilha[i].y);
 for (const [l, cor] of [[34, 'rgba(255,170,60,.14)'], [18, 'rgba(255,200,110,.3)'], [7, '#ffe3a8']]) { c.lineWidth = l * alt / 128; c.strokeStyle = cor; c.stroke(); }
 const pulsa = 1 + Math.sin(t / 260) * .12;
 c.fillStyle = 'rgba(255,217,138,.25)'; brilho(estrela.x, estrela.y, 40 * pulsa);
 c.fillStyle = '#fff'; brilho(estrela.x, estrela.y, 23 * pulsa);
 const q = [];
 for (let i = 0; i < qtd; i++) { const p = trilha[Math.min(trilha.length - 1, Math.round(i * passo / 4))]; q.push({ i, x: p.x, y: p.y }); }
 q.sort((a, b) => a.y - b.y);
 for (const { i, x, y } of q) {
  const f = FIG[i]; if (!f.complete || !f.naturalWidth) continue;
  const nasce = Math.min(1, (t - chegada[i]) / 350), e = alt / 128 * (i ? 1 : 1.16) * (chegada[i] ? .3 + .7 * nasce : 1);
  const k = Math.round(i * passo / 4), a = trilha[Math.max(0, Math.min(trilha.length - 1, k) - 5)], b = trilha[Math.min(trilha.length - 1, k + 5)];
  const dx = a.x - b.x, dy = a.y - b.y, v = vira[i];
  /* a folga evita que o herói fique trocando de direção na diagonal */
  if (Math.abs(dx) > Math.abs(dy) * (v.linha === 1 ? .75 : 1.3)) { v.linha = 1; v.lado = dx < 0 ? -1 : 1; }
  else if (dx || dy) { v.linha = dy < 0 ? 2 : 0; v.lado = 1; }
  const andando = !parado && t - parouEm < 120, col = andando ? Math.floor(andou / (alt * .36) + i) % 4 : 1;
  c.fillStyle = 'rgba(4,2,24,.45)'; c.beginPath(); c.ellipse(x, y, 34 * e, 10 * e, 0, 0, 7); c.fill();
  c.save(); c.translate(x, y); c.scale(v.lado * e, e);
  c.drawImage(f, col * QW, v.linha * QH, QW, QH, -QW / 2, -PE, QW, QH);
  c.restore();
 }
}
function quadro(t) {
 if (!visto) return;
 const dt = Math.min(.04, (t - antes) / 1000 || .016); antes = t;
 const alvo = dedo && t - ultimo < 3500 ? dedo : estrela;
 const dx = alvo.x - cab.x, dy = alvo.y - cab.y, d = Math.hypot(dx, dy);
 let v = alt * 2.5;
 if (alvo === dedo) v = Math.min(alt * 5, d * 4);
 let g = Math.atan2(dy, dx) - ang; g = Math.atan2(Math.sin(g), Math.cos(g));
 ang += Math.max(-1, Math.min(1, g)) * Math.min(1, dt * (alvo === dedo ? 11 : 4.2));
 if (d > 6) {
  andou += v * dt; if (v > alt * .12) parouEm = t;
  cab.x += Math.cos(ang) * v * dt; cab.y += Math.sin(ang) * v * dt;
  let u = trilha[0], r = Math.hypot(cab.x - u.x, cab.y - u.y);
  while (r >= 4) { u = { x: u.x + (cab.x - u.x) * 4 / r, y: u.y + (cab.y - u.y) * 4 / r }; trilha.unshift(u); r -= 4; }
  trilha.length = Math.min(trilha.length, Math.ceil(13 * passo / 4));
 }
 if (Math.hypot(estrela.x - cab.x, estrela.y - cab.y) < alt * .55) {
  if (qtd < 12) { chegada[qtd] = t; qtd++; placar(); carrega(); }
  novaEstrela();
 }
 desenha(t); requestAnimationFrame(quadro);
}
const guia = e => {
 const r = area.getBoundingClientRect();
 /* a fila não passa por cima do logo nem dos textos */
 dedo = { x: Math.max(zona.x0, Math.min(W - 30, e.clientX - r.left)), y: Math.max(zona.y0 - alt * .3, Math.min(H - 30, e.clientY - r.top)) };
 ultimo = performance.now();
};
area.addEventListener('pointermove', guia); area.addEventListener('pointerdown', guia);
let largura = 0;
const tamanho = new ResizeObserver(() => { if (area.clientWidth !== largura) { largura = area.clientWidth; mede(); if (parado) desenha(0); } });
mede(); largura = area.clientWidth; tamanho.observe(area);
document.fonts?.ready.then(() => { mede(); if (parado) desenha(0); });
if (!parado) {
 const olho = new IntersectionObserver(([e]) => { const era = visto; visto = e.isIntersecting; if (visto && !era) requestAnimationFrame(quadro); });
 olho.observe(area); requestAnimationFrame(quadro);
}
}
