/**
 * The one settings file.
 * Change words, prices and switches here, then run the push command. Nothing else needs editing.
 * Never put a password or secret key in this file: everything here can be seen by visitors.
 */
export const settings = {
  name: "Olújùmí",
  shortName: "Olújùmí",
  tagline: "Where greatness happens",
  description:
    "Four communities in one place. Grow yourself, build with others, pray every night, and learn the truth about food.",

  /** Your own web address once you have a domain, for example "https://olujumi.com". Leave empty to use the Vercel address. */
  siteUrl: "",

  /** Keep false while this is a preview, so Google does not list sample content. Change to true at launch. */
  searchable: false,

  /** Shows "Preview as", "Replay opening" and the owner view switch. Change to false to see it as the public will. */
  previewTools: true,

  /** Raise by 1 to give every visitor fresh sample content on their next visit. */
  dataVersion: 1,

  /** Shown only where she is personally involved: mentorship, sessions and certificates. */
  owner: "Cecelia Oluwajumilo",

  /** SAMPLE prices in naira. 0 means free. Please confirm the real ones with Cecelia. */
  sessions: [
    { name: "Clarity call", minutes: 30, price: 0, about: "Bring one thing you are stuck on." },
    { name: "One-on-one session", minutes: 60, price: 20000, about: "Work through a real problem together." },
    { name: "Brand review", minutes: 45, price: 15000, about: "A close look at how you show up online." },
  ],
  sessionTimes: ["10:00", "12:00", "16:00", "18:00"],

  /** SAMPLE course prices in naira. */
  coursePrices: {
    c1: 15000, // Start where you are
    c2: 15000, // Find your target market
    c3: 18000, // Sell without begging
    c4: 20000, // Be known for one thing
    c5: 12000, // Money that makes sense
    c6: 12000, // Content people save
  },

  nextRoundtable: "Sun 3 Jan, 6pm",
};

/** The part the pages in the browser can read. */
export const publicSettings = {
  owner: settings.owner,
  previewTools: settings.previewTools,
  dataVersion: settings.dataVersion,
  sessions: settings.sessions,
  sessionTimes: settings.sessionTimes,
  coursePrices: settings.coursePrices,
  nextRoundtable: settings.nextRoundtable,
};

/** The address of this website, worked out from settings or from Vercel. */
export function siteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = settings.siteUrl || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}
