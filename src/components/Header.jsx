import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex h-14 items-center justify-between bg-secondary px-4 text-white">
      {/* Left side */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          {/* Logo mock */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-wide">Worcspace</span>
        </div>
        
        <button className="flex items-center gap-2 rounded bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20 transition-colors">
          Worcspace 1 <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* Middle Search */}
      <div className="flex flex-1 justify-center px-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-md bg-indigo-900/50 border border-white/10 py-1.5 pl-10 pr-12 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-white/20 bg-white/5 px-1.5 py-0.5 text-[10px] text-gray-400">
            ⌘K
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button className="relative text-gray-300 hover:text-white transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-0 top-0 block h-2 w-2 rounded-full bg-red-500"></span>
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-white hover:bg-indigo-500 transition-colors">
          DA
        </button>
      </div>
    </header>
  );
};

export default Header;
