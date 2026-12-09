const projects = [
  {
    slug: 'ferrous', name: 'FERROUS', sector: ['Utensilios de cocina · E-commerce', 'Cookware · E-commerce'],
    tags: ['E-commerce', 'WebGL', ['Chatbot IA', 'AI chatbot']], languages: 'EN',
    colors: [['Hollín','Soot','#141210'],['Hueso','Bone','#EFE9DF'],['Metal fundido','Molten','#FF5A1F'],['Pátina','Patina','#2F6B5A']], accent: '#FF5A1F',
    services: ["Diseño de tienda, 3D en tiempo real, integración de envíos y chatbot con IA","Store design, real-time 3D, shipping integration and AI chatbot"],
    fonts: 'Anybody + Instrument Sans + Martian Mono', tech: 'Three.js · WebGL · Web Workers · Cloudflare Workers AI',
    live: 'https://danielquinteroraz-creator.github.io/ferrous-shop/', code: 'ferrous-shop',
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
  }
];
