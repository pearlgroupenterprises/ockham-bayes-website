const nav = document.querySelector('#nav');
const menu = document.querySelector('.menu-toggle');
const closeMenu = () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
};
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
  else {
    nav.classList.add('open');
    menu.setAttribute('aria-expanded', 'true');
  }
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const dialog = document.querySelector('#inquiry-dialog');
const form = document.querySelector('#inquiry-form');
const success = document.querySelector('#inquiry-success');
const status = document.querySelector('#form-status');
const submit = form.querySelector('[type="submit"]');
let opener = null;

document.querySelectorAll('.open-inquiry').forEach(button => {
  button.addEventListener('click', () => {
    opener = button;
    dialog.showModal();
    form.hidden = false;
    success.hidden = true;
    status.textContent = '';
    form.querySelector('input[name="name"]').focus();
  });
});
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.querySelector('.finish-inquiry').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { if (opener) opener.focus(); });
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled || !form.reportValidity()) return;
  submit.disabled = true;
  submit.textContent = 'Sending…';
  status.textContent = '';
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    form.hidden = true;
    success.hidden = false;
    success.querySelector('h3').focus();
  } catch {
    status.textContent = 'We could not send your message. Please try again, or email hello@ockhambayes.com.';
  } finally {
    submit.disabled = false;
    submit.textContent = 'Send inquiry';
  }
});
