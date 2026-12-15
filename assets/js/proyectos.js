/* =========================================================
   kordev — Proyectos
   Modelo de datos único: añadir un proyecto es añadir un
   objeto aquí; los filtros, el contador y el modal se
   calculan solos.

   acento = color de marca REAL de cada cliente, medido en el
   CSS de su propia web. Solo vive dentro de la maqueta.
   ========================================================= */

const PROYECTOS = [
  {
    slug: 'wall-burger',
    num: '01',
    titulo: 'Wall Burger',
    sector: 'Hostelería',
    tipo: 'Web con reservas',
    cat: 'reservas',
    estado: 'En producción',
    acento: '#d89a2b',               // su dorado real (wallburguer.com)
    glow: 'rgba(216,154,43,.16)',
    dominio: 'wallburguer.com',
    url: 'https://www.wallburguer.com',
    portada: 'wallburguer',
    alt: 'Portada real de wallburguer.com, la web de la hamburgueseria Wall Burger',
    corto: 'Hamburguesería de Lebrija con sistema de reservas de mesa propio, aforo por franja y confirmación por email.',
    desc: 'Hamburguesería de Lebrija. Por delante, la carta y el diseño; por detrás, un sistema de reservas de mesa: seis endpoints, aforo por franja horaria, correo de confirmación al cliente y al restaurante, enlace de Google Calendar y confirmar o cancelar desde el propio email con un token.',
    reto: 'La web nació en una plataforma de pago en la que cada cambio costaba créditos. La saqué de allí y reescribí el backend —era FastAPI con MongoDB— como funciones de Cloudflare sobre una base D1. Mismo servicio, sin arranques en frío y 0 € de alojamiento. De paso, las imágenes pasaron de 47 MB a 4,7 MB en WebP.',
    feats: [
      'Reservas con aforo por franja horaria',
      'Confirmar o cancelar desde el email con token',
      'Correo al cliente y al restaurante',
      'Enlace de Google Calendar en cada reserva',
      'Imágenes optimizadas: 47 MB → 4,7 MB en WebP'
    ],
    stack: ['React', 'Tailwind', 'GSAP', 'Cloudflare Pages Functions', 'D1', 'Resend'],
    vistas: [
      { tab: 'La web', tipo: 'real' },
      { tab: 'Reservas', tipo: 'slots', head: 'Reserva tu <em>mesa</em>' },
      { tab: 'Confirmación', tipo: 'filas', head: 'Reserva <em>confirmada</em>', filas: [['Mesa para 4', 'Vie · 21:30'], ['Aforo de la franja', 'Quedan 3 mesas'], ['Confirmación', 'Enviada por email']] }
    ]
  },
  {
    slug: 'the-factory-phone',
    num: '02',
    titulo: 'The Factory Phone',
    sector: 'E-commerce',
    tipo: 'Tienda online',
    cat: 'tiendas',
    estado: 'En producción',
    acento: '#ff6b00',               // su naranja real (thefactoryphone.es)
    glow: 'rgba(255,107,0,.15)',
    dominio: 'thefactoryphone.es',
    url: 'https://www.thefactoryphone.es',
    portada: 'thefactoryphone',
    alt: 'Portada real de thefactoryphone.es, la tienda de moviles',
    corto: 'Tienda de compra, venta y reparación de móviles: catálogo con filtros, carrito, pago con tarjeta y panel propio.',
    desc: 'Tienda de compra, venta y reparación de móviles. Catálogo con buscador y filtros, carrito, pago con tarjeta, cuentas de cliente, panel de administración y formularios de reparación y tasación que entran directos al correo de la tienda.',
    reto: 'El catálogo de fundas cubre 27 modelos de iPhone. Dar de alta una ficha por modelo habría dejado el panel inmanejable para el cliente, así que agrupé las máscaras por tipo de módulo de cámara —estándar, Pro y Mini—. Tres plantillas cubren los 27, y sacar un modelo nuevo es elegir grupo.',
    feats: [
      'Catálogo con buscador y filtros',
      'Carrito y pago con tarjeta',
      'Cuentas de cliente y panel de administración',
      'Formularios de reparación y tasación al correo',
      '27 modelos de iPhone cubiertos con 3 plantillas'
    ],
    stack: ['Catálogo', 'Carrito', 'Pago con tarjeta', 'Panel admin', 'Cuentas de cliente'],
    vistas: [
      { tab: 'La web', tipo: 'real' },
      { tab: 'Catálogo', tipo: 'tarjetas', head: 'Fundas y <em>accesorios</em>', tarjetas: [['Funda MagSafe', 'iPhone 15 Pro'], ['Cargador 20W', 'USB-C'], ['Cristal templado', '9H']] },
      { tab: 'Reparación', tipo: 'filas', head: 'Pide tu <em>reparación</em>', filas: [['Pantalla iPhone 13', 'Presupuesto'], ['Tasación', 'Tu móvil vale…'], ['Respuesta', 'Directa al correo']] }
    ]
  },
  {
    slug: 'tapisol',
    num: '03',
    titulo: 'Tapisol',
    sector: 'Configurador de precios',
    tipo: 'Tienda online',
    cat: 'tiendas',
    estado: 'En producción',
    acento: '#f5b301',               // su amarillo real (tapisol.es)
    glow: 'rgba(245,179,1,.15)',
    dominio: 'tapisol.es',
    url: 'https://www.tapisol.es',
    portada: 'tapisol',
    alt: 'Portada real de tapisol.es, el taller de toldos y tapiceria',
    corto: 'Taller de toldos y tapicería con tienda, galería de obras reales y configurador de precios en tiempo real.',
    desc: 'Taller de toldos y tapicería de Lebrija con más de 30 años. Web y tienda con galería de obras reales, carrito y un panel desde el que el propio taller lleva sus productos y sus tarifas.',
    reto: 'Un toldo no tiene precio de catálogo: depende de los metros y del tejido. Monté un configurador que calcula el precio en tiempo real con las tarifas reales del taller, y dejé esas tarifas dentro del panel para que las actualicen ellos sin pasar por mí.',
    feats: [
      'Configurador con precio en tiempo real',
      'Tarifas editables desde el panel del taller',
      'Galería de obras reales',
      'Tienda con carrito',
      '30 años de taller, gestión sin depender de mí'
    ],
    stack: ['Configurador', 'Carrito', 'Panel de tarifas', 'Galería de obras'],
    vistas: [
      { tab: 'La web', tipo: 'real' },
      { tab: 'Configurador', tipo: 'calc', head: 'Precio en <em>tiempo real</em>' },
      { tab: 'Panel', tipo: 'filas', head: 'Tarifas del <em>taller</em>', filas: [['Tejido acrílico', '€ / m²'], ['Estructura', 'Según medidas'], ['Actualización', 'Desde el panel']] }
    ]
  },
  {
    slug: 'silvia-maison',
    num: '04',
    titulo: 'Silvia Maison',
    sector: 'Moda',
    tipo: 'Tienda online',
    cat: 'tiendas',
    estado: 'En producción',
    acento: '#e16f5b',               // su rojo real (#8a2a19) subido de luz para fondo oscuro
    glow: 'rgba(225,111,91,.15)',
    dominio: 'silviamaison.es',
    url: 'https://silviamaison.es',
    portada: 'silviamaison',
    alt: 'Portada real de silviamaison.es, la tienda de ropa de mujer',
    corto: 'Tienda de ropa de mujer con catálogo propio, pago con tarjeta y un panel desde el que ella sube cada prenda.',
    desc: 'Tienda de ropa de mujer en Lebrija. Catálogo con tallas y colores, carrito, pago con tarjeta y correos automáticos de pedido y de devolución, todo con su propia identidad.',
    reto: 'Vende por directos y el catálogo cambia cada semana, así que no podía depender de mí para subir prendas. El panel es privado y se entra con la cuenta de Google de la tienda: sin contraseña que recordar ni que se pueda filtrar. Desde ahí sube la prenda con sus fotos, tallas y colores, y gestiona la devolución de un pedido sin tocar código.',
    feats: [
      'Catálogo con tallas, colores y buscador',
      'Pago con tarjeta en vivo',
      'Correos de pedido y de devolución con su diseño',
      'Panel privado con acceso por Google, sin contraseñas',
      'Ella sube cada prenda, sin pasar por mí'
    ],
    stack: ['Catálogo', 'Carrito', 'Pago con tarjeta', 'Panel propio'],
    vistas: [
      { tab: 'La web', tipo: 'real' },
      { tab: 'Catálogo', tipo: 'tarjetas', head: 'Prendas con <em>tallas y color</em>', tarjetas: [['Capa Italia', 'Ropa'], ['Chaqueta Arabia', 'Ropa'], ['Top Elizabeth', 'Ropa']] },
      { tab: 'Panel', tipo: 'filas', head: 'Lo lleva <em>ella</em>', filas: [['Subir prenda', 'Fotos, tallas, color'], ['Acceso', 'Con su Google'], ['Devolución', 'Desde el panel']] }
    ]
  },
  {
    slug: 'healthy-way',
    num: '05',
    titulo: 'Healthy Way',
    sector: 'App móvil',
    tipo: 'App de pedidos',
    cat: 'apps',
    estado: 'Demo',
    acento: '#a3e635',               // demo propia: conserva el lima
    glow: 'rgba(163,230,53,.15)',
    dominio: 'app · demo',
    url: null,
    pantallas: [
      ['healthyway-inicio', 'Pantalla de inicio de la app Healthy Way con la carta por secciones'],
      ['healthyway-ficha', 'Ficha de un plato en la app Healthy Way, con sus opciones'],
      ['healthyway-tarjeta', 'Tarjeta de sellos con QR en la app Healthy Way']
    ],
    corto: 'App de pedidos para comida sana en Android y iPhone, con tarjeta de sellos QR. Prototipo para enseñar.',
    desc: 'App de pedidos para un negocio de comida sana, en Android y iPhone. Carta por secciones, ficha de plato con opciones, carrito, checkout y una tarjeta de sellos con QR. Es un prototipo para enseñar, todavía no está publicada en las tiendas.',
    reto: 'Al ser una demo no hay servidor detrás: el pedido sale por WhatsApp con el mensaje ya montado. Eso deja toda la lógica de precios y opciones en el cliente, así que va cubierta con tests. La versión real, ya empezada, mueve esos datos a Supabase con reglas de acceso por fila.',
    feats: [
      'Carta por secciones y ficha de plato con opciones',
      'Carrito y checkout completos',
      'Tarjeta de sellos con QR',
      'Pedido por WhatsApp con mensaje montado',
      'Lógica de precios cubierta con tests'
    ],
    stack: ['Android', 'iPhone', 'WhatsApp checkout', 'QR', 'Tests'],
    vistas: [
      { tab: 'La app', tipo: 'real' },
      { tab: 'Carta', tipo: 'tarjetas', head: 'Come <em>sano</em>, pide fácil', tarjetas: [['Bowl proteico', 'Con opciones'], ['Ensalada césar', 'A tu gusto'], ['Smoothie verde', 'Recién hecho']] },
      { tab: 'Pedido', tipo: 'filas', head: 'Tu <em>pedido</em>', filas: [['2 × Bowl proteico', 'Con extra'], ['Envío', 'WhatsApp'], ['Total', 'Calculado en la app']] },
      { tab: 'Sellos QR', tipo: 'qr', head: 'Tarjeta de <em>sellos</em>' }
    ]
  }
];

(function paginaProyectos() {
  const rejilla = document.getElementById('rejillaProyectos');
  if (!rejilla) return;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const porSlug = (s) => PROYECTOS.find(p => p.slug === s) || null;

  /* ---------- maquetas mini-UI ---------- */
  function pantalla(p, v, interactiva) {
    let h = '<div class="mk-nav"><b>' + esc(p.titulo) + '</b><span>' + esc(p.sector) + '</span></div>';
    h += '<div class="mk-title">' + v.head + '</div>';

    if (v.tipo === 'hero') {
      h += '<div class="mk-line" style="width:72%"></div><div class="mk-line" style="width:54%"></div>';
      h += '<span class="mk-btn">' + esc(v.btn) + '</span><span class="mk-btn mk-btn--ghost">' + esc(v.btn2) + '</span>';
    } else if (v.tipo === 'slots') {
      h += '<div class="mk-slots"><span class="is-full">20:00</span><span>20:30</span><span class="is-sel">21:30</span><span>22:00</span><span>22:30</span></div>';
      h += '<span class="mk-btn">Confirmar reserva</span>';
    } else if (v.tipo === 'tarjetas') {
      h += '<div class="mk-cards">' + v.tarjetas.map(c => '<div><i></i><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div>').join('') + '</div>';
    } else if (v.tipo === 'filas') {
      h += v.filas.map(f => '<div class="mk-row"><span>' + esc(f[0]) + '</span><b>' + esc(f[1]) + '</b></div>').join('');
    } else if (v.tipo === 'calc') {
      if (interactiva) {
        h += '<div class="mk-row"><span>Ancho del toldo</span><b id="calcAncho">3,5 m</b></div>';
        h += '<input type="range" id="calcRango" min="2" max="6" step="0.5" value="3.5" aria-label="Ancho del toldo en metros">';
        h += '<div class="mk-row"><span>Superficie (salida 2,5 m)</span><b id="calcM2">8,75 m²</b></div>';
        h += '<div class="mk-row"><span>Precio</span><b>Con tarifas del taller</b></div>';
      } else {
        h += '<div class="mk-row"><span>Ancho × salida</span><b>3,5 × 2,5 m</b></div><div class="mk-range"></div>';
        h += '<div class="mk-row"><span>Precio estimado</span><b>En tiempo real</b></div>';
      }
    } else if (v.tipo === 'qr') {
      let celdas = '';
      for (let i = 0; i < 49; i++) {
        celdas += '<i class="' + (((i * 7 + 3) % 5 < 2 || i < 3 || i % 7 === 0) ? 'on' : '') + '"></i>';
      }
      h += '<div class="mk-qr">' + celdas + '</div><div class="mk-row"><span>Sellos</span><b>7 / 10</b></div>';
    }
    return h;
  }

  // Captura real de la web del cliente dentro del marco de navegador, con su
  // movil al lado. No es una ilustracion: es la portada que hay publicada.
  function portadaReal(p) {
    if (p.pantallas) {
      return '<div class="mockwrap"><div class="mock mock--app"><div class="phones">'
        + p.pantallas.map(a =>
            '<img src="assets/img/' + a[0] + '-280.webp" '
            + 'srcset="assets/img/' + a[0] + '-280.webp 280w, assets/img/' + a[0] + '.webp 420w" '
            + 'sizes="(max-width:900px) 28vw, 185px" alt="' + esc(a[1]) + '" '
            + 'loading="lazy" width="420" height="878">').join('')
        + '</div></div></div>';
    }
    return '<div class="mockwrap"><div class="mock">'
      + '<div class="mk-browser"><div class="mk-browser__bar">'
      + '<i style="background:' + p.acento + '"></i><i style="background:var(--accent-2)"></i><i style="background:var(--accent)"></i>'
      + '<span class="mk-browser__url">' + esc(p.dominio) + '</span></div>'
      + '<img class="mk-shot" src="assets/img/' + p.portada + '-800.webp" '
      + 'srcset="assets/img/' + p.portada + '-800.webp 800w, assets/img/' + p.portada + '.webp 1440w" '
      + 'sizes="(max-width:900px) 86vw, 470px" alt="' + esc(p.alt) + '" '
      + 'loading="lazy" width="1440" height="1000"></div>'
      + '<div class="mk-phone"><img class="mk-phone__shot" src="assets/img/' + p.portada + '-mobile-240.webp" '
      + 'srcset="assets/img/' + p.portada + '-mobile-240.webp 240w, assets/img/' + p.portada + '-mobile.webp 480w" '
      + 'sizes="(max-width:900px) 25vw, 145px" alt="" loading="lazy" width="480" height="1040"></div>'
      + '</div></div>';
  }

  function maqueta(p, v, interactiva) {
    if (v.tipo === 'real') return portadaReal(p);
    return '<div class="mockwrap"><div class="mock">'
      + '<div class="mk-browser"><div class="mk-browser__bar">'
      + '<i style="background:' + p.acento + '"></i><i style="background:var(--accent-2)"></i><i style="background:var(--accent)"></i>'
      + '<span class="mk-browser__url">' + esc(p.dominio) + '</span></div>'
      + '<div class="mk-screen">' + pantalla(p, v, interactiva) + '</div></div>'
      + '<div class="mk-phone"><div class="mk-phone__screen"><div class="mk-phone__title">' + v.head + '</div>'
      + '<div class="mk-line" style="width:80%;margin-top:10px"></div><div class="mk-line" style="width:60%"></div>'
      + '<div class="mk-phone__btn">' + esc(v.tab) + '</div></div></div>'
      + '</div></div>';
  }

  /* ---------- tarjeta ---------- */
  function tarjeta(p, i) {
    const demo = p.estado === 'Demo' ? ' pill-estado--demo' : '';
    // El botón de verdad está en el título: así el nombre accesible es el que
    // se lee en pantalla. La tarjeta entera sigue siendo clicable con ratón.
    return '<article class="pcard is-entra" data-slug="' + p.slug + '" data-cat="' + p.cat + '" '
      + 'style="--acento-cliente:' + p.acento + ';--glow:' + p.glow + ';animation-delay:' + (i * 90) + 'ms">'
      + '<div class="pcard__visual spot">'
      + '<span class="pcard__sector">' + esc(p.sector) + '</span><span class="pcard__num">/ ' + p.num + '</span>'
      + maqueta(p, p.vistas[0])
      + '<div class="pcard__capa" aria-hidden="true">' + maqueta(p, p.vistas[1]) + '</div>'
      + '<span class="pcard__explorar" aria-hidden="true">Explorar proyecto ↗</span></div>'
      + '<div class="pcard__meta"><div class="crece">'
      + '<span class="pill-estado' + demo + '">' + esc(p.estado) + '</span>'
      + '<h2 class="pcard__titulo"><button type="button" class="pcard__abrir">' + esc(p.titulo) + '</button></h2>'
      + '<p class="pcard__desc">' + esc(p.corto) + '</p></div>'
      + '<span class="pcard__flecha" aria-hidden="true">↗</span></div></article>';
  }

  rejilla.innerHTML = PROYECTOS.map(tarjeta).join('');

  /* ---------- filtros ---------- */
  const botones = document.querySelectorAll('.filtros__btn');
  const cuenta = document.getElementById('filtrosCuenta');
  const pastilla = document.getElementById('filtrosPastilla');

  function moverPastilla() {
    const b = document.querySelector('.filtros__btn.is-active');
    if (!b || !pastilla) return;
    pastilla.style.width = b.offsetWidth + 'px';
    pastilla.style.transform = 'translateX(' + b.offsetLeft + 'px)';
  }

  // El filtro vive en la URL igual que la ficha: un filtro puesto se puede
  // compartir y sobrevive a recargar la página.
  function aplicarFiltro(f, conHistoria) {
    const b = [...botones].find(x => x.getAttribute('data-filtro') === f) || botones[0];
    f = b.getAttribute('data-filtro');
    botones.forEach(x => x.classList.toggle('is-active', x === b));
    moverPastilla();

    let n = 0;
    rejilla.querySelectorAll('.pcard').forEach(c => {
      const visible = f === 'todos' || c.getAttribute('data-cat') === f;
      c.classList.toggle('is-oculta', !visible);
      if (visible) {
        n++;
        if (!reducido) {
          c.classList.remove('is-entra');
          void c.offsetWidth;
          c.style.animationDelay = ((n - 1) * 80) + 'ms';
          c.classList.add('is-entra');
        }
      }
    });
    cuenta.innerHTML = '<b>0' + n + '</b> proyecto' + (n === 1 ? '' : 's');
    // Con un solo resultado, la tarjeta ocupa la fila entera en vez de dejar
    // media rejilla vacía.
    rejilla.classList.toggle('rejilla--sola', n === 1);

    if (conHistoria) {
      const url = f === 'todos' ? location.pathname : location.pathname + '?filtro=' + f;
      history.pushState({ filtro: f }, '', url);
    }
  }

  botones.forEach(b => b.addEventListener('click', () => {
    aplicarFiltro(b.getAttribute('data-filtro'), true);
  }));

  window.addEventListener('resize', moverPastilla);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moverPastilla);
  aplicarFiltro(new URLSearchParams(location.search).get('filtro') || 'todos', false);

  /* ---------- foco luminoso y tilt ---------- */
  const fino = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fino && !reducido) {
    document.addEventListener('pointermove', (e) => {
      const s = e.target.closest ? e.target.closest('.spot') : null;
      if (!s) return;
      const r = s.getBoundingClientRect();
      s.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      s.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });

    rejilla.querySelectorAll('.pcard').forEach(el => {
      const destino = el.querySelector('.pcard__visual');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - .5;
        const dy = (e.clientY - r.top) / r.height - .5;
        destino.style.transform = 'perspective(1100px) rotateY(' + (dx * 4.5) + 'deg) rotateX(' + (-dy * 4.5) + 'deg)';
      });
      el.addEventListener('pointerleave', () => {
        destino.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
        destino.style.transform = '';
        setTimeout(() => { destino.style.transition = ''; }, 620);
      });
    });
  }

  /* ---------- ficha en modal, con URL compartible ---------- */
  const overlay = document.getElementById('overlay');
  const caja = document.getElementById('modalCaja');
  let actual = null, vista = 0, focoPrevio = null;

  function pintarModal(p) {
    const v = p.vistas[vista];
    const demo = p.estado === 'Demo' ? ' pill-estado--demo' : '';
    caja.style.setProperty('--acento-cliente', p.acento);
    caja.style.setProperty('--glow', p.glow);

    caja.innerHTML =
      '<div class="modal__top"><span class="modal__url">kordev.es<b>/proyectos?proyecto=' + p.slug + '</b></span>'
      + '<button class="modal__x" id="modalX" aria-label="Cerrar ficha">✕</button></div>'
      + '<div class="galeria">' + maqueta(p, v, true)
      + '<button class="galeria__nav galeria__nav--prev" id="galPrev" aria-label="Vista anterior">←</button>'
      + '<button class="galeria__nav galeria__nav--next" id="galNext" aria-label="Vista siguiente">→</button>'
      + '<span class="galeria__cuenta">' + (vista + 1) + ' / ' + p.vistas.length + '</span></div>'
      + '<div class="galeria__tabs" role="tablist" aria-label="Vistas del proyecto">'
      + p.vistas.map((x, i) => '<button class="galeria__tab' + (i === vista ? ' is-active' : '') + '" data-i="' + i + '" role="tab" aria-selected="' + (i === vista) + '">' + esc(x.tab) + '</button>').join('')
      + '</div>'
      + '<div class="modal__body"><div class="modal__meta">'
      + '<span class="pill-estado' + demo + '">' + esc(p.estado) + '</span>'
      + '<span class="mm">' + esc(p.sector) + ' · ' + esc(p.tipo) + '</span></div>'
      + '<h2 class="modal__titulo" id="modalTitulo">' + esc(p.titulo) + '</h2>'
      + '<div class="modal__cols"><div><p>' + esc(p.desc) + '</p>'
      + '<div class="modal__reto">// El reto</div><p>' + esc(p.reto) + '</p></div>'
      + '<div><h3>Características</h3><ul class="lista-feat">'
      + p.feats.map(f => '<li>' + esc(f) + '</li>').join('')
      + '</ul><h3>Stack</h3><ul class="tags">'
      + p.stack.map(s => '<li>' + esc(s) + '</li>').join('')
      + '</ul></div></div>'
      + '<div class="modal__acciones">'
      + (p.url
        ? '<a class="btn btn--primary" href="' + p.url + '" target="_blank" rel="noopener">Visitar ' + esc(p.dominio) + ' ↗</a>'
        : '<span class="btn btn--ghost" style="cursor:default">Demo — aún no publicada</span>')
      + '<a class="btn btn--ghost" href="/#contacto">Hablar de esto →</a></div></div>';

    document.getElementById('modalX').addEventListener('click', cerrar);
    document.getElementById('galPrev').addEventListener('click', () => pasar(-1));
    document.getElementById('galNext').addEventListener('click', () => pasar(1));
    caja.querySelectorAll('.galeria__tab').forEach(t => t.addEventListener('click', () => {
      vista = +t.getAttribute('data-i');
      pintarModal(p);
    }));

    // Configurador jugable de Tapisol dentro de la ficha
    const rango = document.getElementById('calcRango');
    if (rango) rango.addEventListener('input', () => {
      const w = +rango.value;
      document.getElementById('calcAncho').textContent = w.toFixed(1).replace('.', ',') + ' m';
      document.getElementById('calcM2').textContent = (w * 2.5).toFixed(2).replace('.', ',') + ' m²';
    });

    // Franjas horarias de Wall Burger: se pueden elegir
    caja.querySelectorAll('.mk-slots span:not(.is-full)').forEach(s => {
      s.style.cursor = 'pointer';
      s.addEventListener('click', () => {
        caja.querySelectorAll('.mk-slots span').forEach(x => x.classList.remove('is-sel'));
        s.classList.add('is-sel');
      });
    });
  }

  function pasar(d) {
    vista = (vista + d + actual.vistas.length) % actual.vistas.length;
    pintarModal(actual);
  }

  function abrir(p, empujar) {
    actual = p;
    vista = 0;
    pintarModal(p);
    overlay.hidden = false;
    overlay.classList.add('is-open');
    document.body.classList.add('is-bloqueado');
    overlay.scrollTop = 0;
    if (empujar) history.pushState({ proyecto: p.slug }, '', '/proyectos?proyecto=' + p.slug);
    const x = document.getElementById('modalX');
    if (x) x.focus();
  }

  function ocultar() {
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('is-bloqueado');
    actual = null;
    if (focoPrevio && document.contains(focoPrevio)) focoPrevio.focus();
  }

  function cerrar() {
    if (history.state && history.state.proyecto) history.back();
    else { history.replaceState(null, '', '/proyectos'); ocultar(); }
  }

  overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrar(); });

  document.addEventListener('keydown', (e) => {
    if (!actual) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'ArrowLeft') pasar(-1);
    if (e.key === 'ArrowRight') pasar(1);
  });

  rejilla.querySelectorAll('.pcard').forEach(c => {
    // Un solo listener en la tarjeta: el clic del botón del título también
    // burbujea hasta aquí, así que no hace falta otro.
    c.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;           // enlaces dentro, los suyos
      focoPrevio = c.querySelector('.pcard__abrir');
      abrir(porSlug(c.getAttribute('data-slug')), true);
    });
  });

  // Atrás/adelante del navegador y apertura directa por URL
  window.addEventListener('popstate', () => {
    const q = new URLSearchParams(location.search);
    if (!q.get('proyecto')) aplicarFiltro(q.get('filtro') || 'todos', false);
    const slug = q.get('proyecto');
    const p = slug ? porSlug(slug) : null;
    if (p) { if (!actual || actual.slug !== p.slug) abrir(p, false); }
    else if (actual) ocultar();
  });

  const inicial = new URLSearchParams(location.search).get('proyecto');
  if (inicial && porSlug(inicial)) abrir(porSlug(inicial), false);
})();
