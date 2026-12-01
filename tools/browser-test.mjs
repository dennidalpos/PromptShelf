// Real-browser checks over CDP. Requires Node 24+ and locally installed Chrome or Edge.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const browser = process.env.PROMPTSHELF_BROWSER || (process.platform === 'win32'
  ? path.join(process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)', 'Microsoft/Edge/Application/msedge.exe')
  : 'google-chrome');

async function waitFor(description, check) {
  const end = Date.now() + 12000;
  while (Date.now() < end) {
    const result = await check();
    if (result) return result;
    await delay(50);
  }
  throw new Error('Timed out waiting for ' + description);
}

function command(program, args) {
  const child = spawn(program, args, { cwd: root, windowsHide: true });
  let output = '', launchError;
  child.on('error', error => { launchError = error; });
  child.stdout.on('data', chunk => { output += chunk; });
  child.stderr.on('data', chunk => { output += chunk; });
  return {
    child,
    output() {
      if (launchError) throw launchError;
      if (child.exitCode !== null) throw new Error(`${program} exited (${child.exitCode})\n${output}`);
      return output;
    }
  };
}

function connect(socket) {
  let id = 0;
  const pending = new Map();
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });
  socket.addEventListener('close', () => {
    for (const { reject } of pending.values()) reject(new Error('Browser connection closed'));
    pending.clear();
  });
  return (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

const profile = await mkdtemp(path.join(tmpdir(), 'promptshelf-browser-'));
const children = [];
let socket, cdp;
try {
  const server = command(process.execPath, ['tools/serve.mjs', '0']);
  children.push(server.child);
  const base = await waitFor('preview URL', () => server.output().match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0]);
  const chrome = command(browser, [
    '--headless', '--disable-gpu', '--disable-background-networking', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0',
    `--user-data-dir=${profile}`, 'about:blank'
  ]);
  children.push(chrome.child);
  const port = await waitFor('browser debug port', async () => {
    chrome.output();
    return (await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')[0];
  });
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  cdp = connect(socket);
  const faviconErrors = [];
  socket.addEventListener('message', ({ data }) => {
    const { method, params } = JSON.parse(data);
    if (method === 'Log.entryAdded' && params.entry.level === 'error' && params.entry.url === base + 'favicon.ico') {
      faviconErrors.push(params.entry.text);
    }
  });
  await cdp('Log.enable');

  async function evaluate(expression) {
    const { result, exceptionDetails } = await cdp('Runtime.evaluate', {
      expression, returnByValue: true, awaitPromise: true
    });
    if (exceptionDetails) throw new Error(result.description || exceptionDetails.text);
    return result.value;
  }
  const element = selector => `document.querySelector(${JSON.stringify(selector)})`;
  const click = selector => evaluate(`${element(selector)}.click()`);
  const ready = selector => waitFor(selector, () => evaluate(`Boolean(${element(selector)})`));
  const viewport = width => cdp('Emulation.setDeviceMetricsOverride', {
    width, height: 800, deviceScaleFactor: 1, mobile: false
  });
  async function pressEnter(selector) {
    await evaluate(`${element(selector)}.focus()`);
    const key = { key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 };
    await cdp('Input.dispatchKeyEvent', { ...key, type: 'keyDown', text: '\r', unmodifiedText: '\r' });
    await cdp('Input.dispatchKeyEvent', { ...key, type: 'keyUp' });
  }

  await viewport(320);
  await cdp('Page.navigate', { url: base + '#/prompts/DAT04' });
  await ready('#f_sample');
  assert.equal(await evaluate("fetch('/favicon.ico').then(response => response.status)"), 204);
  await evaluate(`document.querySelector('#lg').value='it';
    document.querySelector('#lg').dispatchEvent(new Event('change'))`);
  await waitFor('Italian interface', () => evaluate("document.documentElement.lang === 'it'"));
  const copyInView = await evaluate(`(() => {
    const box = document.querySelector('#cp').getBoundingClientRect();
    return box.width > 0 && box.left >= 0 && box.right <= innerWidth;
  })()`);
  assert.equal(copyInView, true, 'the primary copy button fits at 320px in Italian');

  const sample = '    one  \n\n\n    two';
  await evaluate(`(() => {
    const format = document.querySelector('#f_format');
    const sample = document.querySelector('#f_sample');
    format.selectedIndex = 1;
    format.dispatchEvent(new Event('input',{bubbles:true}));
    sample.value = ${JSON.stringify(sample)};
    sample.dispatchEvent(new Event('input',{bubbles:true}));
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
      writeText: async text => { window.copiedText = text; }
    }});
  })()`);
  assert.ok((await evaluate("document.querySelector('#bd').textContent")).includes(sample));
  await click('#cp');
  const copied = await waitFor('successful copy', () => evaluate('window.copiedText'));
  assert.ok(copied.startsWith('Diagnose why') && copied.includes(sample));
  assert.equal(await evaluate("document.querySelector('#toast').textContent"), 'Prompt copiato');

  await evaluate(`Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
    writeText: async () => { throw new Error('Simulated clipboard refusal'); }
  }});document.execCommand=()=>false`);
  await click('#cp');
  await waitFor('manual-copy dialog', () => evaluate("document.querySelector('#copy-help').open"));
  assert.deepEqual(await evaluate(`(() => {
    const field = document.querySelector('#copy-text');
    return [document.querySelector('#toast').textContent,field.value,field.selectionStart,field.selectionEnd];
  })()`), ['', copied, 0, copied.length]);
  await pressEnter('#copy-close');
  await waitFor('manual-copy dialog to close', () => evaluate("!document.querySelector('#copy-help').open"));

  await evaluate("location.hash='#/agents?f=agents&d=ctx02&r=1&c=Project+context'");
  await waitFor('references enabled', () => evaluate("document.querySelector('#refs').checked"));
  await evaluate("location.hash='#/agents?f=agents&d=ctx02'");
  await waitFor('shared link replaces session options', () => evaluate(`
    location.hash.endsWith('&r=0') && !document.querySelector('#refs').checked
    && document.querySelectorAll('#dirs input:checked').length === 1
    && document.querySelector('#cats [aria-current=true]').dataset.c === ''`));
  await evaluate("location.hash='#/agents?f=agents&d=&r=0'");
  await waitFor('empty shared selection', () => evaluate("document.querySelector('#acp').disabled"));
  await viewport(820);
  assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true);

  await pressEnter('#cats button:nth-child(2)');
  assert.equal(await evaluate("document.activeElement.matches('#cats button:nth-child(2)')"), true);
  await pressEnter('#all');
  assert.equal(await evaluate('document.activeElement.id'), 'all');
  await pressEnter('#ag-jump');
  assert.equal(await evaluate('document.activeElement.id'), 'pv');
  assert.deepEqual(faviconErrors, [], 'the local preview has no favicon console errors');

  await cdp('Page.navigate', { url: pathToFileURL(path.join(root, 'index.html')).href + '#/prompts/COD01' });
  await waitFor('local-file catalog', () => evaluate("location.protocol === 'file:' && document.querySelector('#det .cd')?.textContent === 'COD01'"));
  console.log('Browser smoke tests passed');
} finally {
  if (cdp && socket.readyState === WebSocket.OPEN) {
    await Promise.race([cdp('Browser.close').catch(() => {}), delay(1000)]);
  }
  if (socket) socket.close();
  for (const child of children.reverse()) {
    if (child.pid && child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
  }
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
