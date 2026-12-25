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
  window.tracks = [];
  const make = (which, tall = 960) => {
    const [w, h] = innerHeight > innerWidth ? [960, 1280] : [1280, tall]; // phones turn the picture with the screen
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
      if (window.frozen !== true) setTimeout(paint, 33);
    };
    paint();
    const stream = c.captureStream(30);
    window.tracks.push(...stream.getTracks());
    return stream;
  };
  navigator.mediaDevices.getUserMedia = async ({ video }) => {
    window.asked.push(video);
    if (window.refuse) throw new DOMException('no', 'NotAllowedError');
    await window.slow;
    return make(Number(video.deviceId?.exact ?? 0), video.height?.ideal);
  };
  navigator.mediaDevices.enumerateDevices = async () => labels.map((label, i) => ({ kind: 'videoinput', deviceId: String(i), label: window.asked.length ? label : '' }));

};

// Lets a test stop the page's clock, so each step of an opening can be looked at for as long as it takes
const clock = () => {
  const real = performance.now.bind(performance), frame = requestAnimationFrame.bind(window);
  window.stopped = null;
  performance.now = () => window.stopped ?? real();
  window.requestAnimationFrame = (f) => frame((t) => f(window.stopped ?? t));
  const { requestVideoFrameCallback: onVideo } = HTMLVideoElement.prototype;
  HTMLVideoElement.prototype.requestVideoFrameCallback = function (f) { return onVideo.call(this, (t, m) => f(t, { ...m, presentationTime: window.stopped ?? m.presentationTime })); };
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
      localStorage.tune = '{"lag":1000}'; // a very slow camera, so the test can catch a picture in between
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
  // Someone in a hurry taps two animals before the camera is on
  await page.evaluate(() => { window.slow = new Promise((r) => { window.hurry = r; }); });
  await page.locator('[data-view="2"]').click();
  await page.locator('[data-view="1"]').click();
  assert.ok(await page.evaluate(() => { const { top, bottom } = document.getElementById('status').getBoundingClientRect(); return top >= 0 && bottom <= innerHeight && bottom > top; }), 'the camera message is in sight');
  await page.evaluate(() => window.hurry());
  await page.waitForFunction(() => !document.getElementById('viewer').hidden);
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => window.tracks.filter((t) => t.readyState === 'live').length), 1, 'one camera, however many taps');
  assert.ok(await page.evaluate(() => document.getElementById('home').inert), 'the page behind the viewer is out of reach');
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
    ['sight', 5000, (who) => [PAPER, PAPER].map((c) => seenBy(who, c))],
    ['live', 4500, (who) => ['#466e28', '#6ea0dc'].map((c) => seenBy(who, c))],
  ];
  for (const name of ['bee', 'bear', 'deer', 'snake', 'human']) {
    for (const [stage, ms, want] of name === 'human' ? [['live', 700, stages[2][2]]] : stages) {
      await wait(page, ms);
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-${name}-${stage}.png` });
      if (scene) continue;
      const seen = await sample();
      for (const side of ['left', 'right']) want(name).forEach((c, i) => near(seen[side][i], c, `${name} ${stage} ${side} ${i ? 'sky' : 'leaf'}`));
    }
    if (name === 'bee') await wait(page, 3000); // to the very end of its opening
    await page.locator('#next').click({ position: { x: 200, y: 150 } });
    await page.waitForTimeout(250);
  }
  await wait(page, 1200);
  if (!scene) near((await sample()).left[0], seenBy('bee', '#466e28'), 'the bee, seen before, goes straight to the live camera');
  // With no new camera picture and nothing moving, nothing gets drawn
  const draws = await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const { drawArraysInstanced } = WebGL2RenderingContext.prototype, count = { n: 0 };
    WebGL2RenderingContext.prototype.drawArraysInstanced = function (...a) { count.n++; drawArraysInstanced.apply(this, a); };
    window.stopped += 6000; // past the name tag
    await wait(500);
    const busy = count.n;
    window.frozen = true;
    await wait(500);
    count.n = 0;
    await wait(500);
    return { busy, still: count.n };
  });
  assert.ok(draws.busy > 0 && draws.still === 0, `drawing without anything new: ${JSON.stringify(draws)}`);
  await page.locator('#menu summary').click();
  await page.locator('#zoom').fill('1.4');
  await page.locator('#gap').fill('60');
  await page.waitForTimeout(200);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone-menu.png` });
  await page.locator('#leave').click();
  assert.ok(await page.locator('#viewer').isHidden(), 'Leave closes the viewer');
  assert.equal(await page.locator('.cam').count(), 0, 'Leave turns the camera off');
  assert.ok(await page.evaluate(() => window.tracks.every((t) => t.readyState === 'ended')), 'and leaves none on');
  assert.deepEqual(await page.evaluate(() => { const { zoom, gap } = JSON.parse(localStorage.tune); return { zoom, gap }; }), { zoom: 1.4, gap: 60 });
  // Another app takes the camera
  await page.locator('[data-view="3"]').click();
  await page.waitForFunction(() => !document.getElementById('viewer').hidden);
  await page.evaluate(() => window.tracks.at(-1).dispatchEvent(new Event('ended')));
  assert.ok(await page.locator('#viewer').isHidden());
  assert.match(await page.locator('#status').textContent(), /turned off/);
  // Saying no to the camera
  await page.evaluate(() => { window.refuse = true; });
  await page.locator('[data-view="2"]').click();
  await page.waitForFunction(() => document.getElementById('status').textContent.includes("didn't turn on"));
  await page.locator('#lang').click();
  assert.equal(await page.locator('h1').textContent(), 'Mira como un animal');
  const missing = await page.evaluate(() => [...document.querySelectorAll('[data-t]')].filter((e) => !e.textContent || e.textContent === 'undefined').map((e) => e.dataset.t));
  assert.deepEqual(missing, []);
  // Losing the graphics brings back a fresh page
  await page.evaluate(() => { window.old = true; document.querySelector('canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); });
  await page.waitForFunction(() => !window.old && document.querySelector('.animal'));
  assert.deepEqual(problems, []);
  console.log('phone: ok');
}

// An iPhone with its rotation locked, so the page stays upright: the split picture waits until the phone is on
// its side, then gets drawn sideways, and the pictures stay put as the phone turns
async function iphone() {
  const { page, problems } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, ['Back Camera', 'Back Ultra Wide Camera', 'Front Camera']);
  await page.evaluate(() => {
    DeviceOrientationEvent.requestPermission = async () => { window.motion = { tapped: navigator.userActivation.isActive, cameras: window.asked.length }; return 'granted'; };
    window.stopped = performance.now();
    window.held = { alpha: 0, beta: 80, gamma: 0 };
    setInterval(() => dispatchEvent(new DeviceOrientationEvent('deviceorientation', window.held)), 16);
  });
  const hold = (held) => page.evaluate((held) => { window.held = held; }, held);
  await page.locator('[data-view="2"]').click();
  await page.waitForFunction(() => !document.getElementById('viewer').hidden);
  assert.deepEqual(await page.evaluate(() => window.motion), { tapped: true, cameras: 0 }, 'asks for motion in the tap, before the camera');
  assert.equal(await page.evaluate(() => window.asked.at(-1).deviceId?.exact), '1', 'picks the widest back camera');
  await wait(page, 5000);
  assert.ok(await page.locator('#turn').isVisible(), 'asks to be turned sideways');
  await hold({ alpha: 0, beta: 0, gamma: -85 }); // right edge up
  await wait(page, 100);
  await wait(page, 100);
  assert.ok(await page.locator('#turn').isHidden());
  // Name tags of the hanging pictures in each eye, as x/z on the screen seen through that eye's lens
  const tags = async (name) => {
    const shot = await page.screenshot({ type: 'png', ...(SHOTS && { path: `${SHOTS}/iphone-${name}.png` }) });
    const strips = await page.evaluate(async (b64) => {
      const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
      const c = Object.assign(document.createElement('canvas'), { width: img.height, height: img.width });
      const x = c.getContext('2d'); x.rotate(-Math.PI / 2); x.drawImage(img, -img.width, 0); // as the viewer sees it
      return [0, c.width / 2].map((from) => ({ data: [...x.getImageData(from, c.height / 2 + 22, c.width / 2, 22).data], width: c.width / 2, gap: 30 }));
    }, shot.toString('base64'));
    const perUnit = (39.3 / 0.16) * 2;
    return strips.map((strip, right) => tagsIn(strip, seenBy('bear', PAPER)).map((x) => (x - (right ? 400 : strip.width - 400)) / perUnit));
  };
  await wait(page, 700);
  await tags('paper');
  await wait(page, 4600);
  await tags('sight');
  await wait(page, 4800);
  const lens = (p) => { let v = p; for (let i = 0; i < 9; i++) v = p / (1 + v * v * (0.34 + 0.55 * v * v)); return v; };
  const before = await tags('live');
  await hold({ alpha: 353, beta: 0, gamma: -85 }); // seven degrees to the right
  await wait(page, 200);
  await wait(page, 200);
  const after = await tags('turned');
  if (!scene) for (const eye of [0, 1]) {
    near(before[eye], [-0.35, 0, 0.35].map(lens), 'pictures hang in front of each eye', 0.012);
    near([after[eye].at(-2)], [lens(-Math.tan((7 * Math.PI) / 180))], 'and slide left when the phone turns right', 0.015);
  }
  const menu = await page.locator('#menu').boundingBox();
  near([menu.x, menu.y + menu.height / 2], [0, 422], 'the menu sits between the two pictures', 2);
  await page.locator('#menu summary').click();
  await page.locator('#leave').click();
  assert.ok(await page.locator('#viewer').isHidden());
  assert.deepEqual(problems, []);
  console.log('iphone, rotation locked: ok');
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
    for (const [stage, ms] of [['paper', 400], ['sight', 5000], ['live', 4700]]) {
      await wait(page, ms);
      if (name === 'deer' && stage === 'sight' && !scene) { // the name tag hangs in the room too
        const middle = async () => { const [left] = await strip(-0.45, -0.35); return across(left, tagsIn(left, seenBy('human', PAPER))[0]); };
        const before = await middle();
        await face(12);
        await wait(page, 0);
        // 1.08 m wide and 1.5 m away. Turned, its near end looks bigger, so work out both ends.
        const [a, b] = [-0.54, 0.54].map((x) => { const t = (12 * Math.PI) / 180; return (x * Math.cos(t) + 1.5 * Math.sin(t) + 0.032) / (1.5 * Math.cos(t) - x * Math.sin(t)); });
        near([before, await middle()], [0.021, (a + b) / 2], 'the name tag, before and after turning', 0.012);

        await face(0);
        await wait(page, 0);
      }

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
      // The bear's colors reach the edges of the view, past what the camera sees
      for (const { data } of await strip(-0.85, -0.8)) for (let i = 0; i < data.length; i += 4) assert.ok(data[i] > 40, `dark at ${i / 4}`);
      await face(12); // and they stay put when the head turns left
      await wait(page, 50);
      await wait(page, 1060);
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
await iphone();
await quest3();
await browser.close();
server.close();
