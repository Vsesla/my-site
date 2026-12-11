import { initLayout, refreshScrollReveal, showToast } from './main.js';

initLayout('contact');

// Quick copy buttons
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy') || '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }

    const original = btn.textContent;
    btn.textContent = 'Скопировано!';
    showToast(`Скопировано в буфер: ${text}`, '📋');
    setTimeout(() => {
      btn.textContent = original;
    }, 1800);
  });
});

// Form validation & submit
const form = document.getElementById('contact-form');
const successBox = document.getElementById('contact-success');
const successText = document.getElementById('contact-success-text');

function setError(groupId, hasError) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.classList.toggle('has-error', hasError);
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('contact-name').value.trim();
  const contact = document.getElementById('contact-email').value.trim();
  const messenger = document.getElementById('contact-messenger').value;
  const message = document.getElementById('contact-message').value.trim();

  const nameInvalid = name.length < 2;
  const contactInvalid = !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^@[a-zA-Z0-9_]{3,}$/.test(contact));
  const msgInvalid = message.length < 10;

  setError('group-name', nameInvalid);
  setError('group-email', contactInvalid);
  setError('group-message', msgInvalid);

  if (nameInvalid || contactInvalid || msgInvalid) {
    showToast('Пожалуйста, проверьте заполнение полей', '⚠️');
    return;
  }

  form.style.display = 'none';
  successBox.style.display = 'block';
  successText.textContent = `${name}, спасибо за обращение! Я свяжусь с вами через ${messenger} (${contact}) в ближайшее время.`;
  showToast('Сообщение успешно отправлено!', '✅');
});

document.getElementById('contact-reset-btn')?.addEventListener('click', () => {
  form.reset();
  ['group-name', 'group-email', 'group-message'].forEach((id) => setError(id, false));
  successBox.style.display = 'none';
  form.style.display = 'block';
});

refreshScrollReveal();
