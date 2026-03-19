
'use client';

import Link from 'next/link';
import { useState } from 'react';

// 博客文章数据
const posts = [
  {
    title: '复利工程操作手册：让 AI 每次都比上次更好用',
    description: '复利工程不是高深概念，而是一套可重复验证的操作循环。本文用 7 天实验带你从零建立自己的复利飞轮。',
    date: '2026年3月17日',
    slug: 'compound-engineer-handbook',
  },
  {
    title: 'CoPaw：你的多智能体 AI 工作站——创新、体验与未来',
    description: '探索下一代 AI 交互形态，如何让多个智能体协同工作，提升你的开发与创作效率。',
    date: '2026年3月16日',
    slug: 'copaw-ai-workstation',
  },
  {
    title: 'Ollama Applications：从模型工具到本地 AI 平台入口',
    description: '分析 Ollama Applications 的功能定位、产品蓝图，以及它对本地 AI 生态和国内 AI Agent 创业公司的潜在影响。',
    date: '2026年3月16日',
    slug: 'ollama-applications',
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'}`}>
      <header className="container mx-auto px-4 py-6 border-b">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            {/* 这里改成了你的新博客名 */}
            <h1 className="text-2xl font-bold">Tianyu&apos;s Blog</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="切换深色/浅色模式"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
          <nav className="hidden md:block">
            <ul className="flex space-x-6">
              <li><Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">首页</Link></li>
              <li><Link href="/ai" className="hover:text-blue-600 dark:hover:text-blue-400">AI</Link></li>
              <li><Link href="/engineering" className="hover:text-blue-600 dark:hover:text-blue-400">工程</Link></li>
              <li><Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">关于</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">首页</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Tianyu 的分享，主要在大语言模型、Prompt Engineering、软件工程、工程管理、前端等领域。
          </p >
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 border-b pb-2">最新文章</h2>
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <h3 className="text-xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">{post.description}</p >
                  <time className="text-sm text-gray-500 dark:text-gray-500">{post.date}</time>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 py-8 border-t text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Tianyu&apos;s Blog. All rights reserved.</p >
      </footer>
    </div>
  );
}
