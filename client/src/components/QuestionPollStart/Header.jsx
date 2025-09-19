import React from "react";

function Header() {
  return (
    <header className="px-8 py-6 flex justify-end">
      <button className="flex items-center gap-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full px-5 py-3 shadow-lg hover:opacity-95 transition">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-95">
          <path
            d="M12 5v14M5 12h14"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm font-medium">View Poll history</span>
      </button>
    </header>
  );
}

export default Header;
