const projects = [
  {
    slug: 'ferrous', name: 'FERROUS', sector: ['Utensilios de cocina · E-commerce', 'Cookware · E-commerce'],
    tags: ['E-commerce', 'WebGL', ['Chatbot IA', 'AI chatbot']], languages: 'EN',
    colors: [['Hollín','Soot','#141210'],['Hueso','Bone','#EFE9DF'],['Metal fundido','Molten','#FF5A1F'],['Pátina','Patina','#2F6B5A']], accent: '#FF5A1F',
    services: ["Diseño de tienda, 3D en tiempo real, integración de envíos y chatbot con IA","Store design, real-time 3D, shipping integration and AI chatbot"],
    fonts: 'Anybody + Instrument Sans + Martian Mono', tech: 'Three.js · WebGL · Web Workers · Cloudflare Workers AI',
    live: 'https://ferrous.crostudio.org/', code: 'ferrous-shop',
    shots: [['ferrous-home', 'Portada de FERROUS con metal fundido y sartén 3D', 'FERROUS homepage with molten metal and a 3D skillet'], ['ferrous-product', 'Visor 3D de producto en FERROUS', 'FERROUS 3D product viewer'], ["ferrous-chat","Asistente con IA de FERROUS recomendando sartenes y calculando un envío","FERROUS AI assistant recommending skillets and quoting shipping"], ['ferrous-mobile', 'FERROUS en móvil', 'FERROUS on mobile', true]],
    challenge: ["Diseñar una tienda de productos físicos que lleve cada pedido del pago a la etiqueta de envío, el número de seguimiento y el correo al cliente, con una identidad que no parezca de plantilla.", "Design a physical-goods store that takes every order from payment to shipping label, tracking number and customer email, with an identity that doesn’t look like a template."],
    solution: ["Una fundición ficticia de Pittsburgh: metal fundido en tiempo real que reacciona al cursor, piezas modeladas en 3D y tipografía condensada enorme. Detrás, un flujo completo de compra, envío y seguimiento. Ask the Foundry usa Llama 3.3 70B en Cloudflare Workers AI a través de un Worker que mantiene las credenciales fuera del navegador y muestra recomendaciones en tarjetas con la opción de añadir al carrito.", "A fictional Pittsburgh foundry: real-time molten metal that reacts to the cursor, 3D-modeled cookware and huge condensed type. Behind it, a complete purchase, shipping and tracking flow. Ask the Foundry uses Llama 3.3 70B on Cloudflare Workers AI through a Worker that keeps credentials out of the browser and displays recommendations as cards with an Add to cart option."],
    features: [
      ["Hero con shader de metal fundido que reacciona al cursor y una sartén 3D que se enfría al hacer scroll.", "Hero with a molten-metal shader that reacts to the cursor and a 3D skillet that cools as you scroll."],
      ["Asistente con IA (“Ask the Foundry”) que recomienda productos del catálogo real, calcula envíos exactos y consulta pedidos; responde en el idioma del cliente y funciona sin conexión si la IA no está disponible.","AI assistant (“Ask the Foundry”) that recommends real catalog products, quotes exact shipping and looks up orders; it replies in the shopper’s language and keeps working offline if the AI is unavailable."],
      ["Showroom horizontal con 9 piezas modeladas en 3D, visor con zoom, modo calor y corte transversal.", "Horizontal showroom with 9 3D-modeled pieces, plus a viewer with zoom, heat mode and cross-section."],
      ["Buscador con sugerencias, menú de categorías, carruseles con valoraciones y promesa de envío, filtros laterales y lista de favoritos.", "Search with live suggestions, category menu, carousels with ratings and delivery promises, sidebar filters and a wishlist."],
      ["Botones magnéticos, tilt 3D y carrito con animación de ascua.", "Magnetic buttons, 3D tilt and an ember animation when adding to the cart."],
      ["Checkout con tarifas de USPS, UPS, FedEx y DHL por peso, volumen y zona, y pago de prueba con tarjeta o PayPal.", "Checkout with USPS, UPS, FedEx and DHL rates by weight, size and zone, plus test payment by card or PayPal."],
      ["Etiqueta de envío 4×6, albarán, número de seguimiento, historial en la cuenta del cliente y correos de envío y entrega.", "4×6 shipping label, packing slip, tracking number, timeline in the customer account, and shipped and delivered emails."],
      ["Panel de administración para productos, fotos, inventario y pedidos.", "Admin panel for products, photos, inventory and orders."]
    ]
  },
  {
    slug: "aselectron", name: "AS ELECTRÓN", sector: ["Servicio técnico · Electrónica","Electronics repair · Service centre"],
    tags: ["HTML/CSS/JS",["Google Maps","Google Maps"],["Multisede","Multi-location"]], languages: "ES",
    colors: [["Papel","Paper","#F6F4EF"],["Tinta","Ink","#141414"],["Azul","Blue","#1F6FEB"]], accent: "#1F6FEB",
    client: ["AS Electrón (propuesta de rediseño)","AS Electrón (redesign proposal)"], notice: ["Propuesta de rediseño para un centro de servicio real; no es el sitio oficial de AS Electrón.","Redesign proposal for a real service centre; not AS Electrón’s official website."],
    services: ["Rediseño, arquitectura de contenido y contacto por sede","Redesign, content architecture and per-location contact"],
    fonts: "Schibsted Grotesk", tech: "HTML · CSS · JavaScript · Google Maps embed",
    live: "https://aselectron.crostudio.org/v3/", code: "as-electron",
    shots: [["aselectron-home","Portada del centro de servicio técnico AS Electrón","AS Electrón service centre homepage"],["aselectron-sedes","Pestañas de las sedes de AS Electrón y mapa de ubicación","AS Electrón location tabs and map"],["aselectron-mobile","Portada de AS Electrón en un teléfono móvil","AS Electrón homepage on a mobile phone",true]],
    challenge: ["Rediseñar el sitio de un centro de servicio técnico autorizado con tres sedes (Bogotá Sur, Bogotá Norte y Medellín) para que la información de contacto de cada sede sea clara y el sitio deje de parecer una plantilla.","Redesign the website of an authorised electronics service centre with three locations (Bogotá South, Bogotá North and Medellín) so each location’s contact details are clear and the site no longer looks like a template."],
    solution: ["Una página editorial y minimalista, con una sección para cada servicio y cada sede, tipografía con carácter y solo los movimientos que ayudan: botones magnéticos sutiles y una banda de marcas autorizadas en movimiento.","A minimal, editorial page with a section for each service and location, characterful type and only motion that helps: subtle magnetic buttons and a moving band of authorised brands."],
    features: [
      ["Menú negro fijo con acceso directo a WhatsApp desde cualquier punto de la página.","Sticky black header with WhatsApp one tap away from anywhere on the page."],
      ["Cada sede con su propia pestaña: dirección, WhatsApp, teléfono, horario, mapa de Google y botón “Cómo llegar”.","Each location has its own tab: address, WhatsApp, phone, opening hours, a Google map and a “Get directions” button."],
      ["Secciones de reparación, instalación y proceso de servicio explicadas paso a paso.","Repair, installation and service-process sections explained step by step."],
      ["Banda de marcas autorizadas (Sony, Kalley, Philips, AOC, Pioneer) de borde a borde, con botón de pausa y alternativa para movimiento reducido.","Edge-to-edge band of authorised brands (Sony, Kalley, Philips, AOC, Pioneer) with a pause button and a reduced-motion fallback."],
      ["Preguntas frecuentes, mapas cargados bajo demanda y diseño adaptado a móvil.","FAQ, maps loaded on demand and a mobile-first layout."]
    ]
  },
  {
    slug: 'wook', name: 'WOOK', sector: ['Gastronomía · Restaurante', 'Hospitality · Restaurant'],
    tags: ['WebGL', 'GSAP', ['Reservas', 'Booking']], languages: 'ES / EN',
    colors: [['Carbón', 'Charcoal', '#0B0809'], ['Brasa', 'Ember', '#FF4D1A'], ['Latón', 'Brass', '#C9A45C'], ['Ciruela', 'Plum', '#2B1636']], accent: '#FF4D1A',
    services: ['Rediseño, dirección de arte, animación y sistema de reservas', 'Redesign, art direction, motion and booking system'],
    fonts: 'Unbounded + Figtree + Geist Mono', tech: 'WebGL · GSAP (ScrollTrigger, SplitText, Flip) · Lenis',
    live: 'https://wook.crostudio.org/', code: 'restaurante-wook',
    shots: [['wook-home', 'Portada de WOOK con fuego generado en tiempo real dentro de las letras', 'WOOK homepage with real-time fire inside the letters'], ['wook-menu', 'Carta de WOOK a oscuras con un foco que ilumina el plato bajo el cursor', 'WOOK lights-out menu with a spotlight revealing the dish under the cursor'], ['wook-mobile', 'WOOK en móvil', 'WOOK on mobile', true]],
    challenge: ['Rediseñar un restaurante de cocina asiática contemporánea para que no se pareciera a ninguna plantilla: sin foto de portada, con mucho carácter y animación de alto nivel, sin perder el paso de la carta a la reserva.', 'Redesign a contemporary Asian restaurant so it looks like no template: no photo hero, plenty of character and high-end motion, while keeping the path from menu to booking.'],
    solution: ['El fuego del wok es el concepto: un shader WebGL genera llamas que solo se ven a través de las letras de WOOK y se apagan en humo al hacer scroll. La carta funciona como un comedor a oscuras donde el cursor es la única luz.', 'The wok fire is the concept: a WebGL shader generates flames seen only through the WOOK letters, dying into smoke as you scroll. The menu works like a dark dining room where the cursor is the only light.'],
    features: [
      ['Portada con fuego procedural en WebGL dentro de la tipografía; el cursor actúa como fuente de calor y cambia el peso de la letra más cercana.', 'Homepage with procedural WebGL fire inside the type; the cursor acts as a heat source and changes the weight of the nearest letter.'],
      ['Carta “Lights out”: toda la página a oscuras salvo donde apunta el cursor, con fotos que se acercan, vapor y precios que se revelan; funciona con teclado y táctil y tiene botón para encender las luces.', '“Lights out” menu: the whole page is dark except where the cursor points, with dishes that zoom in, steam and prices that reveal themselves; it works with keyboard and touch and has a lights-on switch.'],
      ['Scroll suave con Lenis y capítulos fijados con ScrollTrigger: cita de la chef palabra a palabra y una noche en horizontal con el color cambiando por hora.', 'Lenis smooth scroll and pinned ScrollTrigger chapters: the chef’s quote word by word and a horizontal night whose colour shifts by the hour.'],
      ['Riel de comandas arrastrable con inercia, transiciones de página con cortina y cursor con etiquetas.', 'Draggable order rail with inertia, curtain page transitions and a labelled cursor.'],
      ['Reserva por pasos con loader que se transforma y recibo que se imprime; todo bilingüe y con alternativa para movimiento reducido.', 'Step-by-step booking with a morphing loader and a printing receipt; fully bilingual with a reduced-motion fallback.']
    ]
  },
  {
    slug: 'cambio-de-llaves', name: 'CAMBIO DE LLAVES', sector: ['Automoción · Colombia', 'Automotive · Colombia'],
    tags: ['Three.js', 'Android', ['Simuladores', 'Calculators']], languages: 'EN / ES',
    colors: [['Azul eléctrico', 'Electric blue', '#1636FF'], ['Blanco papel', 'Paper white', '#F7F7F4'], ['Negro', 'Black', '#0B0B0C']], accent: '#1636FF',
    fonts: 'Archivo (variable) + IBM Plex Mono', tech: 'Three.js · Android (APK)',
    live: 'https://cambio-de-llaves.netlify.app', code: 'cambio-de-llaves', apk: 'cambio-de-llaves-app',
    shots: [['cdl-home', 'Portada de Cambio de Llaves', 'Cambio de Llaves homepage'], ['cdl-car', 'Ficha de carro en Cambio de Llaves', 'Cambio de Llaves vehicle detail'], ['cdl-mobile', 'Cambio de Llaves en móvil', 'Cambio de Llaves on mobile', true]],
    challenge: ['Reunir búsqueda, inspección, comparación y estimación de costos para la compraventa de carros usados.', 'Bring browsing, inspection, comparison and cost estimates together for people buying or selling used cars.'],
    solution: ['La etiqueta de llavero y la hoja de inspección de taller inspiran la identidad. El azul eléctrico guía las acciones y los titulares usan el ancho variable de Archivo.', 'Key tags and workshop inspection sheets inspire the visual identity. Electric blue highlights actions, and headlines use the variable width of Archivo.'],
    features: [
      ['Catálogo de 16 carros con filtros y orden, y fichas con informe de inspección y simulador de cuota.', '16-car catalog with filtering and sorting, plus vehicle pages with inspection reports and payment estimates.'],
      ['Visor 3D de 360° con Three.js y modelos por carrocería pintados con el color real de cada carro.', '360° Three.js viewer with models by body type, shown in each car’s actual color.'],
      ['Avalúo por pasos con estimación de precio y carga de fotos por arrastre, previsualización, reordenamiento y límites.', 'Step-by-step appraisal with a price estimate and photo uploads with drag and drop, previews, reordering and limits.'],
      ['Simulador de financiación, comparador de hasta 3 carros, favoritos y contacto con sedes.', 'Financing calculator, comparison of up to 3 cars, favorites and branch contacts.'],
      ['App Android (APK) con funcionamiento sin conexión.', 'Android app (APK) with offline support.']
    ]
  },
  {
    slug: 'clutch', name: 'CLUTCH', sector: ['Gaming · Estadísticas', 'Gaming · Statistics'],
    tags: ['Android', 'Capacitor', ['Sin conexión', 'Offline']],
    colors: [['Fondo oscuro', 'Dark background', '#0E1116'], ['Coral', 'Coral', '#FF4655'], ['Menta', 'Mint', '#3EE6C1']], accent: '#FF4655',
    fonts: 'Chakra Petch + Inter Tight', tech: 'Capacitor · Android (APK)',
    code: 'clutch-tracker', apk: 'clutch-tracker',
    shots: [['clutch-home', 'Inicio de la app Android CLUTCH', 'CLUTCH Android app home screen', true], ['clutch-player', 'Perfil y estadísticas en CLUTCH', 'CLUTCH player profile and stats', true]],
    challenge: ['Organizar estadísticas de Valorant para pasar del progreso general al detalle de una partida en el teléfono.', 'Organize Valorant stats so players can move from overall progress to match details on their phones.'],
    solution: ['Una interfaz oscura con coral y menta organiza perfiles, métricas e historial en pantallas móviles.', 'A dark interface with coral and mint organizes profiles, metrics and match history on mobile screens.'],
    features: [
      ['Búsqueda por Nombre#TAG y región.', 'Search by Name#TAG and region.'],
      ['Perfiles con rango, K/D, KDA, HS%, win rate, ADR y ACS, y evolución de RR.', 'Profiles with rank, K/D, KDA, HS%, win rate, ADR and ACS, plus RR history.'],
      ['Partidas con detalle de los 10 jugadores y las rondas.', 'Match details covering all 10 players and individual rounds.'],
      ['Agentes, mapas, armas, temporadas, favoritos y ajustes.', 'Agents, maps, weapons, seasons, favorites and settings.'],
      ['App nativa Android con Capacitor y funcionamiento sin conexión.', 'Native Android app built with Capacitor, with offline support.']
    ]
  },
  {
    slug: "nextup", name: "NEXT UP", sector: ["Deporte · Fundación","Sports · Foundation"],
    tags: ["GSAP",["Cuenta atrás","Countdown"],["Kit de prensa","Press kit"]], languages: "EN",
    colors: [["Negro","Black","#0A0A0A"],["Volt","Volt","#D4FF2E"],["Hueso","Bone","#F2EEE6"],["Césped","Turf","#26352B"]], accent: "#D4FF2E",
    client: ["Concepto / marca ficticia","Concept / fictional brand"], notice: ["Proyecto conceptual: el atleta, la fundación y sus datos son ficticios.","Concept project: the athlete, the foundation and their figures are fictional."],
    services: ["Landing de campaña, dirección de arte, animación y centro de medios","Campaign landing page, art direction, motion and media centre"],
    fonts: "Big Shoulders Display + Host Grotesk + DM Mono", tech: "GSAP (ScrollTrigger, DrawSVG, SplitText) · Lenis",
    live: "https://nextup.crostudio.org/", code: "next-up",
    shots: [["nextup-home","Portada de NEXT UP con tipografía gigante, fotos en cápsulas y cuenta atrás","NEXT UP homepage with giant type, capsule photos and a countdown"],["nextup-run","Recorrido del atleta sobre un campo de fútbol americano","The athlete’s journey across a football field"],["nextup-mobile","NEXT UP en móvil","NEXT UP on mobile",true]],
    challenge: ["Diseñar la landing de lanzamiento de una campaña para la fundación juvenil de un jugador profesional, con estética deportiva premium: cuenta atrás en vivo, centro de medios descargable y botones para compartir.","Design the launch landing page for a pro player’s youth foundation campaign with a premium athletic look: a live countdown, a downloadable media centre and share buttons."],
    solution: ["Tipografía condensada enorme con fotos encajadas entre las letras y un marcador de cuenta atrás. La trayectoria del atleta se recorre en horizontal sobre un campo de fútbol americano: un balón avanza con el scroll y marca las yardas hasta la end zone. Los programas se presentan como jugadas que se dibujan solas.","Huge condensed type with photos set between the letters and a countdown scoreboard. The athlete’s journey runs horizontally across a football field: a ball advances with the scroll, counting yards to the end zone. Programs appear as plays that draw themselves."],
    features: [
      ["Cuenta atrás en vivo hasta el lanzamiento, configurable desde un solo archivo.","Live launch countdown, configurable from a single file."],
      ["The Run: sección fijada con ScrollTrigger donde cinco paradas de distintos tamaños se reparten sobre el campo y un contador de yardas sigue el balón.","The Run: a pinned ScrollTrigger section with five stops of different sizes spread across the field and a yard counter following the ball."],
      ["Playbook de programas en acordeón con diagramas de jugadas animados con DrawSVG.","Programs playbook accordion with play diagrams animated with DrawSVG."],
      ["Centro de medios con filtros y descargas reales: logo, wordmark, plantillas para redes, nota de prensa, hoja de marca y .zip completo.","Media centre with filters and real downloads: logo, wordmark, social templates, press release, brand sheet and a full .zip."],
      ["Botones para compartir, eventos de analítica listos para conectar y alternativa para movimiento reducido.","Share buttons, analytics events ready to connect and a reduced-motion fallback."]
    ]
  },
  {
    slug: "heliora", name: "HELIORA", sector: ["Energía solar · WordPress","Solar energy · WordPress"],
    tags: ["WordPress",["Calculadora solar","Solar calculator"],["Bilingüe","Bilingual"]], languages: "EN · ES",
    colors: [["Noche","Night","#0F1420"],["Hueso","Bone","#F1ECE2"],["Mediodía","Noon","#FFB000"],["Silicio","Silicon","#2C46FF"]], accent: "#FFB000",
    client: ["Concepto / marca ficticia","Concept / fictional brand"], notice: ["Proyecto conceptual: Heliora es una marca ficticia y sus precios, proyectos y testimonios son de ejemplo.","Concept project: Heliora is a fictional brand and its prices, projects and testimonials are samples."],
    services: ["Tema de WordPress a medida, dirección de arte, animación y panel editable","Custom WordPress theme, art direction, motion and editable admin"],
    fonts: "Geologica + Fragment Mono", tech: "WordPress (tema propio, PHP) · Polylang · GSAP (ScrollTrigger, DrawSVG, SplitText, Flip) · Lenis",
    live: "https://heliora.crostudio.org/",
    shots: [["heliora-home","Portada de Heliora con el arco del sol y la calculadora de ahorro","Heliora homepage with the sun arc and savings calculator"],["heliora-energy","Diagrama de cómo funciona la energía solar","Diagram of how solar energy works"],["heliora-kits","Comparativa de kits solares","Solar kit comparison"],["heliora-admin","Página de ajustes de Heliora en WordPress","Heliora settings page in WordPress"],["heliora-mobile","Heliora en móvil, en español","Heliora on mobile, in Spanish",true]],
    challenge: ["Crear la web de una empresa instaladora de paneles solares en Arizona que venda por cotización, en inglés y español, y que el cliente pueda editar entera desde WordPress sin tocar código.","Build the website of a solar installer in Arizona that sells through quotes, in English and Spanish, and that the client can fully edit from WordPress without touching code."],
    solution: ["La portada es el producto funcionando: un arco con el recorrido del sol, colocado en su posición real según la hora de Phoenix, sobre una calculadora de ahorro. Al mover la factura de luz se recalculan el sistema, los paneles, el ahorro y el retorno, y el botón lleva esos datos al formulario. Todo está hecho como un tema de WordPress propio, no con un constructor visual.","The homepage is the product working: an arc with the sun’s path, placed at its real position for the time in Phoenix, over a savings calculator. Moving the electric bill recalculates the system, panels, savings and payback, and the button carries those figures into the quote form. It is all built as a custom WordPress theme, not with a page builder."],
    features: [
      ["Calculadora de ahorro en vivo: sistema recomendado, número de paneles, ahorro mensual y a 25 años, retorno y CO₂ evitado.","Live savings calculator: recommended system, panel count, monthly and 25-year savings, payback and CO₂ avoided."],
      ["Sol en su posición real según la hora de Phoenix, con modo noche.","Sun at its real position for the time in Phoenix, with a night mode."],
      ["Diagrama “How it works” que se dibuja con el scroll y comparativa de kits como ficha técnica.","A “How it works” diagram that draws itself on scroll and a spec-sheet kit comparison."],
      ["Formulario de cotización en 3 pasos: cada solicitud se guarda de forma privada en el panel y se avisa por correo.","3-step quote form: every request is stored privately in the admin and notified by email."],
      ["Panel editable: kits, proyectos, testimonios y preguntas como secciones propias, y una página de ajustes con todos los textos y los parámetros de la calculadora.","Editable admin: kits, projects, testimonials and FAQs as their own sections, plus a settings page with every text and the calculator parameters."],
      ["Bilingüe con Polylang e importador de contenido de ejemplo en un clic.","Bilingual with Polylang and a one-click demo content importer."]
    ]
  }
];
