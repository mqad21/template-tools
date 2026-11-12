const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/ACC76512061933F06548070E7B9EC679');

ws.addEventListener('open', () => {
  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: {
      expression: `(async () => {
        const templateId = '6397ceef-efc2-462a-9007-6998e341c308';
        const res = await fetch('/test_template.json');
        const data = await res.json();
        localStorage.setItem('fasih_current_template_id', templateId);
        localStorage.setItem('fasih_template_ids', JSON.stringify([templateId]));
        localStorage.setItem('fasih_template_' + templateId, JSON.stringify(data));
        localStorage.setItem('fasih_validation_' + templateId, JSON.stringify({ testFunctions: [] }));
        localStorage.setItem('fasih_preset_' + templateId, JSON.stringify({ predata: [] }));
        localStorage.setItem('fasih_response_' + templateId, JSON.stringify({ answers: [] }));
        console.log('Successfully set localStorage for template!');
        window.location.reload();
        return { success: true, title: data.title };
      })()`,
      awaitPromise: true,
      returnByValue: true
    }
  }));
});

ws.addEventListener('message', (event) => {
  console.log('Result:', JSON.stringify(JSON.parse(event.data), null, 2));
  setTimeout(() => ws.close(), 1000);
});
