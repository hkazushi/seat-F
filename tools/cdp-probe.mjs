// 使い方: node cdp.mjs <url> <幅> <高さ> <評価するJS(Promise可)> [スクショ保存先]
// CDP_LOG=1 を付けると、ページの例外と console 出力も表示する
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [url, w, h, expr, shotPath] = process.argv.slice(2);
const port = 9333 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${process.env.CDP_PROFILE}`, `--window-size=${w},${h}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50; i++) { await sleep(200); try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); target = l.find((t) => t.type === 'page'); if (target) break; } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (process.env.CDP_LOG && (d.method === 'Runtime.exceptionThrown' || d.method === 'Runtime.consoleAPICalled')) console.log('[page]', JSON.stringify(d.params.exceptionDetails?.exception?.description ?? d.params.args?.map((a) => a.value ?? a.description)).slice(0, 1500)); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 600 });
await send('Page.enable');
if (process.env.CDP_LOG) await send('Runtime.enable');
await send('Page.navigate', { url });
await sleep(2500);
const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
console.log(JSON.stringify(r.result?.result?.value ?? r.result, null, 1));
if (shotPath) { const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); writeFileSync(shotPath, Buffer.from(s.result.data, 'base64')); }
ws.close(); chrome.kill();
