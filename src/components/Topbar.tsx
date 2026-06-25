import { Search, Bell, Settings, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface TopbarProps {
  title: string;
  onMenuClick: () => void;
}

export default function Topbar({ title, onMenuClick }: TopbarProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-white md:bg-transparent border-b border-slate-100 md:border-b-0 px-6 md:px-10 py-3 md:py-4 flex flex-col gap-4 relative">
      {/* Top Row */}
      <div className="flex items-center justify-between gap-4">
        {/* Left side: hamburger on mobile, title on desktop */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full bg-white border border-slate-100 text-[rgb(52,60,106)] hover:text-brand-500 transition-colors shrink-0"
          >
            <Menu size={20} />
          </button>
          
          {/* Desktop Title */}
          <h1 className="hidden md:block text-[20px] leading-tight font-semibold text-ink">
            {title}
          </h1>
        </div>

        {/* Mobile Title (centered absolute) */}
        <h1 className="md:hidden text-[20px] font-semibold text-ink absolute left-1/2 -translate-x-1/2">
          {title}
        </h1>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Search Bar - Desktop Only */}
          <div className="hidden md:flex items-center gap-3 rounded-full bg-[rgb(244,246,251)] px-5 py-3 w-64">
            <Search size={18} className="text-slate-400 shrink-0" />
            <input
              placeholder="Search for something"
              className="bg-transparent text-sm text-[#8b93b0] placeholder:text-[#8b93b0] outline-none w-full"
            />
          </div>

          {/* Settings Icon - Desktop Only */}
          <button 
            onClick={() => navigate("/settings")}
            className="hidden md:grid h-12.5 w-12.5 place-items-center rounded-full bg-[rgb(244,246,251)] text-slate-400 hover:text-brand-500 transition-colors shrink-0"
          >
            <Settings size={20} />
          </button>

          {/* Bell Icon - Desktop Only */}
          <button className="hidden md:grid relative h-12.5 w-12.5 place-items-center rounded-full bg-[rgb(244,246,251)] text-rose-400 hover:text-rose-500 transition-colors shrink-0">
            <Bell size={20} />
            <span className="absolute right-3.5 top-3.5 h-2 w-2 rounded-full bg-rose-500" />
          </button>

          {/* Profile Avatar (both mobile and desktop) */}
          <div 
            onClick={() => navigate("/settings")}
            className="h-9 w-9 md:h-8 md:w-8 rounded-full overflow-hidden bg-linear-to-br from-brand-500 to-brand-700 flex items-center justify-center text-sm font-semibold text-white shrink-0 cursor-pointer"
          >
            <img
              src="/images/avatar.png"
              alt="Profile"
              className="h-8 w-8 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Bottom Row: Full-width Search Bar for Mobile/Tablet */}
      <div className="md:hidden w-full flex items-center gap-2.5 rounded-full bg-[rgb(244,246,251)] px-4 py-2.5">
        <Search size={16} className="text-[#8b93b0] shrink-0" />
        <input
          placeholder="Search for something"
          className="bg-transparent text-xs text-[#8b93b0] placeholder:text-[#8b93b0] outline-none w-full"
        />
      </div>
    </header>
  );
}
