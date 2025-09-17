import Link from 'next/link';
import { ArrowLeft, Clock, User, Share, Bookmark, Star, Sparkles } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function EnchantingPage() {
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
              <span className="text-xs font-mono text-minecraft-purple bg-forest-canopy px-2 py-1 rounded border border-tech-grey">
                進階
              </span>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <Clock className="w-4 h-4" />
                <span>20 分鐘閱讀</span>
              </div>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <User className="w-4 h-4" />
                <span>Enchanter</span>
              </div>
            </div>
            <h1 className="text-4xl font-heading font-bold mb-4 text-minecraft-purple">
              附魔系統詳解
            </h1>
            <p className="text-xl text-stone-grey">
              完整介紹附魔系統，學習如何獲得最強力的裝備和工具，成為附魔大師。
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
            <h2 className="text-xl font-heading font-semibold mb-4 text-glimmer-white">目錄</h2>
            <nav className="space-y-2">
              <a href="#enchanting-basics" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                1. 附魔基礎知識
              </a>
              <a href="#enchanting-setup" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                2. 附魔台設置
              </a>
              <a href="#enchantment-types" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                3. 附魔種類詳解
              </a>
              <a href="#optimization-strategies" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                4. 附魔優化策略
              </a>
              <a href="#anvil-combining" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                5. 鐵砧組合技巧
              </a>
              <a href="#advanced-tips" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                6. 進階附魔技巧
              </a>
            </nav>
          </div>

          {/* Article Content */}
          <article className="space-y-12">
            <section id="enchanting-basics">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-purple pb-2">
                附魔基礎知識
              </h2>
              <p className="text-stone-grey mb-6">
                附魔系統讓你為裝備和工具添加特殊能力，大幅提升戰鬥力和工作效率。
              </p>
              
              <div className="card border-minecraft-purple mb-6">
                <h4 className="text-minecraft-purple font-heading font-semibold mb-3 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  附魔基本要素
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-stone-grey">
                  <div>
                    <strong>經驗值：</strong> 附魔需要消耗經驗等級
                  </div>
                  <div>
                    <strong>青金石：</strong> 1.8版本後需要青金石作為材料
                  </div>
                  <div>
                    <strong>書櫃：</strong> 提高附魔等級上限
                  </div>
                  <div>
                    <strong>隨機性：</strong> 附魔有一定隨機性
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card border-minecraft-purple">
                  <h4 className="text-minecraft-purple font-heading font-semibold mb-3">✨ 附魔台</h4>
                  <p className="text-stone-grey text-sm">
                    主要的附魔工具，需要書櫃環繞來提升附魔等級。
                  </p>
                </div>
                <div className="card border-minecraft-gold">
                  <h4 className="text-minecraft-gold font-heading font-semibold mb-3">🔨 鐵砧</h4>
                  <p className="text-stone-grey text-sm">
                    用於組合附魔、修復裝備和重命名物品。
                  </p>
                </div>
                <div className="card border-emerald-green">
                  <h4 className="text-emerald-green font-heading font-semibold mb-3">📚 附魔書</h4>
                  <p className="text-stone-grey text-sm">
                    儲存附魔的書籍，可以通過釣魚、交易或寶箱獲得。
                  </p>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </MainLayout>
  );
}