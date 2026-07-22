import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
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

  const bariloche = await prisma.destination.upsert({
    where: { slug: "bariloche" },
    update: {},
    create: {
      name: "Bariloche",
      slug: "bariloche",
      country: "Argentina",
      province: "Río Negro",
      city: "San Carlos de Bariloche",
      description: "Lagos, montañas y chocolate en la Patagonia.",
      featured: true,
      order: 1,
    },
  });

  const cancun = await prisma.destination.upsert({
    where: { slug: "cancun" },
    update: {},
    create: {
      name: "Cancún",
      slug: "cancun",
      country: "México",
      province: "Quintana Roo",
      city: "Cancún",
      description: "Playas caribeñas y cultura maya.",
      featured: true,
      order: 2,
    },
  });

  const hotelCategory = await prisma.category.upsert({
    where: { slug: "hotel" },
    update: {},
    create: { name: "Hotel", slug: "hotel", appliesTo: "ACCOMMODATION" },
  });

  const wifi = await prisma.service.upsert({
    where: { id: "seed-service-wifi" },
    update: {},
    create: { id: "seed-service-wifi", name: "WiFi gratis", icon: "wifi" },
  });
  const pool = await prisma.service.upsert({
    where: { id: "seed-service-pool" },
    update: {},
    create: { id: "seed-service-pool", name: "Pileta", icon: "pool" },
  });

  await prisma.accommodation.upsert({
    where: { slug: "cabanas-del-lago" },
    update: {},
    create: {
      name: "Cabañas del Lago",
      slug: "cabanas-del-lago",
      description: "Cabañas frente al lago Nahuel Huapi, ideales para familias.",
      address: "Av. Bustillo Km 5, Bariloche",
      lat: -41.1456,
      lng: -71.4356,
      roomCount: 8,
      maxCapacity: 6,
      checkInTime: "14:00",
      checkOutTime: "10:00",
      policies: "No se admiten mascotas. Cancelación gratuita hasta 48hs antes.",
      basePrice: 85000,
      status: "PUBLISHED",
      featured: true,
      destinationId: bariloche.id,
      categoryId: hotelCategory.id,
      amenities: { connect: [{ id: wifi.id }, { id: pool.id }] },
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e", publicId: "seed/cabanas-1", order: 0, isMain: true },
        ],
      },
    },
  });

  await prisma.excursion.upsert({
    where: { slug: "trekking-cerro-catedral" },
    update: {},
    create: {
      name: "Trekking Cerro Catedral",
      slug: "trekking-cerro-catedral",
      description: "Excursión de medio día con vistas panorámicas de los lagos.",
      duration: "6 horas",
      includes: ["Guía bilingüe", "Transporte", "Snack"],
      excludes: ["Almuerzo", "Equipo de trekking"],
      departurePoint: "Terminal de ómnibus, Bariloche",
      schedule: "08:00 hs",
      price: 25000,
      status: "PUBLISHED",
      featured: true,
      destinationId: bariloche.id,
    },
  });

  await prisma.groupTrip.upsert({
    where: { slug: "salida-grupal-cancun-2027" },
    update: {},
    create: {
      name: "Salida grupal a Cancún",
      slug: "salida-grupal-cancun-2027",
      minPax: 10,
      maxPax: 30,
      availableSlots: 18,
      departureDate: new Date("2027-02-10"),
      returnDate: new Date("2027-02-17"),
      hotelInfo: "Hotel Riu Cancún, all inclusive",
      transportInfo: "Vuelo directo + traslados",
      coordinatorName: "Juliana Pérez",
      price: 950000,
      status: "OPEN",
      featured: true,
      destinationId: cancun.id,
    },
  });

  await prisma.package.upsert({
    where: { slug: "paquete-cancun-todo-incluido" },
    update: {},
    create: {
      name: "Cancún Todo Incluido",
      slug: "paquete-cancun-todo-incluido",
      isInternational: true,
      hotelInfo: "Hotel 4 estrellas frente al mar",
      transportInfo: "Vuelo + traslados aeropuerto-hotel",
      duration: "7 noches",
      servicesIncluded: ["Desayuno", "Traslados", "Seguro de viaje"],
      requiredDocs: "Pasaporte vigente con 6 meses de validez.",
      price: 780000,
      status: "PUBLISHED",
      featured: true,
      destinationId: cancun.id,
      itineraryDays: {
        create: [
          { dayNumber: 1, title: "Llegada", description: "Traslado al hotel y check-in." },
          { dayNumber: 2, title: "Día libre", description: "Día libre en la playa." },
        ],
      },
    },
  });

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
