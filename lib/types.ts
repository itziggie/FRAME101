export type Role = "customer" | "creative" | "admin";

export type Medium = "photography" | "videography" | "both";

export type ProfileStatus =
  | "draft"
  | "pending_review"
  | "live"
  | "paused"
  | "rejected";

export type BookingStatus =
  | "requested"
  | "declined"
  | "cancelled"
  | "accepted"
  | "completed";

export type VerificationKind =
  | "identity"
  | "portfolio"
  | "business"
  | "email"
  | "phone";

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  avatarUrl?: string;
  phone?: string;
  emailVerifiedAt: string | null;
  locale: string;
  timezone: string;
  status: "active" | "disabled";
  roles: Role[];
  createdAt: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  kind: Medium;
  description: string;
  heroImageUrl: string;
  sortOrder: number;
  isActive: boolean;
};

export type Location = {
  id: string;
  slug: string;
  name: string;
  countryCode: string;
  adminArea?: string;
  isActive: boolean;
};

export type Faq = { question: string; answer: string };

export type CreativeProfile = {
  id: string;
  userId: string;
  slug: string;
  displayName: string;
  headline: string;
  about: string;
  profilePhotoUrl: string;
  heroMediaUrl: string;
  heroMediaType: "image" | "video";
  primaryLocationId: string;
  travelRadiusKm: number;
  travels: boolean;
  studioAvailable: boolean;
  droneAvailable: boolean;
  yearsExperience: number;
  startingPriceAmount: number;
  currency: string;
  responseRate: number;
  avgResponseMinutes: number;
  completedBookingsCount: number;
  ratingAvg: number;
  ratingCount: number;
  status: ProfileStatus;
  featuredUntil: string | null;
  publishedAt: string | null;
  categoryIds: string[];
  styleTags: string[];
  equipment: string[];
  faqs: Faq[];
  deliveryNote?: string;
  travelNote?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreativeService = {
  id: string;
  creativeId: string;
  categoryId: string;
  name: string;
  medium: Medium;
  description: string;
  isActive: boolean;
};

export type Package = {
  id: string;
  serviceId: string;
  creativeId: string;
  name: string;
  description: string;
  durationMinutes: number;
  priceAmount: number;
  currency: string;
  deliveryDays: number;
  inclusions: string[];
  isActive: boolean;
};

export type PortfolioCollection = {
  id: string;
  creativeId: string;
  categoryId?: string;
  title: string;
  description: string;
  coverItemId?: string;
  isPublished: boolean;
};

export type PortfolioItem = {
  id: string;
  collectionId: string;
  creativeId: string;
  mediaType: "image" | "video" | "reel";
  storagePath: string;
  caption: string;
  altText: string;
  isPublished: boolean;
};

export type AvailabilityBlock = {
  id: string;
  creativeId: string;
  date: string;
  kind: "unavailable" | "booked" | "hold";
  bookingId?: string;
};

export type AvailabilityRule = {
  id: string;
  creativeId: string;
  weekday: number;
  startMinute: number;
  endMinute: number;
};

export type VerificationCheck = {
  id: string;
  creativeId: string;
  kind: VerificationKind;
  status: "pending" | "verified" | "rejected";
  note?: string;
  decidedAt?: string;
};

export type Booking = {
  id: string;
  customerId: string;
  creativeId: string;
  conversationId?: string;
  serviceId: string;
  packageId: string;
  status: BookingStatus;
  scheduledDate: string;
  startTime: string;
  durationMinutes: number;
  timezone: string;
  venueName: string;
  venueAddress: string;
  requirements: string;
  declineReason?: string;
  currency: string;
  packageNameSnapshot: string;
  packagePriceAmount: number;
  inclusionsSnapshot: string[];
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type Conversation = {
  id: string;
  bookingId?: string;
  participantIds: string[];
  lastMessageAt: string;
  createdAt: string;
};

export type Message = {
  id: string;
  conversationId: string;
  senderId: string | null;
  kind: "text" | "system";
  body: string;
  createdAt: string;
};

export type ConversationRead = {
  conversationId: string;
  userId: string;
  lastReadAt: string;
};

export type Review = {
  id: string;
  bookingId: string;
  customerId: string;
  creativeId: string;
  overall: number;
  quality: number;
  communication: number;
  professionalism: number;
  value: number;
  punctuality: number;
  body: string;
  status: "published" | "hidden";
  creativeReply?: string;
  createdAt: string;
};

export type Favorite = {
  userId: string;
  creativeId: string;
  createdAt: string;
};

export type Notification = {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  href?: string;
  readAt: string | null;
  createdAt: string;
};

export type AuditEvent = {
  id: string;
  actorId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, string>;
  createdAt: string;
};

export type AppState = {
  users: User[];
  categories: Category[];
  locations: Location[];
  creatives: CreativeProfile[];
  services: CreativeService[];
  packages: Package[];
  collections: PortfolioCollection[];
  items: PortfolioItem[];
  availabilityBlocks: AvailabilityBlock[];
  availabilityRules: AvailabilityRule[];
  verifications: VerificationCheck[];
  bookings: Booking[];
  conversations: Conversation[];
  messages: Message[];
  reads: ConversationRead[];
  reviews: Review[];
  favorites: Favorite[];
  notifications: Notification[];
  audit: AuditEvent[];
};

export type SessionUser = {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  roles: Role[];
};

export type SearchQuery = {
  type?: Medium;
  location?: string;
  date?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  drone?: boolean;
  studio?: boolean;
  travel?: boolean;
  sort?: "recommended" | "rating" | "price_asc" | "price_desc";
};

export type CreativeCard = {
  id: string;
  slug: string;
  displayName: string;
  headline: string;
  about: string;
  profilePhotoUrl: string;
  coverImageUrl: string;
  locationName: string;
  locationSlug: string;
  specialty: string;
  ratingAvg: number;
  ratingCount: number;
  startingPriceAmount: number;
  currency: string;
  verified: boolean;
  featured: boolean;
  droneAvailable: boolean;
  studioAvailable: boolean;
  travels: boolean;
  mediums: Medium[];
  categorySlugs: string[];
};
