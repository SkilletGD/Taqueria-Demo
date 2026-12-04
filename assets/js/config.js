/* ============================================================
   TAQUERÍA EL TIZÓN · CONFIGURACIÓN DEL NEGOCIO
   ------------------------------------------------------------
   Todo lo que cambia de un cliente a otro vive en este archivo.
   Para reutilizar la plantilla: edita estos datos, reemplaza las
   fotos de /assets/img y listo. El HTML y el diseño no se tocan.
   ============================================================ */

const SITE = {
  brand: {
    name: "Taquería El Tizón",
    shortName: "El Tizón",
    tagline: "Tacos al carbón · CDMX",
    since: 1998,
    description:
      "Una taquería de barrio con trompo al carbón, tortillas hechas a mano y salsas de molcajete. Cocina honesta, de la que se comparte.",
    logoInitials: "ET",
  },

  contact: {
    phoneDisplay: "+52 55 1234 5678",
    phone: "+525512345678",
    whatsapp: "525512345678",
    email: "hola@eltizon.mx",
    defaultMessage: "¡Hola! Quiero pedir unos tacos de El Tizón 🌮",
  },

  location: {
    address: "Av. Insurgentes Sur 1234",
    neighborhood: "Col. Del Valle, Benito Juárez",
    city: "Ciudad de México, C.P. 03100",
    reference: "A dos calles del Parque Hundido, sobre Insurgentes.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+Insurgentes+Sur+1234,+Del+Valle,+CDMX",
    mapEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=-99.1850%2C19.3700%2C-99.1720%2C19.3790&layer=mapnik&marker=19.3745%2C-99.1785",
    parking: "Estacionamiento sobre la calle lateral, a media cuadra.",
  },

  hours: [
    { day: "Lunes", open: "1:00 pm", close: "11:00 pm" },
    { day: "Martes", open: "1:00 pm", close: "11:00 pm" },
    { day: "Miércoles", open: "1:00 pm", close: "11:00 pm" },
    { day: "Jueves", open: "1:00 pm", close: "11:00 pm" },
    { day: "Viernes", open: "1:00 pm", close: "1:00 am" },
    { day: "Sábado", open: "1:00 pm", close: "1:00 am" },
    { day: "Domingo", open: "1:00 pm", close: "9:00 pm" },
  ],

  hoursSummary: [
    "Lun – Jue · 1:00 pm – 11:00 pm",
    "Vie – Sáb · 1:00 pm – 1:00 am",
    "Dom · 1:00 pm – 9:00 pm",
  ],

  payments: [
    { label: "Efectivo", icon: "cash" },
    { label: "Tarjeta débito / crédito", icon: "card" },
    { label: "Transferencia SPEI", icon: "transfer" },
  ],

  socials: [
    { name: "Instagram", icon: "instagram", url: "https://instagram.com/eltizon.tacos" },
    { name: "Facebook", icon: "facebook", url: "https://facebook.com/eltizontacos" },
    { name: "TikTok", icon: "tiktok", url: "https://tiktok.com/@eltizon.tacos" },
  ],

  hero: {
    eyebrow: "Taquería de barrio · Desde 1998",
    titleHtml: "El sabor que<br><em>enciende</em><br>la noche.",
    subtitle:
      "Trompo al carbón, tortillas hechas a mano y salsas de molcajete. El sazón de siempre, servido como en casa.",
    primaryCta: { label: "Ver menú", href: "#menu" },
    secondaryCta: { label: "Cómo llegar", href: "#ubicacion" },
    image: {
      src: "assets/img/hero-tacos.jpg",
      alt: "Tacos al pastor con piña, cilantro y limón sobre un plato azul, en una mesa mexicana llena de color.",
    },
    badge: { radiusLabel: "Trompo al carbón · Hecho a mano ·", center: "Desde 1998" },
    rating: "4.9",
    reviewCount: "820",
    quote: "Los mejores tacos del barrio. Se siente el carbón en cada mordida.",
    quoteAuthor: "Reseña de Mariana en Google",
  },

  marquee: [
    "Tortillas hechas a mano",
    "Salsas de molcajete",
    "Trompo al carbón",
    "Taquizas y eventos",
    "Abierto hasta la 1 am",
  ],

  menu: {
    eyebrow: "Los imperdibles",
    titleHtml: "Una carta corta,<br>hecha con <em>maña.</em>",
    intro:
      "Elegimos pocas cosas y las hacemos bien. Todos los tacos se sirven con cebolla, cilantro y limón; las salsas son de la casa.",
    note: "Precios en pesos mexicanos (MXN), IVA incluido. Pregunta por el menú del día.",
    sideImage: {
      src: "assets/img/trompo.jpg",
      alt: "Trompo de pastor girando frente al carbón en la cocina de El Tizón.",
    },
    orderLabel: "Pedir por WhatsApp",
    orderMessage: "¡Hola! Vengo del sitio web y quiero pedir de la carta de El Tizón 🌮",
    categories: [
      {
        id: "tacos",
        name: "Tacos",
        description: "Del trompo a la tortilla. Pide la orden que quieras: aquí no juzgamos.",
        items: [
          {
            name: "Al Pastor",
            description:
              "Cerdo marinado en adobo, piña asada al carbón, cebolla y cilantro.",
            price: 28,
            tags: [{ label: "Más pedido", type: "popular" }],
          },
          {
            name: "Suadero",
            description:
              "Suadero confitado lentamente, cebollitas asadas y salsa verde cruda.",
            price: 30,
            tags: [],
          },
          {
            name: "Costilla",
            description:
              "Costilla de res al carbón, salsa tatemada y un toque de limón.",
            price: 34,
            tags: [{ label: "Más pedido", type: "popular" }],
          },
          {
            name: "Campechano",
            description:
              "Suadero, longaniza y chicharrón con aguacate y salsa roja.",
            price: 36,
            tags: [],
          },
          {
            name: "Nopal asado",
            description:
              "Nopal al carbón, queso fresco, cebolla morada y salsa macha.",
            price: 26,
            tags: [
              { label: "Veggie", type: "veggie" },
              { label: "Picante", type: "spicy" },
            ],
          },
          {
            name: "Birria",
            description:
              "Birria de res estilo Jalisco, consomé aparte y cilantro fresco.",
            price: 38,
            tags: [],
          },
        ],
      },
      {
        id: "especialidades",
        name: "Especialidades",
        description: "Nuestros antojos de la casa, para cuando quieres algo más que un taco.",
        items: [
          {
            name: "Quesataco El Tizón",
            description:
              "Tortilla de maíz azul, queso Oaxaca derretido, pastor y piña.",
            price: 55,
            tags: [{ label: "Más pedido", type: "popular" }],
          },
          {
            name: "Gringa de trompo",
            description:
              "Tortilla de harina, queso, trompo, cebolla y salsa roja de la casa.",
            price: 62,
            tags: [],
          },
          {
            name: "Torta de costilla",
            description:
              "Bolillo artesanal, costilla al carbón, aguacate, chipotle y queso.",
            price: 75,
            tags: [],
          },
          {
            name: "Volcán de suadero",
            description:
              "Tostada crujiente, suadero, queso gratinado y salsa de chile de árbol.",
            price: 45,
            tags: [{ label: "Picante", type: "spicy" }],
          },
          {
            name: "Consomé de birria",
            description:
              "Caldo de res con chile guajillo, hierbas y carne de birria.",
            price: 35,
            tags: [],
          },
          {
            name: "Costilla para compartir",
            description:
              "250 g de costilla al carbón, cebollitas, tortillas y salsa tatemada.",
            price: 95,
            tags: [{ label: "Para dos", type: "popular" }],
          },
        ],
      },
      {
        id: "bebidas",
        name: "Bebidas",
        description: "Aguas frescas del día, chelas bien frías y la michelada de la casa.",
        items: [
          {
            name: "Agua de horchata",
            description: "Arroz, canela y leche. Servida bien fría, vaso de 500 ml.",
            price: 25,
            tags: [{ label: "Hecha en casa", type: "veggie" }],
          },
          {
            name: "Agua de jamaica",
            description: "Flor de jamaica infusionada con un toque de azúcar mascabado.",
            price: 25,
            tags: [],
          },
          {
            name: "Limonada con hierbabuena",
            description: "Limón recién exprimido, hierbabuena y agua mineral.",
            price: 28,
            tags: [],
          },
          {
            name: "Refresco de vidrio",
            description: "Selección de la casa: cola, naranja o toronja.",
            price: 25,
            tags: [],
          },
          {
            name: "Cerveza artesanal",
            description: "Rotación semanal de cervecerías mexicanas. Pregunta por la del día.",
            price: 55,
            tags: [],
          },
          {
            name: "Michelada El Tizón",
            description: "Cerveza, clamato, limón, salsa inglesa y chamoy.",
            price: 65,
            tags: [{ label: "Picante", type: "spicy" }],
          },
        ],
      },
    ],
  },

  pillars: {
    eyebrow: "El toque de la casa",
    titleHtml: "Tres cosas que<br><em>no negociamos.</em>",
    intro:
      "No hay atajos: nixtamalizamos el maíz, tatemamos los chiles y encendemos el carbón todos los días. Así se cocina en El Tizón.",
    items: [
      {
        icon: "tortilla",
        title: "Tortilla recién hecha",
        text: "Masa de maíz nixtamalizado, torteada a mano en el comal. La diferencia se siente desde el primer taco.",
      },
      {
        icon: "salsa",
        title: "Salsas de molcajete",
        text: "Verde, roja y macha. Chiles tatemados, jitomate asado y mucho menos paciencia: se muelen cada mañana.",
      },
      {
        icon: "event",
        title: "Taquizas y eventos",
        text: "Llevamos el trompo, el comal y al equipo a tu fiesta. Cumpleaños, bodas, oficinas y lo que se ofrezca.",
      },
    ],
    images: {
      main: {
        src: "assets/img/tortillas.jpg",
        alt: "Mujer preparando tortillas de maíz a mano sobre un comal en México.",
      },
      inset: {
        src: "assets/img/salsa.jpg",
        alt: "Manos moliendo salsa verde en un molcajete de piedra volcánica.",
      },
    },
    event: {
      eyebrow: "¿Tienes un evento?",
      title: "Llevamos el trompo a tu fiesta",
      text: "Paquetes de taquiza desde 30 personas. Tú pones la mesa, nosotros el carbón.",
      ctaLabel: "Cotizar mi taquiza",
      message:
        "¡Hola! Me interesa cotizar una taquiza de El Tizón. Fecha aproximada: ",
      image: {
        src: "assets/img/taquiza.jpg",
        alt: "Equipo de El Tizón sirviendo tacos al pastor en una taquiza al aire libre.",
      },
    },
  },

  reviews: {
    eyebrow: "Reseñas",
    titleHtml: "Boca a boca,<br><em>de los que saben.</em>",
    intro:
      "Lo mejor de una taquería es su gente. Esto es lo que dicen quienes ya se sentaron a la mesa.",
    summary: "4.9 de 5 · basado en 820 reseñas de Google",
    items: [
      {
        quote:
          "Los tacos de costilla son otra cosa: se deshacen y el carbón se siente. La salsa macha me sacó lágrimas, pero de las buenas.",
        name: "Mariana R.",
        meta: "Reseña de Google · hace 2 semanas",
        rating: 5,
      },
      {
        quote:
          "Vine por el quesataco y me quedé por el servicio. Nos atendieron rapidísimo y el trompo estaba recién cortado. Ya es mi parada fija.",
        name: "Diego C.",
        meta: "Reseña de Google · hace 1 mes",
        rating: 5,
      },
      {
        quote:
          "Contratamos la taquiza para el cumpleaños de mi papá. Llegaron puntuales, todo limpio y la gente no dejó de pedir tacos. 10 de 10.",
        name: "Fernanda L.",
        meta: "Reseña de Google · hace 3 meses",
        rating: 5,
      },
    ],
  },

  locationSection: {
    eyebrow: "Visítanos",
    titleHtml: "Aquí se come<br><em>con las manos.</em>",
    intro:
      "Estamos sobre Insurgentes, a dos calles del Parque Hundido. Llega con hambre y, si puedes, con compañía.",
    hoursLabel: "Horarios",
    addressLabel: "Dirección",
    paymentsLabel: "Métodos de pago",
    mapCta: "Abrir en Google Maps",
    whatsappCta: "Escríbenos por WhatsApp",
    whatsappMessage:
      "¡Hola! Quiero confirmar horarios y ubicación de Taquería El Tizón 📍",
    mapNote: "Toca el mapa para explorar la zona.",
  },

  footer: {
    note: "Tacos honestos, hechos al carbón y con el sazón del barrio.",
    copyright: `© ${new Date().getFullYear()} Taquería El Tizón. Todos los derechos reservados.`,
    madeWith: "Hecho con fuego, maíz y un poquito de chile.",
  },
};
