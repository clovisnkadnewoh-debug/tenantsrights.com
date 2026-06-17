import React from 'react';
import { Gavel, HelpCircle, Menu } from 'lucide-react';

interface MainHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenHelp: () => void;
  currentUser: { name: string; avatarChar: string };
}

export default function MainHeader({ activeTab, setActiveTab, onOpenHelp, currentUser }: MainHeaderProps) {
  return (
    <header className="fixed top-0 w-full z-40 bg-white border-b border-gray-100 flex items-center justify-between px-6 md:px-10 h-16 shadow-xs">
      {/* Brand logo & name */}
      <div 
        className="flex items-center gap-2.5 cursor-pointer select-none active:opacity-85"
        onClick={() => setActiveTab('home')}
        id="header-brand"
      >
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-200">
          <Gavel className="w-5.5 h-5.5" />
        </div>
        <span className="font-sans font-bold text-lg md:text-xl tracking-tight text-slate-900">
          Advocate Justice
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-1.5 font-sans text-sm font-medium">
        {[
          { id: 'home', label: 'Home' },
          { id: 'search', label: 'Directory Search' },
          { id: 'cases', label: 'My Cases' },
          { id: 'encyclopedia', label: 'Encyclopedia' }
        ].map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-link-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-50 text-blue-700 font-semibold shadow-xs shadow-blue-50' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Right widgets */}
      <div className="flex items-center gap-3.5">
        <button
          id="btn-global-help"
          onClick={onOpenHelp}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all cursor-pointer"
          title="Open virtual assistant"
        >
          <HelpCircle className="w-5.5 h-5.5" />
        </button>

        {/* User initials block */}
        <div 
          onClick={() => setActiveTab('cases')}
          className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm select-none cursor-pointer hover:bg-blue-700 active:scale-95 transition-all shadow-sm"
          title={`View files for ${currentUser.name}`}
        >
          {currentUser.avatarChar}
        </div>
      </div>
    </header>
  );
}
