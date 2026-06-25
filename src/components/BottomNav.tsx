import {
  LayoutDashboard,
  ArrowLeftRight,
  CreditCard,
  Wrench,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

// Show 5 most important nav items on mobile bottom bar
const mobileNav = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/transactions", label: "Transfers", icon: ArrowLeftRight },
  { to: "/credit-cards", label: "Cards", icon: CreditCard },
  { to: "/services", label: "Services", icon: Wrench },
  { to: "/settings", label: "Setting", icon: Settings },
];

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 flex items-center justify-around px-2 py-2 safe-area-bottom">
      {mobileNav.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${
              isActive
                ? "text-brand-600"
                : "text-slate-400 hover:text-slate-600"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div
                className={`grid h-8 w-8 place-items-center rounded-xl transition-colors ${
                  isActive ? "bg-brand-50" : ""
                }`}
              >
                <Icon size={18} />
              </div>
              <span className="text-[10px] font-medium">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
