/* Instituto Pio — integração isolada da Formação 2027. */
(() => {
  'use strict';
  const url = '/curso2027/';
  const image = '/forma%C3%A7%C3%A3o2027/assets/imagens/capa-semana-de-formacao.jpg';
  const title = 'Formação 2027';
  const description = 'Missão Chagas & Rosas — Técnica Vocal e Teoria Musical no Canto Litúrgico. Cinco dias de formação presencial.';
  function addMenu() {
    const old = document.querySelector('.pio-dropdown a[href="#cursos/videos"]');
    const dropdown = old?.closest('.pio-dropdown');
    if (!dropdown || dropdown.querySelector('[data-formacao-menu]')) return;
    const link = document.createElement('a');
    link.href = url;
    link.dataset.formacaoMenu = 'true';
    const b = document.createElement('b'); b.textContent = title;
    const small = document.createElement('small'); small.textContent = 'Missão Chagas & Rosas';
    link.append(b, small);
    old.after(link);
  }
  function addCourse() {
    const route = location.hash.replace(/^#/, '');
    if (!['cursos', 'cursos/canto'].includes(route)) return;
    const page = document.querySelector('#pio-extra-page');
    const content = page?.querySelector('.course-content');
    if (!content || content.querySelector('[data-formacao-card]')) return;
    const grid = route === 'cursos' ? content.querySelector('.course-grid') : null;
    if (route === 'cursos' && !grid) return;
    if (route === 'cursos/canto' && !content.querySelector('.course-detail')) return;
    const card = document.createElement('article');
    card.className = 'course-card'; card.dataset.formacaoCard = 'true';
    if (!grid) { card.style.marginTop = '32px'; card.style.maxWidth = '680px'; }
    const figure = document.createElement('figure'); figure.className = 'course-image';
    const img = document.createElement('img'); img.src = image; img.alt = 'Missão Chagas & Rosas — Formação 2027'; img.loading = 'lazy';
    figure.append(img);
    const inner = document.createElement('div');
    const h2 = document.createElement('h2'); h2.textContent = title;
    const p = document.createElement('p'); p.textContent = description;
    const a = document.createElement('a'); a.className = 'btn'; a.href = url; a.textContent = 'Conheça a formação';
    inner.append(h2, p, a); card.append(figure, inner);
    (grid || content).append(card);
  }
  function init() {
    addMenu(); addCourse();
    const page = document.querySelector('#pio-extra-page');
    if (page) new MutationObserver(addCourse).observe(page, {childList: true, subtree: true});
    window.addEventListener('hashchange', addCourse);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
