/**
 * Payload-ready domain contract. It mirrors the collections that will become
 * persistent once DATABASE_URI and PAYLOAD_SECRET are supplied.
 */
export const cmsCollections = {
  properties: {
    localized: ["title", "slug", "summary", "description", "seo"],
    required: ["canonicalId", "status", "currency", "amountMinor", "location", "images"],
    statuses: ["available", "reserved", "sold", "off_market"],
    currencies: ["USD", "CRC"],
  },
  leads: {
    required: ["name", "channel", "locale", "consentAt"],
    statuses: ["new", "contacted", "qualified", "visit", "closed", "discarded"],
  },
  users: {
    auth: true,
    roles: ["admin", "editor", "agent", "buyer"],
  },
  supporting: ["media", "locations", "agents", "developments", "posts", "testimonials", "redirects"],
} as const;
