(() => {
  const KEY = 'seleniumqa_completed_scenarios_v1';
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]').map(String);
    } catch {
      return [];
    }
  };
  const save = scenarios => localStorage.setItem(KEY, JSON.stringify([...new Set(scenarios)]));
  const update = () => {
    const done = read();
    document.querySelectorAll('[data-complete]').forEach(button => {
      const id = String(button.dataset.complete);
      const completed = done.includes(id);
      button.classList.toggle('is-done', completed);
      button.setAttribute('aria-pressed', String(completed));
      button.textContent = completed ? '✓ Completed' : 'Manual override';
      const state = document.querySelector(`[data-state-for="${id}"]`);
      if (state) state.textContent = completed ? 'Completed' : 'Not completed';
      const card = button.closest('.scenario');
      if (card) {
        card.classList.toggle('scenario-completed', completed);
        const fraction = card.querySelector('[data-card-progress]');
        if (fraction) fraction.textContent = completed ? '1 / 1' : '0 / 1';
      }
    });

    const total = 60;
    const completed = done.length;
    const percentage = Math.round(completed / total * 100);
    const doneCount = document.getElementById('doneCount');
    const progressPercent = document.getElementById('progressPercent');
    const remainingCount = document.getElementById('remainingCount');
    const progressFill = document.getElementById('progressFill');
    if (doneCount) doneCount.textContent = completed;
    if (progressPercent) progressPercent.textContent = percentage + '%';
    if (remainingCount) remainingCount.textContent = (total - completed) + ' remaining';
    if (progressFill) progressFill.style.width = percentage + '%';
  };

  const complete = card => {
    if (!card) return;
    const id = String(card.dataset.scenario || '');
    const done = read();
    if (!id || done.includes(id)) return;
    save([...done, id]);
    update();
  };

  const getCard = target => target.closest('.scenario[data-scenario]');
  const hasInputValue = control => {
    if (control.type === 'checkbox' || control.type === 'radio') return control.checked;
    if (control.type === 'file') return Boolean(control.files && control.files.length);
    if (control.tagName === 'SELECT') {
      return control.multiple ? control.selectedOptions.length > 0 : control.selectedIndex > 0;
    }
    return String(control.value || '').trim().length > 0;
  };

  document.addEventListener('input', event => {
    const control = event.target;
    if (!control.matches('input, textarea, select') || !hasInputValue(control)) return;
    complete(getCard(control));
  });
  document.addEventListener('change', event => {
    const control = event.target;
    if (!control.matches('input, textarea, select') || !hasInputValue(control)) return;
    complete(getCard(control));
  });
  document.addEventListener('submit', event => {
    complete(getCard(event.target));
  });
  document.addEventListener('click', event => {
    const card = getCard(event.target);
    if (!card) return;
    const content = card.querySelector('.scenario-content');
    if (!content || !content.contains(event.target)) return;

    const topic = card.dataset.topic;
    if (topic === 'Double click') return;

    const control = event.target.closest('button, a[href], summary, [role="button"]');
    if (control && content.contains(control)) {
      if (control.closest('[data-complete]') ||
          (control.form && (control.type === 'submit' || control.type === 'reset'))) return;
      if (control.disabled) return;
      complete(card);
      return;
    }

    if (topic === 'Nested component' && event.target.closest('.target')) complete(card);
    if (topic === 'Broken image check' && event.target.closest('.scenario-content img')) complete(card);
  });
  document.addEventListener('dblclick', event => {
    const card = getCard(event.target);
    if (card && card.dataset.topic === 'Double click') complete(card);
  });
  document.addEventListener('contextmenu', event => {
    const card = getCard(event.target);
    if (card && card.dataset.topic === 'Right click') complete(card);
  });
  document.addEventListener('pointerover', event => {
    const card = getCard(event.target);
    if (!card) return;
    if (card.dataset.topic === 'Hover menu' && event.target.closest('.hoverbox')) complete(card);
    if (card.dataset.topic === 'Tooltip' && event.target.closest('[title]')) complete(card);
  });
  document.addEventListener('drop', event => {
    complete(getCard(event.target));
  });
  document.addEventListener('scroll', event => {
    const scroller = event.target;
    const card = scroller instanceof HTMLElement ? getCard(scroller) : null;
    if (card && card.dataset.topic === 'Scroll target' && (scroller.scrollTop || scroller.scrollLeft)) complete(card);
  }, true);
  document.addEventListener('keydown', event => {
    const card = getCard(event.target);
    if (card && card.dataset.topic === 'Keyboard input' &&
        (event.key.length === 1 || event.key === 'Enter' || event.key === 'Escape')) complete(card);
  });

  if (typeof ResizeObserver !== 'undefined') {
    const sizes = new WeakMap();
    const observer = new ResizeObserver(entries => {
      entries.forEach(entry => {
        const previous = sizes.get(entry.target);
        const current = { width: entry.contentRect.width, height: entry.contentRect.height };
        sizes.set(entry.target, current);
        if (previous &&
            (Math.abs(current.width - previous.width) > 1 || Math.abs(current.height - previous.height) > 1)) {
          complete(getCard(entry.target));
        }
      });
    });
    document.querySelectorAll('.scenario[data-topic="Resizable panel"] .target').forEach(target => observer.observe(target));
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-complete]');
    if (button) {
      const id = String(button.dataset.complete);
      const done = read();
      save(done.includes(id) ? done.filter(value => value !== id) : [...done, id]);
      update();
      return;
    }
    if (event.target.closest('#resetProgress') &&
        confirm('Reset all 60 scenario completion records on this browser?')) {
      save([]);
      update();
    }
  });

  update();
})();
