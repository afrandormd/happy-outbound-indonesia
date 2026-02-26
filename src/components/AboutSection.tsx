'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
    viewport: { once: true },
  };

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div 
                  className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl h-64 shadow-xl"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div 
                  className="bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-2xl h-48 shadow-xl"
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div className="space-y-4 pt-8">
                <motion.div 
                  className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl h-48 shadow-xl"
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div 
                  className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl h-64 shadow-xl"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
            <motion.div 
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-4xl font-bold text-primary-600">10+</div>
              <div className="text-gray-600">Tahun Pengalaman</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="text-primary-600 font-semibold text-sm uppercase tracking-wider"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Tentang Kami
            </motion.span>
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Membangun Tim Solid Sejak 2014
            </motion.h2>
            <motion.p 
              className="text-gray-600 text-lg leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Happy Outbound Indonesia adalah perusahaan yang bergerak di bidang jasa Training, 
              Outbound, dan Event Organizer. Kami berkomitmen untuk memberikan pengalaman 
              terbaik dalam pengembangan sumber daya manusia melalui kegiatan yang menyenangkan 
              dan penuh makna.
            </motion.p>
            <motion.p 
              className="text-gray-600 text-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Dengan tim fasilitator berpengalaman dan profesional, kami telah membantu ratusan 
              perusahaan, instansi pemerintah, dan organisasi untuk meningkatkan kinerja tim, 
              komunikasi, dan kepemimpinan melalui program-program yang inovatif dan efektif.
            </motion.p>

            <motion.div 
              className="grid grid-cols-2 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="whileInView"
            >
              {[
                { icon: '🎯', title: 'Profesional', desc: 'Tim fasilitator bersertifikat' },
                { icon: '⭐', title: 'Berkualitas', desc: 'Program teruji dan efektif' },
                { icon: '🏆', title: 'Terpercaya', desc: 'Ratusan klien puas' },
                { icon: '💡', title: 'Inovatif', desc: 'Metode pembelajaran modern' },
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start space-x-3"
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, x: 5 }}
                >
                  <motion.span 
                    className="text-3xl"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {item.icon}
                  </motion.span>
                  <div>
                    <div className="font-semibold text-gray-900">{item.title}</div>
                    <div className="text-gray-600 text-sm">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
