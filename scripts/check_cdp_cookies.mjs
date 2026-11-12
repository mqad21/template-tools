const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/ACC76512061933F06548070E7B9EC679');

ws.addEventListener('open', () => {
  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: {
      expression: `(async () => {
        // Let's see if there are any indexedDB or localStorage entries or if we can fetch
        return {
          cookies: document.cookie,
          origin: window.location.origin
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    }
  }));
});

ws.addEventListener('message', (event) => {
  console.log('Result:', JSON.stringify(JSON.parse(event.data), null, 2));
  ws.close();
});
