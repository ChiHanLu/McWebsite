import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark Forest Digital Biome Color Palette
        'deep-biome-dark': '#0F1B0F',
        'forest-canopy': '#1A2F1A',
        'holo-cyan': '#4AFF4A',
        'luminous-lime': '#7FFF7F',
        'minecraft-gold': '#FFD700',
        'minecraft-red': '#FF6B6B',
        'minecraft-purple': '#9B59B6',
        'minecraft-orange': '#FFA500',
        'emerald-green': '#50C878',
        'redstone-red': '#FF4444',
        'lapis-blue': '#27408B',
        'forest-dark': '#0A1A0A',
        'leaf-green': '#90EE90',
        'bark-brown': '#8B4513',
        'moss-green': '#ADFF2F',
        'forest-glow': '#32CD32',
        'shadow-green': '#2F4F2F',
        'glimmer-white': '#F0FFF0',
        'stone-grey': '#B0C4B0',
        'tech-grey': '#2A4A2A',
      },
      fontFamily: {
        'heading': ['Exo 2', 'sans-serif'],
        'body': ['Noto Sans TC', 'sans-serif'],
        'mono': ['Roboto Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 8px rgba(0, 255, 240, 0.5)',
        'glow-cyan-lg': '0 0 12px rgba(0, 255, 240, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;