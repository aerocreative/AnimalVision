// See like an animal: a Quest headset and a phone share everything down to "Quest headset".
// No libraries, and nothing leaves the device.

const TEXT = {
  en: {
    title: 'See like an animal', lede: 'Pick an animal. You see pictures from its world for ten seconds, then look through your own cameras with its eyes.',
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
    phoneHead: 'On an iPhone or Android phone',
    phone1: "Use a VR viewer with a hole for the phone's camera.",
    phone2: 'Pick an animal and allow the camera. If the phone asks about motion, allow that too, so the pictures stay put when you turn.',
    phone3: 'Turn the phone sideways and slide it into the viewer. The pictures wait until you turn it.',
    phone4: "Tap the screen, or press the viewer's button, for the next animal.",
    phoneFix: 'Seeing double? Open Menu and move the two pictures closer or farther apart. Things look too big or too small? Change the picture size there. On an iPhone, Share then Add to Home Screen gives you the full screen.',
    private: "The camera picture stays on your device. It isn't saved or sent anywhere.",
    factsHead: 'How close is this to the real thing?',
    factBee: "Honey bee: each eye has about 5,400 lenses, and each tile here covers about as much as one of them. The dark rims are only there to show you the lenses. Bees also see ultraviolet, but cameras can't pick it up, so it's missing here.",
    factBear: "Black bear: two kinds of color cells, where we have three. Exact numbers for black bears weren't available, so the colors use the polar bear's.",
    factDeer: 'Mule deer: the numbers come from white-tailed deer, a close relative. Deer see much less fine detail than we do, about what these cameras pick up.',
    factSnake: "Garter snake: the western terrestrial garter snake lives just north of Nederland, at Caribou Ranch. The colors come from the common garter snake and the sharpness from a water snake, both close relatives. Its ultraviolet is missing here too. Garter snakes can't sense heat the way rattlesnakes do.",
    factEdges: 'The edges of the view: the cameras see less than you do, so the outer part is a blur made from the nearest colors.',
    sources: 'Sources:', photos: 'Photos, with their backgrounds removed:',
    columbine: 'Blue columbine', susan: 'Black-eyed Susan', gilia: 'Scarlet gilia', chokecherries: 'Chokecherries', acorns: 'Acorns', trash: 'Trash can',
    lion: 'Mountain lion', coyote: 'Coyote', bitterbrush: 'Bitterbrush', frog: 'Chorus frog', worm: 'Earthworm', magpie: 'Magpie',
    turn: 'Turn the phone sideways and slide it into the viewer.', menu: 'Menu', gap: 'Space between pictures', zoom: 'Picture size', leave: 'Leave', next: 'Next animal',
    opening: 'Turning on the camera. Allow it if you are asked.',
    again: 'The cameras are on. Pick an animal to go in.',
    noCamera: "The camera didn't turn on. Allow the camera for this page in the browser's site settings, then pick an animal again.",
    noQuestCamera: "This headset isn't sharing its front cameras. It needs to be a Quest 3 or 3S, with Headset cameras allowed for this page in the browser's site settings.",
    noVr: "The headset view didn't start. Update the headset, then pick an animal again.",
    noView: "This browser can't draw the animal views. Update it, then pick an animal again.",
    cameraOff: 'The camera turned off. Pick an animal to start again.',
    back: 'Left hand: back', forward: 'Right hand: next',
  },
  es: {
    title: 'Mira como un animal', lede: 'Elige un animal. Ves fotos de su mundo por diez segundos y luego miras por tus propias cámaras con sus ojos.',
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
    phoneHead: 'En un iPhone o teléfono Android',
    phone1: 'Usa un visor de realidad virtual con un hueco para la cámara del teléfono.',
    phone2: 'Elige un animal y permite el uso de la cámara. Si el teléfono pregunta por el movimiento, permítelo también, para que las fotos no se muevan de su lugar cuando giras.',
    phone3: 'Pon el teléfono de lado y mételo en el visor. Las fotos esperan hasta que lo gires.',
    phone4: 'Toca la pantalla, o presiona el botón del visor, para ver el siguiente animal.',
    phoneFix: '¿Ves doble? Abre Menú y acerca o separa las dos imágenes. ¿Las cosas se ven muy grandes o muy pequeñas? Cambia ahí el tamaño de la imagen. En un iPhone, Compartir y luego Agregar a inicio te da la pantalla completa.',
    private: 'La imagen de la cámara se queda en tu dispositivo. No se guarda ni se envía.',
    factsHead: '¿Qué tanto se parece a la realidad?',
    factBee: 'Abeja melífera: cada ojo tiene unos 5,400 lentes, y cada mosaico de aquí cubre más o menos lo que ve uno de ellos. Los bordes oscuros solo están para mostrarte los lentes. Las abejas también ven el ultravioleta, pero las cámaras no lo captan, así que falta aquí.',
    factBear: 'Oso negro: dos tipos de células para el color; nosotros tenemos tres. No había números exactos para el oso negro, así que los colores usan los del oso polar.',
    factDeer: 'Venado bura: los números vienen del venado cola blanca, un pariente cercano. Los venados ven mucho menos detalle que nosotros, más o menos lo que captan estas cámaras.',
    factSnake: 'Culebra listonada: la culebra listonada elegante vive justo al norte de Nederland, en Caribou Ranch. Los colores vienen de la culebra listonada común y la nitidez de una culebra de agua, dos parientes cercanas. Aquí también falta el ultravioleta. Estas culebras no sienten el calor como las víboras de cascabel.',
    factEdges: 'Los bordes de la vista: las cámaras ven menos que tú, así que la parte de afuera es una imagen borrosa hecha con los colores más cercanos.',
    sources: 'Fuentes:', photos: 'Fotos, sin su fondo original:',
    columbine: 'Aguileña azul', susan: 'Rudbeckia', gilia: 'Gilia escarlata', chokecherries: 'Capulines', acorns: 'Bellotas', trash: 'Bote de basura',
    lion: 'Puma', coyote: 'Coyote', bitterbrush: 'Arbusto amargo', frog: 'Rana coro', worm: 'Lombriz de tierra', magpie: 'Urraca',
    turn: 'Pon el teléfono de lado y mételo en el visor.', menu: 'Menú', gap: 'Espacio entre imágenes', zoom: 'Tamaño de la imagen', leave: 'Salir', next: 'Siguiente animal',
    opening: 'Encendiendo la cámara. Permítela si te lo pide.',
    again: 'Las cámaras están encendidas. Elige un animal para entrar.',
    noCamera: 'La cámara no se encendió. Permite la cámara para esta página en los ajustes del sitio del navegador y vuelve a elegir un animal.',
    noQuestCamera: 'Este visor no comparte sus cámaras frontales. Debe ser un Quest 3 o 3S, con las cámaras del visor permitidas para esta página en los ajustes del sitio del navegador.',
    noVr: 'La vista del visor no empezó. Actualiza el visor y vuelve a elegir un animal.',
    noView: 'Este navegador no puede mostrar las vistas de los animales. Actualízalo y vuelve a elegir un animal.',
    cameraOff: 'La cámara se apagó. Elige un animal para empezar de nuevo.',
    back: 'Mano izquierda: anterior', forward: 'Mano derecha: siguiente',
  },
};

// How each animal sees. long/short: how much camera red, green and blue reaches each kind of
// color cell (worked out in tools/cone_matrix.py). facet: degrees between a bee's lenses.
// blur: softness in degrees. pictures: the poster's three, which open the view.
const VIEWS = [
  { id: 'human' },
  { id: 'bee', long: [0.113, 0.674, 0.213], short: [0.037, 0.077, 0.886], facet: 1.7, blur: 0.81, pictures: ['columbine', 'susan', 'gilia'] },
  { id: 'bear', long: [0.162, 0.657, 0.181], short: [0.030, 0.100, 0.870], pictures: ['chokecherries', 'acorns', 'trash'] },
  { id: 'deer', long: [0.080, 0.677, 0.243], short: [0.008, 0.183, 0.809], blur: 0.057, pictures: ['lion', 'coyote', 'bitterbrush'] },
  { id: 'snake', long: [0.168, 0.654, 0.179], short: [0, 0.368, 0.632], blur: 0.070, pictures: ['frog', 'worm', 'magpie'] },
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
let heads = []; // recent head or phone positions, so a late camera picture is matched with where it was taken

function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: tuning just isn't kept */ } }
const say = (key) => { $('status').textContent = key ? TEXT[lang][key] : ''; };

// ---------- Drawing ----------

const gl = canvas.getContext('webgl2', { xrCompatible: true, alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });

// What both programs below share
const COLORS = `
uniform sampler2D u_tex;
uniform highp vec2 u_focal, u_lens;
uniform mediump vec3 u_long, u_short;
uniform mediump float u_sight; // 0 is our eyes, 1 is the animal's

highp vec2 toUv(highp vec2 p) { return vec2(.5 + p.x * u_focal.x, .5 - p.y * u_focal.y); }
// Camera color to amount of light, within two steps of pow(c, 2.2) and much cheaper
mediump vec3 light(mediump vec3 c) { return c * c * (.3 * c + .7); }
// The animal's two kinds of color cells: one shown as yellow, one as blue
mediump vec3 animal(mediump vec3 c) { return pow(vec2(dot(u_long, c), dot(u_short, c)), vec2(1. / 2.2)).xxy; }`;

// The camera picture, or anything else flat
const PICTURE = [`#version 300 es
layout(location = 0) in vec2 a;
uniform mat4 u_mvp;
uniform vec2 u_half, u_offset;
out highp vec2 v; // direction from the lens or camera, as x/z and y/z
void main() { v = a * u_half + u_offset; gl_Position = u_mvp * vec4(a * u_half, -1, 1); }`, `#version 300 es
precision mediump float;
in highp vec2 v;
out vec4 result;
uniform highp vec2 u_shift, u_blur;
uniform float u_soft, u_alpha;
${COLORS}
vec3 near(highp vec2 uv, highp vec2 away) { return light(textureLod(u_tex, uv + u_blur * away, 0.).rgb); }

void main() {
  highp float r2 = dot(v, v);
  highp vec2 uv = toUv(v * (1. + r2 * (u_lens.x + r2 * u_lens.y)) - u_shift);
  vec2 edge = clamp((.5 - abs(uv - .5)) / u_soft, 0., 1.);
  float alpha = edge.x * edge.y * u_alpha;
  vec4 seen = vec4(0);
  if (u_sight < 1.) seen = texture(u_tex, uv);
  if (u_sight > 0. && alpha > 0.) {
    // Four reads around the spot, on a slant so no two share a row or column, blur like a Gaussian
    vec3 c = u_blur.x > 0.
      ? .25 * (near(uv, vec2(.4, 1.3565)) + near(uv, vec2(-1.3565, .4)) + near(uv, vec2(-.4, -1.3565)) + near(uv, vec2(1.3565, -.4)))
      : near(uv, vec2(0));
    seen = vec4(mix(seen.rgb, animal(c), u_sight), 1);
  }
  result = seen * alpha;
}`];

// A honeycomb over the whole view. Each corner looks up its color once, so the many pixels in between
// cost almost nothing. Flat tiles with rims are the bee's lenses. Smooth ones carry the camera's nearest
// colors past the edges of its picture, blurrier the farther out.
const HONEYCOMB = [`#version 300 es
layout(location = 0) in vec2 a;
uniform mat4 u_mvp;
uniform vec2 u_offset, u_lod;
uniform ivec2 u_count;
uniform float u_size, u_flat, u_fill, u_alpha;
out vec2 spot;
out mediump vec4 color;
${COLORS}
// The viewer lens's bend from the other program, backwards: from what the eye sees to where it is on the screen
vec2 unbend(vec2 p) {
  float far = length(p);
  if (u_lens.y == 0. || far == 0.) return p;
  float r = min(far, pow(far / u_lens.y, .2)); // never too short, so each step lands closer
  for (int i = 0; i < 5; i++) {
    float r2 = r * r;
    r -= (r * (1. + r2 * (u_lens.x + r2 * u_lens.y)) - far) / (1. + r2 * (3. * u_lens.x + 5. * r2 * u_lens.y));
  }
  return p * r / far;
}
void main() {
  // Counted in whole half-widths, so tiles that share a corner agree on it exactly and no gaps show
  ivec2 n = ivec2(gl_InstanceID % u_count.x, gl_InstanceID / u_count.x);
  vec2 middle = vec2(2 * n.x + (n.y & 1) - u_count.x, 3 * (n.y - u_count.y / 2)), unit = vec2(.5, .28867513);
  gl_Position = u_mvp * vec4(unbend(tan((middle + a) * unit * u_size)) - u_offset, -1, 1);
  vec2 uv = toUv(tan((middle + a * (1. - u_flat)) * unit * u_size));
  float beyond = smoothstep(0., .3, length(max(abs(uv - .5) - .5, 0.))); // 1 is a third of the picture past its edge
  vec3 c = textureLod(u_tex, uv, mix(u_lod.x, u_lod.y, beyond)).rgb;
  color = vec4(mix(c, animal(light(c)), u_sight), 1) * u_alpha * mix(1., u_fill, beyond);
  spot = a * unit;
}`, `#version 300 es
precision mediump float;
in highp vec2 spot;
in vec4 color;
out vec4 result;
uniform highp float u_flat;
void main() {
  vec2 d = abs(spot);
  float rim = max(d.x, d.x * .5 + d.y * .8660254); // 0 in the middle of a lens, .5 where it meets the next
  float shade = (1. - .5 * rim * rim) * (1. - .48 * smoothstep(.4, .5, rim));
  result = vec4(color.rgb * mix(1., shade, u_flat), color.a);
}`];

let forPictures, forHoneycomb; // each program, with where its settings go
let label;

function build([vertex, fragment]) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || 'shader');
  }
  const at = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i);
    at[name] = gl.getUniformLocation(program, name);
  }
  return { program, at };
}

function setUpDrawing() {
  forPictures = build(PICTURE);
  forHoneycomb = build(HONEYCOMB);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const rectangle = [-1, -1, 1, -1, -1, 1, 1, 1], hexagon = [0, 2, -1, 1, 1, 1, -1, -1, 1, -1, 0, -2];
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([...rectangle, ...hexagon]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  label = newTexture();
}

function newTexture() {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

// Shrunken copies take time to make, so a camera picture only gets them when the honeycomb will read them.
// texImage2D rather than texSubImage2D: it is the one Chrome can do without leaving the graphics chip.
function fill(tex, source, shrink) {
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, shrink ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  if (shrink) gl.generateMipmap(gl.TEXTURE_2D);
  tex.size = [source.videoWidth || source.width, source.videoHeight || source.height];
}

const ramp = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));

// Everything both programs need to know
function use({ program, at }, tex, look, { mvp, focal, offset = [0, 0], lens = [0, 0], alpha = 1, sight = 1 }) {
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.uniformMatrix4fv(at.u_mvp, false, mvp.toFloat32Array());
  gl.uniform2fv(at.u_focal, focal);
  gl.uniform2fv(at.u_offset, offset);
  gl.uniform2fv(at.u_lens, lens);
  gl.uniform3fv(at.u_long, look.long ?? [0, 0, 0]);
  gl.uniform3fv(at.u_short, look.short ?? [0, 0, 0]);
  gl.uniform1f(at.u_alpha, alpha);
  gl.uniform1f(at.u_sight, look.long ? sight : 0);
  // How soft this animal's sight is, in pixels of the picture
  return (((look.blur ?? 0) * Math.PI) / 180) * focal[0] * tex.size[0];
}

function drawPicture(tex, look, place) {
  if (place.alpha === 0) return;
  const { at } = forPictures, blur = use(forPictures, tex, look, place);
  const away = Math.sqrt(Math.max(0, blur * blur - 1 / 6)); // reading between pixels already blurs by that 1/6
  gl.uniform2fv(at.u_blur, tex.size.map((n) => away / n));
  gl.uniform2fv(at.u_half, place.half);
  gl.uniform2fv(at.u_shift, place.shift ?? [0, 0]);
  gl.uniform1f(at.u_soft, place.soft);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

const REACH = (156 * Math.PI) / 180; // how much of the view the honeycomb covers, enough for the corners of a big phone


// lenses: 0 for smooth, 1 for the bee's lenses
function drawHoneycomb(tex, look, place, lenses = 0) {
  const { at } = forHoneycomb, blur = use(forHoneycomb, tex, look, place);
  const size = ((look.facet ?? 4) * Math.PI) / 180;
  const count = [REACH / size, REACH / size / 0.866].map(Math.ceil);
  const wide = Math.log2(tex.size[0]);
  gl.uniform2i(at.u_count, ...count);
  gl.uniform1f(at.u_size, size);
  gl.uniform1f(at.u_flat, lenses);
  gl.uniform1f(at.u_fill, place.fill);
  // The shrunken copies to read: where a pixel is as wide as the blur, and past the edges a few pixels across
  gl.uniform2f(at.u_lod, look.facet ? Math.log2(2 * blur) : wide - 5.3, wide - 2.3);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 4, 6, count[0] * count[1]);
}

// What one eye sees. The bee's honeycomb fades in over our own view, then replaces it.
function drawSight(tex, { sight, lenses }, place) {
  const look = VIEWS[view], base = { ...place, sight: look.facet ? 0 : sight };
  if (!look.facet || sight < 1) {
    if (place.fill) drawHoneycomb(tex, look, base);
    drawPicture(tex, look, base);
  }
  if (look.facet && sight) drawHoneycomb(tex, look, { ...place, alpha: sight }, lenses);
}

// ---------- Name tag ----------

const LABEL = [0.36, 0.09]; // half size, as x/z and y/z

function setView(i) {
  view = i;
  opened = null;
  pace.since = 0; // judge each animal's speed on its own

  drawLabel();
}

// A new visitor, straight from the page
function arrive() {
  seen.clear();
  entering = true;
  setView(view);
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
  c.font = '500 38px "Alegreya Sans", sans-serif';
  c.textAlign = 'left';
  if (SHOW_SPEED || HEADSET) c.fillText(SHOW_SPEED ? pace.text : TEXT[lang].back, 24, 234, 370);
  c.textAlign = 'right';
  if (HEADSET) c.fillText(TEXT[lang].forward, 1000, 234, 370);
  fill(label, card, true);
}
const step = (by) => setView((view + by + VIEWS.length) % VIEWS.length);
const labelAlpha = () => (SHOW_SPEED ? 1 : Math.min(1, Math.max(0, (opened.at + (opened.plain ? 4500 : LIVE_MS + 1500) - performance.now()) / 500)));
const LABEL_FOCAL = LABEL.map((h) => 0.5 / h);

// ---------- Opening ----------

// The first time a visitor picks an animal, ten seconds go to its three poster pictures on paper: as we
// see them, then as the animal does. The paper melts into the live camera at the end, and the pictures
// hang in the room a moment longer. After that the animal goes straight to the live camera.
const SIGHT_MS = 4000;
const LIVE_MS = 8500; // the melt takes 1.5 seconds
const LEAVE_MS = 12000;
const CARD = 0.165; // half the width of a picture, as x/z
const SPOTS = [[-0.35, 0.07], [0, 0.07], [0.35, 0.07]];
const CALM = matchMedia('(prefers-reduced-motion: reduce)');
const DISTANCE = 1.5; // metres away the pictures hang, and where the Quest camera picture lines up exactly
let opened = null; // when the current view started, and where the visitor was looking
let entering = false; // coming from the page, so there is no camera view to fade from
const seen = new Set(); // animals whose opening this visitor has already watched

const photos = {};
for (const name of VIEWS.flatMap((v) => v.pictures ?? [])) {
  photos[name] = Object.assign(new Image(), { fetchPriority: 'low', src: `img/photos/${name}.webp` });
}
const cards = {};
let cardsMade; // settles once they all are

// Makes every picture with its name under it while the visitor is still on the page, so going in is quick
async function makeCards() {
  await Promise.all(['800 92px Alegreya', '500 46px "Alegreya Sans"', '700 56px "Alegreya Sans"'].map((f) => document.fonts.load(f))).catch(() => {});
  for (const [name, img] of Object.entries(photos)) {
    await img.decode().catch(() => {});
    if (!img.naturalWidth) continue; // didn't load, so the opening goes without it
    const card = Object.assign(document.createElement('canvas'), { width: 512, height: 512 });
    const c = card.getContext('2d');
    const size = Math.min(500 / img.naturalWidth, 416 / img.naturalHeight);
    const w = img.naturalWidth * size, h = img.naturalHeight * size;
    c.drawImage(img, 256 - w / 2, 420 - h, w, h);
    c.font = '700 56px "Alegreya Sans", sans-serif';
    c.textAlign = 'center';
    const tag = Math.min(500, c.measureText(TEXT[lang][name]).width + 40);
    c.fillStyle = '#efe6d2';
    c.fillRect(256 - tag / 2, 432, tag, 74);
    c.fillStyle = '#3e5a35';
    c.fillText(TEXT[lang][name], 256, 487, 470);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); // keeps the cut-out edges clean
    fill(cards[name] ??= newTexture(), card, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }
}

// How far along the opening is, each from 0 to 1. Starts the clock on a view's first frame.
function openingAt(now, facing) {
  if (!opened) {
    const plain = !VIEWS[view].pictures || seen.has(view);
    opened = { at: now, sight: plain ? now : now + SIGHT_MS, plain, entering, anchor: facing && level(facing) };
    entering = false;
  }
  const t = now - opened.at, sight = ramp(now - opened.sight, 0, 1000);
  // The bee's lenses set in as its sight does, so visitors see the picture break up into them
  const lenses = CALM.matches ? 1 : ramp(now - opened.sight, 300, 1300);
  if (opened.plain) return { sight, lenses, paper: 0, pictures: 0 };
  if (t > LIVE_MS + 1500) seen.add(view);
  const come = opened.entering ? 1 : ramp(t, 0, 300);
  return {
    sight,
    lenses,
    paper: come * (1 - ramp(t, LIVE_MS, LIVE_MS + 1500)),
    pictures: come * (1 - ramp(t, LEAVE_MS, LEAVE_MS + 1000)),
  };
}

// The same spot and direction, but level, so the pictures don't hang crooked
function level({ m11, m13, m31, m32, m33, m41, m42, m43 }) {
  const n = Math.hypot(m11, m13) || 1, x = [m11 / n, m13 / n];
  const along = m31 * x[0] + m33 * x[1];
  let z = [m31 - along * x[0], m32, m33 - along * x[1]];
  const l = Math.hypot(...z) || 1;
  z = z.map((v) => v / l);
  return new DOMMatrix([x[0], 0, x[1], 0, z[1] * x[1], z[2] * x[0] - z[0] * x[1], -z[1] * x[0], 0, ...z, 0, m41, m42, m43, 1]);
}

// The picture for the animal's eyes to look at: the camera's own or, during the opening, the camera
// with the paper and pictures drawn in. place: where the pictures hang, as the camera sees it.
function whatShows(cam, isNew, { paper, pictures }, focal, place) {
  if (!pictures) { dropMix(cam); return cam.tex; }
  // A very wide camera spreads its pixels thin, so its pictures and names need more to stay readable
  const [w, h] = [cam.video.videoWidth, cam.video.videoHeight].map((n) => n * (cam.wide ? 1.5 : 1));
  if (cam.mix?.w !== w) {
    dropMix(cam);
    cam.mix = { w, tex: Object.assign(newTexture(), { size: [w, h] }), frame: gl.createFramebuffer() };
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, cam.mix.frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cam.mix.tex, 0);
  }
  const moment = `${paper} ${pictures}`;
  if (!isNew && cam.mix.moment === moment) return cam.mix.tex; // nothing has moved
  cam.mix.moment = moment;
  gl.bindFramebuffer(gl.FRAMEBUFFER, cam.mix.frame);
  gl.viewport(0, 0, w, h);
  gl.clearColor(0.937, 0.902, 0.824, 1); // the poster's paper
  gl.clear(gl.COLOR_BUFFER_BIT);
  // Upside down, the way camera pictures are stored
  const half = focal.map((f) => 0.5 / f);
  if (paper < 1) drawPicture(cam.tex, VIEWS[0], { mvp: new DOMMatrix().scale(1 / half[0], -1 / half[1], 0), half, focal, soft: 0.0001, alpha: 1 - paper });
  const lens = new DOMMatrix([1 / half[0], 0, 0, 0, 0, -1 / half[1], 0, 0, 0, 0, 0, -1, 0, 0, 0, 0]).multiply(place).scale3d(DISTANCE);
  VIEWS[view].pictures.forEach((name, i) => {
    if (cards[name]) drawPicture(cards[name], VIEWS[0], { mvp: lens.translate(...SPOTS[i]), half: [CARD, CARD], focal: [0.5 / CARD, 0.5 / CARD], soft: 0.001, alpha: pictures });
  });
  gl.bindTexture(gl.TEXTURE_2D, cam.mix.tex);
  gl.generateMipmap(gl.TEXTURE_2D);
  return cam.mix.tex;
}

function dropMix(cam) {
  if (!cam.mix) return;
  gl.deleteFramebuffer(cam.mix.frame);
  gl.deleteTexture(cam.mix.tex);
  cam.mix = null;
}

// Where the visitor was looking at a moment in the last second or so
function headAt(time) {
  const after = heads.findIndex((h) => h.time >= time);
  if (after < 1) return heads.at(after).matrix;
  const a = heads[after - 1], b = heads[after];
  const k = (time - a.time) / (b.time - a.time);
  return new DOMMatrix(a.values.map((n, i) => n + (b.values[i] - n) * k));
}

function rememberHead(time, matrix) {
  heads.push({ time, matrix, values: Array.from(matrix.toFloat64Array()) });
  if (heads.length > 60) heads.shift();
}

// ---------- Cameras ----------

// Every camera facing away from the visitor. Their names stay hidden until one has been allowed.
async function backCameras() {
  const list = async () => (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput');
  let all = await list();
  if (!all.some((d) => d.label)) {
    const first = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    all = await list();
    first.getTracks().forEach((t) => t.stop());
  }
  return all.filter((d) => /back|trasera/i.test(d.label)).sort((a, b) => a.label.localeCompare(b.label));
}

async function openCamera(which, height = 960) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { ...which, width: { ideal: 1280 }, height: { ideal: height }, frameRate: { ideal: 60 } },
  });
  const video = Object.assign(document.createElement('video'), { muted: true, playsInline: true, className: 'cam', srcObject: stream });
  const cam = { video, tex: newTexture(), came: 0, drawn: 0 };
  cams.push(cam); // straight away, so leaving always turns it off
  stream.getVideoTracks()[0].onended = () => { stop(); say('cameraOff'); }; // another app took it, or it was switched off
  document.body.append(video); // iPhones only play a video that is on the page
  if (video.requestVideoFrameCallback) {
    const onFrame = (_, { presentationTime }) => { cam.came = presentationTime; video.requestVideoFrameCallback(onFrame); };
    video.requestVideoFrameCallback(onFrame);
  }
  await video.play();
  return cam;
}

// Copies the newest camera frame to the graphics chip, unless the paper hides it. True if there was a new one.
function refresh(cam, now, shrink, hidden) {
  if (!cam.video.videoWidth) return false;
  if (!cam.video.requestVideoFrameCallback || now - cam.drawn > 200) cam.came ||= now;
  const isNew = cam.came > 0;
  if (hidden) cam.filled = null;
  else if (isNew || cam.filled !== shrink) { fill(cam.tex, cam.video, shrink); cam.filled = shrink; }
  if (!isNew) return false;
  pace.pictures++;
  // The time it came in, not the time it gets drawn: that varies by a frame, which would make the room jitter
  cam.head = heads.length ? headAt(cam.came - tune.lag) : null;
  cam.came = 0;
  cam.drawn = now;
  return true;
}


function closeCameras() {
  for (const cam of cams) {
    cam.video.srcObject.getTracks().forEach((t) => t.stop());
    cam.video.remove();
    dropMix(cam);
    gl.deleteTexture(cam.tex);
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
const PHONE_FOCAL = 0.75; // a phone's main camera, long sides of the picture per unit of x/z
const WIDE_FOCAL = 0.375; // an iPhone's 0.5x camera, which sees nearly everything the viewer can show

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
  // iPhones only answer this straight after a tap, so it goes before the camera
  await globalThis.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
  heads = [];
  addEventListener('deviceorientation', phoneTurned);
  const wide = (await backCameras()).find((d) => /ultra/i.test(d.label));
  const cam = await openCamera(wide ? { deviceId: { exact: wide.deviceId } } : { facingMode: 'environment' });
  cam.wide = Boolean(wide);
  await cardsMade;
  if (!cams.length) return; // the camera turned off meanwhile
  arrive();
  $('home').inert = true;
  viewer.hidden = false;
  running = true;
  drawn = '';
  detail = 1;
  slowest = 0;
  pace.since = 0;
  fullScreen();
  keepAwake();
  $('next').focus({ preventScroll: true });
  requestAnimationFrame(phoneFrame);
}

// Which way the phone's camera points, from its motion sensors
function phoneTurned({ alpha, beta, gamma }) {
  if (alpha === null) return; // no sensors
  rememberHead(performance.now(), new DOMMatrix()
    .rotateAxisAngle(1, 0, 0, -90).rotateAxisAngle(0, 0, 1, alpha).rotateAxisAngle(1, 0, 0, beta).rotateAxisAngle(0, 1, 0, gamma)
    .rotateAxisAngle(0, 0, 1, -(screen.orientation?.angle ?? window.orientation ?? 0)));
}

let leftUp = false; // sideways with the phone's left edge up; most people turn it the other way
let drawn = ''; // everything that shaped the picture on the screen, other than the camera

function phoneFrame(now) {
  if (!running) return;
  requestAnimationFrame(phoneFrame);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const [cam] = cams;
  const { videoWidth, videoHeight } = cam.video;

  // A phone with its rotation locked keeps the page upright, so then the page gets drawn sideways
  const upright = h > w, head = heads.at(-1)?.matrix;
  if (head && Math.abs(head.m12) > 0.5) leftUp = head.m12 < 0;
  viewer.classList.toggle('left-up', leftUp);
  const turn = new DOMMatrix().rotate(!upright ? 0 : leftUp ? 90 : -90); // from the viewer to the page
  const waiting = !videoWidth || (!opened && upright && head && Math.abs(head.m12) < Math.abs(head.m22));
  $('turn').hidden = !waiting || !videoWidth;
  if (waiting) { pace.since = 0; return; }

  const dots = Math.min(devicePixelRatio, 3) * detail; // past 3 the screen is finer than the camera
  const W = Math.round(w * dots), H = Math.round(h * dots);
  keepPace(now, 60, slowerPhone);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const show = openingAt(now, head?.multiply(turn));
  const tag = labelAlpha();
  const isNew = refresh(cam, now, !show.pictures, show.paper === 1);
  // Most cameras are slower than the screen. Drawing the same picture twice only heats up the phone.
  const moment = [view, W, H, leftUp, tune.gap, tune.zoom, tag, pace.text, ...Object.values(show)].join();
  if (!isNew && moment === drawn) return;
  drawn = moment;
  const focal = [videoWidth, videoHeight].map((n) => ((cam.wide ? WIDE_FOCAL : PHONE_FOCAL) * Math.max(videoWidth, videoHeight)) / n);
  // Without motion sensors the pictures just stay in view
  const place = opened.anchor && cam.head ? cam.head.inverse().multiply(opened.anchor) : turn;
  const tex = whatShows(cam, isNew, show, focal, place);

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  const long = Math.max(w, h) * MM_PER_CSS_PX, short = Math.min(w, h) * MM_PER_CSS_PX;
  const half = [long / 4 / SCREEN_TO_LENS, short / 2 / SCREEN_TO_LENS]; // of what one eye gets
  const onPage = upright ? [half[1], half[0]] : half;
  const mvp = new DOMMatrix().scale(1 / onPage[0], 1 / onPage[1], 0);
  for (const eye of [-1, 1]) {
    const offset = (eye * (long / 4 - tune.gap / 2)) / SCREEN_TO_LENS; // the lens isn't in the middle of its half
    const middle = turn.transformPoint({ x: offset, y: 0 }), side = turn.transformPoint({ x: eye, y: 0 });
    if (upright) gl.viewport(0, side.y > 0 ? H / 2 : 0, W, H / 2);
    else gl.viewport(side.x > 0 ? W / 2 : 0, 0, W / 2, H);
    drawSight(tex, show, { mvp, half: onPage, offset: [middle.x, middle.y], lens: CARDBOARD_LENS, focal: focal.map((f) => f / tune.zoom), soft: 0.08, fill: 1 });
    drawPicture(label, VIEWS[0], { mvp: mvp.multiply(turn), half, offset: [offset, 0], lens: CARDBOARD_LENS, focal: LABEL_FOCAL, shift: [0, -0.4], soft: 0.001, alpha: tag });
  }
}

function fullScreen() {
  // Fails without a fresh tap, so every tap in the viewer tries again. iPhones don't offer it.
  viewer.requestFullscreen?.()
    .then(() => (running ? screen.orientation.lock('landscape') : document.exitFullscreen())) // left while it was opening
    .catch(() => {});

}
async function keepAwake() { awake = await navigator.wakeLock?.request('screen').catch(() => null); }

// ---------- Quest headset ----------

const QUEST_FOCAL = 0.677; // Quest 3 and 3S camera, picture widths per unit of x/z
const EDGES = 0.8; // how solid the blur past the camera picture is. The room shows through a little, to be safe
const LENS = { x: 0.032, y: -0.013, z: -0.075 }; // camera position from between the eyes, metres
let space;
let softEdges = false;
let bestRate = Infinity; // the fastest rate this headset has managed since the page opened

async function startHeadset() {
  if (!(await navigator.xr?.isSessionSupported('immersive-ar'))) throw new Error('noVr');
  if (!cams.length) {
    const front = (await backCameras()).slice(0, 2); // "camera 1, facing back" is the left one
    if (!front.length) throw new Error('noQuestCamera');
    // The square picture sees higher and lower. Headsets that don't have it give the wide one.
    for (const d of front) await openCamera({ deviceId: { exact: d.deviceId } }, 1280);
  }
  await cardsMade; // before going in, so nobody waits in the dark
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
  if (!session) return say(''); // left again already
  arrive();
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

function headsetFrame(now, frame) {
  frame.session.requestAnimationFrame(headsetFrame);
  const pose = frame.getViewerPose(space);
  if (!pose) return;
  if (frame.session.visibilityState === 'visible') keepPace(now, frame.session.frameRate, slowerHeadset);
  else pace.since = 0; // the headset's own menu is up, and it slows the page down
  const head = new DOMMatrix(Array.from(pose.transform.matrix));
  rememberHead(now, head);
  if (view === 0) readSticks(frame.session);

  const show = openingAt(now, head);
  cams.forEach((cam, right) => {
    const isNew = refresh(cam, now, view > 0 && !show.pictures, show.paper === 1);
    if (!cam.drawn) return;
    const { videoWidth, videoHeight } = cam.video;
    cam.focal = [QUEST_FOCAL / tune.size, ((QUEST_FOCAL / tune.size) * videoWidth) / videoHeight];
    cam.at = cam.head.translate(right ? LENS.x : -LENS.x, LENS.y, LENS.z).rotate(tune.tilt, tune.turn, 0);
    // Before the headset's own picture is started, because going back to it would lose the soft edges
    cam.shown = whatShows(cam, isNew, show, cam.focal, cam.at.inverse().multiply(opened.anchor));
  });

  const layer = frame.session.renderState.baseLayer;
  gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  for (const eye of pose.views) {
    const { x, y, width, height } = layer.getViewport(eye);
    gl.viewport(x, y, width, height);
    const camera = new DOMMatrix(Array.from(eye.projectionMatrix)).multiply(new DOMMatrix(Array.from(eye.transform.inverse.matrix)));
    const cam = cams[eye.eye === 'right' && cams[1] ? 1 : 0];
    if (cam.drawn) {
      drawSight(cam.shown, show, {
        mvp: camera.multiply(cam.at).scale3d(DISTANCE), half: cam.focal.map((f) => 0.5 / f), focal: cam.focal, soft: 0.08,
        fill: view ? EDGES : 0, // an animal's sight reaches the edges of the view. Your eyes leaves the room showing, for lining up
      });
    }
    // The name hangs in the room below the pictures. Text stuck to the head is tiring to read.
    drawPicture(label, VIEWS[0], {
      mvp: camera.multiply(SHOW_SPEED ? head : opened.anchor).translate(0, -0.6, 0).scale3d(DISTANCE),
      half: LABEL, focal: LABEL_FOCAL, soft: 0.001, alpha: labelAlpha(),
    });
  }
}

// Lining the picture up with the room. Only in Your eyes, so visitors don't knock it out by accident.
function readSticks({ inputSources, frameRate = 72 }) {
  const push = (n) => (Math.abs(n) > 0.15 ? n / frameRate : 0);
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

let starting = false;
async function start(i) {
  view = i;
  if (starting) return; // tapped again before the camera was on
  starting = true;
  try {
    if (!forHoneycomb) throw new Error('noView');
    if (!cams.length) say('opening');
    await (HEADSET ? startHeadset() : startPhone());
    if (running || session) say('');
  } catch (e) {
    console.warn(e);
    stop();
    say(TEXT[lang][e.message] ? e.message : 'noCamera');
  }
  starting = false;
}

function stop() {
  running = false;
  const ending = session;
  session = null;
  ending?.end().catch(() => {}); // already over when the visitor left from inside the headset
  awake?.release();
  removeEventListener('deviceorientation', phoneTurned);
  closeCameras();
  save('tune', tune);
  $('home').inert = false;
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
  if (forHoneycomb) cardsMade = makeCards();
}

try { setUpDrawing(); } catch (e) { console.warn(e); } // picking an animal says so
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
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  for (const cam of cams) cam.video.play().catch(() => {}); // phones pause it while the page is away
  if (running) { pace.since = 0; keepAwake(); }
});
// Phones can take the graphics away from a page in the background. A fresh page is the way back.
canvas.addEventListener('webglcontextlost', () => location.reload());

