import type { Metadata } from "next";
import "./globals.css";
import MouseFollowLight from "@/components/effects/MouseFollowLight";
import ForestParticles from "@/components/effects/ForestParticles";
import BackgroundAnimations from "@/components/effects/BackgroundAnimations";

export const metadata: Metadata = {
  title: "Minecraft 指南網站 | Forest Digital Biome",
  description: "森林系現代化的 Minecraft 指南網站，提供完整的方塊、生物與合成配方資料庫",
  keywords: "Minecraft, 我的世界, 指南, 攻略, 方塊, 生物, 合成, 配方, 森林",
  authors: [{ name: "Forest Digital Biome Team" }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="antialiased overflow-x-hidden">
        {/* 背景動畫效果 */}
        {/* <BackgroundAnimations /> */}
        
        {/* 森林粒子效果 */}
        <ForestParticles />
        
        {/* 滑鼠跟隨光源 */}
        <MouseFollowLight />
        
        {/* 主要內容 */}
        <div className="relative z-20">
          {children}
        </div>
      </body>
    </html>
  );
}
