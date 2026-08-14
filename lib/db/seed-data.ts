import { hashSync } from "bcryptjs";
import { egp, market } from "@/lib/config/market";
import type { AppState, Category, CreativeProfile, Location, User } from "@/lib/types";

export const DEMO_PASSWORD = "Frame123!";
export const SEED_VERSION = 2;

const passwordHash = hashSync(DEMO_PASSWORD, 8);
const createdAt = "2026-03-01T10:00:00.000Z";

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories: Category[] = [
  { id: "cat_weddings", slug: "weddings", name: "Weddings", kind: "both", description: "Ceremony, breakfast, and the quiet in-between.", heroImageUrl: img("photo-1519741497674-611481863552"), sortOrder: 1, isActive: true },
  { id: "cat_engagements", slug: "engagements", name: "Engagements", kind: "photography", description: "Portraits before the day — unhurried and close.", heroImageUrl: img("photo-1522673607200-164d1b6ce486"), sortOrder: 2, isActive: true },
  { id: "cat_corporate", slug: "corporate-events", name: "Corporate events", kind: "both", description: "Rooms, speakers, and the energy of a well-run evening.", heroImageUrl: img("photo-1511578314322-379afb476865"), sortOrder: 3, isActive: true },
  { id: "cat_conferences", slug: "conferences", name: "Conferences", kind: "both", description: "Stages, audiences, and the work happening off-script.", heroImageUrl: img("photo-1540575467063-178a50c2df87"), sortOrder: 4, isActive: true },
  { id: "cat_startup", slug: "startup-demo-days", name: "Startup / demo days", kind: "both", description: "Pitches, product, and the faces behind the deck.", heroImageUrl: img("photo-1559136555-9303baea8ebd"), sortOrder: 5, isActive: true },
  { id: "cat_brand", slug: "brand-events", name: "Brand events", kind: "both", description: "Launches and gatherings with a point of view.", heroImageUrl: img("photo-1492684223066-81342ee5ff30"), sortOrder: 6, isActive: true },
  { id: "cat_product", slug: "product", name: "Product photography", kind: "photography", description: "Objects lit with patience and intent.", heroImageUrl: img("photo-1523275335684-37898b6baf30"), sortOrder: 7, isActive: true },
  { id: "cat_realestate", slug: "real-estate", name: "Real estate", kind: "photography", description: "Rooms that feel lived in, not staged to death.", heroImageUrl: img("photo-1600596542815-ffad4c1539a9"), sortOrder: 8, isActive: true },
  { id: "cat_social", slug: "social-content", name: "Social content", kind: "both", description: "Stills and short films for the feeds that matter.", heroImageUrl: img("photo-1611162616475-46b635cb6868"), sortOrder: 9, isActive: true },
  { id: "cat_portraits", slug: "portraits", name: "Portraits", kind: "photography", description: "People, simply and well.", heroImageUrl: img("photo-1531746020798-e6953c6e8e04"), sortOrder: 10, isActive: true },
  { id: "cat_reels", slug: "short-form-video", name: "Short-form video", kind: "videography", description: "Reels and films cut for attention, not noise.", heroImageUrl: img("photo-1492691527719-9d1e07e534b4"), sortOrder: 11, isActive: true },
  { id: "cat_drone", slug: "drone", name: "Drone", kind: "both", description: "Air, land, and the line between them.", heroImageUrl: img("photo-1473968512647-3e447244af8f"), sortOrder: 12, isActive: true },
];

export const locations: Location[] = [
  { id: "loc_cairo", slug: "cairo", name: "Cairo", countryCode: "EG", adminArea: "Cairo", isActive: true },
  { id: "loc_alexandria", slug: "alexandria", name: "Alexandria", countryCode: "EG", adminArea: "Alexandria", isActive: true },
  { id: "loc_giza", slug: "giza", name: "Giza", countryCode: "EG", adminArea: "Giza", isActive: true },
];

function user(partial: Omit<User, "passwordHash" | "locale" | "timezone" | "status" | "createdAt" | "emailVerifiedAt"> & { emailVerifiedAt?: string | null }): User {
  return {
    passwordHash,
    locale: market.locale,
    timezone: market.timezone,
    status: "active",
    createdAt,
    emailVerifiedAt: partial.emailVerifiedAt ?? createdAt,
    ...partial,
  };
}

const users: User[] = [
  user({ id: "user_admin", email: "admin@frame.test", fullName: "Priya Shah", roles: ["admin", "customer"], avatarUrl: img("photo-1573496359142-b8d87734a5a2", 400) }),
  user({ id: "user_amelia", email: "amelia@frame.test", fullName: "Amelia Hart", roles: ["customer"], avatarUrl: img("photo-1544005313-94ddf0286df2", 400) }),
  user({ id: "user_james", email: "james@frame.test", fullName: "James Okoye", roles: ["customer"], avatarUrl: img("photo-1506794778202-cad84cf45f1d", 400) }),
  user({ id: "user_sofia", email: "sofia@frame.test", fullName: "Sofia Lane", roles: ["creative", "customer"], avatarUrl: img("photo-1524504388940-b1c1722653e1", 400) }),
  user({ id: "user_marcus", email: "marcus@frame.test", fullName: "Marcus Chen", roles: ["creative"], avatarUrl: img("photo-1507003211169-0a1dd7228f2d", 400) }),
  user({ id: "user_elena", email: "elena@frame.test", fullName: "Elena Voss", roles: ["creative"], avatarUrl: img("photo-1534528741775-53994a69daeb", 400) }),
  user({ id: "user_jamesh", email: "hartley@frame.test", fullName: "James Hartley", roles: ["creative"], avatarUrl: img("photo-1472099645785-5658abf4ff4e", 400) }),
  user({ id: "user_aisha", email: "aisha@frame.test", fullName: "Aisha Rahman", roles: ["creative"], avatarUrl: img("photo-1487412720507-e7ab37603c6f", 400) }),
  user({ id: "user_tom", email: "tom@frame.test", fullName: "Tom Brennan", roles: ["creative"], avatarUrl: img("photo-1500648767791-00dcc994a43e", 400) }),
  user({ id: "user_camille", email: "camille@frame.test", fullName: "Camille Dubois", roles: ["creative"], avatarUrl: img("photo-1488426862026-3ee34a7d66df", 400) }),
  user({ id: "user_noah", email: "noah@frame.test", fullName: "Noah Okonkwo", roles: ["creative"], avatarUrl: img("photo-1506277886165-e6a6f2850b98", 400) }),
  user({ id: "user_henrik", email: "henrik@frame.test", fullName: "Henrik Larsen", roles: ["creative"], avatarUrl: img("photo-1519085360753-af0119f7cbe7", 400) }),
  user({ id: "user_maya", email: "maya@frame.test", fullName: "Maya Okada", roles: ["creative"], avatarUrl: img("photo-1529626455594-4ff0802cfb7e", 400) }),
  user({ id: "user_owen", email: "owen@frame.test", fullName: "Owen Fraser", roles: ["creative"], avatarUrl: img("photo-1492562080023-ab3db95bfbce", 400) }),
  user({ id: "user_pending", email: "newcreative@frame.test", fullName: "Lila Grant", roles: ["creative"], avatarUrl: img("photo-1494790108377-be9c29b29330", 400) }),
];

type CreativeSeed = {
  userId: string;
  slug: string;
  displayName: string;
  headline: string;
  about: string;
  photo: string;
  hero: string;
  locationId: string;
  categories: string[];
  styles: string[];
  equipment: string[];
  years: number;
  price: number;
  rating: number;
  reviews: number;
  bookings: number;
  response: number;
  minutes: number;
  drone?: boolean;
  studio?: boolean;
  featured?: boolean;
  status?: CreativeProfile["status"];
  travelNote?: string;
  deliveryNote?: string;
  faqs?: { question: string; answer: string }[];
};

function profile(seed: CreativeSeed): CreativeProfile {
  return {
    id: `cre_${seed.slug}`,
    userId: seed.userId,
    slug: seed.slug,
    displayName: seed.displayName,
    headline: seed.headline,
    about: seed.about,
    profilePhotoUrl: seed.photo,
    heroMediaUrl: seed.hero,
    heroMediaType: "image",
    primaryLocationId: seed.locationId,
    travelRadiusKm: 80,
    travels: true,
    studioAvailable: Boolean(seed.studio),
    droneAvailable: Boolean(seed.drone),
    yearsExperience: seed.years,
    startingPriceAmount: seed.price,
    currency: market.currency,
    responseRate: seed.response,
    avgResponseMinutes: seed.minutes,
    completedBookingsCount: seed.bookings,
    ratingAvg: seed.rating,
    ratingCount: seed.reviews,
    status: seed.status ?? "live",
    featuredUntil: seed.featured ? "2027-01-01T00:00:00.000Z" : null,
    publishedAt: seed.status === "pending_review" ? null : createdAt,
    categoryIds: seed.categories,
    styleTags: seed.styles,
    equipment: seed.equipment,
    faqs: seed.faqs ?? [
      { question: "Do you travel?", answer: "Yes, within my stated radius. Further afield by arrangement." },
      { question: "When will we see the work?", answer: "A preview within the package window, then the full gallery." },
    ],
    travelNote: seed.travelNote ?? "Travel included within 80km of my base. Beyond that, a simple day rate for time on the road.",
    deliveryNote: seed.deliveryNote ?? "Edited gallery delivered as a private online collection.",
    createdAt,
    updatedAt: createdAt,
  };
}

const creativeSeeds: CreativeSeed[] = [
  {
    userId: "user_sofia",
    slug: "sofia-lane",
    displayName: "Sofia Lane",
    headline: "Wedding photographer — documentary, Cairo",
    about: "I photograph weddings the way they actually feel: the held breath before the doors open, the uncle who cannot sit still, the last dance when the shoes are off. My work is quiet, close, and unposed. Couples who hire me usually want to be in the day, not performing it.",
    photo: img("photo-1524504388940-b1c1722653e1", 600),
    hero: img("photo-1519741497674-611481863552"),
    locationId: "loc_cairo",
    categories: ["cat_weddings", "cat_engagements", "cat_portraits"],
    styles: ["documentary", "editorial", "film-like"],
    equipment: ["Leica M11", "35mm / 50mm", "Available light"],
    years: 9,
    price: egp(15000),
    rating: 4.9,
    reviews: 28,
    bookings: 64,
    response: 98,
    minutes: 42,
    featured: true,
    studio: true,
  },
  {
    userId: "user_marcus",
    slug: "marcus-chen",
    displayName: "Marcus Chen",
    headline: "Corporate & documentary videographer",
    about: "I make films for companies that still believe a room full of people is more interesting than a motion-graphics sting. Conferences, demo days, brand films — shot with a documentary eye and finished so they can live on a stage or a phone.",
    photo: img("photo-1507003211169-0a1dd7228f2d", 600),
    hero: img("photo-1492691527719-9d1e07e534b4"),
    locationId: "loc_cairo",
    categories: ["cat_corporate", "cat_conferences", "cat_startup", "cat_reels", "cat_drone"],
    styles: ["documentary", "cinematic"],
    equipment: ["Sony FX3", "Gimbal", "Drone (A2 CofC)"],
    years: 11,
    price: egp(18000),
    rating: 4.8,
    reviews: 19,
    bookings: 41,
    response: 94,
    minutes: 70,
    drone: true,
    featured: true,
  },
  {
    userId: "user_elena",
    slug: "elena-voss",
    displayName: "Elena Voss",
    headline: "Portrait & brand photographer",
    about: "Portraits for people who dislike having their photograph taken. I work slowly, usually in natural light, and I am more interested in how someone holds themselves than in a perfect smile.",
    photo: img("photo-1534528741775-53994a69daeb", 600),
    hero: img("photo-1531746020798-e6953c6e8e04"),
    locationId: "loc_cairo",
    categories: ["cat_portraits", "cat_brand", "cat_social"],
    styles: ["minimal", "editorial"],
    equipment: ["Canon R5", "85mm", "Studio strobes"],
    years: 7,
    price: egp(2500),
    rating: 4.9,
    reviews: 33,
    bookings: 88,
    response: 99,
    minutes: 25,
    studio: true,
  },
  {
    userId: "user_jamesh",
    slug: "james-hartley",
    displayName: "James Hartley",
    headline: "Corporate events, Alexandria",
    about: "I cover the unglamorous excellence of a good event: registration, the keynote that overruns, the handshake that actually matters. Based in Alexandria, I work along the coast and up to Cairo when the brief is right.",
    photo: img("photo-1472099645785-5658abf4ff4e", 600),
    hero: img("photo-1511578314322-379afb476865"),
    locationId: "loc_alexandria",
    categories: ["cat_corporate", "cat_conferences", "cat_brand"],
    styles: ["reportage", "clean"],
    equipment: ["2× Canon R6", "24–70 / 70–200"],
    years: 14,
    price: egp(8000),
    rating: 4.7,
    reviews: 22,
    bookings: 110,
    response: 91,
    minutes: 80,
  },
  {
    userId: "user_aisha",
    slug: "aisha-rahman",
    displayName: "Aisha Rahman",
    headline: "Real estate & interiors",
    about: "Property photography for agencies who are tired of wide-angle circus rooms. I shoot houses as if someone thoughtful lives there — which, usually, they do.",
    photo: img("photo-1487412720507-e7ab37603c6f", 600),
    hero: img("photo-1600596542815-ffad4c1539a9"),
    locationId: "loc_cairo",
    categories: ["cat_realestate", "cat_product"],
    styles: ["architectural", "bright"],
    equipment: ["Tilt-shift", "Flash blending", "Matterport on request"],
    years: 8,
    price: egp(1800),
    rating: 4.8,
    reviews: 41,
    bookings: 210,
    response: 97,
    minutes: 30,
  },
  {
    userId: "user_tom",
    slug: "tom-brennan",
    displayName: "Tom Brennan",
    headline: "Product & still-life, Alexandria",
    about: "I photograph objects until they look inevitable. Cosmetics, objects, small-batch goods — usually in studio, occasionally on location if the light is better there than here.",
    photo: img("photo-1500648767791-00dcc994a43e", 600),
    hero: img("photo-1505740420928-5e560c06d30e"),
    locationId: "loc_alexandria",
    categories: ["cat_product", "cat_brand"],
    styles: ["still-life", "precise"],
    equipment: ["Phase One", "Profoto", "Table-top studio"],
    years: 12,
    price: egp(3500),
    rating: 4.9,
    reviews: 16,
    bookings: 54,
    response: 88,
    minutes: 120,
    studio: true,
  },
  {
    userId: "user_camille",
    slug: "camille-dubois",
    displayName: "Camille Dubois",
    headline: "Fashion-led brand photography",
    about: "Campaigns and lookbooks with an editorial spine. I came up in magazines and still shoot as if the page has to hold when you close the laptop.",
    photo: img("photo-1488426862026-3ee34a7d66df", 600),
    hero: img("photo-1469334031218-e382a71b716b"),
    locationId: "loc_cairo",
    categories: ["cat_brand", "cat_portraits", "cat_social"],
    styles: ["editorial", "bold"],
    equipment: ["Medium format", "Prime set"],
    years: 10,
    price: egp(9000),
    rating: 4.8,
    reviews: 14,
    bookings: 37,
    response: 90,
    minutes: 55,
    featured: true,
  },
  {
    userId: "user_noah",
    slug: "noah-okonkwo",
    displayName: "Noah Okonkwo",
    headline: "Aerial & landscape, Giza",
    about: "Drone and stills for places that deserve a wider frame — estates, coasts, infrastructure, films that need air. Licensed, insured, and uninterested in the same three drone moves you have already seen.",
    photo: img("photo-1506277886165-e6a6f2850b98", 600),
    hero: img("photo-1473968512647-3e447244af8f"),
    locationId: "loc_giza",
    categories: ["cat_drone", "cat_realestate", "cat_reels"],
    styles: ["aerial", "cinematic"],
    equipment: ["DJI Inspire", "A2 CofC", "ND set"],
    years: 6,
    price: egp(4500),
    rating: 4.7,
    reviews: 18,
    bookings: 49,
    response: 93,
    minutes: 60,
    drone: true,
  },
  {
    userId: "user_henrik",
    slug: "henrik-larsen",
    displayName: "Henrik Larsen",
    headline: "Conference photographer",
    about: "I photograph conferences as if they were theatre: light, timing, the speaker who finally says the true sentence. Fast turnaround, discreet on the floor.",
    photo: img("photo-1519085360753-af0119f7cbe7", 600),
    hero: img("photo-1505373877841-8d25f7d46678"),
    locationId: "loc_alexandria",
    categories: ["cat_conferences", "cat_corporate", "cat_startup"],
    styles: ["reportage", "clean"],
    equipment: ["Silent shutters", "Long glass", "On-site edit station"],
    years: 16,
    price: egp(10000),
    rating: 4.6,
    reviews: 27,
    bookings: 140,
    response: 86,
    minutes: 95,
  },
  {
    userId: "user_maya",
    slug: "maya-okada",
    displayName: "Maya Okada",
    headline: "Engagements & elopements",
    about: "Small days, long walks, weather that does not care about the Pinterest board. I work with couples who would rather be outside than in a ballroom.",
    photo: img("photo-1529626455594-4ff0802cfb7e", 600),
    hero: img("photo-1522673607200-164d1b6ce486"),
    locationId: "loc_giza",
    categories: ["cat_engagements", "cat_weddings", "cat_portraits"],
    styles: ["romantic", "film-like"],
    equipment: ["Contax 645", "35mm film", "Mirrorless backup"],
    years: 5,
    price: egp(6000),
    rating: 5,
    reviews: 12,
    bookings: 29,
    response: 100,
    minutes: 20,
  },
  {
    userId: "user_owen",
    slug: "owen-fraser",
    displayName: "Owen Fraser",
    headline: "Startup days & product launches",
    about: "I have spent enough time in New Cairo offices to know when a demo day is actually working. Stills and short films for teams who need the room to look as ambitious as the deck.",
    photo: img("photo-1492562080023-ab3db95bfbce", 600),
    hero: img("photo-1519389950473-47ba0277781c"),
    locationId: "loc_cairo",
    categories: ["cat_startup", "cat_social", "cat_reels", "cat_product"],
    styles: ["candid", "modern"],
    equipment: ["Dual body", "Wireless video", "iPhone cinema rig"],
    years: 8,
    price: egp(7000),
    rating: 4.7,
    reviews: 21,
    bookings: 73,
    response: 95,
    minutes: 35,
  },
  {
    userId: "user_pending",
    slug: "lila-grant",
    displayName: "Lila Grant",
    headline: "Social and short-form, Cairo",
    about: "I make content for brands who are tired of looking like everyone else. Application in review — a few collections, two packages, ready to go live.",
    photo: img("photo-1494790108377-be9c29b29330", 600),
    hero: img("photo-1611162616475-46b635cb6868"),
    locationId: "loc_cairo",
    categories: ["cat_social", "cat_reels"],
    styles: ["bold", "modern"],
    equipment: ["Sony A7IV", "Pocket 4K"],
    years: 4,
    price: egp(2500),
    rating: 0,
    reviews: 0,
    bookings: 0,
    response: 0,
    minutes: 0,
    status: "pending_review",
  },
];

const portfolioSets: Record<string, string[]> = {
  "sofia-lane": ["photo-1519741497674-611481863552", "photo-1606800052052-a08af7148866", "photo-1511285560929-80b456fea0bc", "photo-1465495976277-4387d4b0b4c6", "photo-1583939003579-730e3918a45a", "photo-1520854221256-17451cc331bf", "photo-1522673607200-164d1b6ce486", "photo-1519225421980-715cb0215aed"],
  "marcus-chen": ["photo-1492691527719-9d1e07e534b4", "photo-1540575467063-178a50c2df87", "photo-1559136555-9303baea8ebd", "photo-1511578314322-379afb476865", "photo-1475721027785-f74eccf877e2", "photo-1505373877841-8d25f7d46678", "photo-1473968512647-3e447244af8f", "photo-1492684223066-81342ee5ff30"],
  "elena-voss": ["photo-1531746020798-e6953c6e8e04", "photo-1534528741775-53994a69daeb", "photo-1524504388940-b1c1722653e1", "photo-1529626455594-4ff0802cfb7e", "photo-1544005313-94ddf0286df2", "photo-1502823403499-6ccfcf4fb453", "photo-1531123897727-8f129e1688ce", "photo-1521119989659-a83eee488004"],
  "james-hartley": ["photo-1511578314322-379afb476865", "photo-1540575467063-178a50c2df87", "photo-1505373877841-8d25f7d46678", "photo-1475721027785-f74eccf877e2", "photo-1515187029135-18ee286d815b", "photo-1556761175-5973dc0f32e7", "photo-1551836022-d5d88e9218df", "photo-1556761175-4b46a572b786"],
  "aisha-rahman": ["photo-1600596542815-ffad4c1539a9", "photo-1600585154340-be6161a56a0c", "photo-1600607687939-ce8a6c25118c", "photo-1600566753190-17f0baa2a6c3", "photo-1600210492486-724fe5c67fb0", "photo-1600047509807-ba8f99d2cdbc", "photo-1600573472592-401b489a3cdc", "photo-1600585154526-990dced4db0d"],
  "tom-brennan": ["photo-1523275335684-37898b6baf30", "photo-1505740420928-5e560c06d30e", "photo-1572635196237-14b3f281503f", "photo-1560343090-f0409e92791a", "photo-1542291026-7eec264c27ff", "photo-1585386959984-a4155224a1ad", "photo-1491553895911-0055eca6402d", "photo-1512496015851-a90fb38ba796"],
  "camille-dubois": ["photo-1469334031218-e382a71b716b", "photo-1483985988355-763728e1935b", "photo-1490481651871-ab68de25d43d", "photo-1515886657613-9f3515b0c78f", "photo-1509631179647-0177331693ae", "photo-1487412947147-5cebf100ffc2", "photo-1469334031218-e382a71b716b", "photo-1529139574466-a303027c1d8b"],
  "noah-okonkwo": ["photo-1473968512647-3e447244af8f", "photo-1506905925346-21bda4d32df4", "photo-1469474968028-56623f02e42e", "photo-1501785888041-af3ef285b470", "photo-1470071459604-3b5ec3a7fe05", "photo-1441974231531-c6227db76b6e", "photo-1472214103451-9374bd1c798e", "photo-1500534314209-a25ddb2bd429"],
  "henrik-larsen": ["photo-1505373877841-8d25f7d46678", "photo-1540575467063-178a50c2df87", "photo-1475721027785-f74eccf877e2", "photo-1591115765373-5426374d2710", "photo-1515187029135-18ee286d815b", "photo-1560439514-4e9645039924", "photo-1475721027785-f74eccf877e2", "photo-1551836022-4c4c79ecde51"],
  "maya-okada": ["photo-1522673607200-164d1b6ce486", "photo-1511285560929-80b456fea0bc", "photo-1520854221256-17451cc331bf", "photo-1465495976277-4387d4b0b4c6", "photo-1529634579234-bdc326b90b90", "photo-1519225421980-715cb0215aed", "photo-1529634806980-85c3dd6d34ac", "photo-1519741497674-611481863552"],
  "owen-fraser": ["photo-1519389950473-47ba0277781c", "photo-1559136555-9303baea8ebd", "photo-1556761175-5973dc0f32e7", "photo-1542744173-8e7e53415bb0", "photo-1553877522-43269d4ea984", "photo-1460925895917-afdab827c52f", "photo-1559136555-9303baea8ebd", "photo-1517245386807-bb43f82c33c4"],
  "lila-grant": ["photo-1611162616475-46b635cb6868", "photo-1611162616305-c69b3fa7fbe0", "photo-1492691527719-9d1e07e534b4", "photo-1524504388940-b1c1722653e1", "photo-1483985988355-763728e1935b", "photo-1515886657613-9f3515b0c78f", "photo-1490481651871-ab68de25d43d", "photo-1469334031218-e382a71b716b"],
};

const packageBlueprints: Record<string, { name: string; minutes: number; price: number; days: number; inclusions: string[] }[]> = {
  default: [
    { name: "Essential", minutes: 120, price: 0, days: 7, inclusions: ["Edited gallery", "Online delivery", "Personal use licence"] },
    { name: "Signature", minutes: 300, price: 0, days: 5, inclusions: ["Extended coverage", "Highlight set", "Online gallery", "Priority delivery"] },
    { name: "Premium", minutes: 600, price: 0, days: 3, inclusions: ["Full-day coverage", "Second shooter on request", "Preview within 48 hours"] },
  ],
};

export function createSeedState(): AppState {
  const creatives = creativeSeeds.map((seed) => profile(seed));

  const services = creatives.flatMap((creative) => {
    const primary = creative.categoryIds[0];
    const medium = creative.headline.toLowerCase().includes("video") || creative.slug === "marcus-chen" || creative.slug === "lila-grant"
      ? "videography"
      : creative.slug === "owen-fraser"
        ? "both"
        : "photography";
    return [
      {
        id: `svc_${creative.slug}_primary`,
        creativeId: creative.id,
        categoryId: primary,
        name: creative.headline.split("—")[0].trim(),
        medium: medium as "photography" | "videography" | "both",
        description: creative.headline,
        isActive: true,
      },
    ];
  });

  const packages = creatives.flatMap((creative) => {
    const base = creative.startingPriceAmount;
    const rows = [
      { name: "Essential", minutes: 120, price: base, days: 7, inclusions: ["Edited selection", "Online gallery", "7-day delivery"] },
      { name: "Signature", minutes: 300, price: Math.round(base * 1.8), days: 5, inclusions: ["Extended coverage", "300+ edited files or equivalent film", "Highlight set", "5-day delivery"] },
      { name: "Premium", minutes: 600, price: Math.round(base * 3.2), days: 2, inclusions: ["Full day", "Unlimited coverage within reason", "48-hour preview", "Second angle / drone if listed"] },
    ];
    return rows.map((row, index) => ({
      id: `pkg_${creative.slug}_${index}`,
      serviceId: `svc_${creative.slug}_primary`,
      creativeId: creative.id,
      name: row.name,
      description: `${row.name} coverage with ${creative.displayName}.`,
      durationMinutes: row.minutes,
      priceAmount: row.price,
      currency: market.currency,
      deliveryDays: row.days,
      inclusions: row.inclusions,
      isActive: true,
    }));
  });

  const collections = creatives.map((creative) => ({
    id: `col_${creative.slug}_selected`,
    creativeId: creative.id,
    categoryId: creative.categoryIds[0],
    title: "Selected work",
    description: "A short edit from recent commissions.",
    coverItemId: `item_${creative.slug}_0`,
    isPublished: true,
  }));

  const items = creatives.flatMap((creative) => {
    const photos = portfolioSets[creative.slug] ?? portfolioSets["sofia-lane"];
    return photos.map((photo, index) => ({
      id: `item_${creative.slug}_${index}`,
      collectionId: `col_${creative.slug}_selected`,
      creativeId: creative.id,
      mediaType: "image" as const,
      storagePath: img(photo),
      caption: `${creative.displayName} — selected work`,
      altText: `${creative.displayName} portfolio image ${index + 1}`,
      isPublished: true,
    }));
  });

  const availabilityBlocks = creatives.flatMap((creative, index) => {
    if (creative.status !== "live") return [];
    const day = 10 + (index % 8);
    return [
      {
        id: `blk_${creative.slug}_1`,
        creativeId: creative.id,
        date: `2026-09-${String(day).padStart(2, "0")}`,
        kind: "unavailable" as const,
      },
    ];
  });

  const availabilityRules = creatives.flatMap((creative) =>
    [0, 1, 2, 3, 4].map((weekday) => ({
      id: `rule_${creative.slug}_${weekday}`,
      creativeId: creative.id,
      weekday,
      startMinute: 9 * 60,
      endMinute: 18 * 60,
    })),
  );

  const verifications = creatives.flatMap((creative) => {
    const kinds = ["email", "portfolio", "identity"] as const;
    return kinds.map((kind) => ({
      id: `ver_${creative.slug}_${kind}`,
      creativeId: creative.id,
      kind,
      status: creative.status === "live" ? ("verified" as const) : ("pending" as const),
      decidedAt: creative.status === "live" ? createdAt : undefined,
    }));
  });

  const reviews = [
    {
      id: "rev_sofia_1",
      bookingId: "book_seed_sofia",
      customerId: "user_amelia",
      creativeId: "cre_sofia-lane",
      overall: 5,
      quality: 5,
      communication: 5,
      professionalism: 5,
      value: 5,
      punctuality: 5,
      body: "Sofia was the calmest person in the building. The pictures look like our day, not a version of someone else's wedding. We keep finding new frames weeks later.",
      status: "published" as const,
      createdAt: "2026-05-02T12:00:00.000Z",
    },
    {
      id: "rev_marcus_1",
      bookingId: "book_seed_marcus",
      customerId: "user_james",
      creativeId: "cre_marcus-chen",
      overall: 5,
      quality: 5,
      communication: 4,
      professionalism: 5,
      value: 4,
      punctuality: 5,
      body: "Marcus filmed our demo day without turning it into a trailer. Investors still mention the film. Quiet on the floor, exact in the edit.",
      status: "published" as const,
      createdAt: "2026-04-18T12:00:00.000Z",
    },
    {
      id: "rev_elena_1",
      bookingId: "book_seed_elena",
      customerId: "user_amelia",
      creativeId: "cre_elena-voss",
      overall: 5,
      quality: 5,
      communication: 5,
      professionalism: 5,
      value: 5,
      punctuality: 5,
      body: "I do not like being photographed. Elena made it feel like a conversation. The portraits are the first ones I have not immediately hidden.",
      status: "published" as const,
      createdAt: "2026-06-09T12:00:00.000Z",
    },
  ];

  const bookings = [
    {
      id: "book_seed_sofia",
      customerId: "user_amelia",
      creativeId: "cre_sofia-lane",
      conversationId: "convo_seed_sofia",
      serviceId: "svc_sofia-lane_primary",
      packageId: "pkg_sofia-lane_1",
      status: "completed" as const,
      scheduledDate: "2026-04-12",
      startTime: "11:00",
      durationMinutes: 300,
      timezone: market.timezone,
      venueName: "The Palace, Cairo",
      venueAddress: "Garden City, Cairo",
      requirements: "Ceremony and breakfast. No speeches coverage needed.",
      currency: market.currency,
      packageNameSnapshot: "Signature",
      packagePriceAmount: egp(27000),
      inclusionsSnapshot: ["Extended coverage", "300+ edited files or equivalent film", "Highlight set", "5-day delivery"],
      completedAt: "2026-04-20T10:00:00.000Z",
      createdAt: "2026-01-20T10:00:00.000Z",
      updatedAt: "2026-04-20T10:00:00.000Z",
    },
    {
      id: "book_seed_marcus",
      customerId: "user_james",
      creativeId: "cre_marcus-chen",
      conversationId: "convo_seed_marcus",
      serviceId: "svc_marcus-chen_primary",
      packageId: "pkg_marcus-chen_1",
      status: "completed" as const,
      scheduledDate: "2026-03-04",
      startTime: "09:00",
      durationMinutes: 300,
      timezone: market.timezone,
      venueName: "Tobacco Dock",
      venueAddress: "Zamalek, Cairo",
      requirements: "Main stage plus founder portraits.",
      currency: market.currency,
      packageNameSnapshot: "Signature",
      packagePriceAmount: egp(32400),
      inclusionsSnapshot: ["Extended coverage", "Highlight film"],
      completedAt: "2026-03-12T10:00:00.000Z",
      createdAt: "2026-02-01T10:00:00.000Z",
      updatedAt: "2026-03-12T10:00:00.000Z",
    },
    {
      id: "book_seed_elena",
      customerId: "user_amelia",
      creativeId: "cre_elena-voss",
      conversationId: "convo_seed_elena",
      serviceId: "svc_elena-voss_primary",
      packageId: "pkg_elena-voss_0",
      status: "completed" as const,
      scheduledDate: "2026-05-22",
      startTime: "14:00",
      durationMinutes: 120,
      timezone: market.timezone,
      venueName: "Studio, Zamalek",
      venueAddress: "Zamalek, Cairo",
      requirements: "Headshots for personal site.",
      currency: market.currency,
      packageNameSnapshot: "Essential",
      packagePriceAmount: egp(2500),
      inclusionsSnapshot: ["Edited selection", "Online gallery"],
      completedAt: "2026-05-28T10:00:00.000Z",
      createdAt: "2026-05-01T10:00:00.000Z",
      updatedAt: "2026-05-28T10:00:00.000Z",
    },
  ];

  const conversations = bookings.map((booking) => ({
    id: booking.conversationId!,
    bookingId: booking.id,
    participantIds: [booking.customerId, creatives.find((c) => c.id === booking.creativeId)!.userId],
    lastMessageAt: booking.updatedAt,
    createdAt: booking.createdAt,
  }));

  const messages = bookings.flatMap((booking) => [
    {
      id: `msg_${booking.id}_sys`,
      conversationId: booking.conversationId!,
      senderId: null,
      kind: "system" as const,
      body: `Booking ${booking.packageNameSnapshot} on ${booking.scheduledDate} is completed.`,
      createdAt: booking.completedAt ?? booking.updatedAt,
    },
  ]);

  return {
    users,
    categories,
    locations,
    creatives,
    services,
    packages,
    collections,
    items,
    availabilityBlocks,
    availabilityRules,
    verifications,
    bookings,
    conversations,
    messages,
    reads: [],
    reviews,
    favorites: [{ userId: "user_amelia", creativeId: "cre_maya-okada", createdAt }],
    notifications: [
      {
        id: "ntf_amelia_1",
        userId: "user_amelia",
        type: "review_prompt",
        title: "How was Elena?",
        body: "Your portrait sitting is complete. A short review helps the next person.",
        href: "/studio/reviews",
        readAt: null,
        createdAt: "2026-05-28T11:00:00.000Z",
      },
    ],
    audit: [],
  };
}

void packageBlueprints;
