export interface CareerMilestone {
  id: string;
  period: string;
  institution: string;
  role: string;
  place: string;
  note: string;
}

export interface PortfolioCompany {
  name: string;
  sector: string;
  note: string;
}

export interface VerbatimPassage {
  numeral: string;
  context: string;
  quote: string;
  source: string;
}

export interface PublishedWork {
  year: string;
  outlet: string;
  title: string;
  kind: "Essay" | "Interview" | "Profile";
  href: string;
}

export const PUBLISHED_OUTLETS = [
  "The Washington Post",
  "Foreign Policy",
  "Forbes",
  "Dawn",
  "Profit",
  "Atlantic Council",
  "World Economic Forum",
];

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    id: "i2i-ventures",
    period: "2019 — Present",
    institution: "i2i Ventures",
    role: "Co-Founder & General Partner",
    place: "Karachi · Washington, D.C.",
    note: "Co-founded Pakistan’s first female-led institutional early-stage venture capital fund alongside Misbah Naqvi, targeting a $15M fund backed in its first phase by the Dutch Good Growth Fund. Writes pre-seed and seed checks into high-conviction technology founders across Pakistan.",
  },
  {
    id: "invest2innovate",
    period: "2011 — Present",
    institution: "Invest2Innovate (i2i)",
    role: "Founder & Board Member",
    place: "Islamabad · Karachi",
    note: "Founded in September 2011 to build startup infrastructure across frontier markets, launching Pakistan’s first formal startup accelerator cohort in 2012 alongside ecosystem research (i2i Insights) and regional advisory spanning Bangladesh, Nepal, and Cambodia. Handed CEO leadership to Mehvish Arifeen in December 2020.",
  },
  {
    id: "atlantic-council",
    period: "Fellowship",
    institution: "Atlantic Council · WEF · Ashoka",
    role: "Senior Fellow & Global Shaper Alumna",
    place: "Washington, D.C. · Geneva",
    note: "Served as Nonresident Senior Fellow at the Atlantic Council’s South Asia Center, named an Ashoka Changemakers / American Express Emerging Innovator (2013), listed among Diplomatic Courier’s Top 99 Foreign Policy Leaders Under 33 (2012), and spoke at WEF, SXSW, and the Aspen Ideas Festival.",
  },
  {
    id: "chup",
    period: "2008 — 2012",
    institution: "CHUP — Changing Up Pakistan",
    role: "Founder & Chief Editor",
    place: "Washington, D.C.",
    note: "Launched in January 2008 in the aftermath of Benazir Bhutto’s assassination to counter reductive headlines with nuanced essays on Pakistani civil society, filmmakers, artists, and reformers—leading to bylines across The Washington Post, Foreign Policy, Dawn, and Huffington Post.",
  },
  {
    id: "education",
    period: "Earlier",
    institution: "UVA · George Washington University",
    role: "Foreign Affairs & Conflict Resolution",
    place: "Virginia · Washington, D.C.",
    note: "Raised between Dubai, Dhaka, and Islamabad before earning a B.A. in Foreign Affairs and Middle East Studies from the University of Virginia and an M.A. in International Affairs and Conflict Resolution from George Washington University’s Elliott School (2006), working early in strategic communications and venture philanthropy.",
  },
];

export const PORTFOLIO_COMPANIES: PortfolioCompany[] = [
  { name: "Safepay", sector: "Payments", note: "Digital payment gateway & merchant APIs" },
  { name: "Abhi", sector: "Fintech", note: "Earned-wage access & financial wellness" },
  { name: "CreditBook", sector: "SMB Ledger", note: "Digital bookkeeping for small merchants" },
  { name: "DealCart", sector: "Commerce", note: "Social commerce for everyday essentials" },
  { name: "Swag Kicks", sector: "Recommerce", note: "Preloved fashion marketplace ($1.2M seed led by i2i)" },
  { name: "Tazah", sector: "AgriTech", note: "Technology-enabled agricultural supply chain" },
  { name: "Rider", sector: "Logistics", note: "Last-mile e-commerce fulfillment" },
  { name: "Oraan", sector: "Fintech", note: "Digital rotating savings & inclusion" },
  { name: "Metric", sector: "SaaS", note: "Financial intelligence for emerging-market SMBs" },
  { name: "Truck It In", sector: "Freight", note: "B2B road freight & logistics infrastructure" },
  { name: "Edkasa", sector: "EdTech", note: "Online exam preparation & tutoring" },
  { name: "TelloTalk", sector: "Consumer", note: "Localized English, Urdu & regional messaging" },
  { name: "ezBike", sector: "Mobility", note: "Electric two-wheeler sharing platform" },
  { name: "Mauqa Online", sector: "Services", note: "i2i Ventures’ inaugural seed investment (2019)" },
];

export const VERBATIM_PASSAGES: VerbatimPassage[] = [
  {
    numeral: "I",
    context: "On Frontier Markets",
    quote:
      "They are countries we find to be messy. But I see beauty in the mess. I see potential and opportunity in that.",
    source: "Millennial Pakistan Interview, June 2017",
  },
  {
    numeral: "II",
    context: "On Launching i2i Ventures",
    quote:
      "As someone who has worked with startups for nearly a decade, there are many reasons a company can and does fail — bad investors should not be one of them.",
    source: "Challenging the Status Quo, Medium, August 2019",
  },
  {
    numeral: "III",
    context: "On Conviction & Longevity",
    quote:
      "Nine years later, I am still stubborn and driven, though hopefully a bit wiser. I still believe deeply and resolutely in the potential and power of entrepreneurs in the most overlooked places.",
    source: "Moving on, but not Away, Medium, November 2020",
  },
];

export const WRITING_AND_PRESS: PublishedWork[] = [
  {
    year: "2024",
    outlet: "Profit · Pakistan Today",
    title: "A few select startups made the funding needle budge slightly — are there any lessons to be learned?",
    kind: "Interview",
    href: "https://profit.pakistantoday.com.pk/2024/08/05/a-few-select-startups-made-the-funding-needle-budge-slightly-are-there-any-lessons-to-be-learned",
  },
  {
    year: "2021",
    outlet: "Dawn",
    title: "The era of VCs and boom of start-ups",
    kind: "Interview",
    href: "https://www.dawn.com/news/1611254",
  },
  {
    year: "2020",
    outlet: "Medium",
    title: "Moving on, but not Away.",
    kind: "Essay",
    href: "https://kalsoom82.medium.com/moving-on-but-not-away-e7b0df0f6b4a",
  },
  {
    year: "2019",
    outlet: "Medium",
    title: "Challenging the Status Quo: Launching i2i Ventures",
    kind: "Essay",
    href: "https://kalsoom82.medium.com/challenging-the-status-quo-launching-i2i-ventures-5aaea8376db7",
  },
  {
    year: "2019",
    outlet: "Profit · Pakistan Today",
    title: "Two new venture capital funds target Pakistani startups. Is there enough deal flow?",
    kind: "Interview",
    href: "https://profit.pakistantoday.com.pk/2019/08/14/two-new-venture-capital-funds-target-pakistani-startups-is-there-enough-deal-flow",
  },
  {
    year: "2017",
    outlet: "Millennial Pakistan",
    title: "Kalsoom Lakhani on Her Life, Startups, and the Impact Entrepreneurs Can Create",
    kind: "Interview",
    href: "https://medium.com/millennialpk/kalsoom-lakhani-on-her-life-startups-and-impact-entrepreneurs-can-create-ed47b47b9651",
  },
  {
    year: "Profile",
    outlet: "Atlantic Council",
    title: "Expert Directory — South Asia Center",
    kind: "Profile",
    href: "https://www.atlanticcouncil.org/expert/kalsoom-lakhani/",
  },
  {
    year: "Profile",
    outlet: "World Economic Forum",
    title: "People Directory — Kalsoom Lakhani",
    kind: "Profile",
    href: "https://www.weforum.org/people/kalsoom-lakhani",
  },
];
