'use client';

import { motion } from 'framer-motion';

export default function ProductsSection() {
  const products = [
    {
      title: 'Fun Games Package',
      description: 'Paket permainan seru untuk membangun keakraban tim',
      duration: '4-6 Jam',
      participants: '20-200 Orang',
      price: 'Mulai Rp 150.000/pax',
      features: ['Ice Breaking Games', 'Team Challenge', 'Group Dynamics', 'Documentation', 'Certificate'],
      popular: true,
    },
    {
      title: 'Team Building Package',
      description: 'Program intensif untuk memperkuat kerjasama tim',
      duration: '1-2 Hari',
      participants: '15-100 Orang',
      price: 'Mulai Rp 350.000/pax',
      features: ['Leadership Activity', 'Communication Games', 'Problem Solving', 'Reflection Session', 'Facilitator Expert'],
      popular: false,
    },
    {
      title: 'Adventure Package',
      description: 'Petualangan menantang di alam terbuka',
      duration: '2-3 Hari',
      participants: '10-50 Orang',
      price: 'Mulai Rp 750.000/pax',
      features: ['Rafting/Camping', 'Survival Training', 'Night Activity', 'All Equipment', 'Medical Support'],
      popular: false,
    },
    {
      title: 'Company Gathering',
      description: 'Acara gathering lengkap untuk perusahaan',
      duration: 'Full Day',
      participants: '50-500 Orang',
      price: 'Custom Package',
      features: ['Event Planning', 'Entertainment', 'Catering', 'Venue Arrangement', 'Full Documentation'],
      popular: false,
    },
  ];

  return (
    <section id="products" className="py-24 bg-white">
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
            Produk Kami
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Paket Program Unggulan
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Pilih paket yang sesuai dengan kebutuhan tim dan perusahaan Anda
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className={`relative bg-white rounded-2xl p-6 ${
                product.popular 
                  ? 'ring-2 ring-primary-500 shadow-xl scale-105' 
                  : 'border border-gray-200 shadow-lg'
              } hover:shadow-xl transition-all duration-300`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: product.popular ? 1.08 : 1.05 }}
            >
              {product.popular && (
                <motion.div 
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <span className="bg-gradient-to-r from-primary-500 to-primary-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    ⭐ Paling Laris
                  </span>
                </motion.div>
              )}
              
              <div className="pt-4">
                <motion.h3 
                  className="text-xl font-bold text-gray-900 mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  {product.title}
                </motion.h3>
                <motion.p 
                  className="text-gray-600 text-sm mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {product.description}
                </motion.p>
                
                <div className="space-y-2 mb-6">
                  <motion.div 
                    className="flex items-center text-sm text-gray-700"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <svg className="w-4 h-4 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {product.duration}
                  </motion.div>
                  <motion.div 
                    className="flex items-center text-sm text-gray-700"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <svg className="w-4 h-4 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {product.participants}
                  </motion.div>
                </div>

                <motion.div 
                  className="text-2xl font-bold text-primary-600 mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
                >
                  {product.price}
                </motion.div>

                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      className="flex items-center text-sm text-gray-700"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 + idx * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.svg 
                        className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                        whileHover={{ scale: 1.3 }}
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </motion.svg>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  href="#contact"
                  className={`block w-full py-3 rounded-full font-semibold text-center transition-all duration-200 ${
                    product.popular
                      ? 'bg-gradient-to-r from-primary-500 to-primary-700 text-white hover:shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Konsultasi
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
