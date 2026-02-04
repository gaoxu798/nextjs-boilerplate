'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Sparkles, Zap, Users } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    title: '基于人工智能进行古籍修复与智能化',
    description: '运用深度学习技术对古籍进行智能修复，通过图像识别和生成对抗网络，恢复古籍原貌，保护珍贵的文化遗产。模型能够识别文档中的缺陷区域并自动生成修复内容。',
    image: '/api/placeholder/600/400',
    tags: ['Python', '深度学习', 'GAN', '图像处理', '文物修复'],
    category: '创业项目',
    icon: Sparkles,
    features: [
      '智能识别古籍破损区域',
      '基于GAN的图像修复算法',
      '高精度文字还原',
      '批量处理能力'
    ],
    highlights: ['已获学校创业立项', '获奖金一万元']
  },
  {
    title: '精选优质MCP服务综合平台',
    description: '整合精选的MCP（模型上下文协议）服务，提供Web应用、CLI工具和MCP服务器。专为Cursor等AI编程工具优化，支持一键安装，为AI开发者提供便捷的工具生态系统。',
    image: '/api/placeholder/600/400',
    tags: ['TypeScript', 'Node.js', 'MCP协议', 'AI工具', '开发者平台'],
    category: 'AI工具开发',
    icon: Code,
    features: [
      '一键安装MCP服务',
      '多平台支持（Web/CLI）',
      '精选工具推荐',
      '实时更新与维护'
    ],
    highlights: ['支持Cursor一键安装', '精选MCP服务']
  },
  {
    title: 'AI驱动的多平台内容发布工具',
    description: '基于AI技术的智能内容发布平台，支持一键将内容发布到多个社交媒体和技术平台。利用自然语言处理技术优化内容格式，确保在不同平台上的最佳展示效果。',
    image: '/api/placeholder/600/400',
    tags: ['AI', 'NLP', '自动化', '多平台', '内容管理'],
    category: 'AI应用',
    icon: Zap,
    features: [
      'AI智能内容生成',
      '多平台自动适配',
      '定时发布调度',
      '数据分析和反馈'
    ],
    highlights: ['多平台发布', 'AI内容优化']
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('全部');

  const categories = ['全部', '创业项目', 'AI工具开发', 'AI应用'];

  const filteredProjects = activeCategory === '全部'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            我的项目
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            探索我的创新项目，从AI驱动的解决方案到前沿技术应用，展现技术与创意的完美融合
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                  <project.icon size={80} className="text-blue-500 dark:text-blue-400" />
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">核心特性：</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="inline-block px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs font-medium rounded-full mr-2 mb-2">
                      🏆 {highlight}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mb-6">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full mr-2 mb-2">
                      #{tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="inline-block px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                  >
                    <ExternalLink size={16} />
                    查看项目
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Github size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '3+', label: '创业项目' },
            { number: '10,000+', label: '项目奖金(元)' },
            { number: '20', label: '创新团队届次' },
            { number: '∞', label: '持续创新中' },
          ].map((stat, index) => (
            <div key={index} className="text-center bg-white/50 dark:bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 mt-2">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}