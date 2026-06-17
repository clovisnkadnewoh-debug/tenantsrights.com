import { Case, LegalAidResource, LegalGuide, CaseTimelineEvent } from './types';

export const ATTORNEY_SARAH = {
  name: "Sarah Jenkins, Esq.",
  role: "Tenant Rights Specialist",
  email: "s.jenkins@advocatejustice.org",
  phone: "+1 (555) 902-3481",
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfB6_MeTohVGGMc-aePmoJi0kGOH6Qpkps6ofvoAauHzifH2TVaweMeiX4ui7FPsFiVNjWNgV52GYLNdNwgbDjuVbMnz0rVye8kNoJZQrPybRWRiRrx_Lpr-Scc7nkHocMd-MDyfI2PPLXLbZKo2oAjk2mPAqk-Mkk41G_oUkfCmB8PbG5f-ALdvxkJ1Ogu76w5OPphDsRU0tbZ6IDNkl3hx4lypeGQM8KgcVOMj6qvn4VRNXAhQQENEeJFHj549WCrfLjT8VD0YO8"
};

export const INITIAL_CASES: Case[] = [
  {
    id: "#TR-8821",
    subject: "Wrongful Eviction Notice",
    status: "action-needed",
    lastUpdate: "Oct 24, 2026",
    address: "422 Oak St, Apt 4B, San Francisco, CA 94102",
    description: "Received a 3-day notice to cure or quit alleging unauthorized pets, but the pet is registered as an Emotional Support Animal (ESA) with full documentation provided at move-in. Landlord is refusing to recognize ESA accommodation letter.",
    documents: [
      { id: "doc-1", name: "3-Day Notice to Quit.pdf", size: "1.2 MB", dateAdded: "Oct 22, 2026" },
      { id: "doc-2", name: "ESA Accommodation Letter.pdf", size: "450 KB", dateAdded: "Oct 23, 2026" },
      { id: "doc-3", name: "Lease Agreement - Signed.pdf", size: "3.4 MB", dateAdded: "Oct 23, 2026" }
    ],
    timeline: [
      { id: "t-1", date: "Oct 22, 2026", title: "Notice Received", desc: "Unlawful 3-day notice to quit posted on door.", completed: true },
      { id: "t-2", date: "Oct 23, 2026", title: "Consultation Request", desc: "Case submitted to Advocate Justice network.", completed: true },
      { id: "t-3", date: "Oct 24, 2026", title: "Sarah Jenkins Assigned", desc: "Esq. Jenkins accepted representation for legal defense.", completed: true },
      { id: "t-4", date: "Oct 27, 2026", title: "Hearing Date Setup", desc: "Virtual mediation scheduled via Zoom. Ensure ESA cert is updated.", completed: false }
    ]
  },
  {
    id: "#TR-7540",
    subject: "Maintenance Dispute (Plumbing)",
    status: "in-progress",
    lastUpdate: "Oct 20, 2026",
    address: "422 Oak St, Apt 4B, San Francisco, CA 94102",
    description: "Severe leak in kitchen drain pipe causing mold outline development and pooling water. Notified landlord multiple times via phone starting Oct 1st, but no plumber has been sent. Written request delivered on Oct 10th.",
    documents: [
      { id: "doc-4", name: "Kitchen Pipe Photo 1.jpg", size: "2.1 MB", dateAdded: "Oct 10, 2026" },
      { id: "doc-5", name: "Written Notice Copy - Repairs.pdf", size: "150 KB", dateAdded: "Oct 12, 2026" }
    ],
    timeline: [
      { id: "t-5", date: "Oct 10, 2026", title: "Issue Logged & Photos", desc: "Photographed leak and compiled repair logs.", completed: true },
      { id: "t-6", date: "Oct 12, 2026", title: "Formal Notice Delivered", desc: "Delivered standard certified repair request letter.", completed: true },
      { id: "t-7", date: "Oct 20, 2026", title: "Landlord Contacted", desc: "Advocate team sent secondary formal citation to landlord.", completed: true },
      { id: "t-8", date: "Nov 10, 2026", title: "Statutory Deadline", desc: "30-day window for standard repairs expires. Ready for repair and deduct option.", completed: false }
    ]
  }
];

export const GENERAL_TIMELINE: CaseTimelineEvent[] = [
  {
    id: "gt-1",
    date: "Tomorrow - Oct 27",
    title: "Hearing Date: Case #TR-8821",
    desc: "Virtual Hearing via Zoom. Ensure all documents are uploaded 4 hours prior."
  },
  {
    id: "gt-2",
    date: "Oct 30",
    title: "Deadline: Submit Repair Request Response",
    desc: "Submit the certified mail receipt to confirm notice delivery."
  },
  {
    id: "gt-3",
    date: "Nov 09",
    title: "Lease Expiry Date",
    desc: "Last date to submit formal renewal notification to avoid month-to-month shift."
  }
];

export const LEGAL_AID_RESOURCES: LegalAidResource[] = [
  {
    id: "res-1",
    name: "Legal Aid Society HQ",
    category: "Eviction Defense",
    description: "Providing comprehensive defense for tenants facing unfair evictions and landlord harassment. Free consultations available on Tuesdays.",
    tags: ["Eviction Defense", "Bilingual", "0.4 mi"],
    distance: 0.4,
    rating: 4.8,
    verified: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsgtx2pCtlBcIiKYBgt0GT75qUlylImIJKSj211e1Wgfp7S6qFbpAxhgmCitzEnmswmIANRAHvGk9aq7hA-V9-IzIuc2x2bV9fxNfIT1vlayU0k-hE5ThiNLl0g_Nss8INQwbwWHwJHbVSC41xkCZ0CKvwyI1xECNTC5zH07pHKQFoCEFdhspMxKdoDg_sp72xvQe_bYFpMdw4hcXHBzVQGWFNV8coj7-u8fdoOKJfw9WOgHkDgqvAMFkaivHCBPJqf_aVphJOp65N",
    hours: "Mon - Fri, 9 AM - 5 PM",
    phone: "+1 (415) 555-0199",
    email: "help@legalaidsociety.org",
    languages: ["English", "Spanish / Español"],
    coordinates: { x: 45, y: 35 }
  },
  {
    id: "res-2",
    name: "East Side Tenant Union",
    category: "Housing Unions",
    description: "Organizing buildings and providing peer-to-peer legal education for low-income residents in the East Side district.",
    tags: ["Organizing", "Spanish", "1.2 mi"],
    distance: 1.2,
    verified: false,
    hours: "Closes in 2h (Mon - Thu, 12 PM - 7 PM)",
    phone: "+1 (415) 555-0245",
    email: "eastside@tenantunion.org",
    languages: ["English", "Spanish / Español"],
    coordinates: { x: 72, y: 58 }
  },
  {
    id: "res-3",
    name: "Public Rights Project",
    category: "Tenant Rights",
    description: "Focusing on systemic housing discrimination and class-action lawsuits against predatory property management firms.",
    tags: ["Litigation", "Mandarin", "2.8 mi"],
    distance: 2.8,
    rating: 4.9,
    verified: false,
    hours: "Mon - Fri, 10 AM - 6 PM",
    phone: "+1 (415) 555-0377",
    email: "case@publicrightsproject.org",
    languages: ["English", "Mandarin / 普通话", "Tagalog"],
    coordinates: { x: 28, y: 65 }
  },
  {
    id: "res-4",
    name: "Fair Housing Clinic",
    category: "Repairs & Habitability",
    description: "Expert mediation services for landlord-tenant disputes and lease agreement reviews. Non-confrontational resolution focus.",
    tags: ["Mediation", "3.5 mi"],
    distance: 3.5,
    verified: false,
    hours: "By Appointment Only (Remote Available)",
    phone: "+1 (415) 555-0488",
    email: "inquire@housingclinic.org",
    languages: ["English", "Arabic / العربية", "Tagalog"],
    coordinates: { x: 55, y: 80 }
  },
  {
    id: "res-5",
    name: "Bay Area Tenants Union",
    category: "Tenant Rights",
    description: "Grassroots advocate network offering weekly housing clinics, walk-in consultations, and standard letter draft templates.",
    tags: ["Tenant Rights", "Walk-ins", "0.8 mi"],
    distance: 0.8,
    verified: true,
    hours: "Open Now (Mon - Sat, 9 AM - 6 PM)",
    phone: "+1 (415) 555-0911",
    email: "support@bayareatenants.org",
    languages: ["English", "Spanish / Español", "Tagalog", "Arabic / العربية"],
    coordinates: { x: 50, y: 48 }
  }
];

export const LEGAL_GUIDES: LegalGuide[] = [
  {
    id: "g-1",
    title: "Understanding Rent Control 2026",
    category: "Legal Overview",
    description: "New amendments to municipal housing laws affect your year-over-year maximum rent adjustments. See if your building qualify.",
    readTime: "8 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXnMxyy2K3Pm1NMo7Dj0c32NZhAshkCs9gW2Na0k0SNHK25dp9D9AJ4nQvyme7HE5NmhsS6dnAWXnIeV05UFXyz7tFyFf2cEEAkfKIgMDlEStVZzZhhLxaTdG2o0B2hmwaIAF9dtB8jOwOcu5mhPyjaNYkzmxNASsHbHTBSL11zTr2Pnj4xPb0l_BWjSm2M-BZEAI1zqyW0_CtU_nydzw2fmA1yyxZU7DD6ibBMSr_XHiG3oLSYdmrhf1KY7cDT1VjkbYvSg5iDnMM",
    badge: "Rights 101",
    content: "Rent control laws limit the percentage by which a landlord can increase your rent each year. In California, under the Tenant Protection Act (AB 1482), annual rent increases are capped at 5% plus the local Consumer Price Index (CPI), or 10% total, whichever is lower. Many single-family homes and newer apartment buildings built in the last 15 years are exempt, but cities like San Francisco, Oakland, and Los Angeles have local rent control laws that are much stricter. Always request a Tenant History transcript or consult a specialist if you receive a rent boost higher than 5%."
  },
  {
    id: "g-2",
    title: "Security Deposit Recovery Specialist",
    category: "Security Deposits",
    description: "A complete step-by-step master plan on how to secure your original deposit back when concluding your apartment tenancy.",
    readTime: "12 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwf478VQxYQowe4PnBl4ySUgywsdEuTuu90RV3yw2Hnxuo0X9zcvK8BwL0zIr-ybRdIPzAhERAROCGCovbaWwgQil2FygZvHPwtdynm4sLxnfjobOFzPHA9p9tQySEziegwISgK8MTtk65cIcRuTV3HqfGaZMZMVxgQ4zGPccKOG17VM5aatLzriRz0KHWVqPdblRk1fAzcujlDcX1XQgMHmUJuAHQc-yYe0GsrzTUAa-X1MBVGHmgfbSTTUJaJTu7s63oofsuX0R_",
    badge: "Security",
    content: "Landlords are legally required to return your security deposit within 21 days (in California) or 14-30 days in other states after you surrender the keys. Along with the refund, they must provide an itemized list of deductions for any damages, with copies of receipts for repairs costing over $125. Landlords CANNOT deduct for ordinary wear and tear, such as faded paint, standard carpet wear, or minor dust. To protect your deposit, always schedule a joint 'pre-move-out inspection' 2 weeks before leaving, document apartment conditions with video proof, and deliver a formal demand letter if the deposit is not returned on time."
  },
  {
    id: "g-3",
    title: "Right to Privacy & Entry Notice Rules",
    category: "Privacy Rights",
    description: "Understanding exactly when and how a landlord can legal enter your home, 24-48 hour constraints, and emergency exceptions.",
    readTime: "5 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSGNNifw_vhoJkZkYyietAm4ct6AfDpq2-Lh3i1izIlz3eynz5ZtRP8QIOuKm9Uw91DX8N3oAZGDSjwwCQXf04R91XpQmzzxiwgFx8dNUjmIqRdPxh0YCZQtWAAzsdviJvcyhsHOXMM7sy2aQw5rPE0_fDbr34Oq92oHaxd40RaaeNhcoFwm2lgpWv29oCO2G8cwGOAUS3hCPBnQvckYDk-eXyAFHdt2CX-mFIDKzdV0m-EjFC3uXaI5JhNzgz9sr85BT01jxPQed2",
    badge: "Privacy",
    content: "Your home is your sanctuary, and a landlord has NO right to drop in unannounced. By law, landlords must provide a written notice at least 24 hours (sometimes 48 hours depending on location) before entering your apartment. The notice must state the specific reason for entry, the date, and a reasonable timeframe (e.g., standard business hours, 9 AM - 5 PM). Legitimate reasons for entry are limited to: necessary repairs, showing the unit to prospective tenants or buyers, or acting under court order. The only exception to the notice requirement is a verified emergency (e.g., active water flooding or fire)."
  },
  {
    id: "g-4",
    title: "Habitability & Essential Repairs Guide",
    category: "Repairs & Habitability",
    description: "Essential protocols for when a landlord ignores urgent requests like active piping leaks, broken heat, or structural mold issues.",
    readTime: "10 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwGOaIjtZJ9-bjoZStMGnTZFwvLViVbv3b8I7PrlEZAuzOqk0ZWljCeCArtOqpIKHM9tuARQIvt13JcW9TcdAxnuQmZDqcbxVSpI8YtanuPMUx64et6TlSY0xT4g1ydAXAI9h564PgQb2qSICLugmT62onQxyHxwe86DuiYIOzPLKaUFHpUyl7GFw_ZCD0q9oRAlAdFHFKgM2kSZyBWX4MTxcraDtAGxWlGxi8ENtq0PCy9G34Yjeeb3jo6jXEdIWgdManbVKGhp-0",
    badge: "Repairs",
    content: "Under the statutory 'Implied Warranty of Habitability', every residential lease carries a guarantee that the property is fit for human life. This includes waterproof walls, functional plumbing and gas systems, reliable hot and cold water, proper heating, working electricity, and pest-free common areas. If an urgent defect arises (e.g., water leak or no heat during winter), landlords must repair it within 24 to 48 hours. Standard repairs can take up to 30 days. If the landlord fails to act, tenant remedies include 'Repair and Deduct' (paying for the fix and deducting it from next month's rent), withholding rent completely into an escrow account, or breaking the lease without penalty."
  }
];
