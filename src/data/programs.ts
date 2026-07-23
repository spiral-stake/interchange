export type Status = "verified" | "unverified";
export type Trigger = "signup" | "kyc" | "activation" | "spend" | "volume";
export type PayoutSpeed = "instant" | "weekly" | "monthly" | "net30" | "unknown";
export type Custody = "custodial" | "non-custodial" | "hybrid";

export const triggerLabels: Record<Trigger, string> = {
  signup: "Signup",
  kyc: "KYC",
  activation: "Card activation",
  spend: "Qualifying spend",
  volume: "Referred volume",
};

export const payoutSpeedLabels: Record<PayoutSpeed, string> = {
  instant: "Instant",
  weekly: "Weekly",
  monthly: "Monthly",
  net30: "Net 30",
  unknown: "Not published",
};

export const custodyLabels: Record<Custody, string> = {
  custodial: "Custodial",
  "non-custodial": "Non-custodial",
  hybrid: "Hybrid",
};

/**
 * Fields beyond slug/name/status/userGeo are nullable throughout: an
 * unverified program is seeded with only what's publicly obvious (name,
 * slug, rough audience geo), and even a verified program legitimately has
 * gaps where the terms page doesn't disclose something. `null` means "not
 * published" or "not yet checked" — never a placeholder for a real number.
 */
export interface Program {
  slug: string;
  name: string;
  status: Status;
  url: string | null; // affiliate program signup page
  sourceUrl: string | null; // the exact terms page the data was read from
  sourceLabel: string | null; // e.g. "plasma.org/plasma-one-rewards"
  lastChecked: string | null; // ISO date

  // --- Field 1: what you earn ---
  payoutUsd: number | null; // normalised est. USD per converted referral; never estimated — null when not published
  payoutStructure: string | null; // human-readable, e.g. "1% of referred user's qualifying transactions"
  payoutCap: string | null; // e.g. "$250/mo standard, $1,000/mo Platinum"
  tiers: string | null; // tier thresholds and step-ups

  // --- Field 2: what has to happen first ---
  trigger: Trigger | null;
  triggerText: string | null; // plain sentence
  steps: 1 | 2 | 3 | 4 | 5 | null; // count of gates between click and first dollar
  stepsText: string | null; // e.g. "Signup → KYC → card activated → qualifying spend"

  // --- Field 3: who can actually sign up ---
  userGeo: string[]; // regions the REFERRED USER can sign up from
  payoutGeo: string[]; // regions the AFFILIATE can be paid in
  geoText: string | null; // caveats in prose
  kycRequired: boolean | null;

  // --- Field 4: how you're tracked ---
  attributionMethod: string | null; // "link only" | "link + code" | etc.
  attributionWindow: string | null; // e.g. "3 months from card activation" | "Not published"

  // --- Field 5: how you get paid ---
  payoutSpeed: PayoutSpeed | null;
  payoutCurrency: string | null; // e.g. "USDC on Base"
  payoutMinimum: string | null; // e.g. "$100" | "Not published"

  // --- context, shown only on the detail page ---
  custody: Custody | null;
  minBalance: string | null;
  cardOffer: string | null;
  exclusions: string | null; // transactions that don't earn
  notes: string | null;
}

const LAST_CHECKED = "2026-07-23";

export const programs: Program[] = [
  {
    slug: "kast",
    name: "KAST",
    status: "verified",
    url: "https://kast.xyz/affiliate",
    sourceUrl: "https://kast.xyz/affiliate",
    sourceLabel: "kast.xyz/affiliate",
    lastChecked: LAST_CHECKED,

    payoutUsd: null,
    payoutStructure: "Tiered cash commissions that scale with referred volume",
    payoutCap: null,
    tiers: "Invite-only top tier for highest-volume affiliates",

    trigger: "activation",
    triggerText: "Card activation, then ongoing referred transactions",
    steps: 3,
    stepsText: "Signup → card activated → ongoing qualifying transactions",

    userGeo: [],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,

    attributionMethod: "Not published",
    attributionWindow: "Not published",

    payoutSpeed: "unknown",
    payoutCurrency: "USDC",
    payoutMinimum: "Not published",

    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: "Top commission tier is invite-only; entry terms not published.",
  },
  {
    slug: "plasma-one",
    name: "Plasma One",
    status: "verified",
    url: "https://plasma.org/plasma-one-rewards",
    sourceUrl: "https://plasma.org/plasma-one-rewards",
    sourceLabel: "plasma.org/plasma-one-rewards",
    lastChecked: LAST_CHECKED,

    payoutUsd: null,
    payoutStructure: "1% of referred user's qualifying transactions",
    payoutCap: "$250/month (One Card), $1,000/month (Platinum)",
    tiers: "One Card and Platinum card tiers; Platinum has the higher monthly cap",

    trigger: "spend",
    triggerText: "Referred user's qualifying transactions, for up to three months from card activation",
    steps: 4,
    stepsText: "Signup → KYC → card activated → qualifying spend",

    userGeo: [],
    payoutGeo: [],
    geoText: null,
    kycRequired: true,

    attributionMethod: "Not published",
    attributionWindow: "3 months from card activation",

    payoutSpeed: "unknown",
    payoutCurrency: "Not published",
    payoutMinimum: "Not published",

    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions:
      "ATM withdrawals, P2P transfers, currency exchange, crypto purchases and sales, wire transfers, gambling, and cash-equivalent purchases",
    notes: null,
  },
  {
    slug: "tuyo",
    name: "Tuyo",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["US", "EU", "LATAM"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "redotpay",
    name: "RedotPay",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["Asia"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "juno",
    name: "Juno",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["US"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "wirex",
    name: "Wirex",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["EU", "Asia"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "nexo",
    name: "Nexo",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["Global ex-US"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "xportal",
    name: "xPortal",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["EU", "Global"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "metamask-card",
    name: "MetaMask Card",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["US", "EEA"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
  {
    slug: "gnosis-pay",
    name: "Gnosis Pay",
    status: "unverified",
    url: null,
    sourceUrl: null,
    sourceLabel: null,
    lastChecked: null,
    payoutUsd: null,
    payoutStructure: null,
    payoutCap: null,
    tiers: null,
    trigger: null,
    triggerText: null,
    steps: null,
    stepsText: null,
    userGeo: ["EEA"],
    payoutGeo: [],
    geoText: null,
    kycRequired: null,
    attributionMethod: null,
    attributionWindow: null,
    payoutSpeed: null,
    payoutCurrency: null,
    payoutMinimum: null,
    custody: null,
    minBalance: null,
    cardOffer: null,
    exclusions: null,
    notes: null,
  },
];
