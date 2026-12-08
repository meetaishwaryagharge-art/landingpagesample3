/* Free trial popup. Change the address below to your real email. */
(() => {
  const EMAIL = 'hello@example.com';
  const css = document.createElement('style');
  css.textContent = `
  #trial{width:min(560px,100% - 24px);max-height:92vh;margin:auto;padding:0;border:0;border-radius:22px;overflow:auto;background:#fff;color:#13233b;box-shadow:0 30px 80px #0006}
  #trial::backdrop{background:#0b1f3ab3}
  #trial .th{position:relative;background:#0b1f3a;color:#fff;padding:24px 60px 20px 28px;border-bottom:4px solid #c9a45c}
  #trial h2{font-size:1.7rem}
  #trial .x{position:absolute;top:14px;right:14px;width:40px;height:40px;border:0;border-radius:50%;background:#ffffff22;color:#fff;font-size:1.6rem;line-height:1;cursor:pointer}
  #trial form{padding:22px 28px 26px;margin:0}
  #trial .full{grid-column:1/-1}
  @media(max-width:600px){#trial form{grid-template-columns:1fr;padding:18px}}
  body:has(#trial[open]){overflow:hidden}`;
  // form field styles, in case a page does not have them
  css.textContent += `
  #trial form{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  #trial label{display:block;font-size:.88rem;font-weight:600}
  #trial input,#trial select{width:100%;margin-top:6px;padding:12px 14px;font:inherit;border:1px solid #0b1f3a30;border-radius:12px;background:#fff;color:#13233b}
  @media(max-width:600px){#trial form{grid-template-columns:1fr}}`;
  document.head.append(css);

  const d = document.createElement('dialog');
  d.id = 'trial';
  d.setAttribute('aria-labelledby', 'trial-title');
  d.innerHTML = `
  <div class="th"><h2 id="trial-title">Book a Free Trial</h2><p>Share your details to request a trial class.</p>
    <button type="button" class="x" aria-label="Close">&times;</button></div>
  <form>
    <label>Full name<input name="Name" autocomplete="name" required></label>
    <label>Phone<input name="Phone" type="tel" autocomplete="tel" pattern="[0-9+\\(\\) \\-]{8,18}" required></label>
    <label>Email<input name="Email" type="email" autocomplete="email" required></label>
    <label>Language<select name="Language" required><option value="">Select</option><option>French</option><option>German</option><option>Spanish</option></select></label>
    <label class="full">Learner<select name="Learner"><option>Adult</option><option>Child (8–16), enquiry by parent or guardian</option></select></label>
    <button class="btn full" type="submit">Send Enquiry</button>
    <p class="full" role="status"></p>
  </form>`;
  document.body.append(d);

  const form = d.querySelector('form'), note = d.querySelector('[role=status]');
  document.addEventListener('click', e => {
    const b = e.target.closest('a, button');
    if (!b || d.contains(b) || !/free\s+(trial|demo)/i.test(b.textContent)) return;
    e.preventDefault();
    form.reset();
    note.textContent = '';
    const page = location.pathname.split('/').pop();
    const lang = { 'french.html': 'French', 'german.html': 'German', 'spanish.html': 'Spanish' }[page];
    if (lang) form.elements.Language.value = lang;
    if (page === 'kids.html') form.elements.Learner.selectedIndex = 1;
    d.showModal();
  });
  d.querySelector('.x').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const body = [...new FormData(form)].map(([k, v]) => k + ': ' + v).join('\n');
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Free trial enquiry') + '&body=' + encodeURIComponent(body);
    note.textContent = 'Your email app should open with the enquiry. Press send there to complete it.';
  });
})();
