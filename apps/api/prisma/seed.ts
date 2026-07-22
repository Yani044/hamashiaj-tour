import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function img(id: string) {
  return `https://images.unsplash.com/photo-${id}?w=1200&q=80&auto=format&fit=crop`;
}

const MOUNTAIN = [
  "1500375592092-40eb2168fd21",
  "1506905925346-21bda4d32df4",
  "1476514525535-07fb3b4ae5f1",
  "1470770841072-f978cf4d019e",
  "1499856871958-5b9627545d1a",
  "1544620347-c4fd4a3d5957",
  "1445019980597-93fa8acb246c",
];
const BEACH = [
  "1507525428034-b723cf961d3e",
  "1519046904884-53103b34b206",
  "1520250497591-112f2f40a3f4",
  "1483683804023-6ccdb62f86ef",
  "1554774853-719586f82d77",
  "1602002418082-a4443e081dd1",
  "1477587458883-47145ed94245",
  "1489515217757-5fd1be406fef",
];
const CITY = [
  "1571003123894-1f0594d2b5d9",
  "1526772662000-3f88f10405ff",
  "1540202404-a2f29016b523",
  "1573843981267-be1999ff37cd",
  "1531572753322-ad063cecc140",
];
const HOTEL = [
  "1512918728675-ed5a9ecdebfd",
  "1493246507139-91e8fad9978e",
  "1518684079-3c830dcef090",
  "1552465011-b4e21bf6e79a",
  "1546456073-92b9f0a8d413",
];
const ADVENTURE = [
  "1533105079780-92b9be482077",
  "1544644181-1484b3fdfc62",
  "1523906834658-6e24ef2386f9",
  "1502920917128-1aa500764cbd",
  "1540541338287-41700207dee6",
  "1494783367193-149034c05e8f",
  "1470071459604-3b5ec3a7fe05",
];

function imageSet(pool: string[], offset: number, count = 3) {
  return Array.from({ length: count }, (_, i) => {
    const id = pool[(offset + i) % pool.length]!;
    return {
      url: img(id),
      publicId: `seed/${id}`,
      order: i,
      isMain: i === 0,
    };
  });
}

async function main() {
  // ── Admin ────────────────────────────────────────────────
  const adminPasswordHash = await bcrypt.hash("Admin123!", 10);
  await prisma.user.upsert({
    where: { email: "admin@hamashiajtour.com" },
    update: {},
    create: {
      email: "admin@hamashiajtour.com",
      passwordHash: adminPasswordHash,
      name: "Administrador Hamashiaj Tour",
      role: "ADMIN",
    },
  });

  // ── Destinos ─────────────────────────────────────────────
  const destinationsData = [
    { slug: "bariloche", name: "Bariloche", country: "Argentina", province: "Río Negro", city: "San Carlos de Bariloche", description: "Lagos, montañas y chocolate en la Patagonia.", order: 1 },
    { slug: "cancun", name: "Cancún", country: "México", province: "Quintana Roo", city: "Cancún", description: "Playas caribeñas y cultura maya.", order: 2 },
    { slug: "mendoza", name: "Mendoza", country: "Argentina", province: "Mendoza", city: "Mendoza", description: "Bodegas, vinos y la cordillera de los Andes.", order: 3 },
    { slug: "salta", name: "Salta", country: "Argentina", province: "Salta", city: "Salta", description: "Quebradas de colores y cultura del norte argentino.", order: 4 },
    { slug: "ushuaia", name: "Ushuaia", country: "Argentina", province: "Tierra del Fuego", city: "Ushuaia", description: "La ciudad más austral del mundo, fin del mundo.", order: 5 },
    { slug: "iguazu", name: "Iguazú", country: "Argentina", province: "Misiones", city: "Puerto Iguazú", description: "Las Cataratas del Iguazú, una de las 7 maravillas naturales.", order: 6 },
    { slug: "buenos-aires", name: "Buenos Aires", country: "Argentina", province: "Ciudad Autónoma de Buenos Aires", city: "Buenos Aires", description: "Tango, arquitectura europea y la vida porteña.", order: 7 },
    { slug: "mar-del-plata", name: "Mar del Plata", country: "Argentina", province: "Buenos Aires", city: "Mar del Plata", description: "La ciudad feliz, playas y costa atlántica.", order: 8 },
    { slug: "rio-de-janeiro", name: "Río de Janeiro", country: "Brasil", province: "Río de Janeiro", city: "Río de Janeiro", description: "Cristo Redentor, Copacabana y carnaval todo el año.", order: 9 },
    { slug: "punta-cana", name: "Punta Cana", country: "República Dominicana", province: "La Altagracia", city: "Punta Cana", description: "Playas de arena blanca y resorts todo incluido en el Caribe.", order: 10 },
  ] as const;

  const destinations: Record<string, Awaited<ReturnType<typeof prisma.destination.upsert>>> = {};
  for (const d of destinationsData) {
    destinations[d.slug] = await prisma.destination.upsert({
      where: { slug: d.slug },
      update: {},
      create: { ...d, featured: true },
    });
  }

  // ── Categorías (alojamientos) ───────────────────────────
  const categoriesData = [
    { slug: "hotel", name: "Hotel" },
    { slug: "cabana", name: "Cabaña" },
    { slug: "apart-hotel", name: "Apart Hotel" },
    { slug: "hostel", name: "Hostel" },
    { slug: "resort", name: "Resort" },
    { slug: "estancia", name: "Estancia" },
    { slug: "departamento", name: "Departamento" },
    { slug: "bungalow", name: "Bungalow" },
    { slug: "posada", name: "Posada" },
    { slug: "lodge", name: "Lodge" },
  ] as const;

  const categories: Record<string, Awaited<ReturnType<typeof prisma.category.upsert>>> = {};
  for (const c of categoriesData) {
    categories[c.slug] = await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: { name: c.name, slug: c.slug, appliesTo: "ACCOMMODATION" },
    });
  }

  // ── Servicios / amenities ────────────────────────────────
  const servicesData = [
    { id: "seed-service-wifi", name: "WiFi gratis", icon: "wifi" },
    { id: "seed-service-pool", name: "Pileta", icon: "pool" },
    { id: "seed-service-breakfast", name: "Desayuno incluido", icon: "coffee" },
    { id: "seed-service-parking", name: "Estacionamiento", icon: "car" },
    { id: "seed-service-ac", name: "Aire acondicionado", icon: "wind" },
    { id: "seed-service-heating", name: "Calefacción", icon: "flame" },
    { id: "seed-service-pet", name: "Pet friendly", icon: "paw-print" },
    { id: "seed-service-gym", name: "Gimnasio", icon: "dumbbell" },
    { id: "seed-service-spa", name: "Spa", icon: "sparkles" },
    { id: "seed-service-garage", name: "Cochera cubierta", icon: "warehouse" },
  ] as const;

  const services: Record<string, Awaited<ReturnType<typeof prisma.service.upsert>>> = {};
  for (const s of servicesData) {
    services[s.id] = await prisma.service.upsert({
      where: { id: s.id },
      update: {},
      create: s,
    });
  }
  const amenity = (...ids: string[]) => ({ connect: ids.map((id) => ({ id: services[id]!.id })) });

  // ── Alojamientos ─────────────────────────────────────────
  const accommodationsData = [
    {
      slug: "cabanas-del-lago", name: "Cabañas del Lago", destination: "bariloche", category: "cabana",
      description: "Cabañas frente al lago Nahuel Huapi, ideales para familias.", address: "Av. Bustillo Km 5, Bariloche",
      lat: -41.1456, lng: -71.4356, roomCount: 8, maxCapacity: 6, basePrice: 85000, featured: true,
      amenities: ["seed-service-wifi", "seed-service-pool"], images: imageSet(MOUNTAIN, 0),
      policies: "No se admiten mascotas. Cancelación gratuita hasta 48hs antes.",
    },
    {
      slug: "hotel-nahuel-huapi", name: "Hotel Nahuel Huapi", destination: "bariloche", category: "hotel",
      description: "Hotel 4 estrellas en el centro cívico de Bariloche, a metros del lago.", address: "Centro Cívico, Bariloche",
      lat: -41.1335, lng: -71.3103, roomCount: 40, maxCapacity: 3, basePrice: 92000, featured: true,
      amenities: ["seed-service-wifi", "seed-service-breakfast", "seed-service-gym", "seed-service-heating"], images: imageSet(HOTEL, 0),
      policies: "Check-in desde las 14hs. Cancelación gratuita hasta 72hs antes.",
    },
    {
      slug: "apart-cordillera", name: "Apart Cordillera", destination: "bariloche", category: "apart-hotel",
      description: "Apart cabañas con vista a la cordillera, cocina equipada.", address: "Circuito Chico, Bariloche",
      lat: -41.1, lng: -71.5, roomCount: 12, maxCapacity: 4, basePrice: 68000, featured: false,
      amenities: ["seed-service-wifi", "seed-service-heating", "seed-service-parking"], images: imageSet(MOUNTAIN, 2),
      policies: "Mascotas permitidas con consulta previa.",
    },
    {
      slug: "bodega-boutique-mendoza", name: "Bodega Boutique Mendoza", destination: "mendoza", category: "lodge",
      description: "Alojamiento boutique dentro de una bodega, rodeado de viñedos.", address: "Ruta del Vino, Luján de Cuyo, Mendoza",
      lat: -33.03, lng: -68.87, roomCount: 10, maxCapacity: 2, basePrice: 110000, featured: true,
      amenities: ["seed-service-wifi", "seed-service-pool", "seed-service-spa", "seed-service-breakfast"], images: imageSet(MOUNTAIN, 4),
      policies: "No se admiten mascotas. Cancelación gratuita hasta 5 días antes.",
    },
    {
      slug: "hostel-andino-salta", name: "Hostel Andino Salta", destination: "salta", category: "hostel",
      description: "Hostel céntrico y económico, ideal para mochileros.", address: "Balcarce 400, Salta",
      lat: -24.7859, lng: -65.4117, roomCount: 20, maxCapacity: 8, basePrice: 22000, featured: false,
      amenities: ["seed-service-wifi", "seed-service-breakfast"], images: imageSet(CITY, 0),
      policies: "Ambientes compartidos. Sin cancelación luego de reservado.",
    },
    {
      slug: "resort-fin-del-mundo", name: "Resort Fin del Mundo", destination: "ushuaia", category: "resort",
      description: "Resort con vista al Canal de Beagle y actividades incluidas.", address: "Av. Perito Moreno, Ushuaia",
      lat: -54.8019, lng: -68.303, roomCount: 60, maxCapacity: 4, basePrice: 135000, featured: true,
      amenities: ["seed-service-wifi", "seed-service-spa", "seed-service-gym", "seed-service-heating", "seed-service-breakfast"], images: imageSet(MOUNTAIN, 5),
      policies: "Cancelación gratuita hasta 10 días antes por temporada alta.",
    },
    {
      slug: "cataratas-lodge", name: "Cataratas Lodge", destination: "iguazu", category: "lodge",
      description: "Lodge en plena selva misionera, a 5 minutos del Parque Nacional Iguazú.", address: "Ruta 12, Puerto Iguazú",
      lat: -25.6667, lng: -54.4333, roomCount: 25, maxCapacity: 4, basePrice: 98000, featured: true,
      amenities: ["seed-service-wifi", "seed-service-pool", "seed-service-ac"], images: imageSet(ADVENTURE, 0),
      policies: "No se admiten mascotas por reserva natural circundante.",
    },
    {
      slug: "hotel-obelisco-ba", name: "Hotel Obelisco BA", destination: "buenos-aires", category: "hotel",
      description: "Hotel boutique a metros del Obelisco, en pleno microcentro porteño.", address: "Av. Corrientes 900, CABA",
      lat: -34.6037, lng: -58.3816, roomCount: 55, maxCapacity: 3, basePrice: 78000, featured: false,
      amenities: ["seed-service-wifi", "seed-service-breakfast", "seed-service-gym", "seed-service-garage"], images: imageSet(CITY, 1),
      policies: "Check-out hasta las 11hs. Cancelación gratuita hasta 48hs antes.",
    },
    {
      slug: "departamento-frente-al-mar", name: "Departamento Frente al Mar", destination: "mar-del-plata", category: "departamento",
      description: "Departamento de 2 ambientes con balcón y vista directa al mar.", address: "Av. Peralta Ramos 3200, Mar del Plata",
      lat: -38.0023, lng: -57.5575, roomCount: 1, maxCapacity: 5, basePrice: 54000, featured: false,
      amenities: ["seed-service-wifi", "seed-service-ac", "seed-service-garage"], images: imageSet(BEACH, 2),
      policies: "Estadía mínima de 2 noches en temporada alta.",
    },
    {
      slug: "estancia-la-colorada", name: "Estancia La Colorada", destination: "salta", category: "estancia",
      description: "Estancia tradicional del norte argentino con actividades de campo incluidas.", address: "Valles Calchaquíes, Salta",
      lat: -25.1, lng: -66.0, roomCount: 15, maxCapacity: 4, basePrice: 105000, featured: true,
      amenities: ["seed-service-wifi", "seed-service-pool", "seed-service-breakfast", "seed-service-pet"], images: imageSet(MOUNTAIN, 6),
      policies: "Incluye pensión completa. Cancelación gratuita hasta 7 días antes.",
    },
  ] as const;

  const accommodations: Record<string, Awaited<ReturnType<typeof prisma.accommodation.upsert>>> = {};
  for (const a of accommodationsData) {
    accommodations[a.slug] = await prisma.accommodation.upsert({
      where: { slug: a.slug },
      update: {},
      create: {
        name: a.name,
        slug: a.slug,
        description: a.description,
        address: a.address,
        lat: a.lat,
        lng: a.lng,
        roomCount: a.roomCount,
        maxCapacity: a.maxCapacity,
        checkInTime: "14:00",
        checkOutTime: "10:00",
        policies: a.policies,
        basePrice: a.basePrice,
        status: "PUBLISHED",
        featured: a.featured,
        destinationId: destinations[a.destination]!.id,
        categoryId: categories[a.category]!.id,
        amenities: amenity(...a.amenities),
        images: { create: a.images },
      },
    });
  }

  // ── Excursiones ──────────────────────────────────────────
  const excursionsData = [
    { slug: "trekking-cerro-catedral", name: "Trekking Cerro Catedral", destination: "bariloche", description: "Excursión de medio día con vistas panorámicas de los lagos.", duration: "6 horas", includes: ["Guía bilingüe", "Transporte", "Snack"], excludes: ["Almuerzo", "Equipo de trekking"], departurePoint: "Terminal de ómnibus, Bariloche", price: 25000, featured: true, images: imageSet(ADVENTURE, 0) },
    { slug: "navegacion-nahuel-huapi", name: "Navegación Lago Nahuel Huapi", destination: "bariloche", description: "Paseo en catamarán por el lago con parada en Isla Victoria.", duration: "8 horas", includes: ["Navegación", "Guía", "Almuerzo"], excludes: ["Bebidas"], departurePoint: "Puerto Pañuelo, Bariloche", price: 42000, featured: true, images: imageSet(MOUNTAIN, 1) },
    { slug: "bodega-cata-mendoza", name: "Bodega y Cata de Vinos", destination: "mendoza", description: "Visita a bodegas boutique con degustación de vinos de altura.", duration: "5 horas", includes: ["Transporte", "Cata en 3 bodegas", "Guía especializado"], excludes: ["Compras personales"], departurePoint: "Hotel en Mendoza capital", price: 38000, featured: true, images: imageSet(MOUNTAIN, 3) },
    { slug: "aconcagua-trekking", name: "Trekking Base Aconcagua", destination: "mendoza", description: "Caminata hasta Confluencia, a los pies del Aconcagua.", duration: "1 día completo", includes: ["Guía de montaña", "Transporte", "Equipo de seguridad"], excludes: ["Almuerzo"], departurePoint: "Parque Provincial Aconcagua", price: 55000, featured: false, images: imageSet(MOUNTAIN, 5) },
    { slug: "tren-a-las-nubes", name: "Tren a las Nubes", destination: "salta", description: "Recorrido en tren por el viaducto La Polvorilla, a más de 4200 msnm.", duration: "12 horas", includes: ["Ticket de tren", "Guía", "Desayuno"], excludes: ["Almuerzo", "Cena"], departurePoint: "Estación Salta", price: 62000, featured: true, images: imageSet(MOUNTAIN, 2) },
    { slug: "quebrada-humahuaca", name: "Quebrada de Humahuaca Full Day", destination: "salta", description: "Recorrido por Purmamarca, Tilcara y Humahuaca.", duration: "11 horas", includes: ["Transporte", "Guía", "Entradas"], excludes: ["Comidas"], departurePoint: "Hotel en Salta capital", price: 34000, featured: false, images: imageSet(ADVENTURE, 3) },
    { slug: "canal-beagle", name: "Navegación Canal de Beagle", destination: "ushuaia", description: "Navegación hasta el Faro Les Éclaireurs y colonias de lobos marinos.", duration: "4 horas", includes: ["Navegación", "Guía naturalista"], excludes: ["Bebidas"], departurePoint: "Muelle Turístico, Ushuaia", price: 29000, featured: true, images: imageSet(MOUNTAIN, 4) },
    { slug: "garganta-del-diablo", name: "Gran Aventura + Garganta del Diablo", destination: "iguazu", description: "Circuito completo por las Cataratas del Iguazú, lado argentino.", duration: "7 horas", includes: ["Entradas al parque", "Safari náutico", "Guía"], excludes: ["Almuerzo"], departurePoint: "Puerto Iguazú centro", price: 48000, featured: true, images: imageSet(ADVENTURE, 1) },
    { slug: "city-tour-buenos-aires", name: "City Tour Buenos Aires", destination: "buenos-aires", description: "Recorrido por San Telmo, La Boca, Recoleta y Puerto Madero.", duration: "5 horas", includes: ["Transporte", "Guía bilingüe"], excludes: ["Entradas a museos"], departurePoint: "Hotel en CABA", price: 27000, featured: false, images: imageSet(CITY, 2) },
    { slug: "snorkel-isla-mujeres", name: "Snorkel en Isla Mujeres", destination: "cancun", description: "Excursión en catamarán con snorkel en arrecifes de coral.", duration: "8 horas", includes: ["Transporte", "Equipo de snorkel", "Almuerzo", "Bebidas"], excludes: ["Fotos submarinas"], departurePoint: "Zona Hotelera, Cancún", price: 45000, featured: true, images: imageSet(BEACH, 3) },
  ] as const;

  const excursions: Record<string, Awaited<ReturnType<typeof prisma.excursion.upsert>>> = {};
  for (const e of excursionsData) {
    excursions[e.slug] = await prisma.excursion.upsert({
      where: { slug: e.slug },
      update: {},
      create: {
        name: e.name,
        slug: e.slug,
        description: e.description,
        duration: e.duration,
        includes: [...e.includes],
        excludes: [...e.excludes],
        departurePoint: e.departurePoint,
        schedule: "08:00 hs",
        price: e.price,
        status: "PUBLISHED",
        featured: e.featured,
        destinationId: destinations[e.destination]!.id,
        images: { create: e.images },
      },
    });
  }

  // ── Viajes grupales ──────────────────────────────────────
  const groupTripsData = [
    { slug: "salida-grupal-cancun-2027", name: "Salida grupal a Cancún", destination: "cancun", departureDate: "2027-02-10", returnDate: "2027-02-17", minPax: 10, maxPax: 30, availableSlots: 18, hotelInfo: "Hotel Riu Cancún, all inclusive", transportInfo: "Vuelo directo + traslados", coordinator: "Juliana Pérez", price: 950000, featured: true, images: imageSet(BEACH, 0) },
    { slug: "salida-grupal-bariloche-invierno", name: "Salida grupal a Bariloche Invierno", destination: "bariloche", departureDate: "2027-07-15", returnDate: "2027-07-22", minPax: 15, maxPax: 40, availableSlots: 25, hotelInfo: "Hotel Nahuel Huapi", transportInfo: "Micro cama ejecutivo", coordinator: "Martín Gómez", price: 620000, featured: true, images: imageSet(MOUNTAIN, 0) },
    { slug: "salida-grupal-salta-jujuy", name: "Salida grupal a Salta y Jujuy", destination: "salta", departureDate: "2026-09-05", returnDate: "2026-09-12", minPax: 12, maxPax: 35, availableSlots: 20, hotelInfo: "Hoteles 3 y 4 estrellas", transportInfo: "Vuelo + transporte terrestre", coordinator: "Lucía Fernández", price: 540000, featured: true, images: imageSet(MOUNTAIN, 2) },
    { slug: "salida-grupal-rio-carnaval", name: "Salida grupal a Río de Janeiro Carnaval", destination: "rio-de-janeiro", departureDate: "2027-02-08", returnDate: "2027-02-15", minPax: 15, maxPax: 40, availableSlots: 30, hotelInfo: "Hotel Copacabana Palace Área", transportInfo: "Vuelo directo", coordinator: "Pedro Silva", price: 1150000, featured: true, images: imageSet(CITY, 1) },
    { slug: "salida-grupal-punta-cana", name: "Salida grupal a Punta Cana", destination: "punta-cana", departureDate: "2027-01-20", returnDate: "2027-01-27", minPax: 10, maxPax: 30, availableSlots: 22, hotelInfo: "Resort all inclusive 5 estrellas", transportInfo: "Vuelo directo + traslados", coordinator: "Juliana Pérez", price: 1080000, featured: false, images: imageSet(BEACH, 4) },
    { slug: "salida-grupal-iguazu-finde", name: "Salida grupal a Iguazú Fin de Semana Largo", destination: "iguazu", departureDate: "2026-10-09", returnDate: "2026-10-12", minPax: 10, maxPax: 35, availableSlots: 28, hotelInfo: "Cataratas Lodge", transportInfo: "Vuelo + traslados", coordinator: "Martín Gómez", price: 380000, featured: false, images: imageSet(ADVENTURE, 2) },
    { slug: "salida-grupal-mendoza-vendimia", name: "Salida grupal a Mendoza Vendimia", destination: "mendoza", departureDate: "2027-03-01", returnDate: "2027-03-06", minPax: 12, maxPax: 30, availableSlots: 15, hotelInfo: "Bodega Boutique Mendoza", transportInfo: "Vuelo + transfer bodegas", coordinator: "Lucía Fernández", price: 495000, featured: true, images: imageSet(MOUNTAIN, 4) },
    { slug: "salida-grupal-ushuaia-verano", name: "Salida grupal a Ushuaia Verano", destination: "ushuaia", departureDate: "2027-01-05", returnDate: "2027-01-12", minPax: 10, maxPax: 25, availableSlots: 12, hotelInfo: "Resort Fin del Mundo", transportInfo: "Vuelo directo", coordinator: "Pedro Silva", price: 710000, featured: false, images: imageSet(MOUNTAIN, 5) },
    { slug: "salida-grupal-mar-del-plata-verano", name: "Salida grupal a Mar del Plata Verano", destination: "mar-del-plata", departureDate: "2027-01-15", returnDate: "2027-01-22", minPax: 15, maxPax: 45, availableSlots: 35, hotelInfo: "Hoteles frente al mar", transportInfo: "Micro cama ejecutivo", coordinator: "Juliana Pérez", price: 320000, featured: false, images: imageSet(BEACH, 5) },
    { slug: "salida-grupal-buenos-aires-tango", name: "Salida grupal a Buenos Aires Tango", destination: "buenos-aires", departureDate: "2026-11-10", returnDate: "2026-11-14", minPax: 8, maxPax: 25, availableSlots: 16, hotelInfo: "Hotel Obelisco BA", transportInfo: "Traslados incluidos", coordinator: "Martín Gómez", price: 290000, featured: true, images: imageSet(CITY, 3) },
  ] as const;

  const groupTrips: Record<string, Awaited<ReturnType<typeof prisma.groupTrip.upsert>>> = {};
  for (const g of groupTripsData) {
    groupTrips[g.slug] = await prisma.groupTrip.upsert({
      where: { slug: g.slug },
      update: {},
      create: {
        name: g.name,
        slug: g.slug,
        minPax: g.minPax,
        maxPax: g.maxPax,
        availableSlots: g.availableSlots,
        departureDate: new Date(g.departureDate),
        returnDate: new Date(g.returnDate),
        hotelInfo: g.hotelInfo,
        transportInfo: g.transportInfo,
        coordinatorName: g.coordinator,
        price: g.price,
        status: "OPEN",
        featured: g.featured,
        destinationId: destinations[g.destination]!.id,
        images: { create: g.images },
      },
    });
  }

  // ── Paquetes ─────────────────────────────────────────────
  const packagesData = [
    { slug: "paquete-cancun-todo-incluido", name: "Cancún Todo Incluido", destination: "cancun", isInternational: true, hotelInfo: "Hotel 4 estrellas frente al mar", transportInfo: "Vuelo + traslados aeropuerto-hotel", duration: "7 noches", servicesIncluded: ["Desayuno", "Traslados", "Seguro de viaje"], requiredDocs: "Pasaporte vigente con 6 meses de validez.", price: 780000, featured: true, images: imageSet(BEACH, 1), itinerary: [{ title: "Llegada", description: "Traslado al hotel y check-in." }, { title: "Día libre", description: "Día libre en la playa." }] },
    { slug: "paquete-punta-cana-all-inclusive", name: "Punta Cana All Inclusive", destination: "punta-cana", isInternational: true, hotelInfo: "Resort 5 estrellas all inclusive", transportInfo: "Vuelo directo + traslados", duration: "8 noches", servicesIncluded: ["Todo incluido", "Traslados", "Seguro de viaje"], requiredDocs: "Pasaporte vigente.", price: 1120000, featured: true, images: imageSet(BEACH, 5), itinerary: [{ title: "Llegada", description: "Check-in en el resort." }, { title: "Excursión opcional", description: "Catamarán a Isla Saona (no incluida)." }] },
    { slug: "paquete-rio-de-janeiro-carnaval", name: "Río de Janeiro Carnaval", destination: "rio-de-janeiro", isInternational: true, hotelInfo: "Hotel en Copacabana", transportInfo: "Vuelo + traslados", duration: "6 noches", servicesIncluded: ["Desayuno", "City tour", "Traslados"], requiredDocs: "Pasaporte vigente.", price: 990000, featured: true, images: imageSet(CITY, 0), itinerary: [{ title: "Llegada", description: "Traslado al hotel." }, { title: "Cristo Redentor", description: "Excursión al Corcovado." }] },
    { slug: "paquete-bariloche-full", name: "Bariloche Full", destination: "bariloche", isInternational: false, hotelInfo: "Hotel Nahuel Huapi", transportInfo: "Vuelo + traslados", duration: "5 noches", servicesIncluded: ["Desayuno", "Circuito Chico", "Traslados"], requiredDocs: "DNI vigente.", price: 410000, featured: true, images: imageSet(MOUNTAIN, 1), itinerary: [{ title: "Llegada", description: "Check-in y tarde libre." }, { title: "Circuito Chico", description: "Excursión panorámica de día completo." }] },
    { slug: "paquete-salta-colores-del-norte", name: "Salta, Colores del Norte", destination: "salta", isInternational: false, hotelInfo: "Hotel en Salta capital", transportInfo: "Vuelo + transporte terrestre", duration: "6 noches", servicesIncluded: ["Desayuno", "Excursión Quebrada de Humahuaca", "Traslados"], requiredDocs: "DNI vigente.", price: 460000, featured: false, images: imageSet(MOUNTAIN, 3), itinerary: [{ title: "Llegada", description: "Recepción y check-in." }, { title: "Quebrada de Humahuaca", description: "Full day por Purmamarca y Tilcara." }] },
    { slug: "paquete-mendoza-vinos-montanas", name: "Mendoza, Vinos y Montañas", destination: "mendoza", isInternational: false, hotelInfo: "Bodega Boutique Mendoza", transportInfo: "Vuelo + traslados", duration: "4 noches", servicesIncluded: ["Desayuno", "Cata de vinos", "Traslados"], requiredDocs: "DNI vigente.", price: 395000, featured: true, images: imageSet(MOUNTAIN, 6), itinerary: [{ title: "Llegada", description: "Check-in en la bodega." }, { title: "Ruta del Vino", description: "Visita a 3 bodegas con degustación." }] },
    { slug: "paquete-iguazu-aventura", name: "Iguazú Aventura", destination: "iguazu", isInternational: false, hotelInfo: "Cataratas Lodge", transportInfo: "Vuelo + traslados", duration: "3 noches", servicesIncluded: ["Desayuno", "Entradas al parque", "Traslados"], requiredDocs: "DNI vigente.", price: 340000, featured: false, images: imageSet(ADVENTURE, 4), itinerary: [{ title: "Llegada", description: "Check-in y tarde libre." }, { title: "Gran Aventura", description: "Circuito completo por las cataratas." }] },
    { slug: "paquete-ushuaia-fin-del-mundo", name: "Ushuaia, Fin del Mundo", destination: "ushuaia", isInternational: false, hotelInfo: "Resort Fin del Mundo", transportInfo: "Vuelo + traslados", duration: "5 noches", servicesIncluded: ["Desayuno", "Navegación Canal de Beagle", "Traslados"], requiredDocs: "DNI vigente.", price: 580000, featured: false, images: imageSet(MOUNTAIN, 4), itinerary: [{ title: "Llegada", description: "Check-in en el resort." }, { title: "Parque Nacional Tierra del Fuego", description: "Excursión de día completo." }] },
    { slug: "paquete-buenos-aires-tango-experience", name: "Buenos Aires Tango Experience", destination: "buenos-aires", isInternational: false, hotelInfo: "Hotel Obelisco BA", transportInfo: "Traslados incluidos", duration: "3 noches", servicesIncluded: ["Desayuno", "Show de tango", "City tour"], requiredDocs: "DNI vigente.", price: 260000, featured: false, images: imageSet(CITY, 4), itinerary: [{ title: "Llegada", description: "Check-in y city tour." }, { title: "Noche de tango", description: "Show y cena en San Telmo." }] },
    { slug: "paquete-mar-del-plata-verano", name: "Mar del Plata Verano", destination: "mar-del-plata", isInternational: false, hotelInfo: "Departamento Frente al Mar", transportInfo: "Traslados incluidos", duration: "7 noches", servicesIncluded: ["Ropa de cama", "Limpieza semanal"], requiredDocs: "DNI vigente.", price: 300000, featured: true, images: imageSet(BEACH, 6), itinerary: [{ title: "Llegada", description: "Check-in en el departamento." }, { title: "Día de playa", description: "Día libre en la costa." }] },
  ] as const;

  const packages: Record<string, Awaited<ReturnType<typeof prisma.package.upsert>>> = {};
  for (const p of packagesData) {
    packages[p.slug] = await prisma.package.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        isInternational: p.isInternational,
        hotelInfo: p.hotelInfo,
        transportInfo: p.transportInfo,
        duration: p.duration,
        servicesIncluded: [...p.servicesIncluded],
        requiredDocs: p.requiredDocs,
        price: p.price,
        status: "PUBLISHED",
        featured: p.featured,
        destinationId: destinations[p.destination]!.id,
        images: { create: p.images },
        itineraryDays: {
          create: p.itinerary.map((day, i) => ({ dayNumber: i + 1, title: day.title, description: day.description })),
        },
      },
    });
  }

  // ── Promociones ──────────────────────────────────────────
  const promotionsData = [
    { title: "20% OFF en Bariloche", discountLabel: "20% OFF", description: "Descuento especial en Cabañas del Lago para estadías de 4 noches o más.", accommodation: "cabanas-del-lago" },
    { title: "Cancún antes del invierno", discountLabel: "15% OFF", description: "Aprovechá el paquete a Cancún con precio de temporada baja.", pkg: "paquete-cancun-todo-incluido" },
    { title: "Últimos lugares Río Carnaval", discountLabel: "Cupos limitados", description: "Quedan pocos lugares para la salida grupal al carnaval de Río.", groupTrip: "salida-grupal-rio-carnaval" },
    { title: "Excursión + almuerzo gratis", discountLabel: "Promo 2x1", description: "Llevá un acompañante gratis en la navegación por el Nahuel Huapi.", excursion: "navegacion-nahuel-huapi" },
    { title: "Vendimia en Mendoza", discountLabel: "10% OFF", description: "Descuento por reserva anticipada para la temporada de vendimia.", pkg: "paquete-mendoza-vinos-montanas" },
    { title: "Semana en Punta Cana", discountLabel: "3 noches gratis", description: "Reservá 7 noches y sumá 3 noches adicionales sin cargo.", groupTrip: "salida-grupal-punta-cana" },
    { title: "Salta con desayuno incluido", discountLabel: "Beneficio extra", description: "Desayuno de cortesía todos los días de tu estadía.", accommodation: "hostel-andino-salta" },
    { title: "Iguazú en fin de semana largo", discountLabel: "12% OFF", description: "Aprovechá el próximo fin de semana largo con descuento especial.", groupTrip: "salida-grupal-iguazu-finde" },
    { title: "Ushuaia todo el año", discountLabel: "8% OFF", description: "Descuento en el Resort Fin del Mundo para reservas con 60 días de anticipación.", accommodation: "resort-fin-del-mundo" },
    { title: "Tango porteño", discountLabel: "1 noche gratis", description: "Reservá el paquete Tango Experience y sumá una noche extra sin cargo.", pkg: "paquete-buenos-aires-tango-experience" },
  ] as const;

  const now = new Date();
  const startDate = new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000);
  const endDate = new Date(now.getTime() + 75 * 24 * 60 * 60 * 1000);

  for (const promo of promotionsData) {
    const fk = promo.accommodation
      ? { accommodationId: accommodations[promo.accommodation]!.id }
      : promo.excursion
        ? { excursionId: excursions[promo.excursion]!.id }
        : promo.groupTrip
          ? { groupTripId: groupTrips[promo.groupTrip]!.id }
          : { packageId: packages[promo.pkg!]!.id };

    await prisma.promotion.create({
      data: {
        title: promo.title,
        discountLabel: promo.discountLabel,
        description: promo.description,
        startDate,
        endDate,
        active: true,
        ...fk,
      },
    });
  }

  // ── Opiniones ────────────────────────────────────────────
  const reviewsData = [
    { authorName: "Carla Rodríguez", authorEmail: "carla.r@example.com", rating: 5, comment: "Las cabañas son hermosas, vista al lago espectacular. Volvería sin dudar.", accommodation: "cabanas-del-lago" },
    { authorName: "Fernando Díaz", authorEmail: "fernando.d@example.com", rating: 4, comment: "Muy buena ubicación, atención excelente del personal.", accommodation: "hotel-nahuel-huapi" },
    { authorName: "Sofía Martínez", authorEmail: "sofia.m@example.com", rating: 5, comment: "La bodega es un lugar mágico, la cata de vinos increíble.", accommodation: "bodega-boutique-mendoza" },
    { authorName: "Diego Torres", authorEmail: "diego.t@example.com", rating: 5, comment: "El trekking superó mis expectativas, el guía muy profesional.", excursion: "trekking-cerro-catedral" },
    { authorName: "Valentina López", authorEmail: "valentina.l@example.com", rating: 4, comment: "Excelente paseo en catamarán, aunque el almuerzo podría mejorar.", excursion: "navegacion-nahuel-huapi" },
    { authorName: "Nicolás Fernández", authorEmail: "nicolas.f@example.com", rating: 5, comment: "El Tren a las Nubes es una experiencia única, totalmente recomendable.", excursion: "tren-a-las-nubes" },
    { authorName: "Agustina Romero", authorEmail: "agustina.r@example.com", rating: 5, comment: "La organización del viaje grupal a Cancún fue impecable de principio a fin.", groupTrip: "salida-grupal-cancun-2027" },
    { authorName: "Tomás Suárez", authorEmail: "tomas.s@example.com", rating: 4, comment: "Muy buena coordinación, el hotel cumplió con lo prometido.", groupTrip: "salida-grupal-bariloche-invierno" },
    { authorName: "Camila Acosta", authorEmail: "camila.a@example.com", rating: 5, comment: "El paquete a Cancún todo incluido no tuvo ninguna sorpresa, todo tal cual contratado.", pkg: "paquete-cancun-todo-incluido" },
    { authorName: "Lucas Ferreyra", authorEmail: "lucas.f@example.com", rating: 5, comment: "Bariloche Full fue la mejor decisión para nuestras vacaciones familiares.", pkg: "paquete-bariloche-full" },
    { authorName: "Milagros Castro", authorEmail: "milagros.c@example.com", rating: 4, comment: "Muy lindo el lodge, cerca de todo, aunque el WiFi era lento.", accommodation: "cataratas-lodge" },
    { authorName: "Ezequiel Molina", authorEmail: "ezequiel.m@example.com", rating: 5, comment: "Las cataratas nos dejaron sin palabras, la excursión Gran Aventura vale totalmente la pena.", excursion: "garganta-del-diablo" },
  ] as const;

  for (const r of reviewsData) {
    const fk = r.accommodation
      ? { accommodationId: accommodations[r.accommodation]!.id }
      : r.excursion
        ? { excursionId: excursions[r.excursion]!.id }
        : r.groupTrip
          ? { groupTripId: groupTrips[r.groupTrip]!.id }
          : { packageId: packages[r.pkg!]!.id };

    await prisma.review.create({
      data: {
        authorName: r.authorName,
        authorEmail: r.authorEmail,
        rating: r.rating,
        comment: r.comment,
        approved: true,
        ...fk,
      },
    });
  }

  // ── Consultas ────────────────────────────────────────────
  const inquiriesData = [
    { productType: "ACCOMMODATION" as const, productLabel: "Cabañas del Lago", accommodation: "cabanas-del-lago", customerName: "Rocío Benítez", customerPhone: "5492944123456", passengers: 4, status: "NEW" as const, message: "Hola, quería consultar disponibilidad para el fin de semana largo de octubre." },
    { productType: "EXCURSION" as const, productLabel: "Trekking Cerro Catedral", excursion: "trekking-cerro-catedral", customerName: "Ignacio Paz", customerPhone: "5492944654321", passengers: 2, status: "CONTACTED" as const, message: "¿Tienen salidas los días de semana también?" },
    { productType: "GROUP_TRIP" as const, productLabel: "Salida grupal a Cancún", groupTrip: "salida-grupal-cancun-2027", customerName: "Brenda Ríos", customerPhone: "5491133445566", passengers: 2, status: "NEW" as const, message: "Quiero reservar 2 lugares, ¿qué formas de pago aceptan?" },
    { productType: "PACKAGE" as const, productLabel: "Bariloche Full", pkg: "paquete-bariloche-full", customerName: "Santiago Vega", customerPhone: "5491144556677", passengers: 3, status: "CLOSED" as const, message: "Ya reservamos, gracias por la atención." },
    { productType: "ACCOMMODATION" as const, productLabel: "Resort Fin del Mundo", accommodation: "resort-fin-del-mundo", customerName: "Paula Giménez", customerPhone: "5492901112233", passengers: 2, status: "NEW" as const, message: "¿El resort tiene actividades para chicos?" },
    { productType: "EXCURSION" as const, productLabel: "Tren a las Nubes", excursion: "tren-a-las-nubes", customerName: "Matías Ojeda", customerPhone: "5493876543210", passengers: 5, status: "CONTACTED" as const, message: "Somos un grupo de 5, ¿hacen descuento?" },
    { productType: "PACKAGE" as const, productLabel: "Punta Cana All Inclusive", pkg: "paquete-punta-cana-all-inclusive", customerName: "Florencia Suárez", customerPhone: "5491155667788", passengers: 2, status: "NEW" as const, message: "Consulto por fechas disponibles para enero." },
    { productType: "GROUP_TRIP" as const, productLabel: "Salida grupal a Salta y Jujuy", groupTrip: "salida-grupal-salta-jujuy", customerName: "Federico Luna", customerPhone: "5493874445566", passengers: 4, status: "CONTACTED" as const, message: "¿El micro tiene wifi y baño a bordo?" },
  ] as const;

  for (const i of inquiriesData) {
    const fk = i.accommodation
      ? { accommodationId: accommodations[i.accommodation]!.id }
      : i.excursion
        ? { excursionId: excursions[i.excursion]!.id }
        : i.groupTrip
          ? { groupTripId: groupTrips[i.groupTrip]!.id }
          : { packageId: packages[i.pkg!]!.id };

    await prisma.inquiry.create({
      data: {
        productType: i.productType,
        productLabel: i.productLabel,
        customerName: i.customerName,
        customerPhone: i.customerPhone,
        passengers: i.passengers,
        status: i.status,
        message: i.message,
        sentVia: "WHATSAPP",
        ...fk,
      },
    });
  }

  // ── Configuración ────────────────────────────────────────
  await prisma.siteConfig.upsert({
    where: { key: "whatsapp_phone" },
    update: {},
    create: { key: "whatsapp_phone", value: "5490000000000" },
  });

  console.log("Seed completado.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
