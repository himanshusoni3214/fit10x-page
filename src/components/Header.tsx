import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sparkles, Send, Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function Header() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Synchronize darkMode state with html class
  useEffect(() => {
    const isDark = localStorage.getItem('theme') !== 'light';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const menuItems = [
    { label: 'Ecosystem', href: '#ecosystem' },
    { label: 'Live Demo', href: '#demo' },
    { label: 'AI Features', href: '#features' },
    { label: 'Marketplace', href: '#marketplace' },
    { label: 'Engine Core', href: '#architecture' },
    { label: 'Roadmap', href: '#roadmap' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-neutral-200/40 dark:border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-display font-black tracking-tighter shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-all">
            F10X
          </div>
          <div>
            <span className="font-display text-base font-black tracking-tight text-neutral-900 dark:text-neutral-100 flex items-center gap-1">
              Fit10X <Sparkles className="h-3 w-3 text-emerald-500 animate-pulse" />
            </span>
            <span className="text-[8px] font-mono uppercase tracking-widest text-neutral-400 block leading-none font-bold">
              AI Nutrition OS
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-6">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons + Mode Switcher */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme Switcher */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <a 
            href="#invest"
            className="text-xs font-semibold px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-black/5 dark:border-white/5 transition-all flex items-center gap-1"
          >
            Partner API <ArrowUpRight className="h-3 w-3" />
          </a>

          <a 
            href="#demo"
            className="text-xs font-semibold px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/10 transition-all"
          >
            Book a Demo
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>

      </div>

      {/* Mobile expandable dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden p-4 bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-900 space-y-3 shadow-lg">
          <nav className="flex flex-col gap-2.5">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          <div className="h-[1px] bg-neutral-100 dark:bg-neutral-900" />

          <div className="grid grid-cols-2 gap-2">
            <a 
              href="#invest"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 text-center border border-black/5 dark:border-white/5"
            >
              Partner Program
            </a>
            <a 
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold p-2.5 rounded-lg bg-emerald-500 text-white text-center shadow-md"
            >
              Request Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
