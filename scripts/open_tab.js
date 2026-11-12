const http = require('http');

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => resolve(JSON.parse(d)));
    }).on('error', reject);
  });
}

async function main() {
  const version = await getJson('http://127.0.0.1:9222/json/version');
  const wsUrl = version.webSocketDebuggerUrl;
  console.log('Browser WS:', wsUrl);

  const ws = new WebSocket(wsUrl);
  ws.onopen = () => {
    // create a new target pointing to localhost:5175
    ws.send(JSON.stringify({
      id: 1,
      method: 'Target.createTarget',
      params: { url: 'http://localhost:5175' }
    }));
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    console.log('Message from browser:', msg);
    if (msg.id === 1) {
      console.log('Target created:', msg.result.targetId);
      ws.close();
      process.exit(0);
    }
  };
}

main().catch(console.error);
