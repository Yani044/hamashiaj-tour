export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  province: string | null;
  city: string | null;
  description: string | null;
  imageUrl: string | null;
  featured: boolean;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  appliesTo: string;
}

export interface Service {
  id: string;
  name: string;
  icon: string | null;
}

export interface ProductImage {
  id: string;
  url: string;
  order: number;
  isMain: boolean;
}

export interface Season {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  priceModifier: string;
}

export interface CalendarDay {
  id: string;
  date: string;
  status: "AVAILABLE" | "BOOKED" | "BLOCKED";
  priceOverride: string | null;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Accommodation {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  roomCount: number | null;
  maxCapacity: number | null;
  checkInTime: string | null;
  checkOutTime: string | null;
  policies: string | null;
  basePrice: string;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  featured: boolean;
  destination: Destination;
  category: Category | null;
  amenities: Service[];
  images: ProductImage[];
  seasons: Season[];
  calendarDays: CalendarDay[];
  reviews: Review[];
}

export type AccommodationSummary = Pick<
  Accommodation,
  "id" | "name" | "slug" | "basePrice" | "destination" | "images" | "featured"
>;

export type AdminAccommodation = Omit<Accommodation, "seasons" | "calendarDays" | "reviews">;

export interface Excursion {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  duration: string | null;
  includes: string[];
  excludes: string[];
  departurePoint: string | null;
  schedule: string | null;
  price: string;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  featured: boolean;
  destination: Destination;
  images: ProductImage[];
  calendarDays: CalendarDay[];
  reviews: Review[];
}

export type ExcursionSummary = Pick<Excursion, "id" | "name" | "slug" | "price" | "destination" | "images" | "featured">;

export type AdminExcursion = Omit<Excursion, "calendarDays" | "reviews">;

export interface ItineraryDay {
  id: string;
  dayNumber: number;
  title: string;
  description: string | null;
}

export interface GroupTrip {
  id: string;
  name: string;
  slug: string;
  minPax: number | null;
  maxPax: number | null;
  availableSlots: number;
  departureDate: string;
  returnDate: string;
  hotelInfo: string | null;
  transportInfo: string | null;
  coordinatorName: string | null;
  price: string;
  status: "OPEN" | "FULL" | "CLOSED";
  featured: boolean;
  destination: Destination;
  images: ProductImage[];
  itineraryDays: ItineraryDay[];
  reviews: Review[];
}

export type GroupTripSummary = Pick<
  GroupTrip,
  "id" | "name" | "slug" | "price" | "destination" | "images" | "featured" | "departureDate"
>;

export type AdminGroupTrip = Omit<GroupTrip, "reviews">;

export interface Package {
  id: string;
  name: string;
  slug: string;
  isInternational: boolean;
  hotelInfo: string | null;
  transportInfo: string | null;
  duration: string | null;
  servicesIncluded: string[];
  requiredDocs: string | null;
  price: string;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  featured: boolean;
  destination: Destination;
  images: ProductImage[];
  itineraryDays: ItineraryDay[];
  includedExcursions: Pick<Excursion, "id" | "name" | "slug">[];
  reviews: Review[];
}

export type PackageSummary = Pick<
  Package,
  "id" | "name" | "slug" | "price" | "destination" | "images" | "featured" | "isInternational"
>;

export type AdminPackage = Omit<Package, "reviews">;

interface LinkedProductRef {
  name: string;
  slug: string;
}

export interface AdminReview {
  id: string;
  authorName: string;
  authorEmail: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
  accommodationId: string | null;
  excursionId: string | null;
  groupTripId: string | null;
  packageId: string | null;
  accommodation: LinkedProductRef | null;
  excursion: LinkedProductRef | null;
  groupTrip: LinkedProductRef | null;
  package: LinkedProductRef | null;
}

export interface Promotion {
  id: string;
  title: string;
  description: string | null;
  discountLabel: string | null;
  imageUrl: string | null;
  startDate: string;
  endDate: string;
  active: boolean;
  accommodationId: string | null;
  excursionId: string | null;
  groupTripId: string | null;
  packageId: string | null;
  accommodation: LinkedProductRef | null;
  excursion: LinkedProductRef | null;
  groupTrip: LinkedProductRef | null;
  package: LinkedProductRef | null;
}
