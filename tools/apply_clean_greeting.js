const fs = require('fs');
const path = require('path');

const tmplPath = path.resolve(__dirname, '../templates/ca1eaacf-e770-40ea-97ed-c92f46b42af1/template.json');
const tmpl = JSON.parse(fs.readFileSync(tmplPath, 'utf8'));

// Indonesia default:
// Only use English if localStorage explicitly says 'en', or bilingual sample element is currently showing English text
const cleanGreetingScript = `<img src="x" style="display:none;" onerror="(()=>{ try { const updateGreeting = () => { const h = new Date().getHours(); let idT = 'Selamat malam', enT = 'Good evening'; if (h >= 4 && h < 11) { idT = 'Selamat pagi'; enT = 'Good morning'; } else if (h >= 11 && h < 15) { idT = 'Selamat siang'; enT = 'Good afternoon'; } else if (h >= 15 && h < 18) { idT = 'Selamat sore'; enT = 'Good afternoon'; } const el = document.getElementById('txt_greeting_time'); if (el) { el.setAttribute('data-id', idT); el.setAttribute('data-en', enT); let isEn = false; try { const loc = window.localStorage && (localStorage.getItem('fasih_locale') || localStorage.getItem('locale') || localStorage.getItem('lang')); if (loc === 'en') { isEn = true; } else if (loc === 'id' || loc === 'in') { isEn = false; } else { const sample = document.querySelector('.badge-rahasia span[data-id][data-en]'); if (sample && sample.textContent && sample.textContent.trim() === (sample.getAttribute('data-en') || '').trim() && (sample.getAttribute('data-en') || '').trim() !== (sample.getAttribute('data-id') || '').trim()) { isEn = true; } } } catch(e) {} el.textContent = isEn ? enT : idT; } }; updateGreeting(); if (!window.__greetingObserverAttached) { window.__greetingObserverAttached = true; const obs = new MutationObserver(updateGreeting); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); window.addEventListener('storage', updateGreeting); document.addEventListener('click', () => setTimeout(updateGreeting, 80)); } } catch(e) {} this.remove(); })()" />`;

const sections = (tmpl.components || []).flat();

for (const sec of sections) {
  const comps = (sec.components || []).flat();
  for (const c of comps) {
    if (c.dataKey === 'pengantar_text' && c.label) {
      c.label = c.label.replace(/<img src="x"[^>]*\/>/, cleanGreetingScript);
      console.log('Updated pengantar_text with clean Indonesian-default greeting script.');
    }
  }
}

fs.writeFileSync(tmplPath, JSON.stringify(tmpl, null, 2), 'utf8');
console.log('Template file saved successfully.');
