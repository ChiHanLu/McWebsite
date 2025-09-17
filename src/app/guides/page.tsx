import Link from 'next/link';
import { ArrowRight, Clock, User } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function GuidesPage() {
  const guides = [
    {
      title: '新手生存指南',
      description: '從零開始學習 Minecraft 的基本生存技巧，包括採集資源、建造庇護所和製作工具。',
      category: '入門',
      readTime: '15 分鐘',
      author: 'Steve',
      href: '/guides/survival-basics',
      featured: true,
    },
    {
      title: '建築技巧大全',
      description: '學習各種建築技巧，從簡單的房屋到壯觀的城堡，提升你的建築美感。',
      category: '建築',
      readTime: '25 分鐘',
      author: 'Alex',
      href: '/guides/building-tips',
      featured: true,
    },
    {
      title: '紅石電路入門',
      description: '深入了解紅石系統，學習製作自動化裝置和複雜的電路機關。',
      category: '紅石',
      readTime: '30 分鐘',
      author: 'Redstone Pro',
      href: '/guides/redstone-basics',
      featured: false,
    },
    {
      title: '附魔系統詳解',
      description: '完整介紹附魔系統，學習如何獲得最強力的裝備和工具。',
      category: '進階',
      readTime: '20 分鐘',
      author: 'Enchanter',
      href: '/guides/enchanting',
      featured: false,
    },
    {
      title: '農業與食物系統',
      description: '建立高效的農場系統，確保穩定的食物來源和經驗值獲取。',
      category: '農業',
      readTime: '18 分鐘',
      author: 'Farmer Joe',
      href: '/guides/farming',
      featured: false,
    },
    {
      title: '探索與冒險指南',
      description: '安全探索世界的技巧，包括洞穴探險、要塞尋找和寶藏發現。',
      category: '冒險',
      readTime: '22 分鐘',
      author: 'Explorer',
      href: '/guides/exploration',
      featured: false,
    },
  ];

  const categories = ['全部', '入門', '建築', '紅石', '進階', '農業', '冒險'];

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              Minecraft 指南
            </h1>
            <p className="text-xl text-stone-grey max-w-3xl mx-auto">
              從新手入門到進階技巧，提供詳細的圖文教學，幫助你成為 Minecraft 專家
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 text-sm font-heading font-medium rounded border border-tech-grey text-stone-grey hover:border-holo-cyan hover:text-holo-cyan transition-all duration-300"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Guides */}
          <div className="mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-6">精選指南</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {guides.filter(guide => guide.featured).map((guide, index) => (
                <Link
                  key={index}
                  href={guide.href}
                  className="card group cursor-pointer h-full"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-holo-cyan bg-deep-biome-dark px-2 py-1 rounded">
                        {guide.category}
                      </span>
                      <ArrowRight className="w-4 h-4 text-stone-grey group-hover:text-holo-cyan transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-3 text-glimmer-white group-hover:text-holo-cyan transition-colors duration-300">
                      {guide.title}
                    </h3>
                    <p className="text-stone-grey mb-4 flex-grow">
                      {guide.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-stone-grey">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{guide.readTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{guide.author}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* All Guides */}
          <div>
            <h2 className="text-2xl font-heading font-semibold mb-6">所有指南</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide, index) => (
                <Link
                  key={index}
                  href={guide.href}
                  className="card group cursor-pointer h-full"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-holo-cyan bg-deep-biome-dark px-2 py-1 rounded">
                        {guide.category}
                      </span>
                      <ArrowRight className="w-4 h-4 text-stone-grey group-hover:text-holo-cyan transition-colors duration-300" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold mb-2 text-glimmer-white group-hover:text-holo-cyan transition-colors duration-300">
                      {guide.title}
                    </h3>
                    <p className="text-stone-grey text-sm mb-4 flex-grow">
                      {guide.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-stone-grey">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{guide.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{guide.author}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}