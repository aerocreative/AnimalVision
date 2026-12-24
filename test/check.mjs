// Runs the real page in Chromium with a pretend phone camera, then with a pretend Quest 3
// (Meta's own WebXR emulator, iwer), and reads back what each eye is shown.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const IWER = process.env.IWER ?? new URL('../node_modules/iwer/build/iwer.min.js', import.meta.url).pathname;
const SCENE = process.env.SCENE; // optional picture to use as what the camera sees
const SHOTS = process.env.SHOTS; // optional folder for screenshots
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  const path = req.url === '/' ? '/index.html' : req.url;
  try {
    const body = await readFile(new URL(`../docs${path}`, import.meta.url));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'text/plain' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/`;

// Four known colours, or SCENE. The left and right cameras differ in the top strip.
const fakeCameras = ({ scene, labels }) => {
  window.asked = [];
  const make = (which) => {
    const c = Object.assign(document.createElement('canvas'), { width: 1280, height: 960 });
    const x = c.getContext('2d', { willReadFrequently: true });
    const img = new Image();
    img.src = scene ?? '';
    const paint = () => {
      if (scene) { if (img.complete) x.drawImage(img, 0, 0, 1280, 960); } else {
        ['#ff6700', '#466e28', '#6ea0dc', '#ffffff'].forEach((f, i) => { x.fillStyle = f; x.fillRect(i * 320, 0, 320, 960); });
        x.fillStyle = which === 1 ? '#000' : '#fff';
        x.fillRect(0, 0, 1280, 160);
      }
      setTimeout(paint, 33);
    };
    paint();
    return c.captureStream(30);
  };
  navigator.mediaDevices.getUserMedia = async ({ video }) => {
    window.asked.push(video);
    if (window.refuse) throw new DOMException('no', 'NotAllowedError');
    return make(Number(video.deviceId?.exact ?? 0));
  };
  navigator.mediaDevices.enumerateDevices = async () => labels.map((label, i) => ({ kind: 'videoinput', deviceId: String(i), label }));
};

const srgb = (v) => 255 * v ** (1 / 2.2);
const lin = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
const dot = (a, b) => a.reduce((s, n, i) => s + n * b[i], 0);
const near = (got, want, what, by = 6) => got.slice(0, 3).forEach((n, i) => assert.ok(Math.abs(n - want[i]) <= by, `${what}: got ${got}, expected about ${want.map(Math.round)}`));

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const scene = SCENE && `data:image/png;base64,${(await readFile(SCENE)).toString('base64')}`;

async function open({ quest, ...options }, labels) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(String(e)));
  await page.addInitScript(fakeCameras, { scene, labels });
  if (quest) {
    await page.addInitScript({ path: IWER });
    await page.addInitScript(() => {
      window.device = new IWER.XRDevice(IWER.metaQuest3);
      window.device.installRuntime({ forceInstall: true });
      window.device.stereoEnabled = true;
      localStorage.tune = '{"lag":1500}'; // a very slow camera, so the test can catch a picture in between
    });
  }
  await page.goto(url);
  return { page, problems };
}

async function phone() {
  const { page, problems } = await open({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, ['camera2 0, facing back']);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-home-wide.png`, fullPage: true });
  await page.locator('[data-view="1"]').click();
  await page.waitForFunction(() => !document.getElementById('viewer').hidden);
  for (const name of ['bee', 'bear', 'deer', 'snake', 'human']) {
    await page.waitForTimeout(name === 'bee' ? 2500 : 700); // the bee's lenses take a second to grow
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-${name}.png` });
    if (!scene) {
      const shot = await page.screenshot({ type: 'png' });
      const seen = await page.evaluate(async (b64) => {
        const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
        const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
        const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        // Leaf strip and sky strip sit just left and right of each lens centre (32 mm from the middle)
        // The brightest dot in a patch about one bee lens wide, since lenses are dark at the rim.
        const at = (mm) => {
          const { data } = x.getImageData(img.width / 2 + (mm / 0.16) * 2 - 8, img.height * 0.46 - 8, 16, 16);
          return [0, 1, 2].map((i) => Math.max(...data.filter((_, n) => n % 4 === i)));
        };
        return { left: [at(-37), at(-27)], right: [at(27), at(37)] };
      }, shot.toString('base64'));
      const eye = { bee: [[0.113, 0.674, 0.213], [0.037, 0.077, 0.886]], bear: [[0.162, 0.657, 0.181], [0.03, 0.1, 0.87]], deer: [[0.08, 0.677, 0.243], [0.008, 0.183, 0.809]], snake: [[0.168, 0.654, 0.179], [0, 0.368, 0.632]] }[name];
      const want = (hex) => { const c = lin(hex); if (!eye) return c.map(srgb); const [l, s] = eye.map((row) => srgb(dot(row, c))); return [l, l, s]; };
      for (const side of ['left', 'right']) {
        near(seen[side][0], want('#466e28'), `${name} ${side} leaf`);
        near(seen[side][1], want('#6ea0dc'), `${name} ${side} sky`);
      }
    }
    await page.locator('#next').click({ position: { x: 200, y: 150 } });
  }
  await page.locator('#menu summary').click();
  await page.locator('#zoom').fill('1.4');
  await page.locator('#gap').fill('60');
  await page.waitForTimeout(200);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-menu.png` });
  await page.locator('#leave').click();
  assert.ok(await page.locator('#viewer').isHidden(), 'Leave closes the viewer');
  assert.equal(await page.locator('.cam').count(), 0, 'Leave turns the camera off');
  assert.deepEqual(await page.evaluate(() => { const { zoom, gap } = JSON.parse(localStorage.tune); return { zoom, gap }; }), { zoom: 1.4, gap: 60 });
  // Saying no to the camera
  await page.evaluate(() => { window.refuse = true; });
  await page.locator('[data-view="2"]').click();
  await page.waitForFunction(() => document.getElementById('status').textContent.includes("didn't turn on"));
  await page.locator('#lang').click();
  assert.equal(await page.locator('h1').textContent(), 'Mira como un animal');
  const missing = await page.evaluate(() => [...document.querySelectorAll('[data-t]')].filter((e) => !e.textContent || e.textContent === 'undefined').map((e) => e.dataset.t));
  assert.deepEqual(missing, []);
  assert.deepEqual(problems, []);
  console.log('phone: ok');
}

async function quest3() {
  const userAgent = 'Mozilla/5.0 (X11; Linux x86_64; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/42.0 Chrome/142.0 VR Safari/537.36';
  const { page, problems } = await open({ quest: true, userAgent, viewport: { width: 1280, height: 720 } }, ['camera 0, facing front', 'camera 1, facing back', 'camera 2, facing back']);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/quest-home.png`, fullPage: true });
  await page.locator('[data-view="1"]').click();
  await page.waitForFunction(() => window.device.activeSession);
  assert.deepEqual(await page.evaluate(() => window.asked.map((v) => v.deviceId?.exact)), [undefined, '1', '2'], 'opens the left camera, then the right');
  await page.waitForFunction(() => window.device.activeSession.frameRate === 120); // starts at the fastest the headset offers
  const trigger = (hand = 'right') => page.evaluate(async (hand) => {
    const controller = window.device.controllers[hand];
    controller.updateButtonValue('trigger', 1);
    await new Promise((r) => setTimeout(r, 150));
    controller.updateButtonValue('trigger', 0);
  }, hand);
  for (const name of ['bee', 'bear', 'deer', 'snake', 'human']) {
    if (name !== 'bee') await trigger();
    await page.waitForTimeout(name === 'bee' ? 2000 : 700);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/quest-${name}.png` });
  }
  await trigger('left'); // back one, to the snake, whose colours differ from Your eyes
  await page.waitForTimeout(500);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/quest-back.png` });
  await trigger();
  await page.waitForTimeout(300);
  if (!scene) {
    // Turn the head 15 degrees left. A picture taken before the turn must stay put in the room,
    // so it slides right in view, then new pictures bring it back to the middle.
    const slide = await page.evaluate(async () => {
      const c = [...document.querySelectorAll('canvas')].find((k) => k.getContext('webgl2')); // the emulator moves it
      const small = Object.assign(document.createElement('canvas'), { width: 640, height: 1 });
      const x = small.getContext('2d', { willReadFrequently: true });
      const session = window.device.activeSession;
      // Where the leaf strip meets the sky strip in the left eye, read right after the app draws
      const greenToSky = () => new Promise((done) => session.requestAnimationFrame(() => queueMicrotask(() => {
        x.drawImage(c, 0, c.height * 0.55, c.width / 2, 1, 0, 0, 640, 1);
        const { data } = x.getImageData(0, 0, 640, 1);
        for (let i = 0; i < 640; i++) if (Math.abs(data[i * 4] - 110) < 12 && Math.abs(data[i * 4 + 2] - 220) < 12) return done(i);
        done(-1);
      })));
      const before = await greenToSky();
      const half = (15 * Math.PI) / 360;
      window.device.quaternion.set(0, Math.sin(half), 0, Math.cos(half));
      await greenToSky();
      const during = await greenToSky();
      await new Promise((r) => setTimeout(r, 2500));
      return { before, during, after: await greenToSky() };
    });
    assert.ok(slide.before > 0 && slide.during - slide.before > 40, `late picture stays put in the room: ${JSON.stringify(slide)}`);
    assert.ok(Math.abs(slide.after - slide.before) < 4, `new pictures come back to the middle: ${JSON.stringify(slide)}`);
  }
  // This computer has no graphics chip, so it can't keep up: soft edges first, then lower rates, never under 72
  await page.waitForFunction(() => window.device.activeSession.frameRate === 72, null, { timeout: 40000 });
  await page.evaluate(() => window.device.activeSession.end());
  await page.waitForFunction(() => !document.querySelector('.cam'));
  // A headset that doesn't share its front cameras
  await page.evaluate(() => { navigator.mediaDevices.enumerateDevices = async () => [{ kind: 'videoinput', deviceId: '0', label: 'camera 0, facing front' }]; });
  await page.locator('[data-view="1"]').click();
  await page.waitForFunction(() => document.getElementById('status').textContent.includes('front cameras'));
  assert.deepEqual(problems, []);
  console.log('quest: ok');
}

await Promise.all([phone(), quest3()]);
await browser.close();
server.close();
