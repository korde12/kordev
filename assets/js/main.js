/* =========================================================
   Portfolio — Marco Cordero
   JS sin dependencias.
   ⚙️  TODO lo que tienes que cambiar está en CONFIG.
   ========================================================= */

const CONFIG = {
  // Tu WhatsApp en formato internacional, solo números (34 = España)
  whatsapp: '34672096769',

  // Cómo se muestra el teléfono en pantalla
  telefonoVisible: '+34 672 09 67 69',

  // Tu email de contacto
  email: 'corderojuradomarco@gmail.com'
};

/* ---------------------------------------------------------
   0. Contador de carga (0 -> 100)
   --------------------------------------------------------- */
(function contadorDeCarga() {
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader = document.getElementById('loader');
  const count = document.getElementById('loaderCount');

  // El contador es la entrada al sitio, no un peaje en cada clic del raíl:
  // se ve una vez por visita y el resto de la sesión se salta.
  let yaEntro = false;
  try { yaEntro = sessionStorage.getItem('kordevVisto') === '1'; } catch (e) { /* modo privado */ }

  // --- Contador de carga ---
  if (loader && count) {
    if (reducido || yaEntro) {
      // Sin fundido: la pantalla ya se vio al entrar y un parpadeo de .6s en
      // cada clic del raíl se nota más que el propio contador.
      loader.style.transition = 'none';
      loader.classList.add('is-done');
    } else {
      try { sessionStorage.setItem('kordevVisto', '1'); } catch (e) { /* modo privado */ }
      document.body.classList.add('is-loading');
      let n = 0;
      const total = 100;
      const duracion = 1100;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duracion);
        n = Math.round(p * total);
        count.textContent = n;
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          document.body.classList.remove('is-loading');
          loader.classList.add('is-done');
        }
      };
      requestAnimationFrame(tick);
    }
  }

})();

/* ---------------------------------------------------------
   0b. Fondo: cintas de luz (WebGL)
   Sustituye a la nebulosa de canvas 2D desde el 13 dic 2026.
   Hebras finas en el verde de marca que fluyen y se desplazan
   por la pantalla segun el scroll de la pagina.
   --------------------------------------------------------- */
(function fondoCintas() {
  const canvas = document.getElementById('fondo');
  if (!canvas) return;

  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';

  const FRAG = `
precision highp float;
uniform vec2  uRes;
uniform float uTime;
uniform float uScroll;
uniform vec3  uPrimary;
uniform vec3  uAura;
uniform vec3  uAura2;
uniform vec3  uCore;
uniform vec3  uBg;
uniform float uSpeed;
uniform float uScrollInfluence;
uniform float uFuerza;

const int STRANDS = __HEBRAS__;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

  float t = uTime * uSpeed;
  float s = (uScroll - 0.5) * uScrollInfluence;

  // Foco del haz. Arranca a la derecha para no cruzar el titular.
  float fx =  0.40 + s * 1.15;
  float fy = -0.26 - s * 0.50;

  float dx = uv.x - fx;

  float ph0  = t * 0.45;
  float base = fy
             + 0.150 * sin(dx * 1.5 + ph0)
             + 0.085 * sin(dx * 2.9 - ph0 * 0.63)
             + 0.040 * sin(dx * 5.1 + ph0 * 1.21)
             + dx * (0.14 + s * 0.55);

  float glow = 0.0;
  float hot  = 0.0;

  for (int i = 0; i < STRANDS; i++){
    float fi = float(i) / float(STRANDS - 1);
    float k  = fi - 0.5;

    float ph = t * 0.45 + k * 2.6;
    float y  = fy
             + 0.150 * sin(dx * 1.5 + ph)
             + 0.085 * sin(dx * 2.9 - ph * 0.63 + k * 3.4)
             + 0.040 * sin(dx * 5.1 + ph * 1.21);
    y += dx * (0.14 + s * 0.55);

    float kk = k * (0.55 + 1.15 * abs(k));
    float spread = 0.004 + 0.30 * abs(dx) * (0.55 + 0.45 * sin(t * 0.3 + k * 2.0));
    y += kk * spread;

    float d = abs(uv.y - y);
    float w = 0.0016 + 0.0030 * abs(sin(fi * 7.3 + t * 0.55));
    float strand = pow(w / (d + w), 1.75);
    float b = 0.45 + 0.55 * sin(fi * 11.0 + t * 0.9);
    glow += strand * (0.30 + 0.70 * b);
    hot  += pow(w / (d + w * 0.45), 3.0);
  }

  glow /= float(STRANDS);
  hot  /= float(STRANDS);

  // La luz que hay ENTRE las hebras: sin esto parece alambre
  float ancho = 0.028 + 0.115 * abs(dx);
  float body  = exp(-pow(abs(uv.y - base) / ancho, 1.45));

  float fade = smoothstep(1.55, 0.20, abs(dx));
  glow *= fade; hot *= fade; body *= fade;

  // Mientras se ve el hero, el haz se aparta del texto: a la izquierda esta la
  // columna de copy (escritorio) y arriba esta todo el bloque (movil). En
  // cuanto se baja un poco, recupera la pantalla entera.
  float libre = smoothstep(0.02, 0.16, uScroll);

  // El haz vive en la franja baja del viewport, siempre. Es una web con texto
  // por todas partes: si sube, se come los parrafos.
  float bajo = smoothstep(0.20, -0.20, uv.y);

  // Ademas, mientras se ve el hero se aparta de la columna de copy (izquierda).
  float lado = mix(smoothstep(-0.40, 0.26, uv.x), 1.0, libre);

  float margen = bajo * lado;
  glow *= margen; hot *= margen; body *= margen;

  float dFocus = length((uv - vec2(fx, fy)) * vec2(0.55, 1.0));
  hot  += 0.60 * exp(-dFocus * 8.0);
  body += 0.30 * exp(-dFocus * 5.0);

  // Paginas interiores: el texto llega a todas las alturas del viewport, asi
  // que el haz baja de intensidad para no comerse los parrafos.
  glow *= uFuerza; hot *= uFuerza; body *= uFuerza;

  // Halo ancho azul-violeta: conserva el ambiente de la nebulosa anterior
  float ambiente = exp(-dFocus * 1.9) * 0.085
                 + exp(-length(uv - vec2(-0.7, 0.3)) * 2.1) * 0.045;

  vec3 col = uBg;
  col += uAura2   * ambiente;
  col += uAura    * body * 0.62;
  col += uAura    * glow * 0.95;
  col += uPrimary * glow * 3.00;
  col += uPrimary * body * body * 0.50;
  col += uCore    * pow(hot, 1.30) * 1.15;

  float g = hash(gl_FragCoord.xy + fract(uTime) * 100.0);
  col += (g - 0.5) * 0.018;

  gl_FragColor = vec4(col, 1.0);
}`;

  const gl = canvas.getContext('webgl', {
    antialias: false, alpha: false, depth: false, stencil: false,
    powerPreference: 'low-power'
  });
  if (!gl) return;   // Sin WebGL se queda el fondo liso del CSS.

  const compilar = (tipo, src) => {
    const sh = gl.createShader(tipo);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); return null; }
    return sh;
  };
  // En moviles menos hebras: el shader se paga por pixel y por iteracion.
  const hebras = window.innerWidth < 760 ? 12 : 18;
  const vs = compilar(gl.VERTEX_SHADER, VERT);
  const fs = compilar(gl.FRAGMENT_SHADER, FRAG.replace('__HEBRAS__', hebras));
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return; }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (n) => gl.getUniformLocation(prog, n);
  const uRes = u('uRes'), uTime = u('uTime'), uScroll = u('uScroll');

  const rgb = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };
  // Paleta de kordev, no la del efecto original
  gl.uniform3fv(u('uPrimary'), rgb('#2ef58f'));   // --accent
  gl.uniform3fv(u('uAura'),    rgb('#18664a'));   // verde apagado para la estela
  gl.uniform3fv(u('uAura2'),   rgb('#2a2560'));   // violeta apagado de la nebulosa anterior
  gl.uniform3fv(u('uCore'),    rgb('#eafff4'));
  gl.uniform3fv(u('uBg'),      rgb('#05050d'));   // --bg
  gl.uniform1f(u('uSpeed'), 1.0);
  gl.uniform1f(u('uScrollInfluence'), 1.0);
  // data-suave en el <canvas> de las paginas con texto de arriba abajo
  gl.uniform1f(u('uFuerza'), canvas.dataset.suave !== undefined ? (parseFloat(canvas.dataset.suave) || 0.42) : 1.0);

  let w = 0, h = 0;
  const medir = () => {
    // Tope de 1.5 en pantallas retina: el shader se paga por pixel
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const nw = Math.max(1, Math.round(window.innerWidth * dpr));
    const nh = Math.max(1, Math.round(window.innerHeight * dpr));
    if (nw === w && nh === h) return;
    w = canvas.width = nw; h = canvas.height = nh;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  };

  const progreso = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  };

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, scroll = progreso();
  const t0 = performance.now();

  const frame = (now) => {
    medir();
    // El scroll se lee una vez por frame: sin listener y sin reflow
    scroll += (progreso() - scroll) * 0.06;
    gl.uniform1f(uScroll, scroll);
    gl.uniform1f(uTime, (now - t0) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  };

  const unFotograma = () => {
    medir();
    gl.uniform1f(uScroll, progreso());
    gl.uniform1f(uTime, 8);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const puede = () => !reducido.matches && !document.hidden;
  const arrancar = () => { if (!raf && puede()) raf = requestAnimationFrame(frame); };
  const parar = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

  if (puede()) arrancar(); else unFotograma();

  document.addEventListener('visibilitychange', () => document.hidden ? parar() : arrancar());
  window.addEventListener('resize', () => { if (!raf) unFotograma(); });
  reducido.addEventListener('change', () => { parar(); puede() ? arrancar() : unFotograma(); });
})();

/* ---------------------------------------------------------
   1. Datos de contacto dinámicos
   --------------------------------------------------------- */
(function aplicarContacto() {
  const waBase = `https://wa.me/${CONFIG.whatsapp}`;
  const saludo = encodeURIComponent('¡Hola Marco! Te escribo desde tu web, me gustaría pedirte presupuesto para un proyecto.');
  // El raíl y la barra superior están en todas las páginas, también en las
  // que hablan a empresas que contratan: ahí el saludo no puede dar por
  // hecho que quien escribe viene a pedir presupuesto.
  const saludoNeutro = encodeURIComponent('¡Hola Marco! Te escribo desde tu web.');

  const set = (id, attr, value) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, value);
  };
  const text = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  set('waLink', 'href', `${waBase}?text=${saludo}`);
  set('fabWa', 'href', `${waBase}?text=${saludoNeutro}`);
  set('navWaLink', 'href', `${waBase}?text=${saludoNeutro}`);
  set('railWa', 'href', `${waBase}?text=${saludoNeutro}`);
  // Contacto: los dos caminos no se mezclan. El de ofertas de trabajo abre el
  // mensaje hablando de trabajo, nunca de presupuesto.
  const saludoEmpleo = encodeURIComponent('¡Hola Marco! Te escribo desde tu web por una oferta de trabajo.');
  set('waClienteBtn', 'href', `${waBase}?text=${saludo}`);
  set('waEmpleo', 'href', `${waBase}?text=${saludoEmpleo}`);
  set('mailLink', 'href', `mailto:${CONFIG.email}`);
  set('callLink', 'href', `tel:+${CONFIG.whatsapp}`);

  text('waText', CONFIG.telefonoVisible);
  text('callText', CONFIG.telefonoVisible);

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

/* ---------------------------------------------------------
   2. Navegación (fondo al hacer scroll + menú móvil)
   --------------------------------------------------------- */
(function navegacion() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const fab = document.getElementById('fabWa');

  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('is-scrolled', y > 20);
    if (fab) fab.classList.toggle('is-visible', y > 600);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Las páginas con raíl lateral no llevan cabecera desplegable.
  if (!toggle || !links) return;

  const cerrarMenu = () => {
    links.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const abierto = links.classList.toggle('is-open');
    toggle.classList.toggle('is-open', abierto);
    toggle.setAttribute('aria-expanded', String(abierto));
  });

  links.querySelectorAll('a').forEach(a => a.addEventListener('click', cerrarMenu));
})();

/* ---------------------------------------------------------
   3. Animaciones al hacer scroll
   --------------------------------------------------------- */
(function revelar() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => entry.target.classList.add('is-visible'), i * 90);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  items.forEach(el => io.observe(el));
})();

/* ---------------------------------------------------------
   4. Ventana "proyecto.js": tecleo real, no un parpadeo fijo.
   Se escribe carácter a carácter con ritmo irregular (como
   alguien tecleando de verdad) y "ejecuta" con una pausa y
   un pulso al terminar. Una sola pasada, no en bucle.
   --------------------------------------------------------- */
(function animarVentanaCodigo() {
  const codeEl = document.querySelector('.window__code');
  const windowEl = document.querySelector('.hero__window .window');
  if (!codeEl || !windowEl) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Captura el contenido original como una secuencia de "tramos" (texto + clase)
  const runs = Array.from(codeEl.childNodes)
    .map(node => ({
      text: node.textContent,
      cls: node.nodeType === Node.ELEMENT_NODE ? node.className : null
    }))
    .filter(r => r.text.length);

  codeEl.textContent = '';
  const caret = document.createElement('span');
  caret.className = 'caret';
  codeEl.appendChild(caret);

  const azar = (min, max) => min + Math.random() * (max - min);
  const pausaTras = (ch) => {
    if (ch === '\n') return azar(150, 250);
    if (ch === ' ') return azar(7, 16);
    if (',;{}'.includes(ch)) return azar(65, 115);
    return azar(10, 32);
  };

  let ri = 0, ci = 0, esperandoEjecucion = false;

  function paso() {
    const run = runs[ri];

    if (ci === 0 && !esperandoEjecucion) {
      run.el = run.cls
        ? Object.assign(document.createElement('span'), { className: run.cls })
        : document.createTextNode('');
      codeEl.insertBefore(run.el, caret);

      // Pequeña pausa de "ejecución" antes de imprimir la salida final
      if (run.cls === 'c-out') {
        esperandoEjecucion = true;
        windowEl.classList.add('is-running');
        setTimeout(paso, 380);
        return;
      }
    }
    esperandoEjecucion = false;

    const ch = run.text[ci];
    if (run.el.nodeType === Node.TEXT_NODE) run.el.nodeValue += ch;
    else run.el.textContent += ch;
    ci++;

    if (ci >= run.text.length) {
      ri++;
      ci = 0;
      if (ri >= runs.length) {
        windowEl.classList.remove('is-running');
        windowEl.classList.add('is-done');
        // El resplandor entra y se retira solo; si la clase se quedara puesta,
        // la ventana se quedaría iluminada para siempre.
        setTimeout(() => windowEl.classList.remove('is-done'), 1150);
        return;
      }
      setTimeout(paso, pausaTras('\n') * 0.45);
      return;
    }
    setTimeout(paso, pausaTras(ch));
  }

  const comenzar = () => setTimeout(paso, 450);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        comenzar();
        io.disconnect();
      });
    }, { threshold: .4 });
    io.observe(windowEl);
  } else {
    comenzar();
  }
})();


/* ============================================================
   SELECTOR «¿POR DÓNDE EMPIEZO?» (solo en /servicios)
   ============================================================ */
(function selectorNecesidad() {
  const rango = document.getElementById('needRango');
  if (!rango) return;

  const OPCIONES = [
    ['Una página web a medida',
     'Si tu negocio no sale en Google o lo que sale es una ficha vacía, lo primero es tener algo tuyo: diseño propio, textos cuidados y carga rápida.',
     '/diseno-web-lebrija'],
    ['Una landing con reservas o citas',
     'Visitas ya tienes, lo que falta es que den el paso. Una página con un solo objetivo: que te llamen, te reserven mesa o te pidan presupuesto.',
     '/paginas-web-para-restaurantes'],
    ['Una tienda online',
     'Catálogo, carrito, pago con tarjeta y avisos automáticos por email, con un panel desde el que llevas tú los productos y los precios.',
     '/tiendas-online-lebrija'],
    ['Mantenimiento y mejoras',
     'Si ya tienes web, la reviso, la acelero y la actualizo. Primero mido qué falla y te digo qué merece la pena tocar y qué no.',
     '/contacto']
  ];

  const titulo = document.getElementById('needTitle');
  const texto = document.getElementById('needTexto');
  const cta = document.getElementById('needCta');

  const pintar = () => {
    const i = Number(rango.value);
    const [t, p, href] = OPCIONES[i];
    titulo.textContent = t;
    texto.textContent = p;
    cta.setAttribute('href', href);
    rango.style.setProperty('--relleno', (i / (OPCIONES.length - 1)) * 100 + '%');
  };

  rango.addEventListener('input', pintar);
  pintar();
})();
