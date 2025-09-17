'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search, Home, Book, Database, Info } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: '首頁', href: '/', icon: Home },
    { name: '指南', href: '/guides', icon: Book },
    { name: '資料庫', href: '/database', icon: Database },
    { name: '關於', href: '/about', icon: Info },
  ];

  return (
    <header className="relative z-20 bg-forest-canopy border-b border-tech-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-minecraft-gold rounded glow-effect group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <div className="w-full h-full flex items-center justify-center text-deep-biome-dark font-bold text-sm">
                MC
              </div>
            </div>
            <span className="text-xl font-heading font-semibold text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
              Digital Biome
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 px-3 py-2 text-stone-grey hover:text-holo-cyan transition-all duration-300 group"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-heading font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-grey" />
              <input
                type="text"
                placeholder="      搜尋方塊、生物..."
                className="pl-10 pr-4 py-2 w-64 bg-deep-biome-dark border border-tech-grey rounded text-glimmer-white placeholder-stone-grey focus:border-holo-cyan focus:glow-effect transition-all duration-300"
              />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded text-stone-grey hover:text-holo-cyan transition-colors duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-forest-canopy border-t border-tech-grey">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-2 text-stone-grey hover:text-holo-cyan hover:bg-deep-biome-dark rounded transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-heading font-medium">{item.name}</span>
                </Link>
              );
            })}
            
            {/* Mobile Search */}
            <div className="px-3 py-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-grey" />
                <input
                  type="text"
                  placeholder="搜尋方塊、生物..."
                  className="pl-10 pr-4 py-2 w-full bg-deep-biome-dark border border-tech-grey rounded text-glimmer-white placeholder-stone-grey focus:border-holo-cyan focus:glow-effect transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}