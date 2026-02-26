'use client';

import { motion } from 'framer-motion';

export default function ClientsSection() {
  const clients = [
    { name: 'PT. Pertamina', category: 'BUMN' },
    { name: 'Bank Mandiri', category: 'Perbankan' },
    { name: 'Telkom Indonesia', category: 'Telekomunikasi' },
    { name: 'PT. Unilever', category: 'FMCG' },
    { name: 'Kementerian BUMN', category: 'Pemerintah' },
    { name: 'PT. Astra International', category: 'Otomotif' },
    { name: 'Bank BCA', category: 'Perbankan' },
    { name: 'PT. Indosat', category: 'Telekomunikasi' },
    { name: 'Pertamina Hulu Energi', category: 'Energi' },
    { name: 'PT. Semen Indonesia', category: 'Industri' },
    { name: 'Universitas Indonesia', category: 'Pendidikan' },
    { name: 'PT. Garuda Indonesia', category: 'Penerbangan' },
  ];

  const testimonials = [
    {
      quote: "Program outbound yang sangat profesional dan berkesan. Tim kami menjadi lebih solid setelah mengikuti training.",
      author: "Budi Wijaya",
      position: "HR Director",
      company: "PT. Astra International",
    },
    {
      quote: "Fasilitator yang berpengalaman dan metode yang inovatif membuat training sangat efektif dan menyenangkan.",
      author: "Siti Rahmawati",
      position: "Training Manager",
      company: "Bank Mandiri",
    },
    {
      quote: "Event gathering yang diselenggarakan sangat sukses. Semua karyawan puas dengan acaranya.",
      author: "Ahmad Fauzi",
      position: "General Manager",
      company: "PT. Telkom Indonesia",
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
            Client Kami
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Dipercaya Oleh Perusahaan Terkemuka
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Telah melayani ratusan klien dari berbagai sektor industri
          </motion.p>
        </motion.div>

        {/* Client Logos Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {clients.map((client, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 text-center group"
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-2xl font-bold text-primary-600">
                  {client.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </span>
              </motion.div>
              <h3 className="font-semibold text-gray-900 text-sm">{client.name}</h3>
              <p className="text-gray-500 text-xs mt-1">{client.category}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.h3 
            className="text-3xl font-bold text-gray-900 text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Apa Kata Klien Kami
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg relative"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute -top-4 left-8"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                >
                  <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </motion.div>
                <motion.p 
                  className="text-gray-600 mb-6 italic pt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  "{testimonial.quote}"
                </motion.p>
                <div className="flex items-center">
                  <motion.div 
                    className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <span className="text-white font-bold">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </motion.div>
                  <div className="ml-4">
                    <div className="font-bold text-gray-900">{testimonial.author}</div>
                    <div className="text-gray-500 text-sm">{testimonial.position}</div>
                    <div className="text-primary-600 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
