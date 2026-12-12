// The 180-day plan, worded as in our Demo Day deck (14 Dec 2026). Nothing here is invented.
export const PLAN_SRC = "our Demo Day deck, 14 Dec 2026";

export type Group = { title: string; items: string[] };

export const P1 = {
  kicker: "Phase 1 · Days 0–30",
  title: "Listen & Learn",
  objective: "Understand why women buy, hesitate or choose not to buy shortlisted SKUs.",
  items: [
    "Shortlist three mid-performing SKUs for improvement",
    "WhatsApp surveys: reach existing customers in the brand database, with a participation incentive",
    "Dedicated CX calling: speak directly with customers about purchase barriers and why women choose competing brands",
    "Collect consumer feedback on the three SKUs",
    "Rank product improvement opportunities",
    "Clear product modification recommendations",
  ],
};

export const P2 = {
  kicker: "Phase 2 · Days 31–90",
  title: "Improve & Prepare",
  objective: "Turn consumer feedback into improved products for pilot phase testing.",
  groups: [
    {
      title: "Product & manufacturing",
      items: [
        "Translate feedback into product improvements",
        "Refine fit, sizing, fabric, design and functionality",
        "Manufacture improved pilot inventory for the three shortlisted SKUs",
      ],
    },
    {
      title: "Marketing & pre-launch",
      items: [
        "Develop product-led launch communication",
        "Create campaign content and launch assets",
        "Build anticipation across digital channels",
      ],
    },
    {
      title: "Pilot store readiness",
      items: [
        "Select five best-performing EBOs",
        "Allocate 500 units per SKU per outlet",
        "Prepare inventory, stores and retail teams and ensure smooth distribution",
      ],
    },
  ] as Group[],
  outcome: "Three improved products. 7,500 units ready. Five outlets prepared for launch.",
};

export const P3 = {
  kicker: "Phase 3 · Days 91–120",
  title: "Launch & Activate",
  objective: "Improve trials, engagement and sales across five EBOs.",
  groups: [
    {
      title: "Digital & Performance",
      items: ["Social media campaigns", "Performance marketing", "Product content and creator collaborations"],
    },
    {
      title: "Customer & WhatsApp",
      items: [
        "Re-engage existing customers",
        "Targeted WhatsApp campaigns",
        "Referral-led outreach to women in customers' families",
      ],
    },
    {
      title: "Community & Experience",
      items: ["In-store product experiences", "Fitness and wellness activations", "Trials, reviews and word-of-mouth"],
    },
  ] as Group[],
  metrics: [
    "Units sold and sell-through: volume and rate of sale",
    "Sales velocity: by store and SKU",
    "Customer response: feedback and product acceptance",
    "Profitability: gross margin and average selling price",
  ],
  outcome: "Identify which products and activations demonstrate the strongest potential.",
};

export const P4 = {
  kicker: "Phase 4 · Days 121–180",
  title: "Evaluate & Scale",
  objective: "Invest further in products that demonstrate commercial potential.",
  items: [
    "Measure: sales, sell-through, customer response, store performance, profitability",
    "Identify what works: winning products, preferred fits, price points, effective marketing channels, strongest activations",
    "Build the playbook: turn what the pilot proves into a playbook for all remaining women's SKUs",
  ],
  scale: [
    "Meet sales and sell-through benchmarks",
    "Generate positive customer response",
    "Justify further production and marketing investment",
  ],
  stop: [
    "Consistently underperform sales expectations",
    "Show insufficient consumer demand",
    "Do not justify further investment",
  ],
  rule: "Define sales, sell-through and profitability thresholds before the pilot begins. Base final decisions on pre-agreed commercial criteria.",
};

export const flat = (groups: Group[]) => groups.flatMap((g) => g.items);
export const P2_ITEMS = flat(P2.groups);
export const P3_ITEMS = flat(P3.groups);
export const SKU_COUNT = 3;
