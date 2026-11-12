import fs from 'fs';

const tplStr = fs.readFileSync('D:/shared/template-tools/templates/6397ceef-efc2-462a-9007-6998e341c308/template.json', 'utf8');

const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/ACC76512061933F06548070E7B9EC679');

ws.addEventListener('open', () => {
  console.log('Connected to CDP');
  // Send expression to populate localStorage
  const code = `(() => {
    const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
    localStorage.setItem('fasih_current_template_id', templateId);
    localStorage.setItem('fasih_template_ids', JSON.stringify([templateId]));
    localStorage.setItem('fasih_validation_' + templateId, JSON.stringify({ testFunctions: [] }));
    localStorage.setItem('fasih_preset_' + templateId, JSON.stringify({ predata: [] }));
    localStorage.setItem('fasih_response_' + templateId, JSON.stringify({ answers: [] }));
    return 'storage-injected';
  })()`;

  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: { expression: code, returnByValue: true }
  }));
});

let step = 1;
ws.addEventListener('message', (event) => {
  const res = JSON.parse(event.data);
  console.log('Step', step, 'res:', res.id);
  if (step === 1) {
    step = 2;
    // Set template content chunk or direct call
    const setTplCode = `(() => {
      const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
      fetch('/test_template.json')
        .then(r => r.json())
        .then(data => {
          localStorage.setItem('fasih_template_' + templateId, JSON.stringify(data));
          console.log('Loaded template from test_template.json to localStorage!');
          window.location.reload();
        });
      return 'fetching';
    })()`;
    ws.send(JSON.stringify({
      id: 2,
      method: 'Runtime.evaluate',
      params: { expression: setTplCode, returnByValue: true }
    }));
  } else if (step === 2) {
    console.log('Reload triggered in browser');
    setTimeout(() => {
      ws.close();
    }, 1500);
  }
});
