const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/FE7C0DFFE353DD38EE588D83928BD9F5');

ws.addEventListener('open', () => {
  setTimeout(() => {
    ws.send(JSON.stringify({
      id: 1,
      method: 'Runtime.evaluate',
      params: {
        expression: `(() => {
          return {
            url: window.location.href,
            title: document.title,
            body: document.body?.innerText?.slice(0, 500)
          };
        })()`,
        returnByValue: true
      }
    }));
  }, 2000);
});

ws.addEventListener('message', (event) => {
  console.log('Result:', JSON.stringify(JSON.parse(event.data), null, 2));
  ws.close();
});
