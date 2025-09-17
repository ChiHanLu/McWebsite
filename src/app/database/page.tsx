import Link from 'next/link';
import { Box, Heart, Sparkles, ArrowRight, Search } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function DatabasePage() {
  const categories = [
    {
      title: '方塊資料庫',
      description: '完整的方塊資訊，包括合成配方、用途和屬性',
      icon: Box,
      count: '800+',
      href: '/database/blocks',
      color: 'holo-cyan',
    },
    {
      title: '生物資料庫',
      description: '所有生物的詳細資訊，包括血量、掉落物和行為',
      icon: Heart,
      count: '100+',
      href: '/database/mobs',
      color: 'luminous-lime',
    },
    {
      title: '物品資料庫',
      description: '工具、武器、食物等所有物品的完整資料',
      icon: Sparkles,
      count: '500+',
      href: '/database/items',
      color: 'holo-cyan',
    },
  ];

  const recentlyAdded = [
    { name: '深板岩', type: '方塊', id: 'deepslate', version: '1.17+' },
    { name: '紫水晶碎片', type: '物品', id: 'amethyst_shard', version: '1.17+' },
    { name: '山羊', type: '生物', id: 'goat', version: '1.17+' },
    { name: '蠟燭', type: '方塊', id: 'candle', version: '1.17+' },
    { name: '雕紋深板岩', type: '方塊', id: 'chiseled_deepslate', version: '1.17+' },
    { name: '美西螈', type: '生物', id: 'axolotl', version: '1.17+' },
  ];

  const popularSearches = [
    '鑽石礦石', '苦力怕', '附魔台', '下界傳送門', '終界龍', '紅石', '鐵錠', '小麥',
  ];

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              Minecraft 資料庫
            </h1>
            <p className="text-xl text-stone-grey max-w-3xl mx-auto mb-8">
              完整的 Minecraft 資料庫，包含所有方塊、生物、物品的詳細資訊與合成配方
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-grey" />
              <input
                type="text"
                placeholder="搜尋方塊、生物、物品..."
                className="w-full pl-12 pr-4 py-4 bg-forest-canopy border border-tech-grey rounded text-glimmer-white placeholder-stone-grey focus:border-holo-cyan focus:glow-effect transition-all duration-300 text-lg"
              />
            </div>
          </div>

          {/* Main Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link
                  key={index}
                  href={category.href}
                  className="card group cursor-pointer text-center"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-holo-cyan rounded mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-deep-biome-dark" />
                    </div>
                    <h3 className="text-2xl font-heading font-semibold mb-3 text-glimmer-white group-hover:text-holo-cyan transition-colors duration-300">
                      {category.title}
                    </h3>
                    <p className="text-stone-grey mb-4">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-mono text-holo-cyan">
                        {category.count} 項目
                      </span>
                      <ArrowRight className="w-5 h-5 text-stone-grey group-hover:text-holo-cyan transition-colors duration-300" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Recently Added */}
            <div>
              <h2 className="text-2xl font-heading font-semibold mb-6">最近新增</h2>
              <div className="space-y-4">
                {recentlyAdded.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-forest-canopy border border-tech-grey rounded hover:border-holo-cyan transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-deep-biome-dark border border-tech-grey rounded flex items-center justify-center">
                        <span className="text-xs font-mono text-holo-cyan">
                          {item.type === '方塊' ? '□' : item.type === '生物' ? '♦' : '◇'}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-heading font-medium text-glimmer-white">
                          {item.name}
                        </h3>
                        <p className="text-sm text-stone-grey">
                          {item.type} • {item.version}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-grey" />
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Searches */}
            <div>
              <h2 className="text-2xl font-heading font-semibold mb-6">熱門搜尋</h2>
              <div className="space-y-3">
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    className="block w-full text-left p-3 bg-forest-canopy border border-tech-grey rounded hover:border-holo-cyan hover:text-holo-cyan transition-all duration-300 text-glimmer-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{search}</span>
                      <Search className="w-4 h-4 text-stone-grey" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 py-12 bg-forest-canopy rounded-lg">
            <div className="text-center">
              <h2 className="text-2xl font-heading font-semibold mb-8">資料庫統計</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <div className="text-3xl font-heading font-bold text-holo-cyan glow-text mb-2">
                    800+
                  </div>
                  <div className="text-glimmer-white font-medium">方塊</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-bold text-holo-cyan glow-text mb-2">
                    100+
                  </div>
                  <div className="text-glimmer-white font-medium">生物</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-bold text-holo-cyan glow-text mb-2">
                    500+
                  </div>
                  <div className="text-glimmer-white font-medium">物品</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-bold text-holo-cyan glow-text mb-2">
                    300+
                  </div>
                  <div className="text-glimmer-white font-medium">合成配方</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}