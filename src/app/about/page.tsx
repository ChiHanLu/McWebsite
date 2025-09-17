import Link from 'next/link';
import { Code, Heart, Zap, Users, Github, ExternalLink } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function AboutPage() {
  const techStack = [
    { name: 'Next.js', description: 'React 框架 (App Router)', icon: '⚡' },
    { name: 'TypeScript', description: '型別安全', icon: '🔷' },
    { name: 'Tailwind CSS', description: '樣式框架', icon: '🎨' },
    { name: 'Lucide Icons', description: '圖示庫', icon: '✨' },
  ];

  const features = [
    {
      icon: Zap,
      title: '極速載入',
      description: '使用 Next.js SSG 技術，提供閃電般的頁面載入速度',
    },
    {
      icon: Users,
      title: '使用者友善',
      description: '響應式設計，在桌面、平板和手機上都有優秀的使用體驗',
    },
    {
      icon: Code,
      title: '現代技術',
      description: '採用最新的網頁技術棧，確保網站的穩定性和可維護性',
    },
    {
      icon: Heart,
      title: '開源精神',
      description: '擁抱開源文化，歡迎社群貢獻和回饋',
    },
  ];

  return (
    <MainLayout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-heading font-bold mb-6 glow-text">
              關於 Digital Biome
            </h1>
            <p className="text-xl text-stone-grey max-w-2xl mx-auto">
              一個充滿未來科技感的 Minecraft 指南網站，融合森林的有機美感與科技的精確設計
            </p>
          </div>

          {/* Project Description */}
          <div className="card mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-4">專案理念</h2>
            <div className="space-y-4 text-stone-grey">
              <p>
                Digital Biome 是一個現代化的 Minecraft 指南網站，採用「數位生態域」設計理念。
                我們想像著一個處於深夜、被螢光植物照亮的 Minecraft 森林，在這個神秘的環境中，
                使用者介面就像投射在森林樹冠層下的全息投影介面。
              </p>
              <p>
                這個網站為新手玩家提供清晰易懂的入門指南，同時為經驗豐富的玩家提供完整的方塊、
                生物與合成配方資料庫。我們致力於創造一個既美觀又實用的學習平台。
              </p>
              <p>
                網站融合了「森林」的沉靜神秘感與「科技」的精確明亮感，共同營造出充滿「未來」
                氛圍的使用者體驗。每一個設計細節都經過精心考量，確保既符合 Minecraft 的像素美學，
                又展現現代網頁設計的時尚感。
              </p>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-6">技術棧</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 bg-forest-canopy border border-tech-grey rounded"
                >
                  <div className="text-2xl">{tech.icon}</div>
                  <div>
                    <h3 className="font-heading font-semibold text-glimmer-white">
                      {tech.name}
                    </h3>
                    <p className="text-stone-grey text-sm">{tech.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-6">特色功能</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="card">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-holo-cyan rounded flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-deep-biome-dark" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-glimmer-white mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-stone-grey text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Design Philosophy */}
          <div className="card mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-4">設計哲學</h2>
            <div className="space-y-4 text-stone-grey">
              <div>
                <h3 className="text-lg font-heading font-medium text-glimmer-white mb-2">
                  有機科技 (Organic-Tech)
                </h3>
                <p>
                  我們的設計融合了自然的有機形態與科技的精確線條，創造出獨特的視覺體驗。
                  色彩調色盤以深色模式為主，搭配螢光色彩，營造出「深夜森林中的全息投影」氛圍。
                </p>
              </div>
              <div>
                <h3 className="text-lg font-heading font-medium text-glimmer-white mb-2">
                  像素化時尚 (Pixelated Fashion)
                </h3>
                <p>
                  保持 Minecraft 的像素美學，但以現代化的方式呈現。使用小圓角或無圓角的設計，
                  呼應方塊遊戲的特色，同時加入光暈效果和漸層，提升視覺層次。
                </p>
              </div>
              <div>
                <h3 className="text-lg font-heading font-medium text-glimmer-white mb-2">
                  沉浸式體驗 (Immersive Experience)
                </h3>
                <p>
                  透過細膩的動畫效果、光影變化和色彩過渡，創造沉浸式的使用者體驗。
                  每個互動都經過精心設計，讓使用者感受到科技與自然的和諧融合。
                </p>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="text-center">
            <h2 className="text-2xl font-heading font-semibold mb-6">參與專案</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Github className="w-5 h-5" />
                <span>GitHub 專案</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link href="/guides" className="btn-secondary inline-flex items-center space-x-2">
                <span>開始使用</span>
              </Link>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-12 text-center text-stone-grey text-sm">
            <p>
              本專案為非官方 Minecraft 指南網站，與 Mojang Studios 或 Microsoft 無關。
            </p>
            <p className="mt-1">
              Minecraft 是 Mojang Studios 的註冊商標。
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}