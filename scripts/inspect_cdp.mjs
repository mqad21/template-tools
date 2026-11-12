const ws = new WebSocket('ws://127.0.0.1:9222/devtools/page/ACC76512061933F06548070E7B9EC679');

ws.addEventListener('open', () => {
  console.log('Connected to CDP');
  // Evaluate in page
  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: {
      expression: `(() => {
        const store = window.__useStore || null;
        const rootText = document.body.innerText.slice(0, 500);
        const iframes = Array.from(document.querySelectorAll('iframe')).map(f => {
          let doc = null;
          try {
            doc = f.contentDocument ? {
              title: f.contentDocument.title,
              bodySnippet: f.contentDocument.body ? f.contentDocument.body.innerText.slice(0, 300) : null,
              buttons: Array.from(f.contentDocument.querySelectorAll('button')).map(b => ({
                text: b.innerText,
                disabled: b.disabled,
                classes: b.className
              }))
            } : 'cross-origin';
          } catch (e) {
            doc = 'error: ' + e.message;
          }
          return { src: f.src, doc };
        });
        const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
          text: b.innerText,
          disabled: b.disabled
        }));
        return {
          url: window.location.href,
          rootText,
          buttons: buttons.slice(0, 15),
          iframes
        };
      })()`,
      returnByValue: true
    }
  }));
});

ws.addEventListener('message', (event) => {
  console.log('CDP Result:', JSON.stringify(JSON.parse(event.data), null, 2));
  ws.close();
});

ws.addEventListener('error', (err) => {
  console.error('WS error:', err);
});
