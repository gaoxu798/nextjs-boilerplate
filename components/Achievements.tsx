'use client';

import { motion } from 'framer-motion';
import { Trophy, Award, Star, Target } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: "东北大学第二十届创业立项",
    year: "2024",
    description: "获得学校批准并给予一万元创业奖金支持",
    status: "已完成",
    color: "from-yellow-400 to-orange-500"
  },
  {
    icon: Award,
    title: "创新创业团队负责人",
    year: "2024-至今",
    description: "担任学校创新创业团队负责人，推动AI与技术融合发展",
    status: "进行中",
    color: "from-blue-500 to-purple-600"
  },
  {
    icon: Star,
    title: "AI编程产品研发项目",
    year: "2024",
    description: "领导开发多个AI编程相关的创新产品",
    status: "开发中",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Target,
    title: "资深技术专家入选",
    year: "2024",
    description: "入围东北大学资深技术专家资源池，展现卓越技术能力",
    status: "入选",
    color: "from-green-500 to-emerald-600"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-black dark:to-blue-900">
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
            我的成就
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            展现我的专业历程和取得的里程碑，每一个成就都是对技术追求的见证
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800"></div>

          {/* Achievement Items */}
          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-5/12 ${
                  index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${achievement.color} text-white`}>
                        <achievement.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {achievement.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {achievement.year}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {achievement.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r ${achievement.color} text-white text-sm rounded-full">
                        🎯 {achievement.status}
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="relative z-10 flex items-center justify-center"
                >
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${achievement.color} shadow-lg flex items-center justify-center`}>
                    <Trophy size={16} className="text-white" />
                  </div>
                </motion.div>

                {/* Spacer */}
                <div className="w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Future Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              🚀 后续开发与应用成就
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              敬请期待，持续创新，致力于AI技术与产品开发的完美结合
            </p>
            <div className="flex justify-center gap-4 text-4xl">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="text-blue-500"
              >
                ⚙️
              </motion.div>
              <div className="text-purple-500">✨</div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="text-green-500"
              >
                🌟
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}