import { useState } from "react";
import { CreditCard as CardIcon, Lock, Apple } from "lucide-react";
import { PieChart, Pie, Cell } from "recharts";

const balanceCards = [
  { variant: "light" as const },
  { variant: "dark" as const },
  { variant: "outline" as const },
];

const chartData = [
  { name: "ABM Bank", value: 25, color: "#22c7b5" },
  { name: "BRC Bank", value: 20, color: "#ff6f9c" },
  { name: "MCP Bank", value: 30, color: "#ffb648" },
  { name: "DBL Bank", value: 25, color: "#4f5fee" },
];

const cardList = [
  { bank: "DBL Bank", number: "**** **** 5600", holder: "William", color: "bg-brand-50 text-brand-600" },
  { bank: "BRC Bank", number: "**** **** 4300", holder: "Michel", color: "bg-rose-50 text-rose-400" },
  { bank: "ABM Bank", number: "**** **** 7560", holder: "Edward", color: "bg-amber-50 text-amber-500" },
];

const cardSettings = [
  { icon: CardIcon, title: "Block Card", desc: "Instantly block your card", bg: "bg-amber-50 text-amber-500" },
  { icon: Lock, title: "Change Pin Code", desc: "Choose another pin code", bg: "bg-brand-50 text-brand-600" },
  { icon: () => <span className="font-bold text-base">G</span>, title: "Add to Google Pay", desc: "Withdraw without any card", bg: "bg-rose-50 text-rose-400" },
  { icon: Apple, title: "Add to Apple Pay", desc: "Withdraw without any card", bg: "bg-teal-50 text-teal-500" },
  { icon: Apple, title: "Add to Apple Store", desc: "Withdraw without any card", bg: "bg-teal-50 text-teal-500" },
];

/** EMV Chip — pure SVG, no image needed */
function ChipIcon({ dark = false }: { dark?: boolean }) {
  return (
    <img
      src={dark ? "/images/PojokKananCardDark.png" : "/images/PojokKananCard.png"}
      alt="EMV Chip"
      className="h-8 w-8 object-contain"
    />
  );
}

/** Mastercard-style overlapping circles */
function MastercardIcon({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex -space-x-2.5">
      <span
        className="h-5 w-5 rounded-full"
        style={{ backgroundColor: dark ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.5)" }}
      />
      <span
        className="h-5 w-5 rounded-full"
        style={{ backgroundColor: dark ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.35)" }}
      />
    </div>
  );
}

function BalanceCard({ variant }: { variant: "light" | "dark" | "outline" }) {
  const isOutline = variant === "outline";
  const isDark = variant === "dark";

  const gradient = isDark
    ? "linear-gradient(135deg,#2323F5 0%,#3A3BF2 100%)"
    : "linear-gradient(135deg,#5B8DF9 0%,#4D6FFF 100%)";

  return (
    <div
      className={`w-full h-50 rounded-[25px] overflow-hidden shadow-sm ${isOutline
          ? "bg-white border border-[#E6EFF5]"
          : "text-white"
        }`}
      style={!isOutline ? { background: gradient } : {}}
    >
      <div className="px-7 pt-6 pb-2">

        {/* TOP */}
        <div className="flex items-start justify-between">
          <div>
            <p
              className={`text-[9px] leading-none ${isOutline ? "text-[#718EBF]" : "text-white/70"
                }`}
            >
              Balance
            </p>

            <p
              className={`mt-1 text-[15px] font-semibold ${isOutline ? "text-[rgb(52,60,106)]" : "text-white"
                }`}
              style={{ fontFamily: "var(--font-card)" }}
            >
              $5,756
            </p>
          </div>

          <ChipIcon dark={isOutline} />
        </div>

        {/* HOLDER */}
        <div className="flex justify-between mt-7">
          <div>
            <p
              className={`text-[9px] uppercase tracking-widest ${isOutline ? "text-[#718EBF]" : "text-white/60"
                }`}
            >
              Card Holder
            </p>

            <p
              className={`text-[13px] font-medium mt-1 ${isOutline ? "text-[rgb(52,60,106)]" : "text-white"
                }`}
            >
              Eddy Cusuma
            </p>
          </div>

          <div className="text-right">
            <p
              className={`text-[9px] uppercase tracking-widest ${isOutline ? "text-[#718EBF]" : "text-white/60"
                }`}
            >
              Valid Thru
            </p>

            <p
              className={`text-[13px] font-medium mt-1 ${isOutline ? "text-[rgb(52,60,106)]" : "text-white"
                }`}
              style={{ fontFamily: "var(--font-card)" }}
            >
              12/22
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div
        className={`flex items-center justify-between px-7 py-5 ${isOutline
            ? "border-t border-[#E6EFF5]"
            : "border-t border-white/15"
          }`}
      >
        <p
          className={`text-[15px] tracking-[0.08em] ${isOutline ? "text-[rgb(52,60,106)]" : "text-white"
            }`}
          style={{ fontFamily: "var(--font-card)" }}
        >
          3778 **** **** 1234
        </p>

        <MastercardIcon dark={isOutline} />
      </div>
    </div>
  );
}


export default function CreditCardsPage() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  return (
    <div className="space-y-6 md:space-y-8">
      {/* My Cards */}
      <section>
        <h2 className="text-lg md:text-[22px] font-semibold text-ink mb-4 md:mb-5">My Cards</h2>

        {/* Mobile: horizontal scroll carousel */}
        <div className="md:hidden -mx-4 px-4">
          <div
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 scrollbar-hide"
            style={{ scrollbarWidth: "none" }}
            onScroll={(e) => {
              const container = e.currentTarget;
              const scrollPosition = container.scrollLeft;
              const itemWidth = container.firstElementChild?.clientWidth || 280;
              const newIndex = Math.round(scrollPosition / (itemWidth + 12));
              if (newIndex >= 0 && newIndex < balanceCards.length) {
                setActiveCardIndex(newIndex);
              }
            }}
          >
            {balanceCards.map((c, i) => (
              <div key={i} className="snap-center shrink-0 w-[calc(100vw-6rem)]">
                <BalanceCard variant={c.variant} />
              </div>
            ))}
          </div>
          {/* Dot indicators */}
          <div className="flex justify-center gap-1.5 mt-2">
            {balanceCards.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === activeCardIndex ? "w-4 bg-brand-600" : "w-1.5 bg-slate-200"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: grid */}
        <div className="hidden xl:grid grid-cols-3 gap-6">
          {balanceCards.map((c, i) => (
            <BalanceCard key={i} variant={c.variant} />
          ))}
        </div>
      </section>

      {/* Card Expense Statistics + Card List */}
      <section className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-5">
        <div>
          <h2 className="text-lg md:text-[22px] font-semibold text-ink mb-4 md:mb-5">Card Expense Statistics</h2>
          <div className="rounded-2xl bg-white border border-slate-100 p-5 md:p-6">
            <div className="flex justify-center">
              <PieChart width={350} height={225}>
                <Pie
                  data={chartData}
                  dataKey="value"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                  stroke="none"
                  startAngle={90}
                  endAngle={-270}
                >
                  {chartData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
              </PieChart>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {chartData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                  {d.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg md:text-[22px] font-semibold text-ink mb-4 md:mb-5">Card List</h2>
          <div className="space-y-3 md:space-y-4">
            {cardList.map((c) => (
              <div
                key={c.bank}
                className="rounded-2xl bg-white border border-slate-100 p-4 md:p-5 flex items-center gap-3 md:gap-6"
              >
                <span className={`grid h-10 w-10 md:h-11 md:w-11 place-items-center rounded-xl shrink-0 ${c.color}`}>
                  <CardIcon size={18} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">Card Type</p>
                      <p className="text-xs text-slate-400">Secondary</p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-semibold">Bank</p>
                      <p className="text-xs text-slate-400">{c.bank}</p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-sm font-semibold">Card Number</p>
                      <p className="text-xs text-slate-400">{c.number}</p>
                    </div>
                    <button className="text-sm font-semibold text-brand-600 hover:underline whitespace-nowrap">
                      View Details
                    </button>
                  </div>
                  {/* Mobile: show bank below */}
                  <p className="sm:hidden text-xs text-slate-400 mt-1">{c.bank}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add New Card + Card Setting */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5">
        <div>
          <h2 className="text-lg md:text-[22px] font-semibold text-ink mb-4 md:mb-5">Add New Card</h2>
          <div className="rounded-2xl bg-white border border-slate-100 p-5 md:p-6">
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Credit Card generally means a plastic card issued by Scheduled Commercial
              Banks assigned to a Cardholder, with a credit limit, that can be used to
              purchase goods and services on credit or obtain cash advances.
            </p>
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              <Field label="Card Type" placeholder="Classic" />
              <Field label="Name On Card" placeholder="My Cards" />
              <Field label="Card Number" placeholder="**** **** **** ****" />
              <Field label="Expiration Date" placeholder="25 January 2025" />
              <button
                type="button"
                className="sm:col-span-2 w-full md:w-auto md:justify-self-start md:px-14 rounded-xl bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
              >
                Add Card
              </button>
            </form>
          </div>
        </div>

        <div>
          <h2 className="text-lg md:text-[22px] font-semibold text-ink mb-4 md:mb-5">Card Setting</h2>
          <div className="rounded-2xl bg-white border border-slate-100 p-4 md:p-5 space-y-4 md:space-y-5">
            {cardSettings.map(({ icon: Icon, title, desc, bg }) => (
              <div key={title} className="flex items-center gap-4">
                <span className={`grid h-10 w-10 md:h-11 md:w-11 place-items-center rounded-xl shrink-0 ${bg}`}>
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-slate-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-500 placeholder:text-slate-300 outline-none focus:border-brand-400"
      />
    </label>
  );
}
