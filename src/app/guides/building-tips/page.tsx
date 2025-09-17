import Link from 'next/link';
import { ArrowLeft, Clock, User, Share, Bookmark } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function BuildingTipsPage() {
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
              <span className="text-xs font-mono text-emerald-green bg-forest-canopy px-2 py-1 rounded border border-tech-grey">
                建築
              </span>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <Clock className="w-4 h-4" />
                <span>25 分鐘閱讀</span>
              </div>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <User className="w-4 h-4" />
                <span>Alex</span>
              </div>
            </div>
            <h1 className="text-4xl font-heading font-bold mb-4 text-minecraft-gold">
              建築技巧大全
            </h1>
            <p className="text-xl text-stone-grey">
              學習各種建築技巧，從簡單的房屋到壯觀的城堡，提升你的建築美感和創造力。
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
              <a href="#basic-principles" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                1. 建築基本原則
              </a>
              <a href="#materials-guide" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                2. 材料選擇指南
              </a>
              <a href="#structural-techniques" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                3. 結構建築技巧
              </a>
              <a href="#decoration-tips" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                4. 裝飾美化技巧
              </a>
              <a href="#advanced-builds" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                5. 進階建築項目
              </a>
              <a href="#planning-tools" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                6. 規劃工具與資源
              </a>
            </nav>
          </div>

          {/* Article Content */}
          <article className="space-y-12">
            <section id="basic-principles">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-gold pb-2">
                建築基本原則
              </h2>
              <p className="text-stone-grey mb-6">
                好的建築設計需要遵循一些基本原則。掌握這些原則將幫助你創造出更美觀、更實用的建築作品。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="card border-emerald-green">
                  <h4 className="text-emerald-green font-heading font-semibold mb-3 flex items-center">
                    📐 比例與對稱
                  </h4>
                  <p className="text-stone-grey text-sm">
                    使用黃金比例和對稱設計來創造視覺平衡。避免過於複雜或不協調的結構。
                  </p>
                </div>
                <div className="card border-lapis-blue">
                  <h4 className="text-lapis-blue font-heading font-semibold mb-3 flex items-center">
                    🎨 色彩搭配
                  </h4>
                  <p className="text-stone-grey text-sm">
                    選擇2-3種主要顏色，使用互補色或相近色來創造和諧的視覺效果。
                  </p>
                </div>
                <div className="card border-minecraft-gold">
                  <h4 className="text-minecraft-gold font-heading font-semibold mb-3 flex items-center">
                    📏 規模感
                  </h4>
                  <p className="text-stone-grey text-sm">
                    建築物的大小要符合其用途。房屋應該有適當的天花板高度和房間大小。
                  </p>
                </div>
                <div className="card border-minecraft-red">
                  <h4 className="text-minecraft-red font-heading font-semibold mb-3 flex items-center">
                    🔗 連貫性
                  </h4>
                  <p className="text-stone-grey text-sm">
                    整個建築或建築群應該有統一的風格和材料選擇，保持視覺連貫性。
                  </p>
                </div>
              </div>
            </section>

            <section id="materials-guide">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-gold pb-2">
                材料選擇指南
              </h2>
              <p className="text-stone-grey mb-6">
                不同的材料有不同的特性和用途。了解各種材料的特點能幫助你做出更好的建築選擇。
              </p>

              <div className="space-y-6">
                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-3 text-glimmer-white">🏠 基礎結構材料</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <strong className="text-stone-grey">石頭系列：</strong>
                      <p className="text-stone-grey">堅固耐用，適合城堡和要塞</p>
                    </div>
                    <div>
                      <strong className="text-emerald-green">木材系列：</strong>
                      <p className="text-stone-grey">溫馨自然，適合住宅和小屋</p>
                    </div>
                    <div>
                      <strong className="text-minecraft-red">磚塊系列：</strong>
                      <p className="text-stone-grey">工業風格，適合現代建築</p>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-3 text-glimmer-white">🎨 裝飾材料</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <strong className="text-holo-cyan">玻璃：</strong>
                      <p className="text-stone-grey">透明度高，適合現代風格</p>
                    </div>
                    <div>
                      <strong className="text-minecraft-purple">羊毛：</strong>
                      <p className="text-stone-grey">顏色豐富，適合細節裝飾</p>
                    </div>
                    <div>
                      <strong className="text-minecraft-gold">金屬：</strong>
                      <p className="text-stone-grey">科技感強，適合未來風格</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="structural-techniques">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-gold pb-2">
                結構建築技巧
              </h2>
              <p className="text-stone-grey mb-6">
                掌握這些結構技巧將讓你的建築更加穩固和美觀。
              </p>

              <div className="space-y-8">
                <div className="card border-emerald-green">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-emerald-green">🏗️ 支撐結構</h4>
                  <ul className="space-y-2 text-stone-grey">
                    <li><strong>柱子設計：</strong> 使用不同材料組合創造視覺層次</li>
                    <li><strong>橫樑系統：</strong> 增加結構的真實感和美觀度</li>
                    <li><strong>拱形結構：</strong> 創造優雅的跨度和空間感</li>
                    <li><strong>飛扶壁：</strong> 增強大型建築的結構穩定性</li>
                  </ul>
                </div>

                <div className="card border-lapis-blue">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-lapis-blue">🪟 開口設計</h4>
                  <ul className="space-y-2 text-stone-grey">
                    <li><strong>窗戶比例：</strong> 保持窗戶與牆面的適當比例</li>
                    <li><strong>門廊設計：</strong> 創造歡迎的入口空間</li>
                    <li><strong>陽台結構：</strong> 增加建築的立體感和功能性</li>
                    <li><strong>天窗應用：</strong> 為室內空間帶來自然光線</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="decoration-tips">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-gold pb-2">
                裝飾美化技巧
              </h2>
              <p className="text-stone-grey mb-6">
                細節決定成敗。這些裝飾技巧將讓你的建築更有生命力。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-3 text-glimmer-white">🌿 景觀設計</h4>
                  <ul className="space-y-1 text-sm text-stone-grey">
                    <li>• 花園和草坪布置</li>
                    <li>• 樹木和灌木搭配</li>
                    <li>• 水景元素設計</li>
                    <li>• 小徑和道路規劃</li>
                  </ul>
                </div>
                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-3 text-glimmer-white">💡 照明設計</h4>
                  <ul className="space-y-1 text-sm text-stone-grey">
                    <li>• 隱藏式照明技巧</li>
                    <li>• 裝飾性燈具使用</li>
                    <li>• 氛圍燈光營造</li>
                    <li>• 功能性照明配置</li>
                  </ul>
                </div>
                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-3 text-glimmer-white">🎨 細節裝飾</h4>
                  <ul className="space-y-1 text-sm text-stone-grey">
                    <li>• 材質混搭技巧</li>
                    <li>• 圖案和紋理設計</li>
                    <li>• 雕塑和藝術品</li>
                    <li>• 功能性裝飾元素</li>
                  </ul>
                </div>
                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-3 text-glimmer-white">🏡 室內設計</h4>
                  <ul className="space-y-1 text-sm text-stone-grey">
                    <li>• 家具擺放原則</li>
                    <li>• 空間功能劃分</li>
                    <li>• 色彩主題統一</li>
                    <li>• 收納解決方案</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="advanced-builds">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-gold pb-2">
                進階建築項目
              </h2>
              <p className="text-stone-grey mb-6">
                挑戰這些進階項目來提升你的建築技能。
              </p>

              <div className="space-y-6">
                <div className="card border-minecraft-gold">
                  <h4 className="text-xl font-heading font-semibold mb-3 text-minecraft-gold">🏰 中世紀城堡</h4>
                  <p className="text-stone-grey mb-3">
                    學習建造壯觀的中世紀城堡，包括城牆、塔樓、護城河和內部結構。
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-stone-grey">
                    <div>• 石材選擇與搭配</div>
                    <div>• 防禦結構設計</div>
                    <div>• 大廳和房間佈局</div>
                    <div>• 細節裝飾技巧</div>
                  </div>
                </div>

                <div className="card border-holo-cyan">
                  <h4 className="text-xl font-heading font-semibold mb-3 text-holo-cyan">🏙️ 現代摩天大樓</h4>
                  <p className="text-stone-grey mb-3">
                    挑戰建造現代化的摩天大樓，掌握玻璃幕牆和鋼結構的設計技巧。
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-stone-grey">
                    <div>• 玻璃外牆設計</div>
                    <div>• 結構框架建造</div>
                    <div>• 電梯井道規劃</div>
                    <div>• 頂樓設施設計</div>
                  </div>
                </div>
              </div>
            </section>

            <section id="planning-tools">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-minecraft-gold pb-2">
                規劃工具與資源
              </h2>
              <p className="text-stone-grey mb-6">
                善用這些工具和資源來規劃和設計你的建築項目。
              </p>

              <div className="card">
                <h4 className="text-lg font-heading font-semibold mb-4 text-glimmer-white">🛠️ 實用工具</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong className="text-emerald-green">遊戲內工具：</strong>
                    <ul className="text-stone-grey mt-1 space-y-1">
                      <li>• 創造模式建築</li>
                      <li>• WorldEdit 模組</li>
                      <li>• 結構方塊使用</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-holo-cyan">外部工具：</strong>
                    <ul className="text-stone-grey mt-1 space-y-1">
                      <li>• MCEdit 地圖編輯器</li>
                      <li>• Chunky 渲染器</li>
                      <li>• 藍圖設計軟體</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </article>

          {/* Navigation */}
          <div className="border-t border-tech-grey pt-8 mt-12">
            <div className="flex justify-between items-center">
              <Link href="/guides/survival-basics" className="btn-secondary inline-flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>上一篇：生存指南</span>
              </Link>
              <Link href="/guides/redstone-basics" className="btn-primary inline-flex items-center space-x-2">
                <span>下一篇：紅石入門</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}