const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/ACC76512061933F06548070E7B9EC679');

ws.addEventListener('open', () => {
  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: {
      expression: `(() => {
        return {
          current: localStorage.getItem('fasih_current_template_id'),
          ids: localStorage.getItem('fasih_template_ids'),
          tplLen: localStorage.getItem('fasih_template_6397ceef-efc2-462a-9007-6998e341c308')?.length
        };
      })()`,
      returnByValue: true
    }
  }));
});

ws.addEventListener('message', (event) => {
  console.log('Result:', JSON.stringify(JSON.parse(event.data), null, 2));
  ws.close();
});
