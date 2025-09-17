'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function NotFound() {
  return (
    <MainLayout>
      <div className="min-h-[60vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8">
            <h1 className="text-8xl font-heading font-bold text-holo-cyan glow-text mb-4">
              404
            </h1>
            <h2 className="text-2xl font-heading font-semibold text-glimmer-white mb-4">
              頁面不存在
            </h2>
            <p className="text-stone-grey max-w-md mx-auto">
              抱歉，您要找的頁面似乎消失在虛空中了。讓我們幫您回到安全的地方。
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary inline-flex items-center space-x-2">
              <Home className="w-5 h-5" />
              <span>回到首頁</span>
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>返回上頁</span>
            </button>
          </div>
          
          <div className="mt-12 card max-w-md mx-auto">
            <h3 className="text-lg font-heading font-semibold text-glimmer-white mb-3">
              探索其他內容
            </h3>
            <div className="space-y-2">
              <Link href="/guides" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                📖 瀏覽指南
              </Link>
              <Link href="/database" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                🗃️ 查看資料庫
              </Link>
              <Link href="/about" className="block text-holo-cyan hover:text-luminous-lime transition-colors duration-300">
                ℹ️ 關於我們
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}