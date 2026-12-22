'use strict';
document.querySelectorAll('[data-embed]').forEach((button) => {
  button.hidden = false;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = button.dataset.embed;
    frame.title = button.dataset.title;
    frame.allow = 'fullscreen; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    const player = button.closest('[data-player]');
    const fallback = player.querySelector('a').cloneNode(true);
    const wrapper = document.createElement('div');
    wrapper.className = 'player-fallback';
    wrapper.append(fallback);
    player.replaceChildren(frame, wrapper);
    frame.focus();
  }, { once: true });
});
const dialog = document.querySelector('.lightbox');
if (dialog && typeof dialog.showModal === 'function') {
  let trigger;
  document.querySelectorAll('[data-lightbox]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const project = link.closest('.project');
      const title = project?.querySelector('h3');
      const destination = title?.querySelector('a');
      const tools = project?.querySelector('.project-tools');
      const content = dialog.querySelector('.lightbox__content');
      const preview = destination ? destination.cloneNode(false) : document.createElement('div');
      const image = new Image();
      image.src = link.href;
      image.alt = link.querySelector('img')?.alt || '';
      const caption = document.createElement('p');
      if (title) {
        const name = document.createElement('strong');
        name.textContent = title.textContent;
        caption.append(name, ' — ', link.dataset.caption);
      } else {
        caption.textContent = link.textContent.trim();
      }
      preview.append(image, caption);
      content.replaceChildren(preview);
      if (tools) content.append(tools.cloneNode(true));
      dialog.showModal();
    });
  });
  dialog.addEventListener('close', () => trigger?.focus());
  dialog.addEventListener('click', (event) => {
    const b = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom)) dialog.close();
  });
}


document.querySelectorAll('[data-slide-details]').forEach((details) => {
  const summary = details.querySelector('summary');
  const content = details.querySelector('.details-content');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!summary || !content || typeof content.animate !== 'function') return;
  let animation;
  let expanded = details.open;
  const finish = () => {
    details.open = expanded;
    animation?.cancel();
    animation = null;
    content.style.height = '';
    content.style.overflow = '';
  };
  summary.addEventListener('click', (event) => {
    if (motion.matches) return;
    event.preventDefault();
    const height = details.open ? content.getBoundingClientRect().height : 0;
    expanded = animation ? !expanded : !details.open;
    animation?.cancel();
    details.open = true;
    content.style.height = '';
    const fullHeight = content.getBoundingClientRect().height;
    content.style.overflow = 'hidden';
    animation = content.animate(
      [{ height: height + 'px' }, { height: (expanded ? fullHeight : 0) + 'px' }],
      { duration: 200, easing: 'ease', fill: 'both' }
    );
    animation.onfinish = finish;
  });
  motion.addEventListener('change', () => { if (animation) finish(); });
});
