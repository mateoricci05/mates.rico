/* =====================================================
   mates.rico — script.js  v2
   ===================================================== */

// Si los íconos (feather) no cargan, que la tienda siga andando igual
if (!window.feather) window.feather = { replace() {} };

// ═══════════════════════════════════════════════════════
// 📦 PRODUCTOS — ordenados: Mates → Yerbas → Bombillas → Materas
// ═══════════════════════════════════════════════════════
const productos = [


  // ─── MATES ───────────────────────────────────────────
  {
    id: 51,
    nombre: "Torpedo Avejentado — Virola Ancha Premium",
    descripcion: "Torpedo de calabaza avejentada con virola ancha de alpaca cincelada a mano con hojas, y base con patas forradas. Tiene boca ancha, ideal para cebar cómodo y armar bien la montañita. Una pieza premium para lucirse en la ronda. Bombilla no incluida.",
    precio: 85000,
    descuento: 5100,               // ← Navidad: 79900
    stock: 0,
    imagen: "img/torpedo_avejentado_virola_ancha.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo tradicional",
      "Calabaza avejentada",
      "Virola ancha de alpaca cincelada",
      "Boca ancha",
      "Bombilla no incluida",
    ],
  },
  {
    id: 41,
    nombre: "Torpedo Criollo — Base Canasta Premium, Cincelado al Lacre",
    descripcion: "Torpedo criollo con base canasta premium y virola cincelada al lacre. Terminación de alta gama, con guarda plateada trabajada a mano. Bombilla no incluida.",
    precio: 50000,
    descuento: 2100,               // ← Navidad: 47900
    stock: 0,
    imagen: "img/torpedo_base_canasta.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo tradicional",
      "Base canasta premium",
      "Virola cincelada al lacre",
      "Guarda plateada trabajada a mano",
      "Bombilla no incluida",
    ],
  },
  {
    id: 45,
    nombre: "Torpedo Avejentado — Sol de Mayo, Cincelado al Lacre",
    descripcion: "Torpedo de calabaza avejentada con virola plateada cincelada al lacre y aplique de Sol de Mayo en bronce. Una pieza con identidad bien argentina. Bombilla no incluida.",
    precio: 60000,
    descuento: 2100,               // ← Navidad: 57900
    stock: 0,
    imagen: "img/torpedo_avejentado_sol_de_mayo.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo tradicional",
      "Calabaza avejentada",
      "Virola plateada cincelada al lacre",
      "Aplique de Sol de Mayo en bronce",
      "Bombilla no incluida",
    ],
  },
  {
    id: 40,
    nombre: "Torpedo al Lacre — Negro",
    descripcion: "Torpedo de calabaza en negro mate, con virola plateada cincelada con motivos florales. Elegante y con mucho carácter. Bombilla no incluida.",
    precio: 48000,
    stock: 0,
    imagen: "img/torpedo_negro.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo tradicional",
      "Calabaza curada en negro mate",
      "Virola plateada cincelada, motivos florales",
      "Base con patas",
      "Bombilla no incluida",
    ],
  },
  {
    id: 39,
    nombre: "Torpedo al Lacre — Borravino",
    descripcion: "Torpedo de calabaza en color borravino, con virola plateada cincelada con motivos florales. Una pieza con color y carácter propio. Bombilla no incluida.",
    precio: 48000,
    stock: 0,
    imagen: "img/torpedo_borravino.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo tradicional",
      "Calabaza curada color borravino",
      "Virola plateada cincelada, motivos florales",
      "Base con patas",
      "Bombilla no incluida",
    ],
  },
  {
    id: 44,
    nombre: "Torpedo Cuero Crudo — Cincelado al Lacre",
    descripcion: "Torpedo de calabaza con cuero crudo natural y virola plateada cincelada al lacre, con motivos florales. Costura en tiento. Bombilla no incluida.",
    precio: 60000,
    descuento: 5100,               // ← Navidad: 54900
    stock: 0,
    imagen: "img/torpedo_cuero_crudo_lacre.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo tradicional",
      "Cuero crudo natural, sin teñir",
      "Virola plateada cincelada al lacre, motivos florales",
      "Costura en tiento",
      "Bombilla no incluida",
    ],
  },
  {
    id: 25,
    nombre: "Torpedo Uruguayo — Apliques en Bronce",
    descripcion: "Torpedo uruguayo de calabaza negra con guarda cincelada plateada y apliques en bronce dorado. La combinación de plata y bronce le da un carácter único. Bombilla no incluida.",
    precio: 54000,
    descuento: 4100,               // ← Navidad: 49900
    stock: 1,
    imagen: "img/torpedo_uruguayo_v2.jpg",
    categoria: "Mates",
    features: [
      "Forma torpedo uruguayo",
      "Calabaza negra curada",
      "Guarda cincelada plateada",
      "Apliques en bronce dorado",
      "Bombilla no incluida",
    ],
  },
  {
    id: 19,
    oculto: true,               // ← oculto desde la app
    nombre: "Torpedo Uruguayo Cincelado",
    descripcion: "Torpedo estilo uruguayo con guarda cincelada plateada y cuerpo negro. La forma más reconocida del litoral, con la elegancia del cincelado a mano. Bombilla no incluida.",
    precio: 42000,
    stock: 0,
    imagen: "img/mate_torpedo_uruguayo.jpg",
    categoria: "Mates",
    features: [
      "Estilo torpedo uruguayo",
      "Cuerpo negro mate",
      "Guarda cincelada plateada",
      "Acabado prolijo",
      "Bombilla no incluida",
    ],
  },
  {
    id: 43,
    nombre: "Camionero Criollo",
    descripcion: "Camionero de calabaza curada con base de cuero crudo natural, sin curtir ni teñir. Boca ancha, forma criolla clásica. Bombilla no incluida.",
    precio: 24000,
    stock: 3,
    imagen: "img/camionero_criollo_v3.jpg",
    categoria: "Mates",
    features: [
      "Calabaza 100%",
      "Base cuero crudo natural, sin teñir",
      "Boca ancha, forma criolla",
      "Terminación prolija",
      "Bombilla no incluida",
    ],
  },
  {
    id: 3,
    nombre: "Imperial Algarrobo",
    descripcion: "Imperial de madera de algarrobo con guarda de acero inoxidable. Veta natural única en cada pieza — ningún mate es igual a otro. Disponible en tamaño chico y mediano.",
    precio: 30000,
    stock: 2,
    imagen: "img/imperial_algarrobo_v2.jpg",
    categoria: "Mates",
    features: [
      "Madera de algarrobo auténtica",
      "Guarda de acero inoxidable",
      "Disponible recto",
      "Tamaño chico / Tamaño mediano",
      "Veta única en cada pieza",
    ],
  },
  {
    id: 17,
    nombre: "Imperial Negro — Guarda Cincelada Plateada",
    descripcion: "Imperial de calabaza en negro mate con guarda cincelada plateada. Cuerpo oscuro, detalles finos. Bombilla no incluida.",
    precio: 30000,
    stock: 2,
    imagen: "img/imperial_negro_v2.jpg",
    categoria: "Mates",
    features: [
      "Calabaza en negro mate",
      "Guarda cincelada plateada",
      "Base tipo pata clásica",
      "Acabado premium",
      "Bombilla no incluida",
    ],
  },

  {
    id: 54,
    nombre: "Imperial Rey — Cuero Repujado",
    descripcion: "Imperial de calabaza forrado en cuero negro repujado con flores, virola ancha con guarda pampa cincelada y base con patas terminadas en bolitas doradas. Una pieza de lujo, hecha para lucirse en la ronda o para regalar. Bombilla no incluida.",
    precio: 59900,
    stock: 2,
    imagen: "img/imperial_rey_cuero_repujado.jpg",
    categoria: "Mates",
    features: [
      "Calabaza forrada en cuero negro",
      "Repujado con flores a mano",
      "Virola ancha con guarda pampa",
      "Patas con terminación dorada",
      "Bombilla no incluida",
    ],
  },

  {
    id: 55,
    nombre: "Imperial Animal Print — Cuero con Pelo",
    descripcion: "Imperial de calabaza forrado en cuero vacuno con pelo, blanco y negro, con virola ancha cincelada y base de cuero. Cada uno es único: las manchas y la guarda de la virola cambian de pieza a pieza. Bombilla no incluida.",
    precio: 49900,
    stock: 2,
    imagen: "img/imperial_animal_print.jpg",
    categoria: "Mates",
    features: [
      "Calabaza forrada en cuero con pelo",
      "Diseño animal print único",
      "Virola ancha cincelada",
      "Base de cuero",
      "Bombilla no incluida",
    ],
  },
  {
    id: 38,
    nombre: "Mate Coquito",
    descripcion: "Coquito de calabaza curada, versión normal, sin apliques. Cómodo, liviano y con la forma de coco tradicional. Bombilla no incluida.",
    precio: 23000,
    descuento: 1100,               // ← Navidad: 21900
    stock: 3,
    imagen: "img/mate_coquito_v2.jpg",
    categoria: "Mates",
    features: [
      "Forma de coco tradicional",
      "Calabaza curada",
      "Terminación simple",
      "Liviano y cómodo",
      "Bombilla no incluida",
    ],
  },
  {
    id: 18,
    nombre: "Mate Porito Cincelado",
    descripcion: "Porito de calabaza con guarda cincelada plateada. Compacto, liviano y con mucho carácter. El clásico argentino en su versión más pura. Bombilla no incluida.",
    precio: 21000,
    stock: 1,
    imagen: "img/mate_porito.jpg",
    categoria: "Mates",
    features: [
      "Forma porito tradicional",
      "Calabaza curada",
      "Guarda cincelada plateada",
      "Compacto y liviano",
      "Bombilla no incluida",
    ],
  },
  {
    id: 15,
    nombre: "Mate Ranchero",
    descripcion: "Mate ranchero de madera con terminación bicolor natural. Cada pieza tiene su propia veta y manchas únicas — ningún ranchero es igual al otro. Bombilla no incluida.",
    precio: 37000,
    descuento: 3100,               // ← Navidad: 33900
    stock: 2,
    imagen: "img/mate_ranchero_v2.jpg",
    categoria: "Mates",
    features: [
      "Madera con terminación bicolor",
      "Veta y manchas únicas en cada pieza",
      "Diseño ranchero tradicional",
      "Liviano y cómodo",
      "Bombilla no incluida",
    ],
  },
  {
    id: 14,
    nombre: "Mate Galleta Premium",
    descripcion: "Mate galleta de calabaza con base de cuero premium y trenzado de cuero crudo. La forma más cómoda para cebar. Bombilla no incluida.",
    precio: 40000,
    stock: 0,
    imagen: "img/mate_galleta.jpg",
    categoria: "Mates",
    features: [
      "Forma galleta ergonómica",
      "Calabaza curada",
      "Base de cuero premium",
      "Trenzado de cuero crudo a mano",
      "Bombilla no incluida",
    ],
  },
  {
    id: 30,
    nombre: "Mate Galleta",
    descripcion: "Mate galleta de calabaza curada, forma cómoda para cebar. Versión sencilla, sin apliques, ideal para el uso diario. Bombilla no incluida.",
    precio: 20000,
    stock: 0,
    imagen: "img/mate_galleta_simple.jpg",
    categoria: "Mates",
    features: [
      "Forma galleta ergonómica",
      "Calabaza curada",
      "Terminación simple y resistente",
      "Ideal para uso diario",
      "Bombilla no incluida",
    ],
  },
  {
    id: 49,
    nombre: "Regalo para Mamá",
    etiqueta: "Regalo",           // ← lo que dice la etiqueta de la foto (en vez de "Mates")
    descripcion: "El regalo perfecto para tu mamá: mate de algarrobo con su bombilla, una canastita tejida, vela, bombones y una tarjeta escrita. Llega armado en su caja, listo para dar.",
    precio: 50000,
    stock: 5,
    imagen: "img/box_dia_de_la_madre.jpg",
    categoria: "Mates",
    // Opciones para elegir antes de agregar (cambiá nombre e imagen de cada grabado)
    opciones: {
      titulo: "Elegí el grabado del mate",
      lista: [
        { nombre: "Esa es mi mamá", detalle: "“Fuerte, hermosa, valiente y única · Esa es mi mamá ♡”", imagen: "img/grabado_esa_es_mi_mama.jpg" },
        { nombre: "Te amo ma", detalle: "“Que tus mates sean eternos · Te amo ma ♡”", imagen: "img/grabado_te_amo_ma.jpg" },
      ],
    },
    features: [
      "Mate de algarrobo con bombilla",
      "Canastita tejida con flores",
      "Vela",
      "Bombones Bon o Bon",
      "Tarjeta con dedicatoria",
      "Caja de regalo mates.rico",
    ],
  },
  // ─── YERBAS ──────────────────────────────────────────
  {
    id: 22,
    nombre: "Yerba Verdecita 1kg",
    descripcion: "Yerba Verdecita elaborada despalada, padrón uruguayo. Selección especial de Brasil y Argentina — suave al paladar, cebadas largas y aroma fresco.",
    precio: 8500,
    stock: 0,
    imagen: "img/yerba_verdecita.jpg",
    categoria: "Yerbas",
    features: [
      "Elaborada despalada",
      "Padrón uruguayo",
      "Selección especial Brasil-Argentina",
      "Suave al paladar",
      "Peso neto 1kg",
    ],
  },
  {
    id: 5,
    nombre: "Yerba Baldo 1kg",
    descripcion: "Yerba Baldo 1kg — sabor equilibrado, aroma intenso y cebadas largas. La preferida por los materos exigentes.",
    precio: 12000,
    stock: 5,
    imagen: "img/yerba_baldo.jpg",
    categoria: "Yerbas",
    features: [
      "Yerba Baldo seleccionada",
      "Peso neto 1kg",
      "Sabor equilibrado y aroma intenso",
      "Cebadas largas",
      "Bolsa resellable",
    ],
  },
  {
    id: 32,
    nombre: "Latas Baldo",
    descripcion: "Lata metálica de Yerba Baldo, edición coleccionable. Diseño clásico con ventana medidora de nivel y guía de preparación impresa. Ideal para tener en la mesada o para regalar.",
    precio: 23000,
    stock: 0,
    imagen: "img/latas_baldo.jpg",
    categoria: "Yerbas",
    features: [
      "Lata metálica coleccionable",
      "Ventana medidora de nivel",
      "Guía de preparación impresa",
      "Envase de lata reutilizable, mantiene la yerba fresca por más tiempo",
      "Ideal para regalar",
    ],
  },
  {
    id: 33,
    nombre: "Yerba Esmeralda 1kg",
    descripcion: "Yerba Esmeralda Super Extra tipo P.U.1, sin adición de azúcar. Producida y cosechada de forma sustentable. Cebadas parejas y sabor limpio.",
    precio: 14500,
    stock: 0,
    imagen: "img/yerba_esmeralda.jpg",
    categoria: "Yerbas",
    features: [
      "Super Extra tipo P.U.1",
      "Sin adición de azúcar",
      "Producida y cosechada de forma sustentable",
      "Cebadas parejas, sabor limpio",
      "Peso neto 1kg",
    ],
  },
  {
    id: 34,
    nombre: "Yerba Sara Coco 500g — Edición Limitada",
    descripcion: "Yerba Sara saborizada a coco, edición limitada. Libre de gluten, envase biopack sustentable. Ideal para quienes buscan un mate distinto y dulce.",
    precio: 9500,
    stock: 0,
    imagen: "img/yerba_sara_coco.jpg",
    categoria: "Yerbas",
    features: [
      "Sabor coco, edición limitada",
      "Libre de gluten",
      "Envase biopack sustentable",
      "Yerba mate saborizada",
      "Peso neto 500g",
    ],
  },
  {
    id: 24,
    nombre: "Yerba Baldo 5kg",
    descripcion: "Yerba Baldo en formato familiar de 5kg. Procedente de reservas naturales del Brasil. El mismo sabor equilibrado de siempre, en el tamaño que dura.",
    precio: 57500,
    stock: 0,
    encargo: true,   // ← "Por encargo": no hay stock, se pide especialmente al cliente
    imagen: "img/baldo_5kg.jpg",
    categoria: "Yerbas",
    features: [
      "Yerba Baldo seleccionada",
      "Formato familiar 5kg",
      "Reservas naturales del Brasil",
      "Sabor equilibrado y aroma intenso",
      "Bolsa resellable",
    ],
  },
  {
    id: 52,
    nombre: "Yerbera de Gamuza — Sol de Mayo",
    descripcion: "Yerbera de gamuza con el Sol de Mayo grabado y cierre. Entran 250g de yerba: ideal para llevar en la matera, el auto o la mochila sin que se te desparrame nada.",
    precio: 14000,
    stock: 5,
    imagen: "img/yerbera_gamuza_sol_de_mayo.jpg",
    categoria: "Materas",
    features: [
      "Capacidad: 250g de yerba",
      "Gamuza con Sol de Mayo grabado",
      "Cierre para que no se vuelque",
      "Liviana, ideal para llevar",
    ],
  },

  // ─── BOMBILLAS ───────────────────────────────────────
  {
    id: 26,
    nombre: "Bombilla Pico de Loro — Acero Inoxidable",
    descripcion: "Bombilla pico de loro de 16cm en acero inoxidable. El filtro que usan los materos de verdad — no tapa, no se dobla, dura años. Compatible con cualquier mate.",
    precio: 5000,
    stock: 0,
    imagen: "img/bombilla_acero.jpg",
    categoria: "Bombillas",
    features: [
      "Pico de loro 16cm",
      "Acero inoxidable",
      "Filtro resistente y duradero",
      "Fácil de limpiar",
      "Compatible con cualquier mate",
    ],
  },
  {
    id: 35,
    nombre: "Bombillón Obrero — 100% Alpaca",
    descripcion: "Bombillón de 16cm, 100% alpaca, con cuerpo trenzado y filtro cuchara. Un clásico robusto para el mate de todos los días.",
    precio: 32000,
    descuento: 2000,               // ← Navidad: 30000
    stock: 0,
    llega: "2026-11-14",
    imagen: "img/bombillon_obrero.jpg",
    categoria: "Bombillas",
    features: [
      "16cm de largo",
      "100% alpaca",
      "Cuerpo trenzado",
      "Filtro tipo cuchara",
      "Compatible con cualquier mate",
    ],
  },
  {
    id: 36,
    nombre: "Bombillón Oro — Alpaca y Bronce",
    descripcion: "Bombillón de 16cm, combinación de alpaca y bronce, con cuerpo trenzado y filtro cuchara. Un brillo distinto para destacar en la ronda de mate.",
    precio: 32000,
    descuento: 2000,               // ← Navidad: 30000
    stock: 0,
    imagen: "img/bombillon_oro.jpg",
    categoria: "Bombillas",
    features: [
      "16cm de largo",
      "Alpaca y bronce",
      "Cuerpo trenzado",
      "Filtro tipo cuchara",
      "Compatible con cualquier mate",
    ],
  },
  {
    id: 53,
    nombre: "Bombillón Trenzado — 100% Alpaca",
    descripcion: "Bombillón de alpaca 100% con cuerpo trenzado, virolas labradas y filtro cuchara. Pico ancho y cómodo, no se tapa. Un clásico que dura toda la vida.",
    precio: 31000,
    descuento: 1000,               // ← Navidad: 30000
    stock: 0,
    imagen: "img/bombillon_trenzado_alpaca.jpg",
    categoria: "Bombillas",
    features: [
      "100% alpaca",
      "Cuerpo trenzado",
      "Virolas labradas",
      "Filtro tipo cuchara",
      "Compatible con cualquier mate",
    ],
  },

  {
    id: 56,
    nombre: "Bombillón Purinox — Pico de Loro",
    descripcion: "Bombillón Purinox de acero inoxidable con pico de loro curvo y filtro tipo cuchara grande, que no se tapa. Cómodo para tomar, fácil de limpiar y viene en su funda. Calidad que dura años.",
    precio: 36000,
    stock: 2,
    imagen: "img/bombillon_purinox_pico_de_loro.jpg",
    categoria: "Bombillas",
    features: [
      "Marca Purinox",
      "Acero inoxidable",
      "Pico de loro curvo",
      "Filtro tipo cuchara",
      "Viene con funda",
    ],
  },

  {
    id: 42,
    nombre: "Bombillón Pampa — Alpaca y Bronce",
    descripcion: "Bombillón de alpaca y bronce, con cuerpo trenzado y filtro cuchara. Terminación combinada que le da un brillo distinto a la ronda de mate.",
    precio: 32000,
    descuento: 2000,               // ← Navidad: 30000
    stock: 0,
    imagen: "img/bombillon_pampa.jpg",
    categoria: "Bombillas",
    features: [
      "Alpaca y bronce",
      "Cuerpo trenzado",
      "Filtro tipo cuchara",
      "Terminación combinada",
      "Compatible con cualquier mate",
    ],
  },

  {
    id: 48,
    nombre: "Bombillón Pico de Loro — Alpaca y Bronce",
    descripcion: "Bombillón pico de loro en alpaca y bronce, con cuerpo trenzado y filtro cuchara. Terminación combinada que le suma un brillo distinto a cada cebada.",
    precio: 32000,
    descuento: 2000,               // ← Navidad: 30000
    stock: 0,
    imagen: "img/bombillon_pico_de_loro.jpg",
    categoria: "Bombillas",
    features: [
      "Pico de loro",
      "Alpaca y bronce",
      "Cuerpo trenzado",
      "Filtro tipo cuchara",
      "Compatible con cualquier mate",
    ],
  },

  // ─── ACCESORIOS ──────────────────────────────────────
  {
    id: 47,
    nombre: "Canasta Cuero Crudo",
    descripcion: "Canasta de mano en cuero ancho de Laguna, forrada en gamuza por dentro. Asas trenzadas a mano, resistentes y con mucho estilo. Ideal para llevar todo el set de mate junto — yerba, bombilla y termo — con onda y prolijidad.",
    precio: 70000,
    descuento: 2100,               // ← Navidad: 67900
    stock: 1,
    imagen: "img/canasta_cuero_crudo.jpg",
    categoria: "Materas",
    features: [
      "Cuero ancho de Laguna",
      "Forrada en gamuza por dentro",
      "Asas trenzadas a mano",
      "Ideal para llevar el set de mate completo",
      "Pieza única, hecha a mano",
    ],
  },
  {
    id: 21,
    nombre: "Matera Color Negro",
    descripcion: "Matera de color negro. Costuras a mano, broches metálicos. Todo lo que necesitás para llevar tu ritual a cualquier lugar con estilo.",
    precio: 25000,
    stock: 2,
    imagen: "img/kit_matera_negra.jpg",
    categoria: "Materas",
    features: [
      "Porta mate de cuero negro",
      "Premium",
      "Costuras a mano",
      "Broches metálicos",
      "Ideal para llevar a todos lados",
    ],
  },
  {
    id: 50,
    nombre: "Termo 1L Acero Inoxidable — Full Negro",
    descripcion: "Termo de 1 litro en acero inoxidable, todo negro. Mantiene el agua caliente por horas. El compañero ideal para matear donde vayas.",
    precio: 28000,
    stock: 5,
    imagen: "img/termo_1l_negro_v2.jpg",
    categoria: "Materas",
    features: [
      "Capacidad 1 litro",
      "Acero inoxidable doble pared",
      "Mantiene temperatura por horas",
      "Pico cebador y tapa rosca",
      "Color full negro",
    ],
  },
  {
    id: 20,
    nombre: "Termo 1L Acero Inoxidable",
    descripcion: "Termo Marwal de 1 litro en acero inoxidable. Mantiene el agua caliente por horas. El compañero ideal para matear donde vayas.",
    precio: 25000,
    stock: 0,
    imagen: "img/termo_1l.jpg",
    categoria: "Materas",
    features: [
      "Capacidad 1 litro",
      "Acero inoxidable doble pared",
      "Mantiene temperatura por horas",
      "Tapa rosca segura",
      "Liviano y resistente",
    ],
  },
  {
    id: 28,
    nombre: "Termo Stanley System Azul | 1.2 lts",
    descripcion: "Termo Stanley System 1.2L color azul marino. BPA Free, acero inoxidable, mantiene temperatura 24hs. Bombilla de regalo incluida. El clásico de Stanley en su versión más reconocida.",
    precio: 49000,
    stock: 0,
    imagen: "img/stanley_system_azul.jpg",
    categoria: "Materas",
    features: [
      "Stanley Classic Vacuum Bottle",
      "Capacidad 1.2L",
      "Color azul marino",
      "Pico System",
      "Bombilla de regalo",
    ],
  },
  {
    id: 29,
    nombre: "Termo Stanley System Negro | 1.2 lts",
    descripcion: "Termo Stanley System 1.2L color negro mate. BPA Free, acero inoxidable, mantiene temperatura 24hs. Bombilla de regalo incluida. El más elegante de la línea Classic.",
    precio: 49000,
    stock: 0,
    imagen: "img/stanley_system_negro.jpg",
    categoria: "Materas",
    features: [
      "Stanley Classic Vacuum Bottle",
      "Capacidad 1.2L",
      "Color negro mate",
      "Pico System",
      "Bombilla de regalo",
    ],
  },
];
  

// ═══════════════════════════════════════════════════════
// 💐 DÍA DE LA MADRE — producto destacado
//    Se muestra arriba de todo y primero en el catálogo.
//    "visibleHasta": desde ese día se oculta solo.
// ═══════════════════════════════════════════════════════
const destacado = {
  id: 100,
  nombre: "Box Día de la Madre",
  bajada: "Un regalo con todo el amor, listo para dar.",
  descripcion: "Una caja pensada para mamá: mate de algarrobo con su bombilla, una canastita tejida, vela, bombones y una tarjeta escrita. Llega armada, lista para regalar.",
  precio: 50000,
  stock: 20,                                   // ← cuántas cajas quedan
  imagen: "img/box_dia_de_la_madre.jpg",
  categoria: "Día de la Madre",
  features: [
    "Mate de algarrobo con bombilla",
    "Canastita tejida con flores",
    "Vela",
    "Bombones Bon o Bon",
    "Tarjeta con dedicatoria",
    "Caja de regalo mates.rico",
  ],
  fechaLimite: "En la zona lo entregamos hasta el mismo domingo 18",
  visibleHasta: "2026-10-19",
};

// ═══════════════════════════════════════════════════════
// 🏷️ PROMO DE LANZAMIENTO
//    Los productos con "descuento" bajan ese monto hasta esta fecha.
//    Después vuelven solos al precio normal.
// ═══════════════════════════════════════════════════════
// Nieve de Navidad en la pantalla de carga y en la portada (poquita y lenta). Poner en false para sacarla.
const NIEVE = true;
function nevar(cont, cuantos) {
  if (!NIEVE || !cont || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const capa = document.createElement("div");
  capa.className = "nieve"; capa.setAttribute("aria-hidden", "true");
  for (let i = 0; i < cuantos; i++) {
    const c = document.createElement("i");
    const t = 2 + Math.random() * 4;
    c.style.cssText = `left:${Math.random() * 100}%;width:${t}px;height:${t}px;opacity:${(0.35 + Math.random() * 0.5).toFixed(2)};` +
      `animation-duration:${(9 + Math.random() * 10).toFixed(1)}s,${(3 + Math.random() * 3).toFixed(1)}s;animation-delay:-${(Math.random() * 18).toFixed(1)}s,-${(Math.random() * 3).toFixed(1)}s`;
    capa.appendChild(c);
  }
  cont.prepend(capa);
}
document.addEventListener("DOMContentLoaded", () => {
  nevar(document.getElementById("splash"), 22);
  nevar(document.getElementById("inicio"), window.innerWidth < 640 ? 26 : 45);
});

const PROMO = {
  titulo: "Navidad",
  vitrina: "Ofertas de Navidad",
  barra: "🎁 Si tu compra supera los $110.000, te llevás 1 kg de Yerba Baldo de regalo",
  hasta: "2026-12-24T23:59:00-03:00",
};

// 🎁 Regalos según la compra (precios por transferencia, sin envío). Se muestran en el pedido y en el mensaje.
const REGALOS = [
  { id: "baldo", desde: 110000, texto: "1 kg de Yerba Baldo de regalo", corto: "Yerba Baldo 1kg" },
];
const REGALO_DESDE = 110000;
function regalosGanados() {
  if (!promoActiva()) return [];
  const sub = calcularTotal();
  return REGALOS.filter(r => r.si ? r.si(carrito) : sub >= r.desde);
}
function proximoRegalo() {
  if (!promoActiva()) return null;
  const sub = calcularTotal();
  const r = REGALOS.filter(r => r.desde && sub < r.desde).sort((a, b) => a.desde - b.desde)[0];
  return r ? { ...r, falta: r.desde - sub } : null;
}
const promoActiva = () => Date.now() < new Date(PROMO.hasta).getTime();
const tieneDescuento = (p) => !!(p && p.descuento && promoActiva() && p.stock > 0);
const precioDe = (p) => tieneDescuento(p) ? p.precio - p.descuento : p.precio;
const porcentajeDe = (p) => Math.round((p.descuento / p.precio) * 100);
// ═══════════════════════════════════════════════════════
// 💳 TARJETA EN CUOTAS (Mercado Pago)
// ═══════════════════════════════════════════════════════
// TARJETA_ACTIVA = false → nadie lo ve, salvo entrando con ?tarjeta al final del link (para probar).
// TARJETA_ACTIVA = true  → todos ven el precio con tarjeta, las cuotas y el botón de Mercado Pago.
const TARJETA_ACTIVA = true;
const PAGOS_API = "https://mates-rico-pagos.mateoricci05.workers.dev";
const FACTOR_TARJETA = 0.78;   // precio con tarjeta = precio real / 0,78 (tiene que coincidir con pagos/src/index.js)
const CUOTAS = 3;
const OFF_TRANSFERENCIA = 22;  // % que se muestra como descuento por transferencia
const modoTarjeta = (() => {
  try {
    if (new URLSearchParams(location.search).has("tarjeta")) sessionStorage.setItem("mrTarjeta", "1");
    return TARJETA_ACTIVA || sessionStorage.getItem("mrTarjeta") === "1";
  } catch { return TARJETA_ACTIVA; }
})();
// Precio con tarjeta redondeado hacia arriba a un múltiplo de $300 → cada cuota queda en un número redondo (múltiplo de $100)
const precioLista = (n) => Math.ceil(n / FACTOR_TARJETA / (CUOTAS * 100)) * CUOTAS * 100;

const precioHtml = (p) => {
  if (!modoTarjeta) return tieneDescuento(p)
    ? `<s class="precio-antes">${fmt(p.precio)}</s>${fmt(precioDe(p))}`
    : fmt(p.precio);
  const real = precioDe(p), lista = precioLista(real);
  const promo = tieneDescuento(p);
  return (promo ? `<s class="pl-tachado">Antes ${fmt(p.precio)}</s>` : `<s class="pl-tachado">${fmt(lista)}</s>`)
    + `<span class="pl-transfer"><span class="pl-t-row"><b>${fmt(real)}</b><i${promo ? ' class="pl-promo"' : ""}>${promo ? PROMO.titulo : `${OFF_TRANSFERENCIA}% OFF`}</i></span><span class="pl-t-txt">por transferencia</span></span>`
    + `<span class="pl-cuotas">${CUOTAS} cuotas de ${fmt(Math.round(lista / CUOTAS))}</span>`;
};

// ═══════════════════════════════════════════════════════
// ⚙️ CONFIG
// ═══════════════════════════════════════════════════════
const WHATSAPP_NUMBER = "5493543650854";

// Datos para transferir (se muestran con botón "Copiar")
const PAGO = {
  alias: "mates.rico",
  titular: "Mateo Ricci Vázquez",
};

// Costo de envío fijo por zona. 0 = gratis.
const ZONAS_ENVIO = {
  "Río Ceballos": 0,
  "Salsipuedes": 3000,
  "Unquillo": 3000,
  "Villa Allende": 5000,
};
// Resto del país (Correo Argentino): gratis desde este monto, si no se cotiza aparte.
const ENVIO_GRATIS_MINIMO = 150000;

// ═══════════════════════════════════════════════════════
// 🗃️ ESTADO
// ═══════════════════════════════════════════════════════
const IMG_FALLBACK = "data:image/svg+xml," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='#eaf3e8'/>" +
  "<text x='200' y='210' text-anchor='middle' font-family='Georgia,serif' font-style='italic' font-size='34' fill='#3a6b35'>mates.rico</text></svg>");

let carrito = [];
let categoriaActual = "Todos";
let zonaElegida = "";              // una de ZONAS_ENVIO, "otra" o ""
let pagoElegido = "Transferencia"; // "Transferencia" | "Efectivo" (efectivo solo en la zona)
let tipoEntregaElegido = "domicilio";

// ═══════════════════════════════════════════════════════
// ✨ SPLASH SCREEN
// ═══════════════════════════════════════════════════════
function initSplash() {
  const splash = document.getElementById("splash");
  if (!splash) return;
  const cerrar = () => { splash.classList.add("oculto"); setTimeout(() => splash.remove(), 700); };
  let visto = false;
  try { visto = sessionStorage.getItem("splashVisto") === "1"; sessionStorage.setItem("splashVisto", "1"); } catch {}
  if (visto) { splash.remove(); return; }
  const timer = setTimeout(cerrar, 900);
  splash.addEventListener("click", () => { clearTimeout(timer); cerrar(); });
}

document.addEventListener("DOMContentLoaded", () => {
  initSplash();
  prepararDestacado();
  recuperarPedido();
  renderizarDestacado();
  renderizarProductos();
  initPromo();
  initNavbar();
  initFiltros();
  initModalProducto();
  initCarrito();
  initTarjeta();
  initCopiar();
  actualizarBadge();
  document.getElementById("barra-pedido")?.addEventListener("click", abrirCarritoLateral);
  initReveal();
  feather.replace();
  procesarVueltaMP();
});

// ═══════════════════════════════════════════════════════
// 💐 DESTACADO
// ═══════════════════════════════════════════════════════
function prepararDestacado() {
  const hoy = new Date().toLocaleDateString("sv-SE"); // AAAA-MM-DD en hora local
  const activo = !destacado.visibleHasta || hoy < destacado.visibleHasta;
  if (activo) productos.unshift({ ...destacado, esDestacado: true });
  // Todo lo marcado con data-solo-madre se oculta cuando termina la fecha
  document.querySelectorAll("[data-solo-madre]").forEach(el => el.style.display = activo ? "" : "none");
}

function renderizarDestacado() {
  const sec = document.getElementById("dia-de-la-madre");
  const d = productos.find(p => p.esDestacado);
  if (!sec || !d) return;
  const agotado = d.stock === 0;
  sec.innerHTML = `
    <div class="container">
      <div class="madre-card">
        <div class="madre-foto">
          <img src="${d.imagen}" alt="${d.nombre}" onerror="this.onerror=null;this.src=IMG_FALLBACK"/>
        </div>
        <div class="madre-info">
          <p class="section-tag">Domingo 18 de octubre</p>
          <h2 class="madre-titulo">Box Día de la <em>Madre</em></h2>
          <p class="madre-bajada">${d.bajada}</p>
          <ul class="madre-incluye">
            ${d.features.map(f => `<li><span class="mp-feature-dot"></span>${f}</li>`).join("")}
          </ul>
          <div class="madre-compra">
            <span class="madre-precio">${fmt(d.precio)}</span>
            <button class="btn btn-primary" id="btn-madre" ${agotado ? "disabled" : ""}>
              ${agotado ? "Agotado" : "Lo quiero"}
            </button>
          </div>
          ${d.fechaLimite && !agotado ? `<p class="madre-fecha">${d.fechaLimite}</p>` : ""}
        </div>
      </div>
    </div>`;
  document.getElementById("btn-madre")?.addEventListener("click", () => agregarAlCarrito(d.id, { abrirCarrito: true }));
}

// Cartel de arriba y cuenta regresiva de la promo
function initPromo() {
  const banner = document.getElementById("promo-banner");
  const hayPromo = promoActiva() && productos.some(tieneDescuento);
  if (banner) banner.hidden = !hayPromo;
  if (!hayPromo) return;
  const maxAhorro = Math.max(...productos.filter(tieneDescuento).map(p => p.descuento));
  const bar = document.createElement("a");
  bar.href = "#productos"; bar.className = "anuncio-bar"; bar.id = "anuncio-bar";
  bar.innerHTML = `<span>${PROMO.barra ? `<b>${PROMO.barra}</b>` : `<b>${PROMO.titulo}</b> · ahorrá hasta ${fmt(maxAhorro)}`}</span><span class="anuncio-cuenta">Termina en <b data-cuenta-corta></b></span>`;
  document.body.prepend(bar); document.body.classList.add("con-anuncio");
  const tick = () => {
    const falta = new Date(PROMO.hasta).getTime() - Date.now();
    if (falta <= 0) { location.reload(); return; }
    const h = Math.floor(falta / 3600000), m = Math.floor(falta / 60000) % 60, s = Math.floor(falta / 1000) % 60;
    const txt = h >= 48 ? `quedan ${Math.floor(h / 24)} días` : `quedan ${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
    document.querySelectorAll("[data-cuenta-promo]").forEach(el => el.textContent = txt);
    const dias = Math.floor(h / 24);
    const corta = dias >= 2 ? `${dias} días` : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    document.querySelectorAll("[data-cuenta-corta]").forEach(el => el.textContent = corta);
  };
  tick(); setInterval(tick, 1000);
  document.getElementById("promo-ver")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
  });
}

// ═══════════════════════════════════════════════════════
// 🧱 RENDER PRODUCTOS
// ═══════════════════════════════════════════════════════
function grupoDe(p) {
  if (p.categoria === "Mates") {
    if (p.etiqueta === "Combo") return "Combos";
    if (/^torpedo/i.test(p.nombre)) return "Torpedos";
    if (/^camionero/i.test(p.nombre)) return "Camioneros";
    if (/^imperial/i.test(p.nombre)) return "Imperiales";
    return "Más mates";
  }
  if (/yerbera/i.test(p.nombre)) return "Yerbas";
  return p.categoria;
}
function renderizarProductos(categoria = "Todos") {
  const grid = document.getElementById("productos-grid");
  if (!grid) return;
  grid.innerHTML = "";

  // Primero lo que hay. Lo que no tiene stock aparece al final como "Próximamente".
  const visibles = productos.filter(p => !p.oculto && (!p.soloPrueba || modoTarjeta));
  const deCategoria = categoria === "Todos" ? visibles : visibles.filter(p => p.categoria === categoria);
  const disponibles = deCategoria.filter(p => p.stock > 0 || p.encargo)
    .sort((a, b) => (!!b.soloPrueba - !!a.soloPrueba));
  const proximamente = deCategoria.filter(p => p.stock === 0 && !p.encargo && !p.esDestacado)
    .sort((a, b) => !!llegaTexto(b) - !!llegaTexto(a));

  if (disponibles.length === 0 && proximamente.length === 0) {
    grid.innerHTML = `<div class="grid-vacio">Por ahora no hay productos en esta categoría.</div>`;
    return;
  }

  // Vitrina de ofertas arriba (solo en "Todos"); después cada producto en su lugar de siempre
  const enOferta = categoria === "Todos" ? disponibles.filter(tieneDescuento) : [];
  if (enOferta.length) {
    const h = document.createElement("div");
    h.className = "grid-grupo grid-grupo--promo";
    h.innerHTML = `<h3>${PROMO.vitrina || `Promo ${PROMO.titulo}`}</h3><span class="grupo-cuenta">Termina en <b data-cuenta-corta></b></span>`;
    grid.appendChild(h);
    const rg = document.createElement("a");
    rg.className = "regalo-promo"; rg.href = "#"; rg.setAttribute("aria-label", "Ver Yerba Baldo 1kg");
    rg.innerHTML = `<img src="img/mini/yerba_baldo.jpg" alt="Yerba Baldo 1kg" loading="lazy">
      <div class="regalo-promo-txt"><span class="regalo-promo-tag"><i data-feather="gift"></i> Regalo de Navidad</span>
      <strong>Si tu compra supera los ${fmt(REGALO_DESDE)}, te llevás <em>1 kg de Yerba Baldo</em> de regalo</strong>
      <span class="regalo-promo-sub">Se suma solo a tu pedido · válido hasta el ${new Date(PROMO.hasta).getDate()}/12</span></div>`;
    rg.addEventListener("click", (e) => { e.preventDefault(); const b = productos.find(x => x.id === 5); if (b && typeof abrirModalProducto === "function") abrirModalProducto(b.id); });
    grid.appendChild(rg);
    enOferta.forEach((p, i) => grid.appendChild(crearCard(p, i, true)));
  }
  let grupoAnt = null;
  disponibles.forEach((p, i) => {
    const g = grupoDe(p);
    if (g !== grupoAnt) {
      const h = document.createElement("div");
      h.className = "grid-grupo";
      h.innerHTML = `<h3>${g}</h3><span>${disponibles.filter(x => grupoDe(x) === g).length}</span>`;
      grid.appendChild(h); grupoAnt = g;
    }
    grid.appendChild(crearCard(p, i));
  });

  if (proximamente.length) {
    const sep = document.createElement("div");
    sep.className = "grid-proximamente";
    sep.innerHTML = `
      <p class="section-tag">Próximamente</p>
      <h3>Vuelven pronto</h3>
      <p>Tocá <strong>Avisame</strong> y te escribimos apenas los tengamos.</p>`;
    grid.appendChild(sep);
    proximamente.forEach((p, i) => grid.appendChild(crearCard(p, i)));
  }

  initReveal();
  feather.replace();
}

function crearCard(p, i, enVitrina = false) {
  const pronto = p.stock === 0 && !p.encargo;
  const card = document.createElement("div");
  card.className = `producto-card reveal${pronto ? " pronto" : ""}`;
  card.style.transitionDelay = `${Math.min(i, 6) * 50}ms`;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Ver ${p.nombre}`);
  card.tabIndex = 0;

  let badgeStock = "";
  if (p.encargo && p.stock === 0) badgeStock = `<span class="badge-stock badge-encargo">Por encargo</span>`;
  else if (pronto) badgeStock = llegaTexto(p)
    ? `<span class="badge-stock badge-llega">Llega el ${llegaTexto(p)}</span>`
    : `<span class="badge-stock badge-pronto">Próximamente</span>`;
  else if (tieneDescuento(p)) badgeStock = `<span class="badge-stock badge-promo">${enVitrina ? "Oferta imperdible" : "Oferta navideña"}</span>`;
  else if (p.mostrarStock) badgeStock = `<span class="badge-stock">${p.stock === 1 ? "Última unidad" : `Quedan ${p.stock}`}</span>`;

  const enPedido = carrito.find(x => x.id === p.id);
  card.innerHTML = `
    <div class="producto-img-wrap">
      <img src="${miniatura(p.imagen)}" alt="${p.nombre}" ${i < 4 && !pronto ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-grande="${p.imagen}" onload="this.classList.add('cargada')" onerror="if(this.dataset.grande&&this.src.indexOf('/mini/')>-1){this.src=this.dataset.grande}else{this.onerror=null;this.src=IMG_FALLBACK}"/>
      ${p.etiqueta ? `<span class="producto-badge producto-badge--madre">${p.etiqueta}</span>` : ""}
      ${badgeStock}
    </div>
    <div class="producto-info">
      <h3 class="producto-nombre">${p.nombre}</h3>
      <p class="producto-desc">${recortar(p.descripcion, 85)}</p>
      <div class="producto-footer">
        <span class="producto-precio">${precioHtml(p)}</span>
        ${p.encargo && p.stock === 0
          ? `<a class="btn-comprar btn-encargar" href="${linkEncargo(p)}" target="_blank" rel="noopener">Encargar</a>`
          : pronto
          ? `<a class="btn-comprar btn-avisame" href="${linkAvisame(p)}" target="_blank" rel="noopener">Avisame</a>`
          : p.opciones
            ? `<button class="btn-comprar btn-elegir">${p.opciones.titulo.includes("grabado") ? "Elegir grabado" : "Elegir"}</button>`
            : `<button class="btn-comprar${enPedido ? " en-pedido" : ""}" data-id="${p.id}">${enPedido ? "✓ Agregado" : "Agregar"}</button>`}
      </div>
    </div>`;

  const pre = () => precargarFoto(p.imagen);
  card.addEventListener("pointerdown", pre, { passive: true });
  card.addEventListener("mouseenter", pre, { passive: true });
  card.addEventListener("click", (e) => {
    if (!e.target.closest(".btn-comprar")) abrirModalProducto(p.id);
  });
  card.addEventListener("keydown", (e) => { if (e.key === "Enter") abrirModalProducto(p.id); });
  card.querySelector("button.btn-comprar")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (p.opciones) { abrirModalProducto(p.id); return; }
    const antes = cantidadDe(p.id);
    agregarAlCarrito(p.id);
    if (cantidadDe(p.id) > antes) animarAgregado(card.querySelector(".producto-img-wrap img"), e.currentTarget);
  });
  return card;
}

// img/x.jpg → img/mini/x.jpg (versión liviana para el catálogo)
function miniatura(src) {
  return src.startsWith("img/") ? "img/mini/" + src.slice(4) : src;
}

// ✨ Animación al agregar: la foto vuela hasta la barra "Tu pedido"
function animarAgregado(img, boton) {
  boton?.classList.remove("pop"); void boton?.offsetWidth; boton?.classList.add("pop");
  const barra = document.getElementById("barra-pedido");
  const cant = document.getElementById("barra-cant");
  cant?.classList.remove("flash"); void cant?.offsetWidth; cant?.classList.add("flash");
  if (!img || !barra || barra.hidden) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const desde = img.getBoundingClientRect();
  // posición final de la barra (sin la animación de entrada)
  const r = barra.getBoundingClientRect();
  const hasta = { left: barra.offsetLeft || r.left, top: barra.offsetTop || r.top, height: r.height };
  const lado = Math.min(desde.width, desde.height, 120);
  const vuela = document.createElement("img");
  vuela.src = img.currentSrc || img.src;
  vuela.className = "vuela-al-pedido";
  Object.assign(vuela.style, {
    left: `${desde.left + desde.width / 2 - lado / 2}px`,
    top: `${desde.top + desde.height / 2 - lado / 2}px`,
    width: `${lado}px`, height: `${lado}px`,
  });
  document.body.appendChild(vuela);
  const dx = hasta.left + 34 - (desde.left + desde.width / 2);
  const dy = hasta.top + hasta.height / 2 - (desde.top + desde.height / 2);
  const anim = vuela.animate([
    { transform: "translate(0,0) scale(1)", opacity: 1 },
    { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 60}px) scale(0.55)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.18)`, opacity: 0.2 },
  ], { duration: 650, easing: "cubic-bezier(.5,0,.3,1)" });
  anim.onfinish = () => {
    vuela.remove();
    barra.classList.remove("bump"); void barra.offsetWidth; barra.classList.add("bump");
  };
}

// "Llega el 26/10" mientras la fecha no pasó
function llegaTexto(p) {
  if (!p.llega || p.stock > 0) return "";
  const f = new Date(p.llega + "T23:59:59-03:00");
  if (Date.now() > f.getTime()) return "";
  const [a, m, d] = p.llega.split("-");
  return `${+d}/${+m}`;
}

function linkEncargo(p) {
  const txt = `¡Hola! Quiero encargar ${p.nombre} (${fmt(precioDe(p))} por transferencia). ¿Para cuándo la podrías tener?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`;
}

function linkAvisame(p) {
  const txt = llegaTexto(p)
    ? `¡Hola! Vi en la web que el ${p.nombre} llega el ${llegaTexto(p)}. ¿Me avisás apenas lo tengas? ¡Gracias!`
    : `¡Hola! Vi en la web el ${p.nombre} y figura como "Próximamente". ¿Me avisás cuando vuelva? ¡Gracias!`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`;
}

// Actualiza los botones "Agregar" / "✓ Agregado" sin redibujar el catálogo
function marcarBotonesEnPedido() {
  document.querySelectorAll("button.btn-comprar[data-id]").forEach(btn => {
    const en = cantidadDe(+btn.dataset.id) > 0;
    btn.classList.toggle("en-pedido", en);
    btn.textContent = en ? "✓ Agregado" : "Agregar";
  });
}

function recortar(txt, n) {
  return txt.length > n ? txt.substring(0, n).replace(/\s+\S*$/, "") + "…" : txt;
}

// ═══════════════════════════════════════════════════════
// 🖼️ MODAL DETALLE PRODUCTO
// ═══════════════════════════════════════════════════════
function abrirModalProducto(id) {
  const p = productos.find(x => x.id === id);
  if (!p) return;
  const overlay = document.getElementById("modal-producto-overlay");
  const inner = document.getElementById("modal-producto-inner");
  if (!overlay || !inner) return;

  const encargo = p.encargo && p.stock === 0;
  const agotado = p.stock === 0 && !encargo;
  const stockBajo = p.mostrarStock && p.stock > 0;
  const stockLabel = agotado
    ? "Próximamente"
    : stockBajo
      ? `<strong class="bajo">${p.stock === 1 ? "¡Última unidad!" : `Quedan ${p.stock}`}</strong>`
      : `<strong>Disponible</strong>`;

  inner.innerHTML = `
    <div class="pp-top">
      <button type="button" class="pp-volver" aria-label="Volver al catálogo">← Volver</button>
      <span class="pp-logo">mates<em>.rico</em></span>
      <span class="pp-cat">${p.categoria}</span>
    </div>
    <div class="mp-img mp-galeria">
      <div class="mp-foto-box" style="aspect-ratio:${proporcionFoto(p)}"><img src="${miniatura(p.imagen)}" alt="${p.nombre}" id="mp-foto" decoding="async" onerror="if(this.src.indexOf('/mini/')>-1){this.src='${p.imagen}'}else{this.onerror=null;this.src=IMG_FALLBACK}"/></div>
      <div class="mp-thumbs">${thumbsHtml(p)}</div>
    </div>
    <div class="mp-info">
      <p class="mp-cat">${p.etiqueta || p.categoria}</p>
      <h2 class="mp-nombre">${p.nombre}</h2>
      <p class="mp-precio">${precioHtml(p)}</p>
      ${promoActiva() && p.stock > 0 ? `<p class="mp-regalo"><i data-feather="gift"></i> Si tu compra supera los <b>${fmt(REGALO_DESDE)}</b>, te llevás <b>1 kg de Yerba Baldo de regalo</b></p>` : ""}
      ${tieneDescuento(p) ? `<p class="mp-promo">Oferta imperdible de ${PROMO.titulo} · termina en <span data-cuenta-corta></span></p>` : ""}
      ${encargo ? `<p class="mp-encargo"><strong>Por encargo</strong> · La pedimos especialmente para vos y te la tenemos en pocos días. Escribinos y coordinamos.</p>` : ""}
      ${agotado ? `<p class="mp-pronto">${llegaTexto(p) ? `Llega el ${llegaTexto(p)} · avisame y te escribimos` : "Próximamente · vuelve pronto"}</p>` : ""}
      <p class="mp-desc">${p.descripcion}</p>
      ${p.opciones && !agotado ? `
        <div class="mp-opciones" id="mp-opciones">
          <p class="mp-opciones-tit">${p.opciones.titulo}</p>
          <div class="mp-opciones-lista">
            ${p.opciones.lista.map((o, i) => `
              <button type="button" class="mp-opcion" data-i="${i}" aria-pressed="false">
                <img src="${o.imagen}" alt="${o.nombre}" loading="lazy" onerror="this.onerror=null;this.src=IMG_FALLBACK"/>
                <span>${o.nombre}</span>
                ${o.detalle ? `<small>${o.detalle}</small>` : ""}
              </button>`).join("")}
          </div>
        </div>` : ""}
      <div class="mp-features">
        ${p.features.map(f => `
          <div class="mp-feature"><div class="mp-feature-dot"></div><span>${f}</span></div>`).join("")}
      </div>
      ${agotado || encargo ? "" : `
      <ul class="mp-datos">
        <li><i data-feather="truck"></i><span><b>Envío gratis en Río Ceballos.</b> Al resto del país por Correo, gratis desde ${fmt(ENVIO_GRATIS_MINIMO)}.</span></li>
        <li><i data-feather="credit-card"></i><span>Transferencia, efectivo o <b>${CUOTAS} cuotas sin interés</b> con Mercado Pago.</span></li>
        <li><i data-feather="message-circle"></i><span>¿Dudas? <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`¡Hola! Estoy mirando el ${p.nombre} en la web. ¿Me pasás más fotos?`)}" target="_blank" rel="noopener">Pedinos más fotos o un video</a> por WhatsApp.</span></li>
      </ul>`}
      ${p.categoria === "Mates" && !agotado && !encargo ? combinaHtml() : ""}
      <div class="mp-cta mp-cta2">
        <span class="mp-cta-precio">${fmt(precioDe(p))}</span>
        ${encargo
          ? `<a class="btn btn-primary" href="${linkEncargo(p)}" target="_blank" rel="noopener"><i data-feather="message-circle"></i> Encargar por WhatsApp</a>`
          : agotado
          ? `<a class="btn btn-outline" href="${linkAvisame(p)}" target="_blank" rel="noopener"><i data-feather="bell"></i> Avisame cuando vuelva</a>`
          : `<button class="btn btn-primary" id="mp-btn-agregar">Comprar ahora</button>
             ${p.opciones ? "" : `<button class="btn btn-outline" id="mp-btn-seguir" aria-label="Agregar y seguir mirando">+ Agregar</button>`}`}
      </div>
    </div>`;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-producto").scrollTop = 0;
  if (!history.state || history.state.mate !== p.id) history.pushState({ mate: p.id }, "", "?mate=" + slugMate(p));
  document.title = p.nombre + " · mates.rico";
  inner.querySelector(".pp-volver")?.addEventListener("click", () => history.back());
  feather.replace();
  const gal = inner.querySelector(".mp-galeria"), foto = document.getElementById("mp-foto");
  fotoGrande(foto, p.imagen);
  inner.querySelectorAll(".mp-thumb").forEach(t => t.addEventListener("click", () => {
    inner.querySelectorAll(".mp-thumb").forEach(x => x.classList.toggle("activo", x === t));
    const f = document.getElementById("mp-foto"), z = +t.dataset.z;
    if (t.dataset.src) { f.src = t.dataset.src; f.style.transform = ""; return; }
    gal.classList.remove("zoom");
    f.style.transformOrigin = "50% 42%";
    f.style.transform = z === 1 ? "scale(1.6)" : "";
  }));
  document.getElementById("mp-btn-seguir")?.addEventListener("click", () => { cerrarModalProducto(); agregarAlCarrito(id); mostrarToast("Agregado a tu pedido"); });
  inner.querySelectorAll(".mp-combi-add").forEach(b => b.addEventListener("click", () => {
    agregarAlCarrito(+b.dataset.id); b.textContent = "✓"; b.classList.add("ok");
  }));
  // Elegir opción (grabado): cambia la foto grande y habilita el botón
  let opcionElegida = null;
  const btnAgregar = document.getElementById("mp-btn-agregar");
  if (p.opciones && btnAgregar) btnAgregar.textContent = "Elegí el grabado";
  inner.querySelectorAll(".mp-opcion").forEach(b => b.addEventListener("click", () => {
    const o = p.opciones.lista[+b.dataset.i];
    opcionElegida = o.nombre;
    inner.querySelectorAll(".mp-opcion").forEach(x => { x.classList.toggle("selected", x === b); x.setAttribute("aria-pressed", x === b); });
    const img = inner.querySelector(".mp-img img");
    if (img) img.src = o.imagen;
    document.getElementById("mp-opciones")?.classList.remove("falta");
    if (btnAgregar) btnAgregar.textContent = "Agregar al pedido";
  }));
  btnAgregar?.addEventListener("click", () => {
    if (p.opciones && !opcionElegida) {
      const box = document.getElementById("mp-opciones");
      box?.classList.add("falta");
      box?.scrollIntoView({ behavior: "smooth", block: "center" });
      mostrarToast("Elegí cuál grabado querés");
      return;
    }
    cerrarModalProducto();
    agregarAlCarrito(id, { abrirCarrito: true, opcion: opcionElegida });
  });
}

// Foto de la ficha: aparece al instante la versión liviana (ya bajada en el catálogo)
// y se cambia sola por la grande cuando termina de cargar, sin saltos.
// Proporción de cada foto (ancho/alto) para reservar el espacio exacto y que no salte
const PROPORCION_FOTO = {"img/baldo_5kg.jpg": "900/1125", "img/bombilla_acero.jpg": "900/1125", "img/bombillon_obrero.jpg": "1050/1400", "img/bombillon_oro.jpg": "1050/1400", "img/bombillon_pampa.jpg": "1050/1400", "img/bombillon_pico_de_loro.jpg": "900/1200", "img/bombillon_trenzado_alpaca.jpg": "900/1125", "img/box_dia_de_la_madre.jpg": "900/968", "img/camionero_cincelado_v2.jpg": "900/1125", "img/camionero_criollo_v3.jpg": "900/1125", "img/canasta_cuero_crudo.jpg": "900/1200", "img/grabado_esa_es_mi_mama.jpg": "600/600", "img/grabado_te_amo_ma.jpg": "600/600", "img/imperial_algarrobo_v2.jpg": "900/1125", "img/imperial_negro_v2.jpg": "900/1125", "img/kit_matera_negra.jpg": "900/1125", "img/latas_baldo.jpg": "900/1200", "img/mate_coquito_v2.jpg": "900/1125", "img/mate_galleta.jpg": "900/1125", "img/mate_galleta_simple.jpg": "1050/1400", "img/mate_porito.jpg": "900/1125", "img/mate_ranchero_v2.jpg": "900/1125", "img/mate_torpedo_uruguayo.jpg": "900/1125", "img/stanley_system_azul.jpg": "900/1125", "img/stanley_system_negro.jpg": "900/1125", "img/termo_1l.jpg": "900/1125", "img/termo_1l_negro.jpg": "900/1125", "img/torpedo_avejentado_sol_de_mayo.jpg": "1050/1400", "img/torpedo_avejentado_virola_ancha.jpg": "900/1125", "img/torpedo_base_canasta.jpg": "1050/1400", "img/torpedo_borravino.jpg": "1050/1400", "img/torpedo_cuero_crudo_lacre.jpg": "1050/1400", "img/torpedo_negro.jpg": "1050/1400", "img/torpedo_uruguayo_v2.jpg": "900/1125", "img/yerba_baldo.jpg": "900/1125", "img/yerba_esmeralda.jpg": "1050/1400", "img/yerba_sara_coco.jpg": "1050/1400", "img/yerba_verdecita.jpg": "900/1125", "img/yerbera_gamuza_sol_de_mayo.jpg": "900/1125", "img/imperial_rey_cuero_repujado.jpg": "900/1125", "img/imperial_animal_print.jpg": "900/1125", "img/bombillon_purinox_pico_de_loro.jpg": "900/1125", "img/termo_1l_negro_v2.jpg": "900/1125"};
const proporciones = Object.assign({}, PROPORCION_FOTO);
function proporcionFoto(p) {
  if (proporciones[p.imagen]) return proporciones[p.imagen];
  const ch = document.querySelector(`#productos-grid img[data-grande="${p.imagen}"]`);
  if (ch && ch.naturalWidth) return (proporciones[p.imagen] = `${ch.naturalWidth}/${ch.naturalHeight}`);
  return "4/5";
}
const fotosCargadas = new Set();
function precargarFoto(src) {
  if (fotosCargadas.has(src)) return;
  const im = new Image(); im.decoding = "async"; im.src = src;
  im.onload = () => { fotosCargadas.add(src); proporciones[src] = `${im.naturalWidth}/${im.naturalHeight}`; };
}
function fotoGrande(img, src) {
  if (!img) return;
  const poner = () => {
    if (!img.isConnected || img.src.indexOf("/mini/") < 0) return;
    img.src = src;
    const box = img.parentElement;
    if (box && im.naturalWidth) box.style.aspectRatio = `${im.naturalWidth}/${im.naturalHeight}`;
  };
  let im = { naturalWidth: 0 };
  if (fotosCargadas.has(src)) { poner(); return; }
  im = new Image(); im.decoding = "async"; im.src = src;
  const listo = () => { fotosCargadas.add(src); (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(poner); };
  if (im.complete) listo(); else im.onload = listo;
}
function thumbsHtml(p) {
  if (p.fotos && p.fotos.length) return [p.imagen, ...p.fotos].map((f, i) => `<button class="mp-thumb${i ? "" : " activo"}" data-src="${f}"><img src="${miniatura(f)}" alt=""></button>`).join("");
  // Sin fotos extra: la foto entera + un detalle con un poco de zoom
  return `<button class="mp-thumb activo" data-z="0" aria-label="Foto completa"><img src="${miniatura(p.imagen)}" alt=""></button>
        <button class="mp-thumb" data-z="1" aria-label="Ver detalle"><img src="${miniatura(p.imagen)}" alt="" style="transform:scale(1.6);transform-origin:50% 42%"></button>`;
}
function stockPocos(p) {
  return p.stock > 0 && p.stock <= 2 ? `<span class="mp-pocos">${p.stock === 1 ? "¡Última unidad!" : `¡Quedan ${p.stock}!`}</span>` : "";
}
function combinaHtml() {
  const bs = productos.filter(b => b.categoria === "Bombillas" && b.stock > 0).slice(0, 3);
  if (!bs.length) return "";
  return `<div class="mp-combina"><p class="mp-combina-tit">Completalo con una bombilla</p>
    ${bs.map(b => `<div class="mp-combi"><img src="${miniatura(b.imagen)}" alt=""><div><span>${b.nombre.split(" — ")[0]}</span><b>${fmt(precioDe(b))}</b></div><button class="mp-combi-add" data-id="${b.id}" aria-label="Agregar">+</button></div>`).join("")}
  </div>`;
}

const TITULO_WEB = document.title;
function slugMate(p) {
  return p.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split("—")[0].trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + p.id;
}
window.addEventListener("popstate", (e) => {
  if (e.state && e.state.mate) abrirModalProducto(e.state.mate);
  else { document.getElementById("modal-producto-overlay")?.classList.remove("open"); document.body.style.overflow = ""; document.title = TITULO_WEB; }
});
document.addEventListener("DOMContentLoaded", () => {
  const m = new URLSearchParams(location.search).get("mate");
  const id = m && +m.split("-").pop();
  if (id) { history.replaceState(null, "", location.pathname); setTimeout(() => abrirModalProducto(id), 300); }
});

function cerrarModalProducto() {
  if (history.state && history.state.mate) { history.back(); }
  document.title = TITULO_WEB;
  document.getElementById("modal-producto-overlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function initModalProducto() {
  const overlay = document.getElementById("modal-producto-overlay");
  document.getElementById("modal-producto-close")?.addEventListener("click", cerrarModalProducto);
  overlay?.addEventListener("click", (e) => { if (e.target === overlay) cerrarModalProducto(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { cerrarModalProducto(); cerrarCarrito(); } });
}

// ═══════════════════════════════════════════════════════
// 🛒 CARRITO + COMPRA (todo en un solo panel)
// ═══════════════════════════════════════════════════════
const claveDe = (id, opcion) => `${id}|${opcion || ""}`;
const cantidadDe = (id) => carrito.filter(i => i.id === id).reduce((a, i) => a + i.cantidad, 0);
const avisoSinMas = (p) => mostrarToast(p.mostrarStock ? `Quedan solo ${p.stock}` : "No tenemos más unidades de este producto");

function agregarAlCarrito(id, { abrirCarrito = false, opcion = null } = {}) {
  const p = productos.find(x => x.id === id);
  if (!p || p.stock === 0) return;
  if (cantidadDe(id) >= p.stock) { avisoSinMas(p); return; }
  const clave = claveDe(id, opcion);
  const existente = carrito.find(i => i.clave === clave);
  if (existente) {
    existente.cantidad += 1;
  } else {
    const img = opcion ? (p.opciones?.lista.find(o => o.nombre === opcion)?.imagen || p.imagen) : p.imagen;
    carrito.push({ clave, id: p.id, opcion, nombre: p.nombre, precio: precioDe(p), precioNormal: p.precio, imagen: img, cantidad: 1 });
  }
  actualizarBadge();
  renderizarCarrito();
  if (abrirCarrito) abrirCarritoLateral();
  // Sin aviso: la barra "Tu pedido" aparece / se mueve sola
}

function esCelu() { return window.matchMedia("(max-width: 640px)").matches; }

function abrirCarritoLateral() {
  document.getElementById("carrito-exito").hidden = true;
  document.getElementById("carrito-items").hidden = false;
  renderizarCarrito();
  document.getElementById("modal-carrito-overlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
  document.getElementById("modal-carrito-overlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function cambiarCantidad(clave, delta) {
  const item = carrito.find(i => i.clave === clave);
  if (!item) return;
  const p = productos.find(x => x.id === item.id);
  const nuevoVal = item.cantidad + delta;
  if (nuevoVal <= 0) { eliminarDelCarrito(clave); return; }
  if (p && delta > 0 && cantidadDe(item.id) + delta > p.stock) { avisoSinMas(p); return; }
  item.cantidad = nuevoVal;
  actualizarBadge();
  renderizarCarrito();
}

function eliminarDelCarrito(clave) {
  carrito = carrito.filter(i => i.clave !== clave);
  actualizarBadge();
  renderizarCarrito();
}

function calcularTotal() {
  return carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

function actualizarBadge() {
  const cant = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const badge = document.getElementById("carrito-badge");
  if (badge) {
    badge.textContent = cant;
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }
  // Barra fija de abajo (celu): aparece apenas hay algo en el pedido
  const barra = document.getElementById("barra-pedido");
  if (barra) {
    barra.hidden = cant === 0;
    document.body.classList.toggle("con-barra", cant > 0);
    const txt = document.getElementById("barra-cant");
    if (txt) txt.textContent = `${cant} ${cant === 1 ? "producto" : "productos"} · ${fmt(calcularTotal())}`;
  }
  marcarBotonesEnPedido();
  guardarPedido();
}

// El pedido queda guardado si la persona cierra la web y vuelve
function guardarPedido() {
  try { localStorage.setItem("pedidoMatesRico", JSON.stringify(carrito)); } catch {}
}
function recuperarPedido() {
  try {
    const guardado = JSON.parse(localStorage.getItem("pedidoMatesRico") || "[]");
    carrito = guardado
      .map(i => {
        const p = productos.find(x => x.id === i.id);
        if (!p || p.stock === 0) return null;
        if (p.opciones && !p.opciones.lista.some(o => o.nombre === i.opcion)) return null;
        return { ...i, clave: claveDe(i.id, i.opcion), nombre: p.nombre, precio: precioDe(p), precioNormal: p.precio, cantidad: Math.min(i.cantidad, p.stock) };
      })
      .filter(Boolean);
  } catch { carrito = []; }
}

// número = costo fijo · 0 = gratis · null = a cotizar · undefined = falta elegir zona
function calcularCostoEnvio() {
  if (!zonaElegida) return undefined;
  if (zonaElegida in ZONAS_ENVIO) return ZONAS_ENVIO[zonaElegida];
  return calcularTotal() >= ENVIO_GRATIS_MINIMO ? 0 : null;
}

function renderizarCarrito() {
  const items = document.getElementById("carrito-items");
  const checkout = document.getElementById("checkout");
  const footer = document.getElementById("modal-footer");
  if (!items) return;

  if (carrito.length === 0) {
    items.innerHTML = `
      <div class="carrito-vacio">
        <i data-feather="shopping-bag"></i>
        <p>Tu pedido está vacío.<br/>¡Agregá algo!</p>
      </div>`;
    if (checkout) checkout.hidden = true;
    if (footer) footer.style.display = "none";
    feather.replace();
    return;
  }

  if (checkout) checkout.hidden = false;
  if (footer) footer.style.display = "flex";
  items.innerHTML = carrito.map(item => `
    <div class="carrito-item">
      <img class="carrito-item-img" src="${item.imagen}" alt="${item.nombre}" onerror="this.onerror=null;this.src=IMG_FALLBACK"/>
      <div class="carrito-item-info">
        <div class="carrito-item-nombre">${item.nombre}</div>
        ${item.opcion ? `<div class="carrito-item-opcion">${item.opcion}</div>` : ""}
        <div class="carrito-item-precio">${item.precioNormal && item.precioNormal > item.precio ? `<s class="precio-antes">${fmt(item.precioNormal)}</s>` : ""}${fmt(item.precio)}</div>
        <div class="carrito-item-cantidad">
          <button class="qty-btn" data-clave="${item.clave}" data-delta="-1" aria-label="Uno menos">−</button>
          <span class="qty-valor">${item.cantidad}</span>
          <button class="qty-btn" data-clave="${item.clave}" data-delta="1" aria-label="Uno más">+</button>
        </div>
      </div>
      <button class="carrito-item-eliminar" data-clave="${item.clave}" aria-label="Eliminar"><i data-feather="trash-2"></i></button>
    </div>`).join("");

  const ganados = regalosGanados(), prox = proximoRegalo();
  if (ganados.length || prox) {
    const tope = prox ? prox.desde : 0, sub = calcularTotal();
    items.insertAdjacentHTML("beforeend", `
      <div class="regalos-box">
        ${ganados.map(r => `<div class="regalo-ganado"><i class="regalo-ico" data-feather="gift"></i><span><b>De regalo:</b> ${r.corto}</span><span class="regalo-gratis">GRATIS</span></div>`).join("")}
        ${prox ? `<div class="regalo-prox"><span>Te faltan <b>${fmt(prox.falta)}</b> para llevarte <b>${prox.corto}</b> de regalo</span>
          <div class="regalo-barra"><i style="width:${Math.min(100, Math.round(sub / tope * 100))}%"></i></div></div>` : ""}
      </div>`);
  }
  items.querySelectorAll(".qty-btn").forEach(btn =>
    btn.addEventListener("click", () => cambiarCantidad(btn.dataset.clave, +btn.dataset.delta)));
  items.querySelectorAll(".carrito-item-eliminar").forEach(btn =>
    btn.addEventListener("click", () => eliminarDelCarrito(btn.dataset.clave)));

  actualizarResumen();
  feather.replace();
}

function actualizarResumen() {
  const subtotal = calcularTotal();
  const envio = calcularCostoEnvio();
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  set("res-subtotal", fmt(subtotal));
  if (envio === undefined) set("res-envio", `<span class="res-pendiente">Elegí tu zona</span>`);
  else if (envio === null) set("res-envio", `<span class="res-pendiente">A cotizar</span>`);
  else set("res-envio", envio === 0 ? "Gratis" : fmt(envio));
  const esMP = pagoElegido === "Mercado Pago";
  const totalTarj = totalTarjeta();
  set("res-total", fmt(esMP ? totalTarj : subtotal + (envio || 0)));
  if (esMP) {  // con tarjeta, productos y envío también a precio de tarjeta (que la suma cierre)
    const envioTarj = envio > 0 ? precioLista(envio) : 0;
    set("res-subtotal", fmt(totalTarj - envioTarj));
    if (envio > 0) set("res-envio", fmt(envioTarj));
  }
  const alt = document.getElementById("res-alt");
  if (alt) {
    alt.hidden = !modoTarjeta || envio === null || envio === undefined || !carrito.length;
    alt.textContent = esMP
      ? `${CUOTAS} cuotas sin interés de ${fmt(Math.round(totalTarj / CUOTAS))} · por transferencia pagás ${fmt(subtotal + (envio || 0))}`
      : `Con tarjeta: ${fmt(totalTarj)} en ${CUOTAS} cuotas sin interés de ${fmt(Math.round(totalTarj / CUOTAS))}`;
  }
  const btnMP = document.querySelector('.pago-opcion[data-pago="Mercado Pago"]');
  if (btnMP) {
    btnMP.hidden = !modoTarjeta || envio === null;
    if (btnMP.hidden && esMP) { elegirPago("Transferencia"); return; }
  }
  const fin = document.getElementById("btn-finalizar");
  if (fin && !fin.classList.contains("cargando")) {
    fin.classList.toggle("btn-mp", esMP);
    const tot = document.getElementById("res-total")?.textContent || "";
    fin.innerHTML = esMP ? `<i data-feather="credit-card"></i> Pagar ${tot} con Mercado Pago` : `<i data-feather="message-circle"></i> Pedir por WhatsApp · ${tot}`;
    feather.replace();
  }

  const nota = document.getElementById("res-nota");
  if (nota) {
    const falta = ENVIO_GRATIS_MINIMO - subtotal;
    nota.textContent = zonaElegida === "otra" && falta > 0
      ? `Te faltan ${fmt(falta)} para envío gratis a todo el país.`
      : "";
  }

  // El efectivo es solo para la zona
  const btnEfectivo = document.querySelector('.pago-opcion[data-pago="Efectivo"]');
  if (btnEfectivo) {
    btnEfectivo.hidden = zonaElegida === "otra";
    if (zonaElegida === "otra" && pagoElegido === "Efectivo") elegirPago("Transferencia");
  }
}

function elegirPago(pago) {
  pagoElegido = pago;
  try { localStorage.setItem("mrPago", pago); } catch {}
  document.querySelectorAll(".pago-opcion").forEach(b => b.classList.toggle("selected", b.dataset.pago === pago));
  const alias = document.getElementById("checkout-alias");
  if (alias) alias.hidden = pago !== "Transferencia";
  const mpNota = document.getElementById("checkout-mp");
  if (mpNota) mpNota.hidden = pago !== "Mercado Pago";
  const nota = document.querySelector(".checkout-paso .checkout-nota");
  if (nota) nota.hidden = pago === "Mercado Pago";
  if (document.getElementById("res-total")) actualizarResumen();
}

// Total con tarjeta: mismo cálculo que el servidor (precio por producto + envío, cada uno ÷0,78)
function totalTarjeta() {
  const envio = calcularCostoEnvio();
  return carrito.reduce((a, i) => a + precioLista(i.precio) * i.cantidad, 0) + (envio > 0 ? precioLista(envio) : 0);
}

// Muestra todo lo de tarjeta (opción de pago, textos, pie legal) solo si está activo
function initTarjeta() {
  document.body.classList.toggle("con-tarjeta", modoTarjeta);
  document.querySelectorAll("[data-solo-tarjeta]").forEach(el => el.hidden = !modoTarjeta);
  if (!modoTarjeta) return;
  document.querySelectorAll("[data-texto-tarjeta]").forEach(el => el.innerHTML = el.dataset.textoTarjeta);
  actualizarResumen();
}

function recordarEleccion() {
  try {
    const z = localStorage.getItem("mrZona"), pg = localStorage.getItem("mrPago");
    if (z && z !== "otra") document.querySelector(`.envio-opcion[data-loc="${z}"]`)?.click();
    if (pg) document.querySelector(`.pago-opcion[data-pago="${pg}"]:not([hidden])`)?.click();
  } catch {}
}
function initCarrito() {
  setTimeout(recordarEleccion, 0);
  const overlay = document.getElementById("modal-carrito-overlay");
  const otraWrap = document.getElementById("envio-otra-wrap");
  const domWrap = document.getElementById("envio-domicilio-wrap");
  const sucWrap = document.getElementById("envio-sucursal-wrap");

  document.getElementById("carrito-fab")?.addEventListener("click", abrirCarritoLateral);
  document.getElementById("modal-carrito-close")?.addEventListener("click", cerrarCarrito);
  document.getElementById("btn-seguir")?.addEventListener("click", cerrarCarrito);
  overlay?.addEventListener("click", (e) => { if (e.target === overlay) cerrarCarrito(); });

  document.querySelectorAll(".envio-opcion").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".envio-opcion").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      zonaElegida = btn.dataset.loc;
      try { localStorage.setItem("mrZona", zonaElegida); } catch {}
      if (otraWrap) otraWrap.style.display = zonaElegida === "otra" ? "flex" : "none";
      document.getElementById("checkout-zona")?.classList.remove("falta");
      actualizarResumen();
    });
  });

  document.querySelectorAll(".envio-tipo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".envio-tipo-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      tipoEntregaElegido = btn.dataset.tipo;
      if (domWrap) domWrap.style.display = tipoEntregaElegido === "domicilio" ? "" : "none";
      if (sucWrap) sucWrap.style.display = tipoEntregaElegido === "sucursal" ? "" : "none";
    });
  });

  document.querySelectorAll(".pago-opcion").forEach(btn =>
    btn.addEventListener("click", () => elegirPago(btn.dataset.pago)));
  elegirPago(pagoElegido);

  document.getElementById("btn-finalizar")?.addEventListener("click", enviarPedido);
  recuperarDatosCliente();
}

const CAMPOS_ENVIO = ["nombre","email","codarea","celular","provincia","cp","localidad","calle","numero","piso","depto","sucursal"];

function guardarDatosCliente() {
  try {
    const datos = { zona: zonaElegida, pago: pagoElegido, tipo: tipoEntregaElegido, campos: {} };
    CAMPOS_ENVIO.forEach(c => { const el = document.getElementById(`envio-${c}-input`); if (el) datos.campos[c] = el.value; });
    localStorage.setItem("clienteMatesRico", JSON.stringify(datos));
  } catch {}
}

function recuperarDatosCliente() {
  try {
    const d = JSON.parse(localStorage.getItem("clienteMatesRico") || "null");
    if (!d) return;
    Object.entries(d.campos || {}).forEach(([c, v]) => { const el = document.getElementById(`envio-${c}-input`); if (el && v) el.value = v; });
    if (d.tipo) document.querySelector(`.envio-tipo-btn[data-tipo="${d.tipo}"]`)?.click();
    if (d.zona) document.querySelector(`.envio-opcion[data-loc="${d.zona}"]`)?.click();
    if (d.pago) document.querySelector(`.pago-opcion[data-pago="${d.pago}"]:not([hidden])`)?.click();
  } catch {}
}

function enviarPedido() {
  if (carrito.length === 0) { mostrarToast("Tu pedido está vacío"); return; }

  if (!zonaElegida) {
    const zona = document.getElementById("checkout-zona");
    zona?.classList.add("falta");
    zona?.scrollIntoView({ behavior: "smooth", block: "center" });
    mostrarToast("Elegí dónde te lo entregamos");
    return;
  }

  let datos = null;
  if (zonaElegida === "otra") {
    const val = (id) => document.getElementById(id)?.value.trim() || "";
    datos = {
      nombre: val("envio-nombre-input"), email: val("envio-email-input"),
      codArea: val("envio-codarea-input").replace(/\D/g, "").replace(/^0/, ""),
      celular: val("envio-celular-input").replace(/\D/g, ""),
      provincia: val("envio-provincia-input"), cp: val("envio-cp-input"), localidad: val("envio-localidad-input"),
      calle: val("envio-calle-input"), numero: val("envio-numero-input"),
      piso: val("envio-piso-input"), depto: val("envio-depto-input"),
      sucursal: val("envio-sucursal-input"),
      tipoEntrega: tipoEntregaElegido,
    };
    // Si escribió el 15 adelante del celular, se lo sacamos (Correo lo pide sin 15)
    if (datos.celular.startsWith("15") && (datos.codArea + datos.celular).length > 10) datos.celular = datos.celular.slice(2);
    const domicilio = datos.tipoEntrega === "domicilio";
    const faltantes = [
      [!datos.nombre, "nombre y apellido", "envio-nombre-input"],
      [!/^\S+@\S+\.\S+$/.test(datos.email), "un email válido", "envio-email-input"],
      [!datos.codArea, "código de área", "envio-codarea-input"],
      [datos.celular.length < 6, "celular", "envio-celular-input"],
      [!datos.provincia, "provincia", "envio-provincia-input"],
      [!datos.cp, "código postal", "envio-cp-input"],
      [!datos.localidad, "localidad", "envio-localidad-input"],
      [domicilio && !datos.calle, "calle", "envio-calle-input"],
      [domicilio && !datos.numero, "número de la calle", "envio-numero-input"],
    ].filter(f => f[0]);
    if (faltantes.length) {
      mostrarToast(`Falta completar: ${faltantes[0][1]}`);
      const el = document.getElementById(faltantes[0][2]);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
  }

  if (pagoElegido === "Mercado Pago") { pagarConMercadoPago(datos); return; }

  const total = calcularTotal() + (calcularCostoEnvio() || 0);
  const aCotizar = calcularCostoEnvio() === null;
  guardarDatosCliente();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(armarMensaje(datos))}`, "_blank");
  mostrarExito(total, aCotizar);
}

function armarMensaje(d) {
  const tarjeta = pagoElegido === "Mercado Pago";
  const detalle = carrito.map(i => `• ${i.nombre}${i.opcion ? ` (grabado "${i.opcion}")` : ""} x${i.cantidad}${tarjeta ? "" : ` — ${fmt(i.precio * i.cantidad)}${i.precioNormal > i.precio ? " (oferta de Navidad)" : ""}`}`).join("\n");
  const regalos = regalosGanados();
  const detalleRegalos = regalos.length ? "\n" + regalos.map(r => `• De regalo: ${r.corto}`).join("\n") : "";
  const subtotal = tarjeta ? totalTarjeta() - (calcularCostoEnvio() > 0 ? precioLista(calcularCostoEnvio()) : 0) : calcularTotal();
  const envio = tarjeta && calcularCostoEnvio() > 0 ? precioLista(calcularCostoEnvio()) : calcularCostoEnvio();

  let envioTexto, totalTexto;
  if (envio === null) { envioTexto = "Envío: a cotizar por Correo Argentino"; totalTexto = `Subtotal: ${fmt(subtotal)}`; }
  else if (envio === 0) { envioTexto = "Envío: gratis"; totalTexto = `Total: ${fmt(subtotal)}`; }
  else { envioTexto = tarjeta ? "Envío: incluido en el total" : `Envío: ${fmt(envio)}`; totalTexto = `Total: ${fmt(subtotal + envio)}`; }

  let entrega = `Zona: ${zonaElegida}\n${envioTexto}`;
  if (d) {
    const domicilio = d.tipoEntrega === "domicilio";
    entrega = `Datos para Correo Argentino:\n` +
      `Nombre y apellido: ${d.nombre}\n` +
      `Email: ${d.email}\n` +
      `Celular: (${d.codArea}) ${d.celular}\n` +
      `Entrega: ${domicilio ? "A domicilio" : "Retiro en sucursal"}\n` +
      `Provincia: ${d.provincia}\n` +
      `Localidad: ${d.localidad}\n` +
      `CP: ${d.cp}\n` +
      (domicilio
        ? `Calle: ${d.calle} ${d.numero}` + (d.piso ? ` · Piso ${d.piso}` : "") + (d.depto ? ` · Depto ${d.depto}` : "") + `\n`
        : (d.sucursal ? `Sucursal: ${d.sucursal}\n` : "")) +
      envioTexto;
  }

  // Con tarjeta: {{PAGO}} se completa con el total pagado y el N° de operación cuando vuelve de Mercado Pago
  if (tarjeta) return `¡Hola! Te hice un pedido en la web y ya lo pagué con Mercado Pago:\n\n${detalle}${detalleRegalos}\n\n{{PAGO}}\n\n${entrega}\n\n¿Cuándo lo puedo recibir? ¡Gracias!`;
  return `¡Hola! Quiero hacer este pedido desde la web:\n\n${detalle}${detalleRegalos}\n\n${totalTexto}\n\n${entrega}\nPago: ${pagoElegido}\n\n¿Me confirmás que está todo disponible? ¡Gracias!`;
}

function mostrarExito(total, aCotizar) {
  const exito = document.getElementById("carrito-exito");
  if (!exito) return;
  const transferencia = pagoElegido === "Transferencia";
  exito.innerHTML = `
    <div class="exito-icon"><i data-feather="check"></i></div>
    <h4>¡Pedido enviado!</h4>
    <p>Se abrió WhatsApp con tu pedido. Mandalo y te confirmamos al toque.</p>
    ${transferencia ? `
      <div class="exito-pago">
        <p class="exito-label">Total a transferir${aCotizar ? " (+ envío a cotizar)" : ""}</p>
        <p class="exito-total">${fmt(total)}</p>
        ${aliasHtml()}
        <p class="exito-nota">Cuando transfieras, mandanos el comprobante por el mismo chat.</p>
      </div>` : ""}
    <button class="btn btn-outline btn-full" id="btn-exito-cerrar">Seguir mirando</button>`;
  exito.hidden = false;
  document.getElementById("carrito-items").hidden = true;
  document.getElementById("btn-exito-cerrar")?.addEventListener("click", cerrarCarrito);
  carrito = [];
  actualizarBadge();
  renderizarCarrito();
  document.getElementById("modal-body")?.scrollTo(0, 0);
  feather.replace();
}

// ═══════════════════════════════════════════════════════
// 📋 ALIAS CON BOTÓN COPIAR
// ═══════════════════════════════════════════════════════
function aliasHtml() {
  return `
    <div class="alias-box">
      <div>
        <span class="alias-label">Alias</span>
        <strong class="alias-valor">${PAGO.alias}</strong>
        <span class="alias-titular">${PAGO.titular}</span>
      </div>
      <button class="alias-copiar" data-copiar="${PAGO.alias}"><i data-feather="copy"></i> Copiar</button>
    </div>`;
}

function initCopiar() {
  // Rellena todos los lugares donde va el alias
  document.querySelectorAll("[data-alias]").forEach(el => el.innerHTML = aliasHtml());
  feather.replace();
  // Un solo listener para todos los botones "Copiar"
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copiar]");
    if (!btn) return;
    const texto = btn.dataset.copiar;
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const t = document.createElement("textarea");
      t.value = texto; document.body.appendChild(t); t.select();
      document.execCommand("copy"); t.remove();
    }
    btn.classList.add("copiado");
    btn.innerHTML = "✓ Copiado";
    mostrarToast("Alias copiado");
    setTimeout(() => { btn.classList.remove("copiado"); btn.innerHTML = `<i data-feather="copy"></i> Copiar`; feather.replace(); }, 2200);
  });
}

// ═══════════════════════════════════════════════════════
// 🧭 NAVBAR
// ═══════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const onScroll = () => navbar?.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks?.classList.toggle("open");
  });
  navLinks?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      hamburger?.classList.remove("open");
      navLinks?.classList.remove("open");
    });
  });
}

// ═══════════════════════════════════════════════════════
// 🗂️ FILTROS
// ═══════════════════════════════════════════════════════
function initFiltros() {
  document.querySelectorAll(".filtro-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaActual = btn.dataset.cat;
      renderizarProductos(categoriaActual);
      // Si estaba más abajo en la lista, lo llevamos al principio del catálogo
      const sec = document.getElementById("productos");
      if (sec && window.scrollY > sec.offsetTop + 10) sec.scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ═══════════════════════════════════════════════════════
// 👁️ REVEAL ON SCROLL
// ═══════════════════════════════════════════════════════
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });
  els.forEach(el => obs.observe(el));
}

// ═══════════════════════════════════════════════════════
// 💳 MERCADO PAGO: ir a pagar y volver
// ═══════════════════════════════════════════════════════
async function pagarConMercadoPago(datos) {
  const btn = document.getElementById("btn-finalizar");
  if (btn?.classList.contains("cargando")) return;
  btn?.classList.add("cargando");
  if (btn) btn.innerHTML = "Abriendo Mercado Pago…";
  guardarDatosCliente();
  try {
    const r = await fetch(`${PAGOS_API}/preferencia`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: carrito.map(i => ({ id: i.id, opcion: i.opcion || null, cantidad: i.cantidad })),
        zona: zonaElegida,
        cliente: { nombre: datos?.nombre || "", email: datos?.email || "" },
      }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.url) throw new Error(j.error || "No pudimos abrir Mercado Pago. Probá de nuevo o pagá por transferencia.");
    try {
      localStorage.setItem("pagoMPMatesRico", JSON.stringify({
        ref: j.ref, mensaje: armarMensaje(datos), total: j.totalTarjeta, carrito, fecha: Date.now(),
      }));
    } catch {}
    location.href = j.url;
  } catch (e) {
    btn?.classList.remove("cargando");
    actualizarResumen();
    mostrarToast(e.message || "No pudimos abrir Mercado Pago. Probá de nuevo.");
  }
}

// Cuando la persona vuelve de Mercado Pago (?mp=ok|error|pendiente)
// o vuelve sola a la web (en el celu, la app de MP a veces no devuelve al navegador)
function leerPagoPendiente() {
  try {
    const p = JSON.parse(localStorage.getItem("pagoMPMatesRico") || "null");
    if (p && Date.now() - p.fecha < 24 * 3600 * 1000) return p;
  } catch {}
  return null;
}

async function procesarVueltaMP() {
  const q = new URLSearchParams(location.search);
  const estado = q.get("mp");
  const pend = leerPagoPendiente();
  if (estado) { try { history.replaceState(null, "", location.pathname); } catch {} }

  if (!estado) { if (pend) verificarPagoPendiente(pend); return; }
  if (estado === "error") {
    mostrarToast("El pago no se completó. Podés probar de nuevo o pagar por transferencia.");
    return;
  }
  const paymentId = q.get("payment_id") || q.get("collection_id");
  let pago = null;
  try {
    const url = paymentId && paymentId !== "null"
      ? `${PAGOS_API}/pago?id=${encodeURIComponent(paymentId)}`
      : pend ? `${PAGOS_API}/pago?ref=${encodeURIComponent(pend.ref)}` : null;
    if (url) { const r = await fetch(url); if (r.ok) pago = await r.json(); }
  } catch {}
  if (pago?.estado === "approved" || pago?.estado === "pending" || pago?.estado === "in_process") mostrarResultadoMP(pago, pend);
  else mostrarToast("No pudimos confirmar el pago. Si te lo cobraron, escribinos por WhatsApp.");
}

let verificandoMP = false;
async function verificarPagoPendiente(pend, manual = false) {
  if (verificandoMP) return;
  verificandoMP = true;
  try {
    // Mercado Pago puede tardar unos segundos en registrar el pago: probamos varias veces
    for (let intento = 0; intento < (manual ? 2 : 4); intento++) {
      if (intento) await new Promise(r => setTimeout(r, 2500));
      const r = await fetch(`${PAGOS_API}/pago?ref=${encodeURIComponent(pend.ref)}`);
      const pago = r.ok ? await r.json() : null;
      if (pago?.estado === "approved") { mostrarResultadoMP(pago, pend); return; }
      if (pago?.estado === "rejected") {
        try { localStorage.removeItem("pagoMPMatesRico"); } catch {}
        ocultarAvisoPago();
        mostrarToast("El pago con tarjeta fue rechazado. Probá con otra tarjeta o pagá por transferencia.");
        return;
      }
    }
    mostrarAvisoPago(pend, manual);
  } catch {
    if (manual) mostrarToast("No pudimos verificar el pago. Probá de nuevo en un ratito.");
  } finally { verificandoMP = false; }
}

// Aviso fijo abajo: "¿Ya pagaste? Ver mi pago" (queda hasta que se confirma o se descarta)
function mostrarAvisoPago(pend, despuesDeVerificar = false) {
  let av = document.getElementById("aviso-pago");
  if (!av) {
    av = document.createElement("div");
    av.id = "aviso-pago";
    av.className = "aviso-pago";
    document.body.appendChild(av);
  }
  av.innerHTML = `
    <p>${despuesDeVerificar ? "Todavía no vemos tu pago. Si recién pagaste, esperá unos segundos." : "¿Ya pagaste con Mercado Pago?"}</p>
    <div class="aviso-pago-btns">
      <button class="aviso-pago-si" type="button">Ver mi pago</button>
      <button class="aviso-pago-no" type="button" aria-label="Cerrar">No pagué</button>
    </div>`;
  av.querySelector(".aviso-pago-si").addEventListener("click", () => verificarPagoPendiente(pend, true));
  av.querySelector(".aviso-pago-no").addEventListener("click", () => {
    try { localStorage.removeItem("pagoMPMatesRico"); } catch {}
    ocultarAvisoPago();
  });
  av.hidden = false;
}
function ocultarAvisoPago() {
  const av = document.getElementById("aviso-pago");
  if (av) av.hidden = true;
}

// Si vuelve a la pestaña (desde la app de MP), se fija solo
let ultimoChequeoMP = 0;
function chequearAlVolver() {
  const pend = leerPagoPendiente();
  if (!pend || document.hidden || Date.now() - ultimoChequeoMP < 4000) return;
  ultimoChequeoMP = Date.now();
  verificarPagoPendiente(pend);
}
document.addEventListener("visibilitychange", chequearAlVolver);
window.addEventListener("pageshow", (e) => { if (e.persisted) chequearAlVolver(); });

function mostrarResultadoMP(pago, pend) {
  const aprobado = pago?.estado === "approved";
  let base = pend?.mensaje || "¡Hola! Te hice un pedido en la web y ya lo pagué con Mercado Pago.\n\n{{PAGO}}";
  if (!base.includes("{{PAGO}}")) base += "\n\n{{PAGO}}";
  const linea = aprobado
    ? `Total pagado: ${fmt(pago.monto)}${pago.cuotas > 1 ? ` en ${pago.cuotas} cuotas sin interés` : ""}\nOperación de Mercado Pago N° ${pago.id}`
    : `El pago quedó pendiente en Mercado Pago${pago?.id ? ` (operación N° ${pago.id})` : ""}`;
  if (!aprobado) base = base.replace("y ya lo pagué con Mercado Pago", "y lo estoy pagando con Mercado Pago");
  const mensaje = base.replace("{{PAGO}}", linea);
  ocultarAvisoPago();
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

  if (aprobado) {
    carrito = [];
    actualizarBadge();
    try { localStorage.removeItem("pagoMPMatesRico"); } catch {}
  }

  const exito = document.getElementById("carrito-exito");
  if (!exito) return;
  abrirCarritoLateral();
  exito.innerHTML = `
    <div class="exito-icon"><i data-feather="${aprobado ? "check" : "clock"}"></i></div>
    <h4>${aprobado ? "¡Pago aprobado!" : "Tu pago está pendiente"}</h4>
    <p>${aprobado
      ? "Último paso: mandanos el pedido por WhatsApp así coordinamos la entrega."
      : "Mercado Pago lo está procesando. Mandanos el pedido por WhatsApp y te avisamos apenas se acredite."}</p>
    ${aprobado ? `
      <div class="exito-pago">
        <p class="exito-label">Pagaste</p>
        <p class="exito-total">${fmt(pago.monto)}</p>
        <p class="exito-nota">${pago.cuotas > 1 ? `En ${pago.cuotas} cuotas sin interés · ` : ""}Operación N° ${pago.id}</p>
      </div>` : ""}
    <a class="btn btn-primary btn-full" id="btn-exito-wa" href="${link}" target="_blank" rel="noopener"><i data-feather="message-circle"></i> Enviar pedido por WhatsApp</a>
    <button class="btn btn-ghost btn-full" id="btn-exito-cerrar">Seguir mirando</button>`;
  exito.hidden = false;
  document.getElementById("carrito-items").hidden = true;
  const footer = document.getElementById("modal-footer");
  if (footer) footer.style.display = "none";
  document.getElementById("btn-exito-cerrar")?.addEventListener("click", cerrarCarrito);
  feather.replace();
}

// ═══════════════════════════════════════════════════════
// 🍞 TOAST
// ═══════════════════════════════════════════════════════
let toastTimer = null;
function mostrarToast(msg, accion = null) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  if (accion) {
    const b = document.createElement("button");
    b.className = "toast-accion";
    b.textContent = accion.texto;
    b.addEventListener("click", () => { toast.classList.remove("show"); accion.fn(); });
    toast.appendChild(b);
  }
  toast.classList.toggle("con-accion", !!accion);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), accion ? 4000 : 2600);
}

// ═══════════════════════════════════════════════════════
// 💰 FORMATO PRECIO
// ═══════════════════════════════════════════════════════
function fmt(n) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency", currency: "ARS",
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(n);
}
