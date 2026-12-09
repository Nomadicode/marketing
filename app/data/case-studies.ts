import type { Locale } from '@/app/lib/site';
import type { CaseStudy, CaseStudyText } from '@/app/types/case-study';

export type CaseStudyEntry = Pick<
  CaseStudy,
  'slug' | 'imageUrl' | 'projectUrl'
> & {
  text: Record<Locale, CaseStudyText>;
};

// "Where we've gone" entries, shown in this order on the home page and /work.
// To add one, append an entry with both `en` and `es` text and push to main:
// the deploy workflow rebuilds the site. tests/case-studies.test.mjs checks
// slugs, lengths, URLs, and that both languages fill the same fields.
export const caseStudyEntries: CaseStudyEntry[] = [
  {
    slug: 'bible-rescue',
    imageUrl: '/bible-rescue.jpg',
    projectUrl: 'https://biblerescue.org',
    text: {
      en: {
        name: 'Bible Rescue',
        tag: 'Website redesign & nonprofit tools',
        blurb:
          "Rebuilt Bible Rescue's WordPress site with better search, simpler ordering, and tools for alerts and Bible submissions. Conversions rose 43% in eight months.",
        summary:
          'Bible Rescue preserves and shares records from family Bibles. It needed a current website and clearer ways for people to stay informed and contribute records.',
        started:
          'The organization needed to move beyond its WordPress site while making it easier to collect Bible records from the people who find them.',
        discovered:
          'The website needed to support the work, not just describe it: visitors needed a direct path to submit a Bible record and receive updates.',
        did: 'Led a full redesign off WordPress, added advanced search and a streamlined ordering flow, and built an alert system and a Bible intake form.',
        went: 'Conversions rose 43% over the eight months after launch, measured in Google Analytics, and people now have a direct way to follow the work and submit records.',
        nextStep: null,
        technical:
          'Rebuilt in React to replace WordPress, with search, ordering, alert sign-up, and record intake in one site. SEO was part of the rebuild, and conversions are tracked in Google Analytics.',
      },
      es: {
        name: 'Bible Rescue',
        tag: 'Rediseño web y herramientas para organizaciones sin ánimo de lucro',
        blurb:
          'Rehicimos el sitio de WordPress de Bible Rescue con mejor búsqueda, pedidos más sencillos y herramientas para alertas y envío de Biblias. Las conversiones subieron un 43 % en ocho meses.',
        summary:
          'Bible Rescue preserva y comparte registros de Biblias familiares. Necesitaba un sitio web actual y formas más claras para que la gente se mantuviera informada y aportara registros.',
        started:
          'La organización necesitaba dejar atrás su sitio de WordPress y, a la vez, facilitar la recopilación de registros de Biblias de las personas que las encuentran.',
        discovered:
          'El sitio tenía que apoyar el trabajo, no solo describirlo: los visitantes necesitaban un camino directo para enviar el registro de una Biblia y recibir novedades.',
        did: 'Lideramos un rediseño completo para salir de WordPress, añadimos búsqueda avanzada y un flujo de pedidos simplificado, y construimos un sistema de alertas y un formulario para recibir Biblias.',
        went: 'Las conversiones subieron un 43 % en los ocho meses posteriores al lanzamiento, según Google Analytics, y ahora la gente tiene una forma directa de seguir el trabajo y enviar registros.',
        nextStep: null,
        technical:
          'Reconstruido en React para reemplazar WordPress, con búsqueda, pedidos, suscripción a alertas y recepción de registros en un solo sitio. El SEO fue parte de la reconstrucción y las conversiones se miden en Google Analytics.',
      },
    },
  },
  {
    slug: 'easygiftlists',
    imageUrl: null,
    projectUrl: 'https://easygiftlists.com',
    text: {
      en: {
        name: 'EasyGiftLists',
        tag: 'Universal gift lists',
        blurb:
          'Wishlists, groups, and invitations that work with items from any store, on the web, iOS, and Android.',
        summary:
          'EasyGiftLists makes it simple to create and share a gift list with items from wherever they are found.',
        started:
          'Gift ideas rarely live at one retailer, but most registries and wish lists do.',
        discovered:
          'The useful version needed to keep the process simple without limiting where people could add items or shop.',
        did: "Built and launched one app for web, iOS, and Android, in English and Spanish: wishlists, profiles, groups, and invitations, with friends able to reserve items so gifts aren't doubled up.",
        went: 'A live product at easygiftlists.com. Public lists render on the server, so a shared link opens quickly for anyone, signed in or not.',
        nextStep: null,
        technical:
          'One Expo (React Native) codebase serves web, iOS, and Android, with Expo Router server rendering on Cloudflare Workers for public lists. The API is Django REST Framework on PostgreSQL. CI runs lint, type checks, unit tests, and accessibility checks before every deploy.',
      },
      es: {
        name: 'EasyGiftLists',
        tag: 'Listas de regalos universales',
        blurb:
          'Listas de deseos, grupos e invitaciones que funcionan con artículos de cualquier tienda, en la web, iOS y Android.',
        summary:
          'EasyGiftLists facilita crear y compartir una lista de regalos con artículos de donde sea que se encuentren.',
        started:
          'Las ideas de regalo rara vez están en una sola tienda, pero la mayoría de las listas de regalos y de deseos sí.',
        discovered:
          'La versión útil tenía que mantener el proceso simple sin limitar dónde la gente podía agregar artículos o comprar.',
        did: 'Construimos y lanzamos una sola app para web, iOS y Android, en inglés y español: listas de deseos, perfiles, grupos e invitaciones, y los amigos pueden reservar artículos para que no se repitan los regalos.',
        went: 'Un producto en funcionamiento en easygiftlists.com. Las listas públicas se generan en el servidor, así que un enlace compartido abre rápido para cualquiera, haya iniciado sesión o no.',
        nextStep: null,
        technical:
          'Una sola base de código en Expo (React Native) sirve web, iOS y Android, con renderizado en servidor de Expo Router sobre Cloudflare Workers para las listas públicas. La API es Django REST Framework sobre PostgreSQL. La CI ejecuta lint, verificación de tipos, pruebas unitarias y de accesibilidad antes de cada despliegue.',
      },
    },
  },
  {
    slug: 'nex',
    imageUrl: '/nex-icon.png',
    projectUrl: 'https://nexapp.com.co',
    text: {
      en: {
        name: 'Nex',
        tag: 'Local delivery & commerce',
        blurb:
          'A delivery and local-commerce platform for smaller Colombian towns, where orders still run on WhatsApp, phone calls, and cash.',
        summary:
          'Nex connects customers, local merchants, and delivery drivers in underserved Colombian municipalities, starting with Villagarzón, Putumayo.',
        started:
          'Local food orders often depended on WhatsApp, calls, and someone being available to respond.',
        discovered:
          'Merchants would only join if they could keep their habits. Delivery had to work without adopting inventory or a point of sale, and orders from the app, the web, and WhatsApp had to land in one shared workflow.',
        did: 'Built apps for customers, merchants, and drivers, plus an admin console, all on one order-and-delivery lifecycle with dispatch, notifications, and fee accounting.',
        went: 'Heading into a delivery pilot in Villagarzón, launching on the unified platform rather than splitting it up first.',
        nextStep:
          'Could grow to nearby Putumayo towns and bring local services such as mototaxis, movers, and barbers onto the same platform.',
        technical:
          'A Django API is the system of record, with React Native (Expo) apps for customers and drivers, a merchant app, and a web admin. Every delivery follows one state machine and one billing model, whatever channel the order came from.',
      },
      es: {
        name: 'Nex',
        tag: 'Domicilios y comercio local',
        blurb:
          'Una plataforma de domicilios y comercio local para pueblos pequeños de Colombia, donde los pedidos aún se hacen por WhatsApp, llamadas y en efectivo.',
        summary:
          'Nex conecta a clientes, comercios locales y domiciliarios en municipios colombianos poco atendidos, empezando por Villagarzón, Putumayo.',
        started:
          'Los pedidos de comida locales solían depender de WhatsApp, de llamadas y de que alguien estuviera disponible para responder.',
        discovered:
          'Los comercios solo se unirían si podían mantener sus costumbres. Los domicilios tenían que funcionar sin adoptar inventario ni un punto de venta, y los pedidos de la app, la web y WhatsApp tenían que llegar a un mismo flujo de trabajo.',
        did: 'Construimos apps para clientes, comercios y domiciliarios, además de una consola de administración, todo sobre un mismo ciclo de pedido y entrega con despacho, notificaciones y contabilidad de tarifas.',
        went: 'Rumbo a un piloto de domicilios en Villagarzón, lanzando sobre la plataforma unificada en lugar de dividirla primero.',
        nextStep:
          'Podría extenderse a pueblos cercanos del Putumayo e incorporar servicios locales como mototaxis, trasteos y barberías en la misma plataforma.',
        technical:
          'Una API en Django es el sistema central de registro, con apps en React Native (Expo) para clientes y domiciliarios, una app para comercios y un panel web de administración. Cada domicilio sigue una sola máquina de estados y un solo modelo de cobro, sin importar el canal del pedido.',
      },
    },
  },
  {
    slug: 'tripbraid',
    imageUrl: '/tripbraid-icon.svg',
    projectUrl: 'https://tripbraid.app',
    text: {
      en: {
        name: 'TripBraid',
        tag: 'Group travel planning',
        blurb:
          'Trip planning that checks whether everyone in the group can actually take the trip: budgets, passports, visas, and layovers included.',
        summary:
          'TripBraid helps a group find an affordable trip every traveler can take, organize it, and remember it afterward.',
        started:
          "A cheap fare isn't cheap if a companion can't use it. A U.S. layover can rule out a Colombian traveler without a visa, and most flight searches never mention it.",
        discovered:
          'The real cost is the whole journey: every leg, the ground transport between them, lodging, timing, and the documents each traveler needs.',
        did: 'Building the core planner first: trip planning, flight and hotel search, multi-city routes, and a basic itinerary.',
        went: 'In active development, focused on the core planning and search flow before anything else.',
        nextStep:
          'Could grow into a place to find a trip someone else loved, make it your own, and keep it afterward as a map and journal.',
        technical:
          'Django 5.2 and Django REST Framework on PostgreSQL with PostGIS for places, airports, and routes. The front end is Nuxt 4 with Tailwind and shadcn-vue, in English and Colombian Spanish.',
      },
      es: {
        name: 'TripBraid',
        tag: 'Planeación de viajes en grupo',
        blurb:
          'Planeación de viajes que verifica si todos en el grupo realmente pueden hacer el viaje: presupuesto, pasaportes, visas y escalas incluidos.',
        summary:
          'TripBraid ayuda a un grupo a encontrar un viaje asequible que todos puedan hacer, organizarlo y recordarlo después.',
        started:
          'Un tiquete barato no sirve si un acompañante no puede usarlo. Una escala en Estados Unidos puede descartar a un viajero colombiano sin visa, y la mayoría de los buscadores de vuelos ni lo mencionan.',
        discovered:
          'El costo real es el viaje completo: cada trayecto, el transporte terrestre entre ellos, el alojamiento, los horarios y los documentos que necesita cada viajero.',
        did: 'Estamos construyendo primero el planificador central: planeación del viaje, búsqueda de vuelos y hoteles, rutas por varias ciudades y un itinerario básico.',
        went: 'En desarrollo activo, enfocado en el flujo central de planeación y búsqueda antes que en cualquier otra cosa.',
        nextStep:
          'Podría convertirse en un lugar para encontrar un viaje que a otra persona le encantó, hacerlo tuyo y guardarlo después como mapa y diario.',
        technical:
          'Django 5.2 y Django REST Framework sobre PostgreSQL con PostGIS para lugares, aeropuertos y rutas. El front end es Nuxt 4 con Tailwind y shadcn-vue, en inglés y español de Colombia.',
      },
    },
  },
  {
    slug: 'tandem',
    imageUrl: '/tandem-icon.png',
    projectUrl: 'https://tandem.nomadicode.com',
    text: {
      en: {
        name: 'Tandem: Shared Budget',
        tag: 'Household budgeting',
        blurb:
          "A shared money app for couples that keeps one number current: what's free to spend until payday, in any currency.",
        summary:
          'Tandem is money for two. Add accounts, paychecks, and bills once, and it keeps a running answer to what you can both spend before the next paycheck.',
        started:
          'Couples living across two currencies, U.S. dollars and Colombian pesos, had no simple shared view of what they could actually spend.',
        discovered:
          'The useful answer was one number, not a spreadsheet, with each bill waiting for the paycheck that pays it so today never looks worse than it is.',
        did: 'Designed and built Tandem for web, iOS, and Android, in English and Spanish, with manual entry and no bank login required.',
        went: 'Live on the web with a free tier, and preparing for release on the App Store and Google Play.',
        nextStep: null,
        technical:
          'A Django REST Framework API hosted on Coolify, and one Expo app deployed to the web on Cloudflare Pages and to iOS and Android through EAS.',
      },
      es: {
        name: 'Tandem: presupuesto compartido',
        tag: 'Presupuesto del hogar',
        blurb:
          'Una app de dinero compartida para parejas que mantiene un número al día: lo que pueden gastar hasta el día de pago, en cualquier moneda.',
        summary:
          'Tandem es dinero para dos. Agregas tus cuentas, ingresos y pagos una vez, y mantiene al día cuánto pueden gastar entre los dos antes del próximo pago.',
        started:
          'Las parejas que viven entre dos monedas, dólares estadounidenses y pesos colombianos, no tenían una forma sencilla y compartida de ver cuánto podían gastar realmente.',
        discovered:
          'La respuesta útil era un solo número, no una hoja de cálculo, con cada pago esperando el ingreso que lo cubre, para que hoy nunca se vea peor de lo que es.',
        did: 'Diseñamos y construimos Tandem para web, iOS y Android, en inglés y español, con registro manual y sin necesidad de conectar el banco.',
        went: 'Disponible en la web con un plan gratuito, y preparándose para su lanzamiento en App Store y Google Play.',
        nextStep: null,
        technical:
          'Una API en Django REST Framework alojada en Coolify y una sola app en Expo, desplegada en la web con Cloudflare Pages y en iOS y Android mediante EAS.',
      },
    },
  },
  {
    slug: 'ventur',
    imageUrl: null,
    projectUrl: null,
    text: {
      en: {
        name: 'Ventur',
        tag: 'Event discovery for travelers',
        blurb:
          'An event-discovery app for travelers, designed, built, and marketed end to end, and shipped to both app stores.',
        summary:
          'Ventur helped travelers find out what was happening around them, wherever they landed.',
        started:
          'Travelers arriving somewhere new had no easy way to see the local events happening around them.',
        discovered:
          'Doing it solo meant owning every part of the product: design, development, store releases, and marketing.',
        did: 'Designed, built, and marketed the app independently, then shipped it to the App Store and Google Play.',
        went: 'A released app on both stores, and the end-to-end experience behind how we run projects today.',
        nextStep: null,
        technical: 'A Vue.js app packaged with Cordova for iOS and Android.',
      },
      es: {
        name: 'Ventur',
        tag: 'Descubrimiento de eventos para viajeros',
        blurb:
          'Una app para que los viajeros descubran eventos, diseñada, construida y promocionada de principio a fin, y publicada en ambas tiendas de apps.',
        summary:
          'Ventur ayudaba a los viajeros a descubrir qué estaba pasando a su alrededor, dondequiera que llegaran.',
        started:
          'Quien llegaba a un lugar nuevo no tenía una forma fácil de ver los eventos locales que ocurrían a su alrededor.',
        discovered:
          'Hacerlo en solitario significaba encargarse de cada parte del producto: diseño, desarrollo, publicación en las tiendas y marketing.',
        did: 'Diseñamos, construimos y promocionamos la app de forma independiente, y luego la publicamos en App Store y Google Play.',
        went: 'Una app publicada en ambas tiendas, y la experiencia de principio a fin detrás de cómo llevamos los proyectos hoy.',
        nextStep: null,
        technical:
          'Una app en Vue.js empaquetada con Cordova para iOS y Android.',
      },
    },
  },
];

export function getCaseStudies(locale: Locale): CaseStudy[] {
  return caseStudyEntries.map(({ text, ...entry }) => ({
    ...entry,
    ...text[locale],
  }));
}
