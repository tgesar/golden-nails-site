// src/components/Layout.js
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatWidget from './ChatWidget';

export default function Layout({ children, fontClass = '' }) {
  return (
    <div className={`${fontClass} font-sans flex flex-col min-h-screen bg-cream text-ink`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-grow">{children}</main>

      {/* Site-wide chat widget (bottom-right) */}
      <ChatWidget />

      <Footer />
    </div>
  );
}
