import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-white/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>© {new Date().getFullYear()} Lokithan G.R. All rights reserved.</div>
      </div>
    </footer>
  );
}
