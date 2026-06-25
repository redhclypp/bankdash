import { X } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "/images/icons/Dashboard.png", iconSize: "h-5 w-5" },
  { to: "/transactions", label: "Transactions", icon: "/images/icons/Transaction.png", iconSize: "h-5 w-5" },
  { to: "/accounts", label: "Accounts", icon: "/images/icons/Account.png", iconSize: "h-5 w-5" },
  { to: "/investments", label: "Investments", icon: "/images/icons/investments.png", iconSize: "h-5 w-5" },
  { to: "/credit-cards", label: "Credit Cards", icon: "/images/icons/credit-cards.png", iconSize: "h-5 w-5" },
  { to: "/loans", label: "Loans", icon: "/images/icons/Loans.png", iconSize: "h-5 w-5" },
  { to: "/services", label: "Services", icon: "/images/icons/Services.png", iconSize: "h-5 w-5" },
  { to: "/privileges", label: "My Privileges", icon: "/images/icons/My Privilege.png", iconSize: "h-5 w-5" },
  { to: "/settings", label: "Setting", icon: "/images/icons/Setting.png", iconSize: "h-5 w-5" },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ open = false, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay for mobile/tablet drawer */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-full w-60 flex flex-col bg-white border-r border-slate-100 shrink-0
          transition-transform duration-300 ease-in-out
          md:static md:translate-x-0 md:flex
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-7">
          <div className="flex items-center gap-2">
            <img
              src="/images/credit-card.png"
              alt="BankDash Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-lg font-black text-ink" style={{ fontFamily: "var(--font-logo)" }}>BankDash.</span>
          </div>
          {/* Close button mobile */}
          <button
            onClick={onClose}
            className="md:hidden grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navItems.map(({ to, label, icon, iconSize }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${isActive
                  ? "bg-brand-50 text-brand-600 font-semibold"
                  : "text-muted font-medium hover:bg-slate-50 hover:text-slate-500"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute -left-4 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-brand-500" />
                  )}
                  {typeof icon === "string" ? (
                    <img
                      src={icon}
                      alt={label}
                      className={`${iconSize} object-contain transition-all`}
                      style={
                        isActive
                          ? { filter: "brightness(0) saturate(100%) invert(9%) sepia(99%) saturate(6747%) hue-rotate(245deg) brightness(97%) contrast(109%)" }
                          : { filter: "brightness(0) saturate(100%) invert(80%) sepia(4%) saturate(6%) hue-rotate(349deg) brightness(92%) contrast(85%)" }
                      }
                    />
                  ) : (
                    (() => {
                      const IconComp = icon as any;
                      return <IconComp size={18} />;
                    })()
                  )}
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

      </aside>
    </>
  );
}
