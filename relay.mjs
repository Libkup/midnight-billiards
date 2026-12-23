// 可选：在手机/电脑上运行本文件，让两个“不同浏览器”也能联机。
// 用法：npm install 之后执行 npm start；端口默认 8787。
// 然后两块屏都打开：http://<电脑或手机IP>:8787/index.html?cross=left&room=任意房间名&ws=ws://<同IP>:8787
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';

const here = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 8787);
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml' };

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let rel = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    if (rel === '/__health') { res.writeHead(200, {'content-type':'text/plain'}); return res.end('ok'); }
    const file = path.normalize(path.join(here, rel));
    if (!file.startsWith(here)) { res.writeHead(403); return res.end('forbidden'); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404, {'content-type':'text/plain; charset=utf-8'}); return res.end('not found'); }
      res.writeHead(200, {'content-type':types[path.extname(file)] || 'application/octet-stream', 'cache-control':'no-store'});
      res.end(data);
    });
  } catch {
    res.writeHead(400); res.end('bad request');
  }
});

const wss = new WebSocketServer({ server });
wss.on('connection', (ws) => {
  ws.room = '';
  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    if (!msg || typeof msg.room !== 'string' || !msg.room) return;
    ws.room = msg.room;
    const data = raw.toString();
    for (const peer of wss.clients) {
      if (peer !== ws && peer.readyState === 1 && peer.room === msg.room) peer.send(data);
    }
  });
  // 断线检测交给浏览器的心跳和重连。
  ws.on('error', () => {});
});

server.listen(port, '0.0.0.0', () => {
  console.log(`午夜台球跨屏服务已启动: http://<本机IP>:${port}/`);
  console.log('两块屏都用同一个 room，并在地址里加 &ws=ws://<本机IP>:' + port);
});
