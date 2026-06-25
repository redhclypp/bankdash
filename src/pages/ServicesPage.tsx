import { ShieldCheck, ShoppingBag, ShieldHalf, HandCoins, Briefcase, TrendingUp, User } from "lucide-react";

const highlights = [
  { icon: ShieldCheck, title: "Life Insurance", desc: "Unlimited protection", bg: "bg-brand-50 text-brand-600" },
  { icon: ShoppingBag, title: "Shopping", desc: "Buy. Think. Grow.", bg: "bg-amber-50 text-amber-500" },
  { icon: ShieldHalf, title: "Safety", desc: "We are your allies", bg: "bg-teal-50 text-teal-500" },
];

const services = [
  { icon: HandCoins, title: "Business loans", bg: "bg-rose-50 text-rose-400" },
  { icon: Briefcase, title: "Checking accounts", bg: "bg-amber-50 text-amber-500" },
  { icon: TrendingUp, title: "Savings accounts", bg: "bg-rose-50 text-rose-400", active: true },
  { icon: User, title: "Debit and credit cards", bg: "bg-brand-50 text-brand-600" },
  { icon: ShieldCheck, title: "Life Insurance", bg: "bg-teal-50 text-teal-500" },
  { icon: HandCoins, title: "Business loans", bg: "bg-rose-50 text-rose-400" },
];

export default function ServicesPage() {
  return (
    <div className="space-y-6 md:space-y-8">
      {/* Highlights: horizontal scroll on mobile */}
      <div className="-mx-4 md:mx-0 px-4 md:px-0">
        <div className="flex gap-3 overflow-x-auto md:grid md:grid-cols-3 pb-2 md:pb-0"
          style={{ scrollbarWidth: "none" }}>
          {highlights.map(({ icon: Icon, title, desc, bg }) => (
            <div
              key={title}
              className="rounded-2xl bg-white border border-slate-100 p-4 md:p-6 flex items-center gap-3 md:gap-4 shrink-0 w-56 md:w-auto"
            >
              <span className={`grid h-11 w-11 md:h-12 md:w-12 place-items-center rounded-full shrink-0 ${bg}`}>
                <Icon size={20} />
              </span>
              <div>
                <p className="font-bold text-sm md:text-base">{title}</p>
                <p className="text-xs md:text-sm text-slate-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services list */}
      <section>
        <h2 className="text-lg md:text-[22px] font-semibold text-ink mb-4 md:mb-5">Bank Services List</h2>
        <div className="space-y-3 md:space-y-4">
          {services.map(({ icon: Icon, title, bg, active }, i) => (
            <div
              key={`${title}-${i}`}
              className="rounded-2xl bg-white border border-slate-100 p-4 md:p-5 flex items-center gap-3 md:gap-6"
            >
              <span className={`grid h-10 w-10 md:h-11 md:w-11 place-items-center rounded-xl shrink-0 ${bg}`}>
                <Icon size={18} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{title}</p>
                <p className="text-xs text-slate-400">It is a long established</p>
              </div>
              <div className="hidden md:block shrink-0">
                <p className="text-sm font-semibold">Lorem Ipsum</p>
                <p className="text-xs text-slate-400">Many publishing</p>
              </div>
              <div className="hidden lg:block shrink-0">
                <p className="text-sm font-semibold">Lorem Ipsum</p>
                <p className="text-xs text-slate-400">Many publishing</p>
              </div>
              <button
                className={`shrink-0 text-sm font-semibold transition-colors ${
                  active
                    ? "text-brand-600"
                    : "text-slate-400 hover:text-brand-600"
                }`}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
