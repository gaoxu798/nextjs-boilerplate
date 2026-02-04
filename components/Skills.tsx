'use client';

import { motion } from 'framer-motion';
import { Code, Cpu, Brain, Users, ChevronRight } from 'lucide-react';

const skills = [
  {
    category: '编程语言',
    items: [
      { name: 'Python', level: 95, color: 'from-blue-500 to-blue-700' },
      { name: 'C语言', level: 90, color: 'from-green-500 to-green-700' },
      { name: 'C++', level: 85, color: 'from-cyan-500 to-cyan-700' },
    ],
    icon: Code,
  },
  {
    category: 'AI技术',
    items: [
      { name: '机器学习算法', level: 88, color: 'from-purple-500 to-purple-700' },
      { name: '深度学习框架', level: 82, color: 'from-indigo-500 to-indigo-700' },
      { name: 'NLP自然语言处理', level: 80, color: 'from-pink-500 to-pink-700' },
    ],
    icon: Brain,
  },
  {
    category: '技术领域',
    items: [
      { name: '机器人编程', level: 90, color: 'from-orange-500 to-orange-700' },
      { name: 'AI编程', level: 92, color: 'from-red-500 to-red-700' },
      { name: 'AI出海项目', level: 75, color: 'from-teal-500 to-teal-700' },
    ],
    icon: Cpu,
  },
  {
    category: '领导与团队',
    items: [
      { name: '团队管理', level: 85, color: 'from-violet-500 to-violet-700' },
      { name: '技术规划', level: 88, color: 'from-amber-500 to-amber-700' },
      { name: '创新推动', level: 92, color: 'from-emerald-500 to-emerald-700' },
    ],
    icon: Users,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        { /* Section Header */ }
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            我的技能
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            精通 Python、C语言、C++ 等编程语言，深入研究 AI 与技术融合，
            专注AI编程、AI出海等领域，拥有丰富的技术团队合作经验。
          </p>
        </motion.div>

        <!-- Skills Grid -->
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1, duration: 0.6 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <theGr> className={`p-2 rounded-lg bg-gradient-to-r ${group.items[0].color} text-white`}>
                  <group.icon size={24} />
                </theGr>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                  {group.category}
                </h3>
              </div>

              {/* Skill Items */}
              <div className="space-y-4">
                {group.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                        className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full`}
                      >
                        <motion.div
                          className="absolute top-0 right-0 bottom-0 left-0 bg-white/20"
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2,
                            ease: "linear"
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all hover:scale-105"
          >
            查看我的项目
            <ChevronRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}