'use client';

import { motion } from 'framer-motion';
import { Github, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              年华
            </h3>
            <p className="text-gray-300 mb-4 max-w-md">
              东北大学机器人工程学生，专注于AI编程产品研发与技术。
              致力于推动AI与技术融合发展，持续创新与探索。
            </p>
            <p className="text-sm text-gray-400">
              💻 Crafted with passion for AI technology
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">快速导航</h4>
            <nav className="space-y-2">
              <a href="#home" className="block text-gray-300 hover:text-white transition-colors">首页</a>
              <a href="#skills" className="block text-gray-300 hover:text-white transition-colors">技能</a>
              <a href="#projects" className="block text-gray-300 hover:text-white transition-colors">项目</a>
              <a href="#achievements" className="block text-gray-300 hover:text-white transition-colors">成就</a>
              <a href="#contact" className="block text-gray-300 hover:text-white transition-colors">联系</a>
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">联系方式</h4>
            <div className="space-y-3">
              <a
                href="https://github.com/gaoxu798-github"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href="mailto:someone@example.com"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Mail size={16} />
                邮箱（示例）
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Mail size={16} />
                微信: G18722611567
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"></div>
        </motion.div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-gray-400"
          >
            &copy; {currentYear} 年华. All rights reserved.
            <span className="text-gray-500">Designed with <Heart size={12} className="inline text-red-500" /> & Code</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex gap-4 text-sm text-gray-400"
          >
            <span>基于 Next.js + Tailwind CSS + Framer Motion</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}