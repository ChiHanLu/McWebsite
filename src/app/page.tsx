import Link from 'next/link';
import { ArrowRight, Book, Database, Zap, Search } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import SlideInEffects from '@/components/effects/SlideInEffects';

export default function Home() {
  const features = [
    {
      icon: Book,
      title: '完整指南',
      description: '從新手入門到進階技巧，提供詳細的圖文教學',
      href: '/guides',
      color: 'emerald-green',
      bgColor: 'bg-emerald-green',
    },
    {
      icon: Database,
      title: '資料庫查詢',
      description: '方塊、生物、物品的詳細資訊與合成配方',
      href: '/database',
      color: 'lapis-blue',
      bgColor: 'bg-lapis-blue',
    },
    {
      icon: Search,
      title: '快速搜尋',
      description: '強大的搜尋與篩選功能，快速找到需要的內容',
      href: '/search',
      color: 'minecraft-gold',
      bgColor: 'bg-minecraft-gold',
    },
    {
      icon: Zap,
      title: '極速載入',
      description: '使用 Next.js SSG 提供極速的頁面載入體驗',
      href: '/about',
      color: 'minecraft-purple',
      bgColor: 'bg-minecraft-purple',
    },
  ];

  const popularGuides = [
    { title: '新手生存指南', category: '入門', href: '/guides/survival-basics' },
    { title: '建築技巧大全', category: '建築', href: '/guides/building-tips' },
    { title: '紅石電路入門', category: '紅石', href: '/guides/redstone-basics' },
    { title: '附魔系統詳解', category: '進階', href: '/guides/enchanting' },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 glow-text">
              探索 Minecraft
              <br />
              <span className="text-luminous-lime">數位生態域</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-grey mb-8 max-w-3xl mx-auto">
              現代化的 Minecraft 指南網站，為新手玩家提供清晰易懂的入門指南，並為老玩家提供完整的資料庫
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/guides" className="btn-primary inline-flex items-center space-x-2">
                <Book className="w-5 h-5" />
                <span>開始探索</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/database" className="btn-secondary inline-flex items-center space-x-2">
                <Database className="w-5 h-5" />
                <span>查看資料庫</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold mb-4">功能特色</h2>
            <p className="text-stone-grey text-lg">
              使用最新技術打造的現代化 Minecraft 指南平台
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const effects = ['slideLeft', 'slideUp', 'slideRight', 'slideDown'] as const;
              const effect = effects[index % effects.length];
              
              return (
                // <SlideInEffects 
                //   key={index} 
                //   effect={effect} 
                //   delay={index * 200}
                // >
                  <Link
                    key={index}
                    href={feature.href}
                    className="card group cursor-pointer h-full"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className={`w-12 h-12 ${feature.bgColor} rounded mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <Icon className="w-6 h-6 text-deep-biome-dark" />
                      </div>
                      <h3 className="text-xl font-heading font-semibold mb-2 text-glimmer-white group-hover:text-minecraft-gold transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-stone-grey">
                        {feature.description}
                      </p>
                    </div>
                  </Link>
                // </SlideInEffects>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Guides Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-forest-canopy">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-heading font-semibold">熱門指南</h2>
            <Link href="/guides" className="text-holo-cyan hover:text-luminous-lime transition-colors duration-300 flex items-center space-x-2">
              <span>查看全部</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularGuides.map((guide, index) => {
              const effects = ['fadeIn', 'zoomIn', 'rotateIn', 'bounceIn'] as const;
              const effect = effects[index % effects.length];
              
              return (
                <SlideInEffects 
                  key={index} 
                  effect={effect} 
                  delay={index * 150}
                >
                  <Link
                    href={guide.href}
                    className="block p-6 bg-deep-biome-dark border border-tech-grey rounded hover:border-holo-cyan hover:glow-effect transition-all duration-300 h-full"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-holo-cyan bg-forest-canopy px-2 py-1 rounded">
                        {guide.category}
                      </span>
                      <ArrowRight className="w-4 h-4 text-stone-grey" />
                    </div>
                    <h3 className="text-lg font-heading font-medium text-glimmer-white">
                      {guide.title}
                    </h3>
                  </Link>
                </SlideInEffects>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <SlideInEffects effect="slideUp" delay={100}>
              <div className="card border-emerald-green">
                <div className="text-3xl font-heading font-bold text-emerald-green glow-text mb-2">
                  1000+
                </div>
                <div className="text-glimmer-white font-medium mb-1">方塊與物品</div>
                <div className="text-stone-grey text-sm">完整的遊戲資料庫</div>
              </div>
            </SlideInEffects>
            <SlideInEffects effect="zoomIn" delay={300}>
              <div className="card border-minecraft-gold">
                <div className="text-3xl font-heading font-bold text-minecraft-gold glow-text mb-2">
                  50+
                </div>
                <div className="text-glimmer-white font-medium mb-1">詳細指南</div>
                <div className="text-stone-grey text-sm">從入門到進階</div>
              </div>
            </SlideInEffects>
            <SlideInEffects effect="slideUp" delay={500}>
              <div className="card border-lapis-blue">
                <div className="text-3xl font-heading font-bold text-lapis-blue glow-text mb-2">
                  24/7
                </div>
                <div className="text-glimmer-white font-medium mb-1">即時更新</div>
                <div className="text-stone-grey text-sm">跟上最新版本</div>
              </div>
            </SlideInEffects>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
