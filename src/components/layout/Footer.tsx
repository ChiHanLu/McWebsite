import Link from 'next/link';
import { Github, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-canopy border-t border-tech-grey mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-holo-cyan rounded glow-effect">
                <div className="w-full h-full flex items-center justify-center text-deep-biome-dark font-bold text-sm">
                  MC
                </div>
              </div>
              <span className="text-xl font-heading font-semibold text-glimmer-white">
                Digital Biome
              </span>
            </div>
            <p className="text-stone-grey mb-4 max-w-md">
              現代化的 Minecraft 指南網站，為新手玩家提供清晰易懂的入門指南，並為老玩家提供完整的方塊、生物與合成配方資料庫。
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-stone-grey hover:text-holo-cyan transition-colors duration-300"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-glimmer-white font-heading font-semibold mb-4">快速連結</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/guides/beginner" className="text-stone-grey hover:text-holo-cyan transition-colors duration-300">
                  新手入門
                </Link>
              </li>
              <li>
                <Link href="/guides/building" className="text-stone-grey hover:text-holo-cyan transition-colors duration-300">
                  建築指南
                </Link>
              </li>
              <li>
                <Link href="/guides/redstone" className="text-stone-grey hover:text-holo-cyan transition-colors duration-300">
                  紅石教學
                </Link>
              </li>
              <li>
                <Link href="/database/blocks" className="text-stone-grey hover:text-holo-cyan transition-colors duration-300">
                  方塊資料庫
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-glimmer-white font-heading font-semibold mb-4">相關資源</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://minecraft.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-stone-grey hover:text-holo-cyan transition-colors duration-300"
                >
                  <span>官方網站</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://minecraft.wiki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-stone-grey hover:text-holo-cyan transition-colors duration-300"
                >
                  <span>Minecraft Wiki</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <Link href="/about" className="text-stone-grey hover:text-holo-cyan transition-colors duration-300">
                  關於我們
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-tech-grey mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 text-stone-grey text-sm mb-4 md:mb-0">
              <span>© {currentYear} Digital Biome. 使用</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>製作</span>
            </div>
            <div className="text-stone-grey text-sm">
              <p>本專案為非官方 Minecraft 指南網站，與 Mojang Studios 或 Microsoft 無關。</p>
              <p className="mt-1">Minecraft 是 Mojang Studios 的註冊商標。</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}