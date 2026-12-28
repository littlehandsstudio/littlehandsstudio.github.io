{
const $ = id => document.getElementById(id);

/* ---------- idiomas: o português mora no HTML; aqui ficam as traduções ---------- */
const TXT = {
 pt: {
  dicaMouse: 'Mova o mouse para guiar a fila. Cada estrela chama um herói.',
  dicaToque: 'Arraste para guiar a fila. Cada estrela chama um herói.',
  cheia: 'Fila completa! No jogo, os inimigos atiram de volta.',
  niveis: ['Início', 'Nível 1', 'Nível 2', 'Nível 3'], copiado: 'Copiado', tela: 'Tela do jogo'
 },
 en: {
  nHerois: 'Heroes', nEstudio: 'Studio', nContato: 'Contact', baixar: 'Get it free',
  h1: 'Little hands, big plans.',
  sub: 'We are an independent Brazilian studio. Our game is Zodiac Trek: a line of zodiac heroes against the whole cosmos.',
  jogar: 'Play on Google Play', trailer: 'Watch the trailer',
  jT: 'The snake game became a battle',
  jP: 'You steer the leader with your finger. Every hero you rescue joins the line and attacks on its own. A longer line has more firepower, and more body to weave through the bullets.',
  jN: 'Free on Android. In English, Portuguese and Spanish. An iPhone version is planned.',
  r1: 'Rescue', r1p: 'Find the twelve lost signs. Who you save decides how your line fights.',
  r2: 'Dodge', r2p: 'Bosses use the powers of each sign. Every strike warns on the ground before it lands.',
  r3: 'Evolve', r3p: 'Each hero has three evolutions, with a stronger attack and new armor.',
  hT: 'Pick your sign', hP: 'Twelve heroes, each with an attack and a power of their own. Tap one to see how it evolves.',
  atq: 'Attack', pas: 'In the line', tT: 'Straight from the phone',
  eT: 'An L, an H and five fingers',
  eP: 'The hand in our logo is made of the studio’s initials. Little Hands Studio is small, independent and Brazilian, and makes mobile games with worlds of their own.',
  eP2: 'Zodiac Trek is our current game. Ads are always optional: you only watch one if you want a bonus.',
  iT: 'Press and creators', iP: 'Use these files in videos, articles and streams about the game.', i1: 'Studio logo', i2: 'Game logo',
  cT: 'Talk to us', cP: 'Found a bug, want to make a video or have an idea for the game? Write to us.', copiar: 'Copy', priv: 'Privacy policy',
  dicaMouse: 'Move the mouse to lead the line. Each star calls a hero.',
  dicaToque: 'Drag to lead the line. Each star calls a hero.',
  cheia: 'Full line! In the game, enemies shoot back.',
  niveis: ['Start', 'Level 1', 'Level 2', 'Level 3'], copiado: 'Copied', tela: 'Game screen'
 },
 es: {
  nHerois: 'Héroes', nEstudio: 'Estudio', nContato: 'Contacto', baixar: 'Descargar gratis',
  h1: 'Manos pequeñas, planes grandes.',
  sub: 'Somos un estudio brasileño independiente. Nuestro juego es Zodiac Trek: una fila de héroes del zodiaco contra el cosmos entero.',
  jogar: 'Jugar en Google Play', trailer: 'Ver el tráiler',
  jT: 'El juego de la serpiente se volvió batalla',
  jP: 'Guías al líder con el dedo. Cada héroe rescatado entra en la fila y ataca solo. Una fila más larga tiene más poder de fuego, y más cuerpo para esquivar las balas.',
  jN: 'Gratis para Android. En español, portugués e inglés. La versión para iPhone está en los planes.',
  r1: 'Rescata', r1p: 'Encuentra los doce signos perdidos. A quién salvas decide cómo lucha tu fila.',
  r2: 'Esquiva', r2p: 'Los jefes usan los poderes de cada signo. Todo golpe avisa en el suelo antes de caer.',
  r3: 'Evoluciona', r3p: 'Cada héroe tiene tres evoluciones, con un ataque más fuerte y armadura nueva.',
  hT: 'Elige tu signo', hP: 'Son doce héroes, cada uno con ataque y poder propios. Toca uno y mira cómo evoluciona.',
  atq: 'Ataque', pas: 'En la fila', tT: 'Directo del celular',
  eT: 'Una L, una H y cinco dedos',
  eP: 'La mano de nuestro logo está hecha con las iniciales del estudio. Little Hands Studio es pequeño, independiente y brasileño, y crea juegos de celular con universo propio.',
  eP2: 'Zodiac Trek es nuestro juego actual. Los anuncios son siempre opcionales: solo ves uno si quieres un bono.',
  iT: 'Prensa y creadores', iP: 'Usa estos archivos en videos, notas y transmisiones sobre el juego.', i1: 'Logo del estudio', i2: 'Logo del juego',
  cT: 'Habla con nosotros', cP: '¿Encontraste un error, quieres hacer un video o tienes una idea para el juego? Escríbenos.', copiar: 'Copiar', priv: 'Política de privacidad',
  dicaMouse: 'Mueve el mouse para guiar la fila. Cada estrella llama a un héroe.',
  dicaToque: 'Arrastra para guiar la fila. Cada estrella llama a un héroe.',
  cheia: '¡Fila completa! En el juego, los enemigos responden.',
  niveis: ['Inicio', 'Nivel 1', 'Nivel 2', 'Nivel 3'], copiado: 'Copiado', tela: 'Pantalla del juego'
 }
};
for (const e of document.querySelectorAll('[data-t]')) TXT.pt[e.dataset.t] = e.textContent;
const TELAS = ['01-jogo', '03-herois', '02-caos', '04-evolucao', '05-bencaos', '07-bestiario'];
const toque = matchMedia('(pointer:coarse)').matches;
let lingua = 'pt', heroi = 4, nivel = 3, qtd = 6;

/* ---------- heróis ---------- */
const arte = (h, n) => `assets/herois/${h.id}${n}.webp`;
$('lista').innerHTML = HEROIS.map((h, i) => `<button data-i="${i}"><img src="${arte(h, 0)}" width="84" height="84" alt="" loading="lazy"><span></span></button>`).join('');
$('niveis').innerHTML = [0, 1, 2, 3].map(n => `<button data-n="${n}"><img width="80" height="80" alt=""><span></span></button>`).join('');
function mostraHeroi() {
 const h = HEROIS[heroi], t = h[lingua];
 $('herois').style.setProperty('--cor', h.cor);
 $('glifo').textContent = h.g + '\uFE0E';
 $('arte').src = arte(h, nivel); $('arte').alt = `${t[0]}, ${TXT[lingua].niveis[nivel]}`;
 $('nome').textContent = t[0]; $('epiteto').textContent = t[1]; $('ataque').textContent = t[2]; $('passiva').textContent = t[3];
 [...$('lista').children].forEach((b, i) => { b.setAttribute('aria-pressed', i === heroi); b.lastChild.textContent = HEROIS[i][lingua][0]; });
 [...$('niveis').children].forEach((b, n) => { b.setAttribute('aria-pressed', n === nivel); b.firstChild.src = arte(h, n); b.lastChild.textContent = TXT[lingua].niveis[n]; });
}
$('lista').onclick = e => { const b = e.target.closest('button'); if (b) { heroi = +b.dataset.i; mostraHeroi(); } };
$('niveis').onclick = e => { const b = e.target.closest('button'); if (b) { nivel = +b.dataset.n; mostraHeroi(); } };

/* ---------- troca de idioma ---------- */
function placar() {
 const t = TXT[lingua];
 $('conta').textContent = `${qtd}/12`;
 $('dica').textContent = qtd === 12 ? t.cheia : toque ? t.dicaToque : t.dicaMouse;
}
function idioma(l) {
 lingua = TXT[l] ? l : 'pt';
 document.documentElement.lang = lingua === 'pt' ? 'pt-BR' : lingua;
 $('idioma').value = lingua;
 for (const e of document.querySelectorAll('[data-t]')) e.textContent = TXT[lingua][e.dataset.t];
 $('video').src = `assets/video/trailer-${lingua}.mp4`;
 $('trilho').innerHTML = TELAS.map((n, i) => `<img src="assets/telas/${lingua}-${n}.webp" width="600" height="1067" loading="lazy" alt="${TXT[lingua].tela} ${i + 1}">`).join('');
 mostraHeroi(); placar();
}
$('idioma').onchange = e => { idioma(e.target.value); try { localStorage.idioma = lingua; } catch {} };
let salvo; try { salvo = localStorage.idioma; } catch {}
const doAparelho = (navigator.language || 'pt').slice(0, 2);
idioma(salvo || (TXT[doAparelho] ? doAparelho : 'en'));

const anda = d => $('trilho').scrollBy({ left: d * 318, behavior: 'smooth' });
$('vai').onclick = () => anda(1); $('volta').onclick = () => anda(-1);
$('copiar').onclick = async e => {
 try { await navigator.clipboard.writeText('littlehands.gg@gmail.com'); e.target.textContent = TXT[lingua].copiado; } catch {}
};

/* ---------- a fila da abertura ---------- */
const area = $('inicio'), tela = $('fila'), c = tela.getContext('2d');
const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORDEM = ['leo', 'aquarius', 'virgo', 'aries', 'cancer', 'scorpio', 'gemini', 'taurus', 'pisces', 'capricorn', 'libra', 'sagittarius'];
const FIG = ORDEM.map(id => { const i = new Image(); i.src = `assets/fila/${id}.webp`; i.onload = () => parado && desenha(0); return i; });
const chegada = ORDEM.map(() => 0);
let W, H, alt, passo, zona, trilha = [], cab, ang, estrela, dedo = null, ultimo = 0, visto = true, antes = 0;

function mede() {
 const r = area.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
 W = r.width; H = r.height; tela.width = W * k; tela.height = H * k; c.setTransform(k, 0, 0, k, 0, 0);
 const fino = W <= 900, base = area.querySelector('.bloco').getBoundingClientRect().bottom - r.top;
 alt = fino ? Math.min(100, 50 + W * .065) : Math.min(128, H * .16); passo = alt * .68;
 zona = fino ? { x0: 50, x1: W - 50, y0: Math.min(base + alt, H - 220), y1: H - 112 }
             : { x0: W * .56, x1: W - 80, y0: 64 + alt, y1: H - 110 };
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
 for (const [l, cor] of [[34, 'rgba(39,140,255,.16)'], [18, 'rgba(39,227,255,.34)'], [7, '#8ff4ff']]) { c.lineWidth = l * alt / 128; c.strokeStyle = cor; c.stroke(); }
 const pulsa = 1 + Math.sin(t / 260) * .12;
 c.fillStyle = 'rgba(39,227,255,.25)'; brilho(estrela.x, estrela.y, 40 * pulsa);
 c.fillStyle = '#fff'; brilho(estrela.x, estrela.y, 23 * pulsa);
 const q = [];
 for (let i = 0; i < qtd; i++) { const p = trilha[Math.min(trilha.length - 1, Math.round(i * passo / 4))]; q.push({ i, x: p.x, y: p.y }); }
 q.sort((a, b) => a.y - b.y);
 for (const { i, x, y } of q) {
  const f = FIG[i]; if (!f.complete || !f.naturalWidth) continue;
  const nasce = Math.min(1, (t - chegada[i]) / 350), e = (i ? 1 : 1.22) * (chegada[i] ? .3 + .7 * nasce : 1);
  const h = alt * e, w = h * f.naturalWidth / f.naturalHeight, pulo = parado ? 0 : Math.abs(Math.sin(t / 150 + i * .9)) * alt * .05;
  c.fillStyle = 'rgba(4,2,24,.45)'; c.beginPath(); c.ellipse(x, y, w * .3, h * .08, 0, 0, 7); c.fill();
  c.drawImage(f, x - w / 2, y - h * .94 - pulo, w, h);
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
  cab.x += Math.cos(ang) * v * dt; cab.y += Math.sin(ang) * v * dt;
  let u = trilha[0], r = Math.hypot(cab.x - u.x, cab.y - u.y);
  while (r >= 4) { u = { x: u.x + (cab.x - u.x) * 4 / r, y: u.y + (cab.y - u.y) * 4 / r }; trilha.unshift(u); r -= 4; }
  trilha.length = Math.min(trilha.length, Math.ceil(13 * passo / 4));
 }
 if (Math.hypot(estrela.x - cab.x, estrela.y - cab.y) < alt * .55) {
  if (qtd < 12) { chegada[qtd] = t; qtd++; placar(); }
  novaEstrela();
 }
 desenha(t); requestAnimationFrame(quadro);
}
const guia = e => { const r = area.getBoundingClientRect(); dedo = { x: e.clientX - r.left, y: e.clientY - r.top }; ultimo = performance.now(); };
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
