<!-- =========================
js/script.js
========================= -->
document.getElementById('contactForm')?.addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const msg = document.getElementById('formMsg');

  if(name.length < 2) {
    msg.textContent = 'Name too short';
    return;
  }

  if(!email.includes('@')) {
    msg.textContent = 'Invalid email';
    return;
  }

  if(message.length < 10) {
    msg.textContent = 'Message too short';
    return;
  }

  try {
    const res = await fetch('YOUR_EMAIL_ENDPOINT', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });

    if(res.ok) {
      msg.textContent = 'Message sent successfully!';
      e.target.reset();
    } else {
      msg.textContent = 'Error sending message';
    }
  } catch(err) {
    msg.textContent = 'Network error';
  }
});