// Comum a todas as páginas: idioma e botão de copiar.
// O português mora no HTML (data-t); cada página passa as traduções para Site.iniciar.
const Site = {
 lingua: 'pt',
 iniciar(TXT, aoTrocar) {
  const escolha = document.getElementById('idioma'), marcados = document.querySelectorAll('[data-t]');
  for (const e of marcados) TXT.pt[e.dataset.t] = e.textContent;
  const trocar = l => {
   Site.lingua = TXT[l] ? l : 'pt'; Site.txt = TXT[Site.lingua];
   document.documentElement.lang = Site.lingua === 'pt' ? 'pt-BR' : Site.lingua;
   escolha.value = Site.lingua;
   for (const e of marcados) e.textContent = Site.txt[e.dataset.t];
   aoTrocar();
  };
  escolha.onchange = () => { trocar(escolha.value); try { localStorage.idioma = Site.lingua; } catch {} };
  let salvo; try { salvo = localStorage.idioma; } catch {}
  const doAparelho = (navigator.language || 'pt').slice(0, 2);
  trocar(salvo || (TXT[doAparelho] ? doAparelho : 'en'));
 }
};
