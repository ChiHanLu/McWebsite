'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ArrowRight, Star } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function ItemsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedRarity, setSelectedRarity] = useState('全部');

  const categories = ['全部', '工具', '武器', '防具', '食物', '材料', '紅石', '交通', '雜項', '合成'];
  const rarities = ['全部', 'common', 'uncommon', 'rare', 'epic', 'legendary'];

  const items = [
    {
      name: '鑽石劍',
      id: 'diamond_sword',
      category: '武器',
      rarity: 'rare',
      durability: 1561,
      attackDamage: 7,
      attackSpeed: 1.6,
      enchantable: true,
      stackable: 1,
      renewable: true,
      description: '高傷害的近戰武器，可以附魔',
      icon: '💎⚔️',
      href: '/database/items/diamond-sword'
    },
    {
      name: '鑽石鎬',
      id: 'diamond_pickaxe',
      category: '工具',
      rarity: 'rare',
      durability: 1561,
      miningLevel: 3,
      efficiency: 8.0,
      enchantable: true,
      stackable: 1,
      renewable: true,
      description: '高效率的採礦工具，可以挖掘所有礦石',
      icon: '💎⛏️',
      href: '/database/items/diamond-pickaxe'
    },
    {
      name: '終界珍珠',
      id: 'ender_pearl',
      category: '材料',
      rarity: 'uncommon',
      durability: null,
      stackable: 16,
      renewable: true,
      teleportRange: 64,
      description: '可以傳送的神奇物品，合成終界眼的材料',
      icon: '🟣',
      href: '/database/items/ender-pearl'
    },
    {
      name: '附魔金蘋果',
      id: 'enchanted_golden_apple',
      category: '食物',
      rarity: 'legendary',
      hunger: 4,
      saturation: 9.6,
      effects: ['再生 II', '吸收 IV', '抗火 I', '抗性 I'],
      stackable: 64,
      renewable: false,
      description: '極其稀有的食物，提供強大的效果',
      icon: '🍎✨',
      href: '/database/items/enchanted-golden-apple'
    },
    {
      name: '紅石',
      id: 'redstone',
      category: '紅石',
      rarity: 'common',
      stackable: 64,
      renewable: false,
      signalStrength: 15,
      description: '用於製作紅石電路的基礎材料',
      icon: '🔴',
      href: '/database/items/redstone'
    },
    {
      name: '下界之星',
      id: 'nether_star',
      category: '材料',
      rarity: 'legendary',
      stackable: 64,
      renewable: true,
      source: '凋零怪',
      description: '製作信標所需的稀有材料',
      icon: '⭐',
      href: '/database/items/nether-star'
    },
    {
      name: '鞘翅',
      id: 'elytra',
      category: '交通',
      rarity: 'epic',
      durability: 432,
      enchantable: true,
      stackable: 1,
      renewable: false,
      glideRatio: 'high',
      description: '允許滑翔飛行的翅膀',
      icon: '🪶',
      href: '/database/items/elytra'
    },
    {
      name: '烈焰棒',
      id: 'blaze_rod',
      category: '材料',
      rarity: 'uncommon',
      stackable: 64,
      renewable: true,
      fuelValue: 120,
      description: '來自烈焰使者的材料，用於合成多種物品',
      icon: '🔥',
      href: '/database/items/blaze-rod'
    },
    {
      name: '三叉戟',
      id: 'trident',
      category: '武器',
      rarity: 'epic',
      durability: 250,
      attackDamage: 9,
      attackSpeed: 1.1,
      enchantable: true,
      stackable: 1,
      renewable: true,
      ranged: true,
      description: '可投擲的強力武器，有獨特附魔',
      icon: '🔱',
      href: '/database/items/trident'
    },
    {
      name: '麵包',
      id: 'bread',
      category: '食物',
      rarity: 'common',
      hunger: 5,
      saturation: 6.0,
      stackable: 64,
      renewable: true,
      description: '基礎食物，由小麥合成',
      icon: '🍞',
      href: '/database/items/bread'
    },
    {
      name: '鑽石胸甲',
      id: 'diamond_chestplate',
      category: '防具',
      rarity: 'rare',
      durability: 528,
      armorPoints: 8,
      toughness: 2,
      enchantable: true,
      stackable: 1,
      renewable: true,
      description: '提供高防護的胸部防具',
      icon: '💎🛡️',
      href: '/database/items/diamond-chestplate'
    },
    {
      name: '信標',
      id: 'beacon',
      category: '雜項',
      rarity: 'legendary',
      stackable: 64,
      renewable: true,
      range: 50,
      effects: ['速度', '急迫', '抗性', '跳躍提升', '力量', '再生'],
      description: '提供範圍效果的高級方塊',
      icon: '🔆',
      href: '/database/items/beacon'
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-stone-grey';
      case 'uncommon': return 'text-emerald-green';
      case 'rare': return 'text-lapis-blue';
      case 'epic': return 'text-minecraft-purple';
      case 'legendary': return 'text-minecraft-gold';
      default: return 'text-stone-grey';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-stone-grey';
      case 'uncommon': return 'border-emerald-green';
      case 'rare': return 'border-lapis-blue';
      case 'epic': return 'border-minecraft-purple';
      case 'legendary': return 'border-minecraft-gold';
      default: return 'border-tech-grey';
    }
  };

  const getRarityName = (rarity: string) => {
    switch (rarity) {
      case 'common': return '普通';
      case 'uncommon': return '不常見';
      case 'rare': return '稀有';
      case 'epic': return '史詩';
      case 'legendary': return '傳奇';
      default: return rarity;
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || item.category === selectedCategory;
    const matchesRarity = selectedRarity === '全部' || item.rarity === selectedRarity;
    
    return matchesSearch && matchesCategory && matchesRarity;
  });

  const stats = {
    total: items.length,
    tools: items.filter(i => i.category === '工具').length,
    weapons: items.filter(i => i.category === '武器').length,
    legendary: items.filter(i => i.rarity === 'legendary').length
  };

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              物品資料庫
            </h1>
            <p className="text-xl text-stone-grey max-w-3xl mx-auto">
              完整的 Minecraft 物品資訊，包括工具、武器、防具、食物和材料的詳細數據
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card border-emerald-green text-center">
              <div className="text-2xl font-heading font-bold text-emerald-green mb-1">
                {stats.total}
              </div>
              <div className="text-stone-grey text-sm">總物品數</div>
            </div>
            <div className="card border-lapis-blue text-center">
              <div className="text-2xl font-heading font-bold text-lapis-blue mb-1">
                {stats.tools}
              </div>
              <div className="text-stone-grey text-sm">工具類型</div>
            </div>
            <div className="card border-minecraft-red text-center">
              <div className="text-2xl font-heading font-bold text-minecraft-red mb-1">
                {stats.weapons}
              </div>
              <div className="text-stone-grey text-sm">武器類型</div>
            </div>
            <div className="card border-minecraft-gold text-center">
              <div className="text-2xl font-heading font-bold text-minecraft-gold mb-1">
                {stats.legendary}
              </div>
              <div className="text-stone-grey text-sm">傳奇物品</div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-grey" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋物品名稱或類別..."
                  className="w-full pl-12 pr-4 py-3 bg-forest-canopy border border-tech-grey rounded text-glimmer-white placeholder-stone-grey focus:border-minecraft-gold transition-all duration-300"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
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
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-stone-grey" />
                  <select
                    value={selectedRarity}
                    onChange={(e) => setSelectedRarity(e.target.value)}
                    className="px-4 py-3 bg-forest-canopy border border-tech-grey rounded text-glimmer-white focus:border-holo-cyan transition-all duration-300"
                  >
                    {rarities.map(rarity => (
                      <option key={rarity} value={rarity}>
                        {rarity === '全部' ? '全部' : getRarityName(rarity)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <h2 className="text-2xl font-heading font-semibold">
              找到 {filteredItems.length} 個物品
            </h2>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`card group cursor-pointer ${getRarityBorder(item.rarity)} hover:border-minecraft-gold transition-all duration-300`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-heading font-semibold text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-stone-grey">{item.category}</span>
                        <span className={`text-xs font-mono ${getRarityColor(item.rarity)}`}>
                          {getRarityName(item.rarity)}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-stone-grey text-sm mb-3">{item.description}</p>
                    
                    {/* Item Stats */}
                    <div className="space-y-1 text-xs">
                      {item.durability && (
                        <div className="flex justify-between">
                          <span className="text-stone-grey">耐久度:</span>
                          <span className="text-glimmer-white">{item.durability}</span>
                        </div>
                      )}
                      
                      {item.attackDamage && (
                        <div className="flex justify-between">
                          <span className="text-stone-grey">攻擊傷害:</span>
                          <span className="text-minecraft-red">{item.attackDamage}</span>
                        </div>
                      )}
                      
                      {item.armorPoints && (
                        <div className="flex justify-between">
                          <span className="text-stone-grey">防具點數:</span>
                          <span className="text-lapis-blue">{item.armorPoints}</span>
                        </div>
                      )}
                      
                      {item.hunger && (
                        <div className="flex justify-between">
                          <span className="text-stone-grey">飢餓值:</span>
                          <span className="text-minecraft-orange">{item.hunger}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between">
                        <span className="text-stone-grey">堆疊:</span>
                        <span className="text-glimmer-white">{item.stackable}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-stone-grey">可再生:</span>
                        <span className={item.renewable ? 'text-emerald-green' : 'text-minecraft-red'}>
                          {item.renewable ? '是' : '否'}
                        </span>
                      </div>
                      
                      {item.enchantable && (
                        <div className="flex justify-between">
                          <span className="text-stone-grey">可附魔:</span>
                          <span className="text-minecraft-purple">是</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-grey group-hover:text-minecraft-gold transition-colors duration-300 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-heading font-semibold text-glimmer-white mb-2">
                沒有找到相關物品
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