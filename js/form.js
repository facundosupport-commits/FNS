(() => {
  const C = window.FNS_CONFIG || {}, f = document.getElementById('form'), st = document.getElementById('status'), btn = f.querySelector('button');
  const rules = { nombre: v => v.trim().length >= 2 || 'Ingresá tu nombre y apellido.', email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Ingresá un correo válido (ej: nombre@dominio.com).', servicio: v => !!v || 'Elegí el tipo de servicio.', mensaje: v => v.trim().length >= 10 || 'Contanos un poco más (mínimo 10 caracteres).' };
  const check = el => { const r = rules[el.name]; if (!r) return true; const m = r(el.value), ok = m === true; el.setAttribute('aria-invalid', !ok); el.parentElement.querySelector('small').textContent = ok ? '' : m; return ok; };
  f.addEventListener('blur', e => e.target.name && check(e.target), true);
  f.addEventListener('input', e => e.target.getAttribute('aria-invalid') === 'true' && check(e.target));
  const say = (t, k) => { st.textContent = t; st.className = 'status full ' + (k || ''); };
  f.addEventListener('submit', async e => {
    e.preventDefault(); say('');
    const bad = [...f.elements].filter(el => rules[el.name] && !check(el));
    if (bad.length) { bad[0].focus(); return say('Revisá los campos marcados.', 'err'); }
    if (!C.formEndpoint) return say('El formulario no está configurado todavía. Usá el botón de WhatsApp.', 'err');
    btn.disabled = true; f.classList.add('load'); btn.firstElementChild.textContent = 'Enviando…';
    try {
      const r = await fetch(C.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); say('¡Gracias! Recibimos tu consulta y te respondemos a la brevedad.', 'ok');
    } catch (_) { say('No pudimos enviar el formulario. Probá de nuevo o escribinos por WhatsApp.', 'err'); }
    finally { btn.disabled = false; f.classList.remove('load'); btn.firstElementChild.textContent = 'Enviar consulta'; }
  });
})();
