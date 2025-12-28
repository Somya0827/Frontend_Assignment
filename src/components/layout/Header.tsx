import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200 py-4 px-6 flex justify-between items-center sticky top-0 z-40">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold">P</span>
        </div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">PlacementPortal</h1>
      </div>
      <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
        <span className="text-blue-600 border-b-2 border-blue-600 pb-1">Discover</span>
        <span className="hover:text-slate-800 cursor-pointer">Applications</span>
        <span className="hover:text-slate-800 cursor-pointer">Profile</span>
      </nav>
      <div className="w-8 h-8 bg-slate-100 rounded-full border border-slate-200" />
    </header>
  );
};

export default Header;