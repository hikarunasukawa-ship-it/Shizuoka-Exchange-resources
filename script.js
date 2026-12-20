(() => {
  const toolbar = document.querySelector('#toolbar');
  const input = document.querySelector('#search');
  const buttons = [...document.querySelectorAll('.filter')];
  const sections = [...document.querySelectorAll('.directory-section')];
  let selected = 'all';
  const normalize = text => text.normalize('NFKC').toLowerCase();
  function update() {
    const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    sections.forEach(section => {
      let visible = 0;
      const inCategory = selected === 'all' || selected === section.dataset.section;
      section.querySelectorAll('.resource').forEach(card => {
        const haystack = normalize(card.textContent + ' ' + section.querySelector('h2').textContent);
        const show = inCategory && terms.every(term => haystack.includes(term));
        card.hidden = !show;
        if (show) visible++;
      });
      section.hidden = visible === 0;
      count += visible;
    });
    buttons.forEach(button => {
      const active = button.dataset.filter === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('#result-count').textContent = count + (count === 1 ? ' resource' : ' resources');
    document.querySelector('#no-results').hidden = count !== 0;
  }
  input.addEventListener('input', update);
  buttons.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    update();
  }));
  document.querySelector('#clear').addEventListener('click', () => {
    selected = 'all';
    input.value = '';
    update();
    input.focus();
  });
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target?.classList.contains('directory-section') && target.hidden) {
      selected = 'all';
      input.value = '';
      update();
    }
  }));
  toolbar.hidden = false;
  update();
})();
