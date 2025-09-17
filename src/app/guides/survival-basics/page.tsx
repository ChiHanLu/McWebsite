import Link from 'next/link';
import { ArrowLeft, Clock, User, Share, Bookmark } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function SurvivalBasicsPage() {
  return (
    <MainLayout>
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <Link href="/guides" className="inline-flex items-center space-x-2 text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
              <ArrowLeft className="w-4 h-4" />
              <span>返回指南列表</span>
            </Link>
          </nav>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xs font-mono text-holo-cyan bg-forest-canopy px-2 py-1 rounded">
                入門
              </span>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <Clock className="w-4 h-4" />
                <span>15 分鐘閱讀</span>
              </div>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <User className="w-4 h-4" />
                <span>Steve</span>
              </div>
            </div>
            <h1 className="text-4xl font-heading font-bold mb-4 glow-text">
              新手生存指南
            </h1>
            <p className="text-xl text-stone-grey">
              從零開始學習 Minecraft 的基本生存技巧，包括採集資源、建造庇護所和製作工具。
            </p>
          </header>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4 mb-8">
            <button className="btn-secondary inline-flex items-center space-x-2">
              <Bookmark className="w-4 h-4" />
              <span>收藏</span>
            </button>
            <button className="btn-secondary inline-flex items-center space-x-2">
              <Share className="w-4 h-4" />
              <span>分享</span>
            </button>
          </div>

          {/* Table of Contents */}
          <div className="card mb-8">
            <h2 className="text-xl font-heading font-semibold mb-4">目錄</h2>
            <nav className="space-y-2">
              <a href="#getting-started" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                1. 初入世界
              </a>
              <a href="#collecting-resources" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                2. 採集基本資源
              </a>
              <a href="#crafting-tools" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                3. 製作第一批工具
              </a>
              <a href="#building-shelter" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                4. 建造庇護所
              </a>
              <a href="#food-and-survival" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                5. 食物與生存
              </a>
              <a href="#next-steps" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                6. 下一步計劃
              </a>
            </nav>
          </div>

          {/* Article Content */}
          <article className="prose prose-invert max-w-none">
            <section id="getting-started" className="mb-12">
              <h2>初入世界</h2>
              <p className="text-stone-grey">
                當你第一次進入 Minecraft 世界時，你會發現自己置身於一個由方塊組成的廣闊世界中。
                你的首要任務是確保生存，這意味著你需要找到食物、建造庇護所，並製作基本工具。
              </p>
              <div className="bg-forest-canopy border border-tech-grey rounded p-4 my-6">
                <h4 className="text-holo-cyan font-heading font-semibold mb-2">💡 新手提示</h4>
                <p className="text-stone-grey mb-0">
                  遊戲開始時，你只有空手。按住滑鼠左鍵可以破壞方塊，但用手破壞會很慢。
                  優先製作工具來提高效率！
                </p>
              </div>
            </section>

            <section id="collecting-resources" className="mb-12">
              <h2>採集基本資源</h2>
              <p className="text-stone-grey mb-4">
                生存的第一步是採集基本資源。以下是你需要優先收集的材料：
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="bg-forest-canopy border border-tech-grey rounded p-4">
                  <h4 className="text-glimmer-white font-heading font-semibold mb-2">🌳 木材</h4>
                  <p className="text-stone-grey text-sm">
                    用拳頭敲打樹木獲得原木，這是製作工具和建築的基礎材料。
                  </p>
                </div>
                <div className="bg-forest-canopy border border-tech-grey rounded p-4">
                  <h4 className="text-glimmer-white font-heading font-semibold mb-2">🪨 石頭</h4>
                  <p className="text-stone-grey text-sm">
                    挖掘石頭可以製作更耐用的工具，比木制工具更有效率。
                  </p>
                </div>
                <div className="bg-forest-canopy border border-tech-grey rounded p-4">
                  <h4 className="text-glimmer-white font-heading font-semibold mb-2">🍖 食物</h4>
                  <p className="text-stone-grey text-sm">
                    尋找動物或採集蘋果、漿果等食物來維持飢餓值。
                  </p>
                </div>
                <div className="bg-forest-canopy border border-tech-grey rounded p-4">
                  <h4 className="text-glimmer-white font-heading font-semibold mb-2">🕳️ 煤炭</h4>
                  <p className="text-stone-grey text-sm">
                    挖掘煤炭礦石獲得燃料，用於製作火把和熔煉物品。
                  </p>
                </div>
              </div>
            </section>

            <section id="crafting-tools" className="mb-12">
              <h2>製作第一批工具</h2>
              <p className="text-stone-grey">
                有了基本材料後，你需要製作工具來提高採集效率。打開製作介面（預設按鍵 E），
                按照以下順序製作工具：
              </p>
              <div className="bg-deep-biome-dark border border-tech-grey rounded p-6 my-6">
                <h4 className="text-holo-cyan font-heading font-semibold mb-4">🔨 製作順序</h4>
                <ol className="space-y-2 text-stone-grey">
                  <li><strong className="text-glimmer-white">1. 木製工作台</strong> - 4個木板可製作</li>
                  <li><strong className="text-glimmer-white">2. 木製工具</strong> - 鎬、斧、鏟、劍</li>
                  <li><strong className="text-glimmer-white">3. 熔爐</strong> - 8個鵝卵石環繞製作</li>
                  <li><strong className="text-glimmer-white">4. 石製工具</strong> - 升級到更耐用的工具</li>
                </ol>
              </div>
            </section>

            {/* Continue with more sections... */}
            <section id="building-shelter" className="mb-12">
              <h2>建造庇護所</h2>
              <p className="text-stone-grey">
                夜晚來臨時，怪物會在黑暗中生成。建造一個簡單的庇護所是生存的關鍵...
              </p>
            </section>
          </article>

          {/* Navigation */}
          <div className="border-t border-tech-grey pt-8 mt-12">
            <div className="flex justify-between items-center">
              <Link href="/guides" className="btn-secondary inline-flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>所有指南</span>
              </Link>
              <Link href="/guides/building-tips" className="btn-primary inline-flex items-center space-x-2">
                <span>下一篇：建築技巧</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}