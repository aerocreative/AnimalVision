// See like an animal: a Quest headset and a phone share everything down to "Quest headset".
// No libraries, and nothing leaves the device.

const TEXT = {
  en: {
    title: 'See like an animal', lede: 'Pick an animal, then look around through its eyes.',
    human: 'Your eyes', humanLine: 'The camera picture, unchanged.',
    bee: 'Honey bee', beeLine: 'Looks through thousands of tiny lenses. Red looks dark.',
    bear: 'Black bear', bearLine: 'Sees blues and greens. Its nose does the rest.',
    deer: 'Mule deer', deerLine: 'Blues pop. Orange blends in with green.',
    snake: 'Garter snake', snakeLine: 'Sees UV, blue and green. Smells with its tongue.',
    care: 'Stay in one spot. The picture runs a moment behind and hides the edges of the room. Stop if you feel sick.',
    questHead: 'On a Quest 3 or 3S',
    quest1: "Open this page in the headset's browser.",
    quest2: 'Pick an animal and allow the cameras.',
    quest3: 'Pull the right trigger, or pinch, for the next animal. Your left hand goes back one.',
    questFix: 'Picture out of line with the room? Change to Your eyes. The right stick moves it and the left stick resizes it. If it trails when you turn your head, push the left stick sideways. Click a stick to start over.',
    phoneHead: 'On a phone in a viewer',
    phone1: "Use a viewer with a hole for the phone's camera.",
    phone2: 'Pick an animal, allow the camera and turn the phone sideways.',
    phone3: "Tap the screen, or press the viewer's button, to change animals.",
    phoneFix: 'Seeing double? Open Menu and move the two pictures closer or farther apart. On an iPhone, Share then Add to Home Screen gives you the full screen.',
    private: "The camera picture stays on your device. It isn't saved or sent anywhere.",
    factsHead: 'How close is this to the real thing?',
    factBee: "Honey bee: each eye has about 5,400 lenses, and each tile here covers about as much as one of them. The dark rims are only there to show you the lenses. Bees also see ultraviolet, but cameras can't pick it up, so it's missing here.",
    factBear: "Black bear: two kinds of color cells, where we have three. Exact numbers for black bears weren't available, so the colors use the polar bear's.",
    factDeer: 'Mule deer: the numbers come from white-tailed deer, a close relative. Deer see much less fine detail than we do, about what these cameras pick up.',
    factSnake: "Garter snake: the western terrestrial garter snake lives just north of Nederland, at Caribou Ranch. The colors come from the common garter snake and the sharpness from a water snake, both close relatives. Its ultraviolet is missing here too. Garter snakes can't sense heat the way rattlesnakes do.",
    sources: 'Sources:', photos: 'Photos: USGS Bee Lab, Ken Thomas, US Fish and Wildlife Service. Snake by Kristof Zyskowski and Yulia Bereshpolova, CC BY 2.0, background removed.',
    turn: 'Turn the phone sideways.', menu: 'Menu', gap: 'Space between pictures', zoom: 'Picture size', leave: 'Leave', next: 'Next animal',
    opening: 'Turning on the camera. Allow it if you are asked.',
    again: 'The cameras are on. Pick an animal to go in.',
    noCamera: "The camera didn't turn on. Allow the camera for this page in the browser's site settings, then pick an animal again.",
    noQuestCamera: "This headset isn't sharing its front cameras. It needs to be a Quest 3 or 3S, with Headset cameras allowed for this page in the browser's site settings.",
    noVr: "The headset view didn't start. Update the headset, then pick an animal again.",
  },
  es: {
    title: 'Mira como un animal', lede: 'Elige un animal y mira a tu alrededor con sus ojos.',
    human: 'Tus ojos', humanLine: 'La imagen de la cámara, sin cambios.',
    bee: 'Abeja melífera', beeLine: 'Mira por miles de lentes diminutos. El rojo se ve oscuro.',
    bear: 'Oso negro', bearLine: 'Ve azules y verdes. Su nariz hace el resto.',
    deer: 'Venado bura', deerLine: 'El azul resalta. El naranja se confunde con el verde.',
    snake: 'Culebra listonada', snakeLine: 'Ve ultravioleta, azul y verde. Huele con la lengua.',
    care: 'Quédate en un solo lugar. La imagen va un poco atrasada y oculta los bordes del cuarto. Detente si te mareas.',
    questHead: 'En un Quest 3 o 3S',
    quest1: 'Abre esta página en el navegador del visor.',
    quest2: 'Elige un animal y permite el uso de las cámaras.',
    quest3: 'Aprieta el gatillo derecho, o junta los dedos, para ver el siguiente animal. La mano izquierda regresa al anterior.',
    questFix: '¿La imagen no coincide con el cuarto? Cambia a Tus ojos. La palanca derecha la mueve y la izquierda cambia el tamaño. Si se atrasa cuando giras la cabeza, mueve la palanca izquierda a los lados. Presiona una palanca para empezar de nuevo.',
    phoneHead: 'En un teléfono con visor',
    phone1: 'Usa un visor con un hueco para la cámara del teléfono.',
    phone2: 'Elige un animal, permite el uso de la cámara y pon el teléfono de lado.',
    phone3: 'Toca la pantalla, o presiona el botón del visor, para cambiar de animal.',
    phoneFix: '¿Ves doble? Abre Menú y acerca o separa las dos imágenes. En un iPhone, Compartir y luego Agregar a inicio te da la pantalla completa.',
    private: 'La imagen de la cámara se queda en tu dispositivo. No se guarda ni se envía.',
    factsHead: '¿Qué tanto se parece a la realidad?',
    factBee: 'Abeja melífera: cada ojo tiene unos 5,400 lentes, y cada mosaico de aquí cubre más o menos lo que ve uno de ellos. Los bordes oscuros solo están para mostrarte los lentes. Las abejas también ven el ultravioleta, pero las cámaras no lo captan, así que falta aquí.',
    factBear: 'Oso negro: dos tipos de células para el color; nosotros tenemos tres. No había números exactos para el oso negro, así que los colores usan los del oso polar.',
    factDeer: 'Venado bura: los números vienen del venado cola blanca, un pariente cercano. Los venados ven mucho menos detalle que nosotros, más o menos lo que captan estas cámaras.',
    factSnake: 'Culebra listonada: la culebra listonada elegante vive justo al norte de Nederland, en Caribou Ranch. Los colores vienen de la culebra listonada común y la nitidez de una culebra de agua, dos parientes cercanas. Aquí también falta el ultravioleta. Estas culebras no sienten el calor como las víboras de cascabel.',
    sources: 'Fuentes:', photos: 'Fotos: USGS Bee Lab, Ken Thomas, Servicio de Pesca y Vida Silvestre de EE. UU. Culebra: Kristof Zyskowski y Yulia Bereshpolova, CC BY 2.0, sin fondo.',
    turn: 'Pon el teléfono de lado.', menu: 'Menú', gap: 'Espacio entre imágenes', zoom: 'Tamaño de la imagen', leave: 'Salir', next: 'Siguiente animal',
    opening: 'Encendiendo la cámara. Permítela si te lo pide.',
    again: 'Las cámaras están encendidas. Elige un animal para entrar.',
    noCamera: 'La cámara no se encendió. Permite la cámara para esta página en los ajustes del sitio del navegador y vuelve a elegir un animal.',
    noQuestCamera: 'Este visor no comparte sus cámaras frontales. Debe ser un Quest 3 o 3S, con las cámaras del visor permitidas para esta página en los ajustes del sitio del navegador.',
    noVr: 'La vista del visor no empezó. Actualiza el visor y vuelve a elegir un animal.',
  },
};

// How each animal sees. long/short: how much camera red, green and blue reaches each kind of
// color cell (worked out in tools/cone_matrix.py). facet: degrees between a bee's lenses.
// blur: softness in degrees.
const VIEWS = [
  { id: 'human' },
  { id: 'bee', long: [0.113, 0.674, 0.213], short: [0.037, 0.077, 0.886], facet: 1.7, blur: 0.81 },
  { id: 'bear', long: [0.162, 0.657, 0.181], short: [0.030, 0.100, 0.870] },
  { id: 'deer', long: [0.080, 0.677, 0.243], short: [0.008, 0.183, 0.809], blur: 0.057 },
  { id: 'snake', long: [0.168, 0.654, 0.179], short: [0, 0.368, 0.632], blur: 0.070 },
];

const HEADSET = /OculusBrowser|Quest/.test(navigator.userAgent);
const $ = (id) => document.getElementById(id);
const viewer = $('viewer');
const canvas = viewer.querySelector('canvas');

// Fine tuning, kept on this device. Angles in degrees, lag in milliseconds, gap in millimetres.
const DEFAULTS = { turn: 0, tilt: -6, size: 1, lag: 100, gap: 64, zoom: 1 };
const tune = { ...DEFAULTS, ...load('tune') };

let lang = load('lang') === 'es' ? 'es' : 'en';
let view = 1;
let cams = [];
let running = false;
let session = null;
let awake = null;

function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: tuning just isn't kept */ } }
const say = (key) => { $('status').textContent = key ? TEXT[lang][key] : ''; };

// ---------- Drawing ----------

const gl = canvas.getContext('webgl2', { xrCompatible: true, alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });

const VERTEX = `#version 300 es
in vec2 a;
uniform mat4 u_mvp;
uniform vec2 u_half, u_offset;
out vec2 v; // direction from the lens or camera, as x/z and y/z
void main() { v = a * u_half + u_offset; gl_Position = u_mvp * vec4(a * u_half, -1, 1); }`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
out vec4 result;
uniform sampler2D u_tex;
uniform vec2 u_focal, u_shift, u_lens;
uniform vec3 u_long, u_short;
uniform float u_facet, u_blur, u_soft, u_alpha;
uniform bool u_human;

vec2 toUv(vec2 p) { return vec2(.5 + p.x * u_focal.x, .5 - p.y * u_focal.y); }
vec3 linear(vec3 c) { return pow(c, vec3(2.2)); }

// Gaussian blur over the nearest 4 x 4 pixels. Each of the four reads lands between pixels, so the
// graphics chip mixes them for free. Squaring, then the last bit of the curve once at the end, is
// close to linear light and much cheaper than four pow()s.
vec3 squared(vec2 uv) { vec3 c = textureLod(u_tex, uv, 0.).rgb; return c * c; }
vec3 blurred(vec2 uv, float s) {
  vec2 size = vec2(textureSize(u_tex, 0)), at = uv * size - .5, f = fract(at);
  vec4 near = vec4(-1, 0, 1, 2);
  vec4 x = exp(-.5 * (near - f.x) * (near - f.x) / (s * s)), y = exp(-.5 * (near - f.y) * (near - f.y) / (s * s));
  vec2 wx = vec2(x.x + x.y, x.z + x.w), wy = vec2(y.x + y.y, y.z + y.w);
  vec2 px = (floor(at.x) + vec2(-.5, 1.5) + vec2(x.y, x.w) / wx) / size.x;
  vec2 py = (floor(at.y) + vec2(-.5, 1.5) + vec2(y.y, y.w) / wy) / size.y;
  wx /= wx.x + wx.y;
  wy /= wy.x + wy.y;
  vec3 c = wy.x * (wx.x * squared(vec2(px.x, py.x)) + wx.y * squared(vec2(px.y, py.x)))
         + wy.y * (wx.x * squared(vec2(px.x, py.y)) + wx.y * squared(vec2(px.y, py.y)));
  return pow(c, vec3(1.1));
}

// Middle of the honeycomb tile that p falls in, for tiles 1 apart
vec2 tile(vec2 p) {
  const vec2 s = vec2(1, 1.7320508);
  vec2 a = round(p / s) * s, b = (round(p / s - .5) + .5) * s;
  return distance(p, a) < distance(p, b) ? a : b;
}

void main() {
  float r2 = dot(v, v);
  vec2 p = v * (1. + r2 * (u_lens.x + r2 * u_lens.y)) - u_shift;
  vec2 uv = toUv(p);
  vec2 edge = clamp((.5 - abs(uv - .5)) / u_soft, 0., 1.);
  float alpha = edge.x * edge.y * u_alpha;
  vec3 c = vec3(0);
  if (u_human) c = texture(u_tex, uv).rgb;
  else if (alpha > 0.) { // nothing to work out beyond the edge of the picture
    float s = radians(u_blur) * u_focal.x * float(textureSize(u_tex, 0).x); // blur in camera pixels
    float shade = 1.;
    if (u_facet > 0.) {
      vec2 a = degrees(atan(p)) / u_facet, lens = tile(a), d = abs(a - lens);
      // One read per lens: the shrunken copy where a pixel is already as wide as the blur
      c = linear(textureLod(u_tex, toUv(tan(radians(lens * u_facet))), log2(2. * s)).rgb);
      float rim = max(d.x, d.x * .5 + d.y * .8660254); // 0 in the middle of the lens, .5 where it meets the next
      shade = (1. - 1.1 * rim * rim) * (1. - .75 * smoothstep(.40, .5, rim));
    }
    else if (u_blur > 0.) c = blurred(uv, s);
    else c = linear(textureLod(u_tex, uv, 0.).rgb);
    c = vec3(vec2(dot(u_long, c)), dot(u_short, c)) * shade; // two cells: one shown as yellow, one as blue
    c = pow(c, vec3(1. / 2.2));
  }
  result = vec4(c * alpha, alpha);
}`;

const at = {};
let label;

function setUpDrawing() {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || 'shader');
  }
  gl.useProgram(program);
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i);
    at[name] = gl.getUniformLocation(program, name);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  label = { tex: newTexture(), shown: 0 };
}

function newTexture() {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 6);
  return tex;
}

// Shrunken copies take time to make, so a camera picture only gets them for the bee, whose lenses read them.
function fill(tex, source, shrink) {
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, shrink ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  if (shrink) gl.generateMipmap(gl.TEXTURE_2D);
}

// The bee's lenses start tiny and grow, so visitors see the picture break up into them
const CALM = matchMedia('(prefers-reduced-motion: reduce)');
const lensSize = () => (CALM.matches ? 1 : Math.min(1, 0.15 + (performance.now() - label.shown) / 1000));

function draw(tex, look, { mvp, half, focal, offset = [0, 0], shift = [0, 0], lens = [0, 0], soft = 0.03, alpha = 1 }) {
  if (!alpha) return;
  const grown = look.facet ? lensSize() : 1;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.uniformMatrix4fv(at.u_mvp, false, mvp.toFloat32Array());
  gl.uniform2fv(at.u_half, half);
  gl.uniform2fv(at.u_focal, focal);
  gl.uniform2fv(at.u_offset, offset);
  gl.uniform2fv(at.u_shift, shift);
  gl.uniform2fv(at.u_lens, lens);
  gl.uniform3fv(at.u_long, look.long ?? [0, 0, 0]);
  gl.uniform3fv(at.u_short, look.short ?? [0, 0, 0]);
  gl.uniform1f(at.u_facet, (look.facet ?? 0) * grown);
  gl.uniform1f(at.u_blur, (look.blur ?? 0) * grown);
  gl.uniform1f(at.u_soft, soft);
  gl.uniform1f(at.u_alpha, alpha);
  gl.uniform1i(at.u_human, look.long ? 0 : 1);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

// ---------- Name tag ----------

const LABEL = [0.36, 0.09]; // half size, as x/z and y/z
const LABEL_MS = 4500;

async function setView(i) {
  view = i;
  for (const cam of cams) cam.fresh = true; // the bee needs its picture copied differently
  await Promise.all([document.fonts.load('800 96px Alegreya'), document.fonts.load('500 46px "Alegreya Sans"')]).catch(() => {});
  if (view !== i) return; // changed again while the fonts loaded
  drawLabel();
  label.shown = performance.now();
}

function drawLabel() {
  const { id } = VIEWS[view];
  const card = Object.assign(document.createElement('canvas'), { width: 1024, height: 256 });
  const c = card.getContext('2d');
  c.fillStyle = '#efe6d2';
  c.fillRect(0, 0, 1024, 256);
  c.textAlign = 'center';
  c.fillStyle = '#3e5a35';
  c.font = '800 92px Alegreya, Georgia, serif';
  c.fillText(TEXT[lang][id], 512, 98, 960);
  // One dot for each view, so visitors can see how many there are and which one they are in
  VIEWS.forEach((_, i) => {
    c.fillStyle = i === view ? '#3e5a35' : '#b9ab8a';
    c.beginPath();
    c.arc(512 + (i - (VIEWS.length - 1) / 2) * 44, 222, i === view ? 13 : 9, 0, 7);
    c.fill();
  });
  c.fillStyle = '#2b2a22';
  c.font = '500 46px "Alegreya Sans", sans-serif';
  c.fillText(TEXT[lang][`${id}Line`], 512, 170, 960);
  if (SHOW_SPEED) { c.textAlign = 'left'; c.fillText(pace.text, 24, 238); }
  fill(label.tex, card, true);
}
const step = (by) => setView((view + by + VIEWS.length) % VIEWS.length);
const labelAlpha = () => (SHOW_SPEED ? 1 : Math.min(1, Math.max(0, (label.shown + LABEL_MS - performance.now()) / 500)));
const LABEL_FOCAL = LABEL.map((h) => 0.5 / h);

// ---------- Cameras ----------

async function openCamera(which) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { ...which, width: { ideal: 1280 }, height: { ideal: 960 }, frameRate: { ideal: 60 } },
  });
  const video = Object.assign(document.createElement('video'), { muted: true, playsInline: true, className: 'cam', srcObject: stream });
  const cam = { video, tex: newTexture(), fresh: true, drawn: 0 };
  document.body.append(video); // iPhones only play a video that is on the page
  if (video.requestVideoFrameCallback) {
    const onFrame = () => { cam.fresh = true; video.requestVideoFrameCallback(onFrame); };
    video.requestVideoFrameCallback(onFrame);
  }
  await video.play();
  return cam;
}

// Copies the newest camera frame to the graphics chip. True if there was a new one.
function refresh(cam, now) {
  const tellsUs = 'requestVideoFrameCallback' in cam.video && now - cam.drawn < 200;
  if (!cam.video.videoWidth || (tellsUs && !cam.fresh)) return false;
  fill(cam.tex, cam.video, VIEWS[view].facet);
  pace.pictures++;
  cam.fresh = false;
  cam.drawn = now;
  return true;
}

function closeCameras() {
  for (const { video, tex } of cams) {
    video.srcObject.getTracks().forEach((t) => t.stop());
    video.remove();
    gl.deleteTexture(tex);
  }
  cams = [];
}

// ---------- Keeping up ----------

// Counts what gets drawn, two seconds at a time, and gives something up when it falls short.
const SHOW_SPEED = new URLSearchParams(location.search).has('speed'); // open the page with ?speed to see the numbers
const pace = { since: 0, frames: 0, pictures: 0, text: '' };

function keepPace(now, wanted, slower) {
  if (!pace.since) Object.assign(pace, { since: now + 1000, frames: 0, pictures: 0 }); // a second to settle first
  if (now < pace.since) { pace.pictures = 0; return; }
  pace.frames++;
  const seconds = (now - pace.since) / 1000;
  if (seconds < 2) return;
  const fps = pace.frames / seconds;
  if (SHOW_SPEED) {
    pace.text = `${Math.round(fps)} fps, camera ${Math.round(pace.pictures / seconds / cams.length)}`;
    drawLabel();
  }
  if (fps < wanted * 0.93) slower(fps);
  pace.since = 0;
}

// ---------- Phone in a Cardboard-style viewer ----------

const MM_PER_CSS_PX = 0.16; // shortcut: close for phones in general; Picture size corrects the rest
const SCREEN_TO_LENS = 39.3; // mm, and the bend of the lenses: Google's Cardboard v2 numbers
const CARDBOARD_LENS = [0.34, 0.55];
const PHONE_FOCAL = 0.75; // a phone's main camera, picture widths per unit of x/z

let detail = 1; // share of the screen's pixels that get drawn, each way
let slowest = 0; // frames a second when detail was last lowered

// Draw fewer pixels. If that doesn't help, something else is holding the phone back, so go back to sharp.
function slowerPhone(fps) {
  if (slowest && fps < slowest * 1.1) { detail = 1; slowest = Infinity; }
  if (slowest === Infinity || detail <= 0.5) return;
  slowest = fps;
  detail -= 0.25;
}

async function startPhone() {
  say('opening');
  cams = [await openCamera({ facingMode: 'environment' })];
  viewer.hidden = false;
  running = true;
  pace.since = 0;
  label.shown = performance.now(); // allowing the camera can take longer than the name tag lasts
  fullScreen();
  keepAwake();
  $('next').focus({ preventScroll: true });
  requestAnimationFrame(phoneFrame);
}

function phoneFrame(now) {
  if (!running) return;
  requestAnimationFrame(phoneFrame);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const dots = Math.min(devicePixelRatio, 3) * detail; // past 3 the screen is finer than the camera
  const W = Math.round(w * dots), H = Math.round(h * dots);
  keepPace(now, 60, slowerPhone);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const [cam] = cams;
  refresh(cam, now);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  if (!cam.drawn) return;

  const half = [(w * MM_PER_CSS_PX) / 4 / SCREEN_TO_LENS, (h * MM_PER_CSS_PX) / 2 / SCREEN_TO_LENS];
  const focal = PHONE_FOCAL / tune.zoom;
  const { videoWidth, videoHeight } = cam.video;
  for (const eye of [-1, 1]) {
    gl.viewport(eye < 0 ? 0 : W / 2, 0, W / 2, H);
    const eyeView = {
      mvp: new DOMMatrix().scale(1 / half[0], 1 / half[1], 0),
      half,
      offset: [(eye * ((w * MM_PER_CSS_PX) / 4 - tune.gap / 2)) / SCREEN_TO_LENS, 0],
      lens: CARDBOARD_LENS,
    };
    draw(cam.tex, VIEWS[view], { ...eyeView, focal: [focal, (focal * videoWidth) / videoHeight] });
    draw(label.tex, VIEWS[0], { ...eyeView, focal: LABEL_FOCAL, shift: [0, -0.4], soft: 0.001, alpha: labelAlpha() });
  }
}

function fullScreen() {
  // Fails without a fresh tap, so every tap in the viewer tries again. iPhones don't offer it.
  viewer.requestFullscreen?.().then(() => screen.orientation.lock('landscape')).catch(() => {});
}
async function keepAwake() { awake = await navigator.wakeLock?.request('screen').catch(() => null); }

// ---------- Quest headset ----------

const QUEST_FOCAL = 0.677; // Quest 3 and 3S camera, picture widths per unit of x/z
const LENS = { x: 0.032, y: -0.013, z: -0.075 }; // camera position from between the eyes, metres
const DISTANCE = 1.5; // metres away that lines up exactly; nearer and farther things shift slightly
let space;
let softEdges = false;
let bestRate = Infinity; // the fastest rate this headset has managed since the page opened
let heads = []; // recent head positions, so a late picture is shown where it was taken

async function startHeadset() {
  if (!(await navigator.xr?.isSessionSupported('immersive-ar'))) throw new Error('noVr');
  if (!cams.length) {
    say('opening');
    // Camera names stay hidden until one has been allowed
    const first = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    first.getTracks().forEach((t) => t.stop());
    const front = (await navigator.mediaDevices.enumerateDevices())
      .filter((d) => d.kind === 'videoinput' && /back/i.test(d.label)) // "camera 1, facing back" is the left one
      .sort((a, b) => a.label.localeCompare(b.label)).slice(0, 2);
    if (!front.length) throw new Error('noQuestCamera');
    for (const d of front) cams.push(await openCamera({ deviceId: { exact: d.deviceId } }));
  }
  try {
    session = await navigator.xr.requestSession('immersive-ar');
  } catch (e) {
    if (e.name === 'SecurityError') return say('again'); // the tap expired while asking for the cameras
    throw new Error('noVr');
  }
  session.addEventListener('end', stop);
  session.addEventListener('select', (e) => step(e.inputSource.handedness === 'left' ? -1 : 1));
  await gl.makeXRCompatible();
  const layer = new XRWebGLLayer(session, gl, { antialias: false, depth: false });
  layer.fixedFoveation = 0.5; // draw the far edges, mostly outside the camera picture, less finely
  session.updateRenderState({ baseLayer: layer });
  softEdges = false;
  setRate(bestRate);
  pace.since = 0;
  space = await session.requestReferenceSpace('local');
  heads = [];
  label.shown = performance.now();
  session.requestAnimationFrame(headsetFrame);
}

// Quest starts web pages at 72 frames a second. Ask for the fastest it offers, up to `most`.
function setRate(most) {
  const rate = Math.max(...[...(session.supportedFrameRates ?? [])].filter((r) => r >= 72 && r <= most));
  if (rate > 0) session.updateTargetFrameRate(rate).then(() => { bestRate = rate; }).catch(() => {});
}

// Can't keep up: first soften the far edges more, then ask for the next rate down
function slowerHeadset() {
  if (softEdges) return setRate(session.frameRate - 1);
  softEdges = true;
  session.renderState.baseLayer.fixedFoveation = 1;
}

function headAt(time) {
  const after = heads.findIndex((h) => h.time >= time);
  if (after < 1) return heads.at(after).matrix;
  const a = heads[after - 1], b = heads[after];
  const k = (time - a.time) / (b.time - a.time);
  return new DOMMatrix(a.values.map((n, i) => n + (b.values[i] - n) * k));
}

function headsetFrame(now, frame) {
  frame.session.requestAnimationFrame(headsetFrame);
  const pose = frame.getViewerPose(space);
  if (!pose) return;
  if (frame.session.visibilityState === 'visible') keepPace(now, frame.session.frameRate, slowerHeadset);
  else pace.since = 0; // the headset's own menu is up, and it slows the page down
  const values = Array.from(pose.transform.matrix);
  const head = new DOMMatrix(values);
  heads.push({ time: now, values, matrix: head });
  if (heads.length > 60) heads.shift();
  if (view === 0) readSticks(frame.session);

  for (const cam of cams) if (refresh(cam, now) || !cam.head) cam.head = headAt(now - tune.lag);

  const layer = frame.session.renderState.baseLayer;
  gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
  gl.clearColor(0, 0, 0, view === 0 ? 0 : 0.85); // the room shows faintly around the picture
  gl.clear(gl.COLOR_BUFFER_BIT);
  for (const eye of pose.views) {
    const { x, y, width, height } = layer.getViewport(eye);
    gl.viewport(x, y, width, height);
    const camera = new DOMMatrix(Array.from(eye.projectionMatrix)).multiply(new DOMMatrix(Array.from(eye.transform.inverse.matrix)));
    const side = eye.eye === 'right' && cams[1] ? 1 : 0;
    const cam = cams[side];
    const { videoWidth, videoHeight } = cam.video;
    if (cam.drawn) {
      const focal = [QUEST_FOCAL / tune.size, ((QUEST_FOCAL / tune.size) * videoWidth) / videoHeight];
      draw(cam.tex, VIEWS[view], {
        mvp: camera.multiply(cam.head).translate(side ? LENS.x : -LENS.x, LENS.y, LENS.z).rotate(tune.tilt, tune.turn, 0).scale(DISTANCE),
        half: focal.map((f) => 0.5 / f),
        focal,
      });
    }
    draw(label.tex, VIEWS[0], {
      mvp: camera.multiply(head).translate(0, -0.6, 0).scale(DISTANCE),
      half: LABEL, focal: LABEL_FOCAL, soft: 0.001, alpha: labelAlpha(),
    });
  }
}

// Lining the picture up with the room. Only in Your eyes, so visitors don't knock it out by accident.
function readSticks({ inputSources }) {
  const push = (n) => (Math.abs(n) > 0.15 ? n / 72 : 0); // per frame at 72 a second
  for (const { gamepad, handedness } of inputSources) {
    if (!gamepad || gamepad.axes.length < 4) continue;
    const x = push(gamepad.axes[2]), y = push(gamepad.axes[3]);
    if (handedness === 'right') {
      tune.turn -= x * 5;
      tune.tilt -= y * 5;
    } else {
      tune.size = Math.min(1.5, Math.max(0.6, tune.size - y * 0.15));
      tune.lag = Math.min(400, Math.max(0, tune.lag + x * 60));
    }
    if (gamepad.buttons[3]?.pressed) for (const k of ['turn', 'tilt', 'size', 'lag']) tune[k] = DEFAULTS[k];
  }
}

// ---------- Page ----------

async function start(i) {
  try {
    if (!gl) throw new Error('noVr');
    setView(i);
    await (HEADSET ? startHeadset() : startPhone());
    if (running || session) say('');
  } catch (e) {
    console.warn(e);
    stop();
    say(TEXT[lang][e.message] ? e.message : 'noCamera');
  }
}

function stop() {
  running = false;
  const ending = session;
  session = null;
  ending?.end().catch(() => {}); // already over when the visitor left from inside the headset
  awake?.release();
  closeCameras();
  save('tune', tune);
  viewer.hidden = true;
  $('menu').open = false;
  if (document.fullscreenElement) document.exitFullscreen();
  document.querySelector(`[data-view="${view || 1}"]`).focus();
}

function setLanguage(to) {
  lang = to;
  save('lang', lang);
  document.documentElement.lang = lang;
  document.title = TEXT[lang].title;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = TEXT[lang][el.dataset.t];
  $('next').setAttribute('aria-label', TEXT[lang].next);
  $('lang').textContent = lang === 'en' ? 'Español' : 'English';
  $('lang').lang = lang === 'en' ? 'es' : 'en';
  say('');
}

if (gl) setUpDrawing();
setLanguage(lang);
$('lang').onclick = () => setLanguage(lang === 'en' ? 'es' : 'en');
for (const b of document.querySelectorAll('.animal')) b.onclick = () => start(Number(b.dataset.view));
$('next').onclick = () => {
  if ($('menu').open) { $('menu').open = false; return; }
  if (!document.fullscreenElement) fullScreen();
  step(1);
};
for (const id of ['gap', 'zoom']) {
  $(id).value = tune[id];
  $(id).oninput = () => { tune[id] = Number($(id).value); };
}
$('leave').onclick = stop;
document.addEventListener('fullscreenchange', () => { if (running && !document.fullscreenElement) stop(); });
document.addEventListener('keydown', (e) => { if (running && e.key === 'Escape') stop(); });
document.addEventListener('visibilitychange', () => { if (running && !document.hidden) { pace.since = 0; keepAwake(); } });
