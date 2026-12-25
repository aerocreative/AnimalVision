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

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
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
    const [w, h] = innerHeight > innerWidth ? [960, 1280] : [1280, 960]; // phones turn the picture with the screen
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const x = c.getContext('2d', { willReadFrequently: true });
    const img = new Image();
    img.src = scene ?? '';
    const paint = () => {
      if (scene) { if (img.complete) x.drawImage(img, 0, 0, w, h); } else {
        ['#ff6700', '#466e28', '#6ea0dc', '#ffffff'].forEach((f, i) => { x.fillStyle = f; x.fillRect((i * w) / 4, 0, w / 4, h); });
        x.fillStyle = which === 1 ? '#000' : '#fff';
        x.fillRect(0, 0, w, 160);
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

// Lets a test stop the page's clock, so each step of an opening can be looked at for as long as it takes
const clock = () => {
  const real = performance.now.bind(performance), frame = requestAnimationFrame.bind(window);
  window.stopped = null;
  performance.now = () => window.stopped ?? real();
  window.requestAnimationFrame = (f) => frame((t) => f(window.stopped ?? t));
};

const srgb = (v) => 255 * v ** (1 / 2.2);
const lin = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
const dot = (a, b) => a.reduce((s, n, i) => s + n * b[i], 0);
const near = (got, want, what, by = 6) => got.slice(0, 3).forEach((n, i) => assert.ok(Math.abs(n - want[i]) <= by, `${what}: got ${got}, expected about ${want.map(Math.round)}`));

const PAPER = '#efe6d2';
const EYES = {
  bee: [[0.113, 0.674, 0.213], [0.037, 0.077, 0.886]], bear: [[0.162, 0.657, 0.181], [0.03, 0.1, 0.87]],
  deer: [[0.08, 0.677, 0.243], [0.008, 0.183, 0.809]], snake: [[0.168, 0.654, 0.179], [0, 0.368, 0.632]],
};
const seenBy = (who, hex) => { const c = lin(hex); if (!EYES[who]) return c.map(srgb); const [l, s] = EYES[who].map((row) => srgb(dot(row, c))); return [l, l, s]; };

// Middles of the paper name tags in a picture: columns holding the tag's color, split where there's a gap
const tagsIn = ({ data, width, gap }, color) => {
  const columns = new Set();
  for (let i = 0; i < data.length; i += 4) if (color.every((v, k) => Math.abs(data[i + k] - v) < 7)) columns.add((i / 4) % width);
  const runs = [];
  for (const x of [...columns].sort((a, b) => a - b)) if (runs.length && x - runs.at(-1)[1] <= gap) runs.at(-1)[1] = x; else runs.push([x, x]);
  return runs.filter(([a, b]) => b - a > gap / 2).map(([a, b]) => (a + b) / 2);
};

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const scene = SCENE && `data:image/png;base64,${(await readFile(SCENE)).toString('base64')}`;

async function open({ quest, ...options }, labels) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(String(e)));
  await page.addInitScript(clock);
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

// Moves a stopped clock on, then gives the page time to draw
const wait = async (page, ms) => { await page.evaluate((ms) => { window.stopped += ms; }, ms); await page.waitForTimeout(300); };

async function phone() {
  const { page, problems } = await open({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, ['camera2 0, facing back']);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-home-wide.png`, fullPage: true });
  await page.evaluate(() => { window.stopped = performance.now(); });
  await page.locator('[data-view="1"]').click();
  await page.waitForFunction(() => !document.getElementById('viewer').hidden);
  await page.waitForTimeout(300);
  const sample = async () => page.evaluate(async (b64) => {
    const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
    const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    // Leaf strip and sky strip sit just left and right of each lens centre (32 mm from the middle),
    // between the hanging pictures and the name tag.
    // The brightest dot in a patch about one bee lens wide, since lenses are dark at the rim.
    const at = (mm) => {
      const { data } = x.getImageData(img.width / 2 + (mm / 0.16) * 2 - 8, img.height * 0.61 - 8, 16, 16);
      return [0, 1, 2].map((i) => Math.max(...data.filter((_, n) => n % 4 === i)));
    };
    return { left: [at(-37), at(-27)], right: [at(27), at(37)] };
  }, (await page.screenshot({ type: 'png' })).toString('base64'));
  const stages = [ // what the opening shows, and when
    ['paper', 700, (who) => [PAPER, PAPER].map((c) => seenBy('human', c))],
    ['sight', 2000, (who) => [PAPER, PAPER].map((c) => seenBy(who, c))],
    ['live', 2300, (who) => ['#466e28', '#6ea0dc'].map((c) => seenBy(who, c))],
  ];
  for (const name of ['bee', 'bear', 'deer', 'snake', 'human']) {
    for (const [stage, ms, want] of name === 'human' ? [['live', 700, stages[2][2]]] : stages) {
      await wait(page, ms);
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-${name}-${stage}.png` });
      if (scene) continue;
      const seen = await sample();
      for (const side of ['left', 'right']) want(name).forEach((c, i) => near(seen[side][i], c, `${name} ${stage} ${side} ${i ? 'sky' : 'leaf'}`));
    }
    await page.locator('#next').click({ position: { x: 200, y: 150 } });
    await page.waitForTimeout(250);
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

// An iPhone held upright: asks for motion first, fills the screen, and the pictures stay put as it turns
async function upright() {
  const { page, problems } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, ['Back Camera']);
  await page.evaluate(() => {
    DeviceOrientationEvent.requestPermission = async () => { window.motion = { tapped: navigator.userActivation.isActive, cameras: window.asked.length }; return 'granted'; };
    window.stopped = performance.now();
    window.turn = 0;
    setInterval(() => dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: (window.turn + 360) % 360, beta: 80, gamma: 0 })), 16);
  });
  await page.locator('[data-view="2"]').click();
  await page.waitForFunction(() => !document.getElementById('viewer').hidden);
  assert.deepEqual(await page.evaluate(() => window.motion), { tapped: true, cameras: 0 }, 'asks for motion in the tap, before the camera');
  const shoot = async (name) => {
    const shot = await page.screenshot({ type: 'png', ...(SHOTS && { path: `${SHOTS}/upright-${name}.png` }) });
    return page.evaluate(async (b64) => {
      const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
      const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
      const x = c.getContext('2d'); x.drawImage(img, 0, 0);
      const dot = (fx, fy) => [...x.getImageData(img.width * fx, img.height * fy, 1, 1).data];
      // The middle picture's name tag
      const tag = x.getImageData(0, img.height * 0.53, img.width, img.height * 0.04);
      return { corners: [dot(0.01, 0.8), dot(0.99, 0.8)], tag: { data: [...tag.data], width: tag.width, gap: 40 } };
    }, shot.toString('base64'));
  };
  await wait(page, 700);
  await shoot('paper');
  await wait(page, 2000);
  await shoot('sight');
  await wait(page, 2300);
  const before = await shoot('live');
  await page.evaluate(() => { window.turn = -7; }); // seven degrees to the right
  await wait(page, 300);
  await wait(page, 300);
  const after = await shoot('turned');
  if (!scene) {
    near(before.corners[0], seenBy('bear', '#ff6700'), 'fills the screen on the left');
    near(before.corners[1], seenBy('bear', '#ffffff'), 'fills the screen on the right');
    const tags = [before, after].map(({ tag }) => tagsIn(tag, seenBy('bear', PAPER))[0]);
    const across = 0.308; // half the screen's width, as x/z
    near([(tags[0] / 390 - 1) * across], [0.1], 'the middle picture hangs just right of centre', 0.01);
    near([(tags[1] / 390 - 1) * across], [Math.tan(Math.atan(0.1) - (7 * Math.PI) / 180)], 'and slides left when the phone turns right', 0.012);
  }
  await page.locator('#menu summary').click();
  assert.ok(await page.locator('#gap').isHidden(), 'no viewer settings when held upright');
  await page.locator('#leave').click();
  assert.ok(await page.locator('#viewer').isHidden());
  assert.deepEqual(problems, []);
  console.log('phone held upright: ok');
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
  const face = (degrees) => page.evaluate((half) => window.device.quaternion.set(0, Math.sin(half), 0, Math.cos(half)), (degrees * Math.PI) / 360);
  // Both eyes' pictures from y/z a to b, with the numbers that turn a column into x/z
  const strip = (a, b) => page.evaluate(([a, b]) => new Promise((done) => {
    const c = [...document.querySelectorAll('canvas')].find((k) => k.getContext('webgl2')); // the emulator moves it
    const session = window.device.activeSession;
    session.requestAnimationFrame(async (_, frame) => {
      const space = await session.requestReferenceSpace('viewer');
      session.requestAnimationFrame((_, f) => {
        const { views } = f.getViewerPose(space);
        queueMicrotask(() => done(views.map(({ projectionMatrix: p }, eye) => {
          const w = c.width / 2, row = (y) => Math.round((c.height * (1 - y * p[5] + p[9])) / 2);
          const small = Object.assign(document.createElement('canvas'), { width: w, height: row(a) - row(b) });
          const x = small.getContext('2d');
          x.drawImage(c, eye * w, row(b), w, small.height, 0, 0, w, small.height);
          return { data: [...x.getImageData(0, 0, w, small.height).data], width: w, gap: w / 25, scale: p[0], skew: p[8] };
        })));
      });
    });
  }), [a, b]);
  const across = ({ width, scale, skew }, column) => ((2 * column) / width - 1 + skew) / scale;
  for (const name of ['bee', 'bear', 'deer', 'snake', 'human']) {
    if (name !== 'bee') await trigger();
    await page.waitForTimeout(300);
    await page.evaluate(() => { window.stopped = performance.now(); });
    for (const [stage, ms] of [['paper', 400], ['sight', 2000], ['live', 2400]]) {
      await wait(page, ms);
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/quest-${name}-${stage}.png` });
    }
    if (name === 'bear' && !scene) {
      // The three pictures hang 1.5 m away: the right size, and a little apart in the two eyes
      const tag = seenBy('bear', PAPER);
      const eyes = await strip(-0.1, -0.03);
      eyes.forEach((eye, right) => {
        const places = tagsIn(eye, tag).map((x) => across(eye, x));
        near(places, [-0.35, 0, 0.35].map((x) => x + (right ? -0.021 : 0.021)), `pictures in the ${right ? 'right' : 'left'} eye`, 0.012);
      });
      await face(12); // and they stay put when the head turns left
      await wait(page, 1600);
      await wait(page, 1600);
      const [left] = await strip(-0.1, -0.03);
      near([across(left, tagsIn(left, tag)[1])], [Math.tan((12 * Math.PI) / 180) + 0.021], 'the middle picture after turning', 0.015);
      await face(0);
      await wait(page, 1600);
    }
    await page.evaluate(() => { window.stopped = null; });
  }
  await page.waitForTimeout(2500);
  if (!scene) {
    // The camera picture is life-size: its two middle strips together are 0.74 of its distance across
    const [left] = await strip(0.05, 0.06);
    const sky = [], leaf = [];
    for (let x = 0; x < left.width; x++) {
      const [r, g, b] = left.data.slice(x * 4, x * 4 + 3);
      if (Math.abs(r - 70) < 12 && Math.abs(g - 110) < 12 && b < 60) leaf.push(x);
      if (Math.abs(r - 110) < 12 && b > 200) sky.push(x);
    }
    near([across(left, Math.max(...sky)) - across(left, Math.min(...leaf))], [(0.5 / 0.677) * (1.5 / 1.575)], 'size of the camera picture', 0.012);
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

await phone();
await upright();
await quest3();
await browser.close();
server.close();
