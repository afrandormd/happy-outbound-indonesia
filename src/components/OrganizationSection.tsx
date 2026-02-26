'use client';

import { motion } from 'framer-motion';

export default function OrganizationSection() {
  const team = [
    {
      name: 'Ahmad Hidayat',
      role: 'Direktur Utama',
      image: 'bg-gradient-to-br from-primary-400 to-primary-600',
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Manajer Operasional',
      image: 'bg-gradient-to-br from-secondary-400 to-secondary-600',
    },
    {
      name: 'Budi Santoso',
      role: 'Kepala Fasilitator',
      image: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      name: 'Dewi Lestari',
      role: 'Manajer Pemasaran',
      image: 'bg-gradient-to-br from-purple-400 to-purple-600',
    },
    {
      name: 'Eko Prasetyo',
      role: 'Koordinator Event',
      image: 'bg-gradient-to-br from-yellow-400 to-orange-500',
    },
    {
      name: 'Fitri Handayani',
      role: 'Admin & Keuangan',
      image: 'bg-gradient-to-br from-pink-400 to-pink-600',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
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
            Tim Kami
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Struktur Organisasi
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Dikelola oleh tim profesional yang berpengalaman di bidangnya
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div 
                className={`w-32 h-32 mx-auto rounded-full ${member.image} flex items-center justify-center mb-6`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-5xl text-white font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </motion.div>
              <motion.h3 
                className="text-xl font-bold text-gray-900"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {member.name}
              </motion.h3>
              <motion.p 
                className="text-primary-600 font-medium mt-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {member.role}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
