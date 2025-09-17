'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ArrowRight, Heart, Shield, Zap } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function MobsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedBehavior, setSelectedBehavior] = useState('全部');

  const categories = ['全部', '敵對', '友好', '中性', 'Boss', '水生', '下界', '終界'];
  const behaviors = ['全部', '被動', '中性', '敵對', 'Boss'];

  const mobs = [
    {
      name: '苦力怕',
      id: 'creeper',
      category: '敵對',
      behavior: '敵對',
      health: 20,
      attack: 43,
      defense: 0,
      speed: 'normal',
      drops: ['火藥', '唱片(稀有)'],
      spawn: '主世界夜晚',
      rarity: 'common',
      description: '會爆炸的綠色怪物，是Minecraft的標誌性生物',
      icon: '💥',
      href: '/database/mobs/creeper'
    },
    {
      name: '終界龍',
      id: 'ender_dragon',
      category: 'Boss',
      behavior: 'Boss',
      health: 200,
      attack: 15,
      defense: 10,
      speed: 'fast',
      drops: ['龍蛋', '經驗值'],
      spawn: '終界',
      rarity: 'legendary',
      description: '終界的最終Boss，擊敗它可以完成遊戲',
      icon: '🐉',
      href: '/database/mobs/ender-dragon'
    },
    {
      name: '豬',
      id: 'pig',
      category: '友好',
      behavior: '被動',
      health: 10,
      attack: 0,
      defense: 0,
      speed: 'normal',
      drops: ['生豬肉', '皮革'],
      spawn: '主世界草地',
      rarity: 'common',
      description: '友好的農場動物，可以騎乘和繁殖',
      icon: '🐷',
      href: '/database/mobs/pig'
    },
    {
      name: '骷髏',
      id: 'skeleton',
      category: '敵對',
      behavior: '敵對',
      health: 20,
      attack: 4,
      defense: 0,
      speed: 'normal',
      drops: ['骨頭', '箭', '弓(稀有)'],
      spawn: '主世界夜晚',
      rarity: 'common',
      description: '使用弓箭攻擊的不死生物',
      icon: '💀',
      href: '/database/mobs/skeleton'
    },
    {
      name: '終界人',
      id: 'enderman',
      category: '中性',
      behavior: '中性',
      health: 40,
      attack: 7,
      defense: 0,
      speed: 'fast',
      drops: ['終界珍珠'],
      spawn: '主世界夜晚、終界',
      rarity: 'uncommon',
      description: '高大的黑色生物，被看著會變得敵對',
      icon: '👤',
      href: '/database/mobs/enderman'
    },
    {
      name: '凋零怪',
      id: 'wither',
      category: 'Boss',
      behavior: 'Boss',
      health: 300,
      attack: 8,
      defense: 4,
      speed: 'normal',
      drops: ['凋零之星'],
      spawn: '玩家召喚',
      rarity: 'legendary',
      description: '由玩家召喚的破壞性Boss',
      icon: '☠️',
      href: '/database/mobs/wither'
    },
    {
      name: '殭屍',
      id: 'zombie',
      category: '敵對',
      behavior: '敵對',
      health: 20,
      attack: 3,
      defense: 2,
      speed: 'slow',
      drops: ['腐肉', '鐵錠(稀有)'],
      spawn: '主世界夜晚',
      rarity: 'common',
      description: '緩慢移動的不死生物',
      icon: '🧟',
      href: '/database/mobs/zombie'
    },
    {
      name: '牛',
      id: 'cow',
      category: '友好',
      behavior: '被動',
      health: 10,
      attack: 0,
      defense: 0,
      speed: 'normal',
      drops: ['生牛肉', '皮革', '牛奶'],
      spawn: '主世界草地',
      rarity: 'common',
      description: '提供牛奶和肉類的農場動物',
      icon: '🐄',
      href: '/database/mobs/cow'
    },
    {
      name: '蜘蛛',
      id: 'spider',
      category: '中性',
      behavior: '中性',
      health: 16,
      attack: 2,
      defense: 0,
      speed: 'fast',
      drops: ['蜘蛛絲', '蜘蛛眼'],
      spawn: '主世界夜晚',
      rarity: 'common',
      description: '白天中性，夜晚敵對的節肢動物',
      icon: '🕷️',
      href: '/database/mobs/spider'
    },
    {
      name: '守衛者',
      id: 'guardian',
      category: '敵對',
      behavior: '敵對',
      health: 30,
      attack: 6,
      defense: 2,
      speed: 'normal',
      drops: ['海磷晶碎片', '海磷石'],
      spawn: '海底神殿',
      rarity: 'uncommon',
      description: '守護海底神殿的水生敵對生物',
      icon: '🐠',
      href: '/database/mobs/guardian'
    },
    {
      name: '烈焰使者',
      id: 'blaze',
      category: '敵對',
      behavior: '敵對',
      health: 20,
      attack: 6,
      defense: 0,
      speed: 'normal',
      drops: ['烈焰棒'],
      spawn: '下界要塞',
      rarity: 'uncommon',
      description: '下界的火焰生物，會發射火球',
      icon: '🔥',
      href: '/database/mobs/blaze'
    },
    {
      name: '村民',
      id: 'villager',
      category: '友好',
      behavior: '被動',
      health: 20,
      attack: 0,
      defense: 0,
      speed: 'normal',
      drops: ['無'],
      spawn: '村莊',
      rarity: 'common',
      description: '可以交易的智能NPC',
      icon: '👨‍🌾',
      href: '/database/mobs/villager'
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

  const getBehaviorColor = (behavior: string) => {
    switch (behavior) {
      case '被動': return 'text-emerald-green';
      case '中性': return 'text-minecraft-gold';
      case '敵對': return 'text-minecraft-red';
      case 'Boss': return 'text-minecraft-purple';
      default: return 'text-stone-grey';
    }
  };

  const filteredMobs = mobs.filter(mob => {
    const matchesSearch = mob.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mob.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || mob.category === selectedCategory;
    const matchesBehavior = selectedBehavior === '全部' || mob.behavior === selectedBehavior;
    
    return matchesSearch && matchesCategory && matchesBehavior;
  });

  const stats = {
    total: mobs.length,
    hostile: mobs.filter(m => m.behavior === '敵對').length,
    peaceful: mobs.filter(m => m.behavior === '被動').length,
    boss: mobs.filter(m => m.behavior === 'Boss').length
  };

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              生物資料庫
            </h1>
            <p className="text-xl text-stone-grey max-w-3xl mx-auto">
              完整的 Minecraft 生物資訊，包括血量、攻擊力、掉落物和生成條件
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card border-emerald-green text-center">
              <div className="text-2xl font-heading font-bold text-emerald-green mb-1">
                {stats.total}
              </div>
              <div className="text-stone-grey text-sm">總生物數</div>
            </div>
            <div className="card border-minecraft-red text-center">
              <div className="text-2xl font-heading font-bold text-minecraft-red mb-1">
                {stats.hostile}
              </div>
              <div className="text-stone-grey text-sm">敵對生物</div>
            </div>
            <div className="card border-minecraft-gold text-center">
              <div className="text-2xl font-heading font-bold text-minecraft-gold mb-1">
                {stats.peaceful}
              </div>
              <div className="text-stone-grey text-sm">友好生物</div>
            </div>
            <div className="card border-minecraft-purple text-center">
              <div className="text-2xl font-heading font-bold text-minecraft-purple mb-1">
                {stats.boss}
              </div>
              <div className="text-stone-grey text-sm">Boss生物</div>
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
                  placeholder="搜尋生物名稱或類別..."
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
                <select
                  value={selectedBehavior}
                  onChange={(e) => setSelectedBehavior(e.target.value)}
                  className="px-4 py-3 bg-forest-canopy border border-tech-grey rounded text-glimmer-white focus:border-holo-cyan transition-all duration-300"
                >
                  {behaviors.map(behavior => (
                    <option key={behavior} value={behavior}>{behavior}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <h2 className="text-2xl font-heading font-semibold">
              找到 {filteredMobs.length} 個生物
            </h2>
          </div>

          {/* Mobs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredMobs.map((mob, index) => (
              <Link
                key={index}
                href={mob.href}
                className={`card group cursor-pointer ${getRarityBorder(mob.rarity)} hover:border-minecraft-gold transition-all duration-300`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{mob.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-heading font-semibold text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
                        {mob.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-mono ${getBehaviorColor(mob.behavior)}`}>
                          {mob.behavior}
                        </span>
                        <span className={`text-xs font-mono ${getRarityColor(mob.rarity)}`}>
                          {mob.rarity}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-stone-grey text-sm mb-3">{mob.description}</p>
                    
                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div className="flex items-center space-x-1">
                        <Heart className="w-3 h-3 text-minecraft-red" />
                        <span className="text-xs text-stone-grey">血量:</span>
                        <span className="text-xs text-minecraft-red font-mono">{mob.health}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Zap className="w-3 h-3 text-minecraft-orange" />
                        <span className="text-xs text-stone-grey">攻擊:</span>
                        <span className="text-xs text-minecraft-orange font-mono">{mob.attack}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Shield className="w-3 h-3 text-lapis-blue" />
                        <span className="text-xs text-stone-grey">防禦:</span>
                        <span className="text-xs text-lapis-blue font-mono">{mob.defense}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-stone-grey">生成:</span>
                        <span className="text-holo-cyan">{mob.spawn}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-grey">掉落物:</span>
                        <span className="text-glimmer-white text-right">{mob.drops.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-grey group-hover:text-minecraft-gold transition-colors duration-300 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {filteredMobs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-heading font-semibold text-glimmer-white mb-2">
                沒有找到相關生物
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