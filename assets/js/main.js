/* Navigation, gallery and WhatsApp enquiry handling. */
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav');
  const serviceGroup = document.querySelector('.nav-group');
  const serviceButton = document.querySelector('.dropdown-toggle');

  function closeMenu() {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    serviceGroup.classList.remove('open');
    serviceButton.setAttribute('aria-expanded', 'false');
  }

  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (!open) closeMenu();
  });

  serviceButton.addEventListener('click', () => {
    const open = serviceGroup.classList.toggle('open');
    serviceButton.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (event) => {
    if (!serviceGroup.contains(event.target)) {
      serviceGroup.classList.remove('open');
      serviceButton.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeMenu();
  });

  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  const filters = document.querySelectorAll('[data-filter]');
  const projects = document.querySelectorAll('[data-project]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    projects.forEach(project => {
      project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
    });
  }));

  const dialog = document.querySelector('#gallery-dialog');
  if (dialog) {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('.dialog-caption');
    let trigger = null;

    projects.forEach(project => project.addEventListener('click', () => {
      trigger = project;
      const preview = project.querySelector('img');
      image.src = preview.src;
      image.alt = preview.alt;
      caption.textContent = project.querySelector('span').textContent;
      dialog.showModal();
    }));

    dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      if (trigger) trigger.focus();
    });
  }

  const form = document.querySelector('#enquiry-form');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    const select = form.querySelector('#service');
    if (service && Array.from(select.options).some(option => option.value === service)) select.value = service;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = new FormData(form);
      const message = [
        'Hello Sarat Al Noor Technical Services, I would like to request a quotation.',
        '',
        'Name: ' + fields.get('name'),
        'Phone: ' + fields.get('phone'),
        'Email: ' + (fields.get('email') || 'Not provided'),
        'Location: ' + fields.get('location'),
        'Service: ' + fields.get('service'),
        'Requirements: ' + fields.get('message')
      ].join('\n');
      window.location.href = 'https://wa.me/971506011488?text=' + encodeURIComponent(message);
    });
  }
});
