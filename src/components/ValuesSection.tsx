'use client';

import { motion } from 'framer-motion';

export default function ValuesSection() {
  const values = [
    {
      icon: '🤝',
      title: 'Integritas',
      description: 'Kami menjunjung tinggi kejujuran dan etika dalam setiap pelayanan kami',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: '⭐',
      title: 'Kualitas',
      description: 'Komitmen untuk memberikan hasil terbaik dalam setiap program',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: '💡',
      title: 'Inovasi',
      description: 'Terus berkembang dan menciptakan metode pembelajaran yang kreatif',
      color: 'from-purple-500 to-purple-700',
    },
    {
      icon: '🎯',
      title: 'Profesionalisme',
      description: 'Bekerja dengan standar tinggi dan tim yang kompeten',
      color: 'from-green-500 to-green-700',
    },
    {
      icon: '❤️',
      title: 'Kepedulian',
      description: 'Memahami kebutuhan klien dan memberikan solusi yang tepat',
      color: 'from-red-500 to-red-700',
    },
    {
      icon: '🏆',
      title: 'Excellence',
      description: 'Berusaha melampaui ekspektasi dalam setiap kesempatan',
      color: 'from-primary-500 to-primary-700',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span 
            className="text-primary-600 font-semibold text-sm uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Nilai Perusahaan
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            CORE VALUES Kami
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Prinsip-prinsip yang menjadi landasan dalam setiap aktivitas kami
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="group bg-gray-50 rounded-2xl p-8 hover:bg-gradient-to-br hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div 
                className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6`}
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <motion.span 
                  className="text-3xl"
                  whileHover={{ scale: 1.2 }}
                >
                  {value.icon}
                </motion.span>
              </motion.div>
              <motion.h3 
                className="text-2xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {value.title}
              </motion.h3>
              <motion.p 
                className="text-gray-600 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {value.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
