'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ArrowRight } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function BlocksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const categories = ['全部', '建築方塊', '裝飾方塊', '紅石', '交通', '雜項', '自然', '實用'];

  const blocks = [
    {
      name: '鑽石礦石',
      id: 'diamond_ore',
      category: '自然',
      hardness: 3.0,
      tool: '鐵鎬以上',
      renewable: false,
      stackable: 64,
      rarity: 'rare',
      description: '產生鑽石的珍貴礦石',
      icon: '💎',
      href: '/database/blocks/diamond-ore'
    },
    {
      name: '石頭',
      id: 'stone',
      category: '建築方塊',
      hardness: 1.5,
      tool: '任何鎬',
      renewable: false,
      stackable: 64,
      rarity: 'common',
      description: '最基本的建築材料之一',
      icon: '🪨',
      href: '/database/blocks/stone'
    },
    {
      name: '橡木原木',
      id: 'oak_log',
      category: '建築方塊',
      hardness: 2.0,
      tool: '任何斧',
      renewable: true,
      stackable: 64,
      rarity: 'common',
      description: '可再生的基礎建築材料',
      icon: '🪵',
      href: '/database/blocks/oak-log'
    },
    {
      name: '紅石粉',
      id: 'redstone',
      category: '紅石',
      hardness: 0.0,
      tool: '手',
      renewable: false,
      stackable: 64,
      rarity: 'uncommon',
      description: '用於製作紅石電路的材料',
      icon: '🔴',
      href: '/database/blocks/redstone'
    },
    {
      name: '附魔台',
      id: 'enchanting_table',
      category: '實用',
      hardness: 5.0,
      tool: '鎬',
      renewable: true,
      stackable: 64,
      rarity: 'rare',
      description: '用於為物品附魔的方塊',
      icon: '✨',
      href: '/database/blocks/enchanting-table'
    },
    {
      name: '終界石',
      id: 'end_stone',
      category: '建築方塊',
      hardness: 3.0,
      tool: '任何鎬',
      renewable: false,
      stackable: 64,
      rarity: 'uncommon',
      description: '終界的主要構成方塊',
      icon: '🟨',
      href: '/database/blocks/end-stone'
    },
    {
      name: '熔爐',
      id: 'furnace',
      category: '實用',
      hardness: 3.5,
      tool: '鎬',
      renewable: true,
      stackable: 64,
      rarity: 'common',
      description: '用於熔煉物品的功能方塊',
      icon: '🔥',
      href: '/database/blocks/furnace'
    },
    {
      name: '海綿',
      id: 'sponge',
      category: '雜項',
      hardness: 0.6,
      tool: '手',
      renewable: false,
      stackable: 64,
      rarity: 'rare',
      description: '能夠吸收水的特殊方塊',
      icon: '🧽',
      href: '/database/blocks/sponge'
    },
    {
      name: '信標',
      id: 'beacon',
      category: '實用',
      hardness: 3.0,
      tool: '手',
      renewable: true,
      stackable: 64,
      rarity: 'legendary',
      description: '提供強化效果的高級方塊',
      icon: '🔆',
      href: '/database/blocks/beacon'
    },
    {
      name: '黑曜石',
      id: 'obsidian',
      category: '建築方塊',
      hardness: 50.0,
      tool: '鑽石鎬以上',
      renewable: true,
      stackable: 64,
      rarity: 'uncommon',
      description: '極其堅硬的建築材料',
      icon: '⬛',
      href: '/database/blocks/obsidian'
    },
    {
      name: '草方塊',
      id: 'grass_block',
      category: '自然',
      hardness: 0.6,
      tool: '鏟',
      renewable: true,
      stackable: 64,
      rarity: 'common',
      description: '長滿草的泥土方塊',
      icon: '🟩',
      href: '/database/blocks/grass-block'
    },
    {
      name: '玻璃',
      id: 'glass',
      category: '裝飾方塊',
      hardness: 0.3,
      tool: '手',
      renewable: true,
      stackable: 64,
      rarity: 'common',
      description: '透明的裝飾建築材料',
      icon: '🔲',
      href: '/database/blocks/glass'
    }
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

  const filteredBlocks = blocks.filter(block => {
    const matchesSearch = block.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         block.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || block.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: blocks.length,
    renewable: blocks.filter(b => b.renewable).length,
    categories: [...new Set(blocks.map(b => b.category))].length
  };

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              方塊資料庫
            </h1>
            <p className="text-xl text-stone-grey max-w-3xl mx-auto">
              完整的 Minecraft 方塊資訊，包括硬度、工具需求、合成配方和用途說明
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card border-emerald-green text-center">
              <div className="text-2xl font-heading font-bold text-emerald-green mb-1">
                {stats.total}
              </div>
              <div className="text-stone-grey text-sm">總方塊數</div>
            </div>
            <div className="card border-minecraft-gold text-center">
              <div className="text-2xl font-heading font-bold text-minecraft-gold mb-1">
                {stats.renewable}
              </div>
              <div className="text-stone-grey text-sm">可再生方塊</div>
            </div>
            <div className="card border-lapis-blue text-center">
              <div className="text-2xl font-heading font-bold text-lapis-blue mb-1">
                {stats.categories}
              </div>
              <div className="text-stone-grey text-sm">方塊類別</div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-grey" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋方塊名稱或類別..."
                  className="w-full pl-12 pr-4 py-3 bg-forest-canopy border border-tech-grey rounded text-glimmer-white placeholder-stone-grey focus:border-minecraft-gold transition-all duration-300"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-stone-grey" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 bg-forest-canopy border border-tech-grey rounded text-glimmer-white focus:border-holo-cyan transition-all duration-300"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <h2 className="text-2xl font-heading font-semibold">
              找到 {filteredBlocks.length} 個方塊
            </h2>
          </div>

          {/* Blocks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlocks.map((block, index) => (
              <Link
                key={index}
                href={block.href}
                className={`card group cursor-pointer ${getRarityBorder(block.rarity)} hover:border-minecraft-gold transition-all duration-300`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{block.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-heading font-semibold text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
                        {block.name}
                      </h3>
                      <span className={`text-xs font-mono ${getRarityColor(block.rarity)}`}>
                        {block.rarity}
                      </span>
                    </div>
                    
                    <p className="text-stone-grey text-sm mb-3">{block.description}</p>
                    
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-stone-grey">類別:</span>
                        <span className="text-holo-cyan">{block.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-grey">硬度:</span>
                        <span className="text-glimmer-white">{block.hardness}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-grey">工具:</span>
                        <span className="text-glimmer-white">{block.tool}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-grey">可再生:</span>
                        <span className={block.renewable ? 'text-emerald-green' : 'text-minecraft-red'}>
                          {block.renewable ? '是' : '否'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-grey group-hover:text-minecraft-gold transition-colors duration-300 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {filteredBlocks.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-heading font-semibold text-glimmer-white mb-2">
                沒有找到相關方塊
              </h3>
              <p className="text-stone-grey">
                嘗試調整搜尋關鍵字或篩選條件
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}