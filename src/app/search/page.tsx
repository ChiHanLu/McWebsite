'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ArrowRight, Box, Heart, Sparkles } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedType, setSelectedType] = useState('全部');

  const categories = ['全部', '方塊', '生物', '物品', '合成配方'];
  const types = ['全部', '建築', '裝飾', '工具', '武器', '食物', '材料', '敵對', '友好', '中性'];

  const searchResults = [
    { name: '鑽石礦石', type: '方塊', category: '礦物', rarity: 'rare', href: '/database/blocks/diamond-ore', icon: '💎' },
    { name: '苦力怕', type: '生物', category: '敵對', rarity: 'common', href: '/database/mobs/creeper', icon: '💥' },
    { name: '附魔台', type: '方塊', category: '功能', rarity: 'uncommon', href: '/database/blocks/enchanting-table', icon: '✨' },
    { name: '鐵劍', type: '物品', category: '武器', rarity: 'common', href: '/database/items/iron-sword', icon: '⚔️' },
    { name: '終界龍', type: '生物', category: 'Boss', rarity: 'legendary', href: '/database/mobs/ender-dragon', icon: '🐉' },
    { name: '紅石', type: '物品', category: '材料', rarity: 'common', href: '/database/items/redstone', icon: '🔴' },
    { name: '小麥', type: '物品', category: '食物', rarity: 'common', href: '/database/items/wheat', icon: '🌾' },
    { name: '鑽石鎬', type: '物品', category: '工具', rarity: 'rare', href: '/database/items/diamond-pickaxe', icon: '⛏️' },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-stone-grey';
      case 'uncommon': return 'text-emerald-green';
      case 'rare': return 'text-lapis-blue';
      case 'legendary': return 'text-minecraft-gold';
      default: return 'text-stone-grey';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-stone-grey';
      case 'uncommon': return 'border-emerald-green';
      case 'rare': return 'border-lapis-blue';
      case 'legendary': return 'border-minecraft-gold';
      default: return 'border-tech-grey';
    }
  };

  const filteredResults = searchResults.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || item.type === selectedCategory;
    const matchesType = selectedType === '全部' || item.category === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              搜尋資料庫
            </h1>
            <p className="text-xl text-stone-grey max-w-3xl mx-auto">
              在超過 1000+ 個方塊、生物和物品中快速找到你需要的內容
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-stone-grey" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋方塊、生物、物品..."
                className="w-full pl-14 pr-4 py-4 bg-forest-canopy border-2 border-tech-grey rounded text-glimmer-white placeholder-stone-grey focus:border-minecraft-gold focus:glow-effect transition-all duration-300 text-lg"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-stone-grey" />
                <span className="text-stone-grey font-medium">篩選:</span>
              </div>
              
              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-forest-canopy border border-tech-grey rounded text-glimmer-white focus:border-holo-cyan transition-all duration-300"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {/* Type Filter */}
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 bg-forest-canopy border border-tech-grey rounded text-glimmer-white focus:border-holo-cyan transition-all duration-300"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Results */}
          <div className="mb-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-heading font-semibold">
                搜尋結果 ({filteredResults.length})
              </h2>
              {searchQuery && (
                <span className="text-stone-grey">
                  搜尋: &quot;{searchQuery}&quot;
                </span>
              )}
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredResults.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`card group cursor-pointer ${getRarityBorder(item.rarity)} hover:border-minecraft-gold transition-all duration-300`}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-stone-grey">{item.type}</span>
                      <span className={`text-xs font-mono ${getRarityColor(item.rarity)}`}>
                        {item.rarity}
                      </span>
                    </div>
                    <span className="text-xs text-stone-grey">{item.category}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-grey group-hover:text-minecraft-gold transition-colors duration-300" />
                </div>
              </Link>
            ))}
          </div>

          {filteredResults.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-heading font-semibold text-glimmer-white mb-2">
                沒有找到相關結果
              </h3>
              <p className="text-stone-grey">
                嘗試調整搜尋關鍵字或篩選條件
              </p>
            </div>
          )}

          {/* Quick Access */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/database/blocks" className="card group cursor-pointer border-emerald-green">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-green rounded flex items-center justify-center">
                  <Box className="w-6 h-6 text-deep-biome-dark" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-glimmer-white group-hover:text-emerald-green transition-colors duration-300">
                    瀏覽所有方塊
                  </h3>
                  <p className="text-stone-grey text-sm">800+ 個方塊資料</p>
                </div>
                <ArrowRight className="w-5 h-5 text-stone-grey group-hover:text-emerald-green transition-colors duration-300" />
              </div>
            </Link>

            <Link href="/database/mobs" className="card group cursor-pointer border-minecraft-red">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-minecraft-red rounded flex items-center justify-center">
                  <Heart className="w-6 h-6 text-deep-biome-dark" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-glimmer-white group-hover:text-minecraft-red transition-colors duration-300">
                    瀏覽所有生物
                  </h3>
                  <p className="text-stone-grey text-sm">100+ 個生物資料</p>
                </div>
                <ArrowRight className="w-5 h-5 text-stone-grey group-hover:text-minecraft-red transition-colors duration-300" />
              </div>
            </Link>

            <Link href="/database/items" className="card group cursor-pointer border-minecraft-gold">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-minecraft-gold rounded flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-deep-biome-dark" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
                    瀏覽所有物品
                  </h3>
                  <p className="text-stone-grey text-sm">500+ 個物品資料</p>
                </div>
                <ArrowRight className="w-5 h-5 text-stone-grey group-hover:text-minecraft-gold transition-colors duration-300" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}