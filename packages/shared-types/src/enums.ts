export const ProductType = {
  ACCOMMODATION: "ACCOMMODATION",
  EXCURSION: "EXCURSION",
  GROUP_TRIP: "GROUP_TRIP",
  PACKAGE: "PACKAGE",
} as const;
export type ProductType = (typeof ProductType)[keyof typeof ProductType];

export const PublishStatus = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  HIDDEN: "HIDDEN",
} as const;
export type PublishStatus = (typeof PublishStatus)[keyof typeof PublishStatus];

export const CalendarDayStatus = {
  AVAILABLE: "AVAILABLE",
  BOOKED: "BOOKED",
  BLOCKED: "BLOCKED",
} as const;
export type CalendarDayStatus = (typeof CalendarDayStatus)[keyof typeof CalendarDayStatus];

export const GroupTripStatus = {
  OPEN: "OPEN",
  FULL: "FULL",
  CLOSED: "CLOSED",
} as const;
export type GroupTripStatus = (typeof GroupTripStatus)[keyof typeof GroupTripStatus];

export const InquiryStatus = {
  NEW: "NEW",
  CONTACTED: "CONTACTED",
  CLOSED: "CLOSED",
} as const;
export type InquiryStatus = (typeof InquiryStatus)[keyof typeof InquiryStatus];

export const UserRole = {
  CLIENTE: "CLIENTE",
  ADMIN: "ADMIN",
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const CategoryAppliesTo = {
  ACCOMMODATION: "ACCOMMODATION",
  EXCURSION: "EXCURSION",
  GROUP_TRIP: "GROUP_TRIP",
  PACKAGE: "PACKAGE",
} as const;
export type CategoryAppliesTo = (typeof CategoryAppliesTo)[keyof typeof CategoryAppliesTo];
