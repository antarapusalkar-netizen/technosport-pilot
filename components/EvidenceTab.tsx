"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Building2, Search, Swords, Users, MessageCircle, Star, Smartphone, ClipboardList } from "lucide-react";
import { Card, SectionTitle } from "./ui";
import SurveyUpload from "./SurveyUpload";

const NAVY = "#241D44";
const PURPLE = "#44377B";
const ORANGE = "#FF7B00";
const LIGHT = "#C9C5DC";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-white p-4">
      <div className="text-xl font-extrabold text-navy sm:text-2xl">{value}</div>
      <div className="mt-1 text-xs text-purple">{label}</div>
    </div>
  );
}

const channelShare = [
  { name: "General trade", value: 5 },
  { name: "Modern trade", value: 15 },
  { name: "Own stores", value: 17 },
];

const listings = [
  { name: "Amazon", value: 13 },
  { name: "Myntra", value: 18 },
  { name: "Flipkart", value: 19 },
  { name: "Nykaa Fashion", value: 20 },
];

const ratings = [
  { name: "Women's", value: 847 },
  { name: "Men's", value: 11499 },
];

const amazonSplit = [
  { name: "Women's listings", value: 40 },
  { name: "Other listings", value: 259 },
];

const competitors = [
  { brand: "TechnoSport", price: "Rs 557-683", xs: "No (S to 2XL)", meas: "-" },
  { brand: "Decathlon", price: "Rs 799-1,299", xs: "2 of 4 products", meas: "No" },
  { brand: "Boldfit", price: "Rs 899-1,499", xs: "0 of 3 leggings", meas: "No" },
  { brand: "BlissClub", price: "Rs 1,299-1,499", xs: "7 of 8 products", meas: "No" },
];

const survey: { label: string; x: number; n: number; note?: string }[] = [
  { label: "Heard of TechnoSport", x: 3, n: 14 },
  { label: "Bought TechnoSport", x: 0, n: 27, note: "shoppers" },
  { label: "Fit is a top factor", x: 12, n: 13, note: "buyers" },
  { label: "Sizes differ across brands", x: 8, n: 15 },
  { label: "Loses shape after washes", x: 9, n: 15 },
  { label: "Paid Rs 1,100+ for last piece", x: 8, n: 15 },
  { label: "Would try a brand a friend recommends", x: 8, n: 14 },
  { label: "Would try a brand they can try or see in a store", x: 7, n: 14 },
  { label: "Would try for a lower price", x: 3, n: 14 },
  { label: "Chose XS", x: 0, n: 7, note: "round 2 only" },
];

function Dots({ x, n }: { x: number; n: number }) {
  return (
    <div className="flex flex-wrap gap-1" aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < x ? "bg-orange" : "bg-white ring-1 ring-purple/25"}`} />
      ))}
    </div>
  );
}

export default function EvidenceTab() {
  return (
    <div>
      {/* A */}
      <SectionTitle letter="A">Where TechnoSport is today</SectionTitle>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Revenue and channels" icon={Building2} source="TechnoSport founder's office, Nov 2026; our arithmetic">
          <div className="grid grid-cols-3 gap-3">
            <Stat value="~Rs 600 Cr" label="Revenue" />
            <Stat value="~80%" label="General trade (Rs 480 Cr)" />
            <Stat value="~20%" label="Modern trade (Rs 120 Cr)" />
          </div>
          <div className="mt-4 rounded-xl bg-white p-4 text-sm">
            <div className="font-semibold">Women overall: about 7%, about Rs 42 Cr (our estimate)</div>
            <div className="mt-1 text-purple">5% × Rs 480 Cr + 15% × Rs 120 Cr = about Rs 42 Cr</div>
          </div>
          <div className="mt-3 rounded-xl border-2 border-dashed border-orange/60 bg-white p-4 text-sm">
            <span className="font-semibold">Company aim:</span> women 30-50% of own-store sales
          </div>
        </Card>
        <Card title="Women's share of sales by channel (%)" icon={Users} source="TechnoSport founder's office, Nov 2026">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelShare} margin={{ top: 20, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#fff" />
                <XAxis dataKey="name" tick={{ fill: NAVY, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: PURPLE, fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip formatter={(v) => [`${v}%`, "Women's share"]} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} fill={PURPLE}>
                  <LabelList dataKey="value" position="top" formatter={(v) => `${v}%`} fill={NAVY} fontSize={12} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-purple">Aim for own stores: 30-50%.</p>
        </Card>
      </div>

      {/* B */}
      <SectionTitle letter="B">Can women find it?</SectionTitle>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Women's share of TechnoSport listings (%)" icon={Search} source="Our audit, Nov-Dec 2026">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={listings} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
                <XAxis type="number" hide domain={[0, 25]} />
                <YAxis type="category" dataKey="name" width={100} tick={{ fill: NAVY, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => [`${v}%`, "Women's share of listings"]} />
                <Bar dataKey="value" fill={ORANGE} radius={[0, 6, 6, 0]} barSize={22}>
                  <LabelList dataKey="value" position="right" formatter={(v) => `${v}%`} fill={NAVY} fontSize={12} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Amazon: ratings and listings" icon={Star} source="Our audit, Nov-Dec 2026">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-3">
              <div className="mb-1 text-xs font-semibold text-purple">Ratings: women&apos;s vs men&apos;s products</div>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ratings} margin={{ top: 18, right: 4, left: 4, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: NAVY, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip formatter={(v) => [Number(v).toLocaleString("en-IN"), "Ratings"]} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      <Cell fill={ORANGE} />
                      <Cell fill={LIGHT} />
                      <LabelList dataKey="value" position="top" formatter={(v) => Number(v).toLocaleString("en-IN")} fill={NAVY} fontSize={12} fontWeight={700} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-xl bg-white p-3">
              <div className="mb-1 text-xs font-semibold text-purple">40 of 299 listings are women&apos;s</div>
              <div className="relative h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={amazonSplit} dataKey="value" innerRadius="60%" outerRadius="90%" startAngle={90} endAngle={-270} stroke="none">
                      <Cell fill={ORANGE} />
                      <Cell fill={LIGHT} />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center">
                  <div>
                    <div className="text-xl font-extrabold">40</div>
                    <div className="text-[10px] text-purple">of 299</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
        <Card title="Quick commerce" icon={Smartphone} source="Our audit, Nov-Dec 2026">
          <div className="grid grid-cols-2 gap-3">
            <Stat value="1 of 21" label="Zepto: women's items" />
            <Stat value="None" label="Blinkit: women's items" />
          </div>
        </Card>
        <Card title="What we checked" icon={ClipboardList} source="Our audit, Nov-Dec 2026">
          <ul className="space-y-1.5 text-sm">
            <li>• 680 women&apos;s items on technosport.in</li>
            <li>• 7 marketplaces and quick-commerce apps</li>
            <li>• 3 rival brands&apos; product pages</li>
            <li>• 74 TechnoSport ads in the Meta Ad Library</li>
          </ul>
        </Card>
      </div>

      {/* C */}
      <SectionTitle letter="C">Competitors</SectionTitle>
      <Card icon={Swords} title="Women's leggings: price, XS and measurements" source="Rival product pages, Dec 2026">
        <div className="-mx-2 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="text-xs text-purple">
                <th className="px-2 py-2 font-semibold">Brand</th>
                <th className="px-2 py-2 font-semibold">Women&apos;s leggings price</th>
                <th className="px-2 py-2 font-semibold">XS offered</th>
                <th className="px-2 py-2 font-semibold">Shows garment measurements</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c) => (
                <tr key={c.brand} className={`border-t border-white ${c.brand === "TechnoSport" ? "bg-white font-semibold" : ""}`}>
                  <td className="px-2 py-2.5">{c.brand}</td>
                  <td className="px-2 py-2.5">{c.price}</td>
                  <td className="px-2 py-2.5">{c.xs}</td>
                  <td className="px-2 py-2.5">{c.meas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-purple">BlissClub is an indirect competitor (higher price range).</p>
      </Card>

      {/* D */}
      <SectionTitle letter="D">Market</SectionTitle>
      <Card
        icon={Users}
        title="Women who exercise in Indian cities"
        source="UN World Population Prospects 2024; NSO Time Use Survey 2019 and 2024; our calculation"
      >
        <div className="space-y-2">
          {[
            { v: "388.7 M", l: "Women aged 15-49", w: "100%" },
            { v: "139.9 M", l: "In cities (36%)", w: "72%" },
            { v: "11.3 M", l: "Exercise on a given day (8.1%)", w: "44%" },
          ].map((s) => (
            <div key={s.v} className="flex justify-center">
              <div
                className="flex flex-col items-center justify-center rounded-xl bg-navy px-3 py-3 text-center text-white sm:flex-row sm:gap-3"
                style={{ width: s.w, minWidth: 220 }}
              >
                <span className="text-lg font-extrabold">{s.v}</span>
                <span className="text-xs opacity-90">{s.l}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-white p-4 text-center">
          <div className="text-2xl font-extrabold text-orange">Rs 1,400-6,100 Cr a year</div>
          <div className="mt-1 text-xs text-purple">11.3 M × 2-4 pieces × Rs 620-1,350</div>
        </div>
      </Card>

      {/* E */}
      <SectionTitle letter="E">Survey: early signal</SectionTitle>
      <Card
        icon={MessageCircle}
        title="What women told us"
        source="Our survey, two rounds, Nov-Dec 2026; counts are women who answered each question"
      >
        <div className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-300">
          Early signal: small survey. These are counts, not percentages.
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {survey.map((s) => (
            <li key={s.label} className="rounded-xl bg-white p-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm">{s.label}</span>
                <span className="shrink-0 text-sm font-extrabold">
                  {s.x} of {s.n}
                  {s.note && <span className="ml-1 text-xs font-normal text-purple">{s.note}</span>}
                </span>
              </div>
              <div className="mt-2">
                <Dots x={s.x} n={s.n} />
              </div>
            </li>
          ))}
        </ul>
      </Card>

      {/* F */}
      <SectionTitle letter="F">Add your own survey</SectionTitle>
      <SurveyUpload />
    </div>
  );
}
