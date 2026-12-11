// Competitor facts read from each brand's own website on 11 Dec 2026 (leggings compared like for like).
// TechnoSport's row uses the team's website audit (18 Nov 2026) and technosport.in/store (11 Dec 2026).

export type Rival = {
  brand: string;
  us?: boolean;
  leggings: string;
  leggingsSrc: string;
  xs: string;
  xsTone: "good" | "bad" | "mid";
  sizes: string;
  returns: string;
  exchange: string;
  policySrc: string;
  stores: string;
  storesSrc: string;
};

export const RIVALS: Rival[] = [
  {
    brand: "TechnoSport",
    us: true,
    leggings: "118 tights",
    leggingsSrc: "our website audit, technosport.in, 18 Nov 2026",
    xs: "No XS",
    xsTone: "bad",
    sizes: "S to XXL",
    returns: "7 days",
    exchange: "No exchanges",
    policySrc: "our website audit, technosport.in, 18 Nov 2026",
    stores: "91 exclusive + 31 TechnoExpress",
    storesSrc: "technosport.in/store, read 11 Dec 2026",
  },
  {
    brand: "Decathlon",
    leggings: "124 in stock",
    leggingsSrc: "decathlon.in women's leggings page, read 11 Dec 2026",
    xs: "XS on 44 of 124",
    xsTone: "mid",
    sizes: "2XS to 5XL",
    returns: "30 days, online or in store",
    exchange: "Size and colour exchange, 30 days",
    policySrc: "decathlon.in return policy, read 11 Dec 2026",
    stores: "100+ stores in 19 states",
    storesSrc: "decathlon.in/store, read 11 Dec 2026",
  },
  {
    brand: "Boldfit",
    leggings: "29",
    leggingsSrc: "boldfit.com leggings collection, read 11 Dec 2026",
    xs: "No XS",
    xsTone: "bad",
    sizes: "S to 3XL",
    returns: "14 days, store credit only",
    exchange: "Exchange for a different item",
    policySrc: "boldfit.com refund policy, read 11 Dec 2026",
    stores: "No store finder on its website",
    storesSrc: "boldfit.com, read 11 Dec 2026",
  },
  {
    brand: "BlissClub",
    leggings: "30",
    leggingsSrc: "blissclub.com bottoms collection, read 11 Dec 2026",
    xs: "XS on all 30",
    xsTone: "good",
    sizes: "XS to 4XL",
    returns: "14 days, full refund",
    exchange: "Returns and exchanges",
    policySrc: "blissclub.com refund policy, read 11 Dec 2026",
    stores: "14 stores in 9 cities (incl. HSR, Bengaluru)",
    storesSrc: "blissclub.com store locator, read 11 Dec 2026",
  },
];
