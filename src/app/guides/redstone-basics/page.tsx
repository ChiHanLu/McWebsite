import Link from 'next/link';
import { ArrowLeft, Clock, User, Share, Bookmark, Zap, Power } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function RedstoneBasicsPage() {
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
              <span className="text-xs font-mono text-redstone-red bg-forest-canopy px-2 py-1 rounded border border-tech-grey">
                紅石
              </span>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <Clock className="w-4 h-4" />
                <span>30 分鐘閱讀</span>
              </div>
              <span className="text-stone-grey text-sm">•</span>
              <div className="flex items-center space-x-1 text-stone-grey text-sm">
                <User className="w-4 h-4" />
                <span>Redstone Pro</span>
              </div>
            </div>
            <h1 className="text-4xl font-heading font-bold mb-4 text-redstone-red">
              紅石電路入門
            </h1>
            <p className="text-xl text-stone-grey">
              深入了解紅石系統，學習製作自動化裝置和複雜的電路機關，成為紅石工程師。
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
              <a href="#redstone-basics" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                1. 紅石基礎知識
              </a>
              <a href="#basic-components" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                2. 基本電路元件
              </a>
              <a href="#logic-gates" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                3. 邏輯閘電路
              </a>
              <a href="#practical-circuits" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                4. 實用電路設計
              </a>
              <a href="#automation-systems" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                5. 自動化系統
              </a>
              <a href="#advanced-projects" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                6. 進階紅石項目
              </a>
            </nav>
          </div>

          {/* Article Content */}
          <article className="space-y-12">
            <section id="redstone-basics">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-redstone-red pb-2">
                紅石基礎知識
              </h2>
              <p className="text-stone-grey mb-6">
                紅石是 Minecraft 中的「電力」系統，它允許你創建複雜的自動化裝置和機械結構。
              </p>
              
              <div className="card border-redstone-red mb-6">
                <h4 className="text-redstone-red font-heading font-semibold mb-3 flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  紅石基本概念
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-stone-grey">
                  <div>
                    <strong>信號強度：</strong> 0-15級，距離越遠信號越弱
                  </div>
                  <div>
                    <strong>傳輸距離：</strong> 最遠傳輸15格，需要中繼器增強
                  </div>
                  <div>
                    <strong>激活方式：</strong> 強信號、弱信號兩種激活模式
                  </div>
                  <div>
                    <strong>更新順序：</strong> 理解紅石更新的時序很重要
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card border-redstone-red">
                  <h4 className="text-redstone-red font-heading font-semibold mb-3">🔴 紅石粉</h4>
                  <p className="text-stone-grey text-sm">
                    基本的傳輸材料，可以傳遞紅石信號，放置在地面上會自動連接。
                  </p>
                </div>
                <div className="card border-minecraft-gold">
                  <h4 className="text-minecraft-gold font-heading font-semibold mb-3">🔄 中繼器</h4>
                  <p className="text-stone-grey text-sm">
                    增強信號強度、增加延遲、單向傳輸，是複雜電路的關鍵元件。
                  </p>
                </div>
                <div className="card border-holo-cyan">
                  <h4 className="text-holo-cyan font-heading font-semibold mb-3">🔀 比較器</h4>
                  <p className="text-stone-grey text-sm">
                    比較信號強度、讀取容器狀態，可以進行減法運算。
                  </p>
                </div>
              </div>
            </section>

            <section id="basic-components">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-redstone-red pb-2">
                基本電路元件
              </h2>
              <p className="text-stone-grey mb-6">
                掌握這些基本元件是建造複雜紅石機械的基礎。
              </p>

              <div className="space-y-6">
                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-4 text-glimmer-white">⚡ 電源元件</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-redstone-red">紅石火把：</strong>
                      <p className="text-stone-grey mt-1">提供恆定信號，可作為NOT邏輯閘</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-minecraft-gold">按鈕：</strong>
                      <p className="text-stone-grey mt-1">提供短暫脈衝信號</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-emerald-green">拉桿：</strong>
                      <p className="text-stone-grey mt-1">可切換的開關信號</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-lapis-blue">壓力板：</strong>
                      <p className="text-stone-grey mt-1">感應生物或物品的壓力</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-minecraft-purple">絆線勾：</strong>
                      <p className="text-stone-grey mt-1">偵測穿越的生物</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-holo-cyan">日光感測器：</strong>
                      <p className="text-stone-grey mt-1">根據日光強度輸出信號</p>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h4 className="text-lg font-heading font-semibold mb-4 text-glimmer-white">🔧 輸出元件</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-redstone-red">活塞：</strong>
                      <p className="text-stone-grey mt-1">推動方塊，創造移動結構</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-minecraft-gold">分配器：</strong>
                      <p className="text-stone-grey mt-1">發射物品或箭矢</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-emerald-green">投擲器：</strong>
                      <p className="text-stone-grey mt-1">投擲物品到容器中</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-lapis-blue">紅石燈：</strong>
                      <p className="text-stone-grey mt-1">發光的裝飾性輸出</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-minecraft-purple">音符盒：</strong>
                      <p className="text-stone-grey mt-1">播放音樂和聲音效果</p>
                    </div>
                    <div className="border border-tech-grey rounded p-3">
                      <strong className="text-holo-cyan">命令方塊：</strong>
                      <p className="text-stone-grey mt-1">執行遊戲命令（創造模式）</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="logic-gates">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-redstone-red pb-2">
                邏輯閘電路
              </h2>
              <p className="text-stone-grey mb-6">
                邏輯閘是數位電路的基礎，學會這些將幫助你設計複雜的自動化系統。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card border-redstone-red">
                  <h4 className="text-xl font-heading font-semibold mb-3 text-redstone-red">🚫 NOT 閘（反向器）</h4>
                  <p className="text-stone-grey mb-3">
                    輸入高電平時輸出低電平，輸入低電平時輸出高電平。
                  </p>
                  <div className="bg-deep-biome-dark p-3 rounded text-xs text-stone-grey">
                    <strong>製作方法：</strong> 使用紅石火把，當輸入信號時火把熄滅
                  </div>
                </div>

                <div className="card border-minecraft-gold">
                  <h4 className="text-xl font-heading font-semibold mb-3 text-minecraft-gold">🔗 AND 閘（與閘）</h4>
                  <p className="text-stone-grey mb-3">
                    只有當所有輸入都是高電平時，輸出才是高電平。
                  </p>
                  <div className="bg-deep-biome-dark p-3 rounded text-xs text-stone-grey">
                    <strong>製作方法：</strong> 串聯多個開關或使用紅石火把組合
                  </div>
                </div>

                <div className="card border-emerald-green">
                  <h4 className="text-xl font-heading font-semibold mb-3 text-emerald-green">➕ OR 閘（或閘）</h4>
                  <p className="text-stone-grey mb-3">
                    只要有任何一個輸入是高電平，輸出就是高電平。
                  </p>
                  <div className="bg-deep-biome-dark p-3 rounded text-xs text-stone-grey">
                    <strong>製作方法：</strong> 並聯多個輸入到同一輸出線
                  </div>
                </div>

                <div className="card border-holo-cyan">
                  <h4 className="text-xl font-heading font-semibold mb-3 text-holo-cyan">⚡ XOR 閘（異或閘）</h4>
                  <p className="text-stone-grey mb-3">
                    只有當輸入不同時（一個高一個低），輸出才是高電平。
                  </p>
                  <div className="bg-deep-biome-dark p-3 rounded text-xs text-stone-grey">
                    <strong>製作方法：</strong> 組合AND、OR、NOT閘來實現
                  </div>
                </div>
              </div>
            </section>

            <section id="practical-circuits">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-redstone-red pb-2">
                實用電路設計
              </h2>
              <p className="text-stone-grey mb-6">
                這些實用電路可以直接應用到你的 Minecraft 世界中。
              </p>

              <div className="space-y-6">
                <div className="card border-minecraft-gold">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-minecraft-gold">🚪 自動門系統</h4>
                  <p className="text-stone-grey mb-3">
                    使用壓力板或按鈕控制的自動開關門。
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong className="text-emerald-green">簡易版本：</strong>
                      <ul className="text-stone-grey mt-1 space-y-1">
                        <li>• 壓力板連接到門</li>
                        <li>• 踩踏時自動開啟</li>
                        <li>• 離開後自動關閉</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-lapis-blue">進階版本：</strong>
                      <ul className="text-stone-grey mt-1 space-y-1">
                        <li>• 雙向控制系統</li>
                        <li>• 延遲關閉機制</li>
                        <li>• 安全鎖定功能</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="card border-emerald-green">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-emerald-green">💡 自動照明系統</h4>
                  <p className="text-stone-grey mb-3">
                    根據時間或環境自動控制照明的智能系統。
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong className="text-redstone-red">日夜感應：</strong>
                      <ul className="text-stone-grey mt-1 space-y-1">
                        <li>• 日光感測器偵測</li>
                        <li>• 夜晚自動開燈</li>
                        <li>• 白天自動關燈</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-minecraft-purple">人體感應：</strong>
                      <ul className="text-stone-grey mt-1 space-y-1">
                        <li>• 壓力板或絆線偵測</li>
                        <li>• 有人時自動開燈</li>
                        <li>• 延遲關燈機制</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="card border-holo-cyan">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-holo-cyan">🔒 密碼鎖系統</h4>
                  <p className="text-stone-grey mb-3">
                    使用特定序列的按鈕組合來控制門鎖。
                  </p>
                  <div className="bg-deep-biome-dark p-4 rounded">
                    <strong className="text-glimmer-white">設計原理：</strong>
                    <ul className="text-stone-grey mt-2 space-y-1 text-sm">
                      <li>1. 使用多個按鈕作為輸入</li>
                      <li>2. 正確順序觸發開鎖</li>
                      <li>3. 錯誤順序重置系統</li>
                      <li>4. 可設置多重密碼</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section id="automation-systems">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-redstone-red pb-2">
                自動化系統
              </h2>
              <p className="text-stone-grey mb-6">
                建立這些自動化系統來提高效率和便利性。
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card border-emerald-green">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-emerald-green">🌾 自動農場</h4>
                  <p className="text-stone-grey mb-3">
                    完全自動化的作物種植和收穫系統。
                  </p>
                  <div className="space-y-2 text-sm text-stone-grey">
                    <div><strong>小麥農場：</strong> 自動種植、澆水、收穫</div>
                    <div><strong>南瓜農場：</strong> 活塞收割系統</div>
                    <div><strong>甘蔗農場：</strong> 觀察者方塊偵測</div>
                    <div><strong>動物農場：</strong> 自動繁殖與收集</div>
                  </div>
                </div>

                <div className="card border-lapis-blue">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-lapis-blue">⛏️ 自動挖礦機</h4>
                  <p className="text-stone-grey mb-3">
                    使用TNT或活塞製作的自動挖礦裝置。
                  </p>
                  <div className="space-y-2 text-sm text-stone-grey">
                    <div><strong>TNT挖礦機：</strong> 大規模快速開採</div>
                    <div><strong>活塞推進機：</strong> 精確控制挖掘</div>
                    <div><strong>隧道挖掘機：</strong> 自動挖掘長隧道</div>
                    <div><strong>礦車運輸：</strong> 自動物品收集</div>
                  </div>
                </div>

                <div className="card border-minecraft-red">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-minecraft-red">🏭 物品分類機</h4>
                  <p className="text-stone-grey mb-3">
                    自動將不同物品分類到指定容器。
                  </p>
                  <div className="space-y-2 text-sm text-stone-grey">
                    <div><strong>漏斗分類：</strong> 基礎物品分流</div>
                    <div><strong>多層分類：</strong> 複雜分類系統</div>
                    <div><strong>溢出保護：</strong> 防止堵塞機制</div>
                    <div><strong>物品計數：</strong> 比較器計數系統</div>
                  </div>
                </div>

                <div className="card border-minecraft-purple">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-minecraft-purple">🚇 自動交通系統</h4>
                  <p className="text-stone-grey mb-3">
                    智能的礦車和船隻運輸網絡。
                  </p>
                  <div className="space-y-2 text-sm text-stone-grey">
                    <div><strong>礦車地鐵：</strong> 多站點交通網</div>
                    <div><strong>自動發車：</strong> 定時發車系統</div>
                    <div><strong>站點選擇：</strong> 目的地選擇器</div>
                    <div><strong>冰道運輸：</strong> 高速船隻系統</div>
                  </div>
                </div>
              </div>
            </section>

            <section id="advanced-projects">
              <h2 className="text-3xl font-heading font-bold mb-6 text-glimmer-white border-b-2 border-redstone-red pb-2">
                進階紅石項目
              </h2>
              <p className="text-stone-grey mb-6">
                挑戰這些複雜項目來成為真正的紅石大師。
              </p>

              <div className="space-y-6">
                <div className="card border-minecraft-gold">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-minecraft-gold">🖥️ 紅石計算機</h4>
                  <p className="text-stone-grey mb-3">
                    使用純紅石邏輯建造的功能性計算機。
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <strong className="text-emerald-green text-sm">基本功能：</strong>
                      <ul className="text-stone-grey text-xs mt-1 space-y-1">
                        <li>• 二進位加法運算</li>
                        <li>• 數字顯示系統</li>
                        <li>• 記憶體存儲</li>
                        <li>• 程式化運算</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-lapis-blue text-sm">進階功能：</strong>
                      <ul className="text-stone-grey text-xs mt-1 space-y-1">
                        <li>• 多位數運算</li>
                        <li>• 條件分支</li>
                        <li>• 循環結構</li>
                        <li>• 複雜算法</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="card border-redstone-red">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-redstone-red">🎮 遊戲機台</h4>
                  <p className="text-stone-grey mb-3">
                    在 Minecraft 中重現經典遊戲的紅石版本。
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                    <div className="border border-tech-grey rounded p-2">
                      <strong className="text-minecraft-gold">井字遊戲：</strong>
                      <p className="text-stone-grey text-xs mt-1">九宮格對戰遊戲</p>
                    </div>
                    <div className="border border-tech-grey rounded p-2">
                      <strong className="text-emerald-green">貪吃蛇：</strong>
                      <p className="text-stone-grey text-xs mt-1">移動顯示系統</p>
                    </div>
                    <div className="border border-tech-grey rounded p-2">
                      <strong className="text-holo-cyan">俄羅斯方塊：</strong>
                      <p className="text-stone-grey text-xs mt-1">複雜邏輯系統</p>
                    </div>
                  </div>
                </div>

                <div className="card border-holo-cyan">
                  <h4 className="text-xl font-heading font-semibold mb-4 text-holo-cyan">🏠 智能家居系統</h4>
                  <p className="text-stone-grey mb-3">
                    整合所有自動化功能的完整智能家居。
                  </p>
                  <div className="bg-deep-biome-dark p-4 rounded">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong className="text-glimmer-white">控制系統：</strong>
                        <ul className="text-stone-grey mt-1 space-y-1">
                          <li>• 中央控制面板</li>
                          <li>• 遠程控制功能</li>
                          <li>• 狀態監控顯示</li>
                        </ul>
                      </div>
                      <div>
                        <strong className="text-glimmer-white">自動化功能：</strong>
                        <ul className="text-stone-grey mt-1 space-y-1">
                          <li>• 環境調控系統</li>
                          <li>• 安全警報系統</li>
                          <li>• 能源管理系統</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </article>

          {/* Navigation */}
          <div className="border-t border-tech-grey pt-8 mt-12">
            <div className="flex justify-between items-center">
              <Link href="/guides/building-tips" className="btn-secondary inline-flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>上一篇：建築技巧</span>
              </Link>
              <Link href="/guides/enchanting" className="btn-primary inline-flex items-center space-x-2">
                <span>下一篇：附魔系統</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}