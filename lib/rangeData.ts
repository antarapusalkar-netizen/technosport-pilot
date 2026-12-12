// Women's range numbers given by the team (website audit, technosport.in, 18 Nov 2026).
export const AUDIT_SOURCE = "our website audit, technosport.in, 18 Nov 2026";
export const AUDIT = {
  listings: 680,
  byType: [
    { type: "T-shirts", count: 291 },
    { type: "Tights", count: 118 },
    { type: "Trackpants", count: 63 },
    { type: "Sports bras", count: 42 },
    { type: "Jackets", count: 29 },
  ],
  priceMin: 275,
  priceMax: 1099,
  sizes: "S to XXL, no XS",
  returns: "Returns within 7 days, no exchanges",
};

// Competitor legging MRPs given by the team (product pages, 6 Dec 2026).
export const MRP_SOURCE = "brand product pages, read 6 Dec 2026";
export const MRP = [
  { brand: "TechnoSport", min: 557, max: 683, us: true },
  { brand: "Decathlon", min: 799, max: 1299 },
  { brand: "Boldfit", min: 899, max: 1499 },
  { brand: "BlissClub", min: 1299, max: 1499, tag: "indirect competitor" },
];

// Two more rivals added 12 Dec 2026 (not in our survey; no awareness number for them).
export const MRP_EXTRA = [
  { brand: "HRX", min: 1399, max: 2199, tag: "not in our survey", source: "Myntra, seen 12 Dec 2026" },
  { brand: "Cult", min: 1599, max: 3799, tag: "not in our survey", source: "cultstore.com, seen 12 Dec 2026" },
];

// Colours read from technosport.in's women's category listings on 11 Dec 2026
// (every listing in each category; one colour per listing; names exactly as the site writes them).
export const COLOUR_SOURCE = "technosport.in women's category listings, read 11 Dec 2026";
export const COLOURS: { type: string; listingsToday: number; names: number; top: [string, number][] }[] = [
  { type: "T-shirts", listingsToday: 335, names: 95, top: [["Black", 23], ["Yellow", 22], ["Lilac", 20], ["Mint Green", 20], ["Midnight Blue", 16]] },
  { type: "Tights", listingsToday: 118, names: 74, top: [["Black", 8], ["Gulf Coast", 5], ["Vintage Indigo", 5], ["Chocolate A", 4], ["Light Grey", 4]] },
  { type: "Trackpants", listingsToday: 76, names: 44, top: [["Black", 7], ["Gulf Coast", 7], ["Chocolate A", 4], ["Vintage Indigo", 4], ["Woodland Gray", 4]] },
  { type: "Sports bras", listingsToday: 46, names: 27, top: [["Vintage Indigo", 4], ["Black", 3], ["Chocolate A", 3], ["Gulf Coast", 3], ["Teal", 3]] },
  { type: "Jackets", listingsToday: 32, names: 15, top: [["Black", 4], ["Ox Blood Red", 4], ["Oyster Gray", 4], ["Light Grey", 3], ["Woodland Gray", 3]] },
];
