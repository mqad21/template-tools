const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/ACC76512061933F06548070E7B9EC679');

ws.addEventListener('open', () => {
  ws.send(JSON.stringify({
    id: 1,
    method: 'Target.createTarget',
    params: { url: 'https://fasih-survey.bps.go.id/designer/template/6397ceef-efc2-462a-9007-6998e341c308' }
  }));
});

ws.addEventListener('message', (event) => {
  console.log('Target created:', JSON.stringify(JSON.parse(event.data), null, 2));
  setTimeout(() => ws.close(), 1000);
});
