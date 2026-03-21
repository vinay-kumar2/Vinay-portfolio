import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaCloud, FaFlag, FaTimes } from 'react-icons/fa';

// PDFs — opened in modal
import dsaCert    from '../assets/certificates/Vinay_Kumar.pdf';
import cloudCert  from '../assets/certificates/cloud-computing.pdf';
import ctfCert    from '../assets/certificates/ctf-certificate.jpg';

// Thumbnail images — shown on card front
import dsaThumb   from '../assets/certificates/dsa-cert-thumb.png';
import cloudThumb from '../assets/certificates/cloud-cert-thumb.png';

const certificates = [
  {
    title:        "Data Structures & Algorithms",
    organization: "Cipher Schools",
    date:         "July 2025",
    icon:         <FaCode className="text-2xl text-teal-300" />,
    thumbnail:    dsaThumb,
    image:        dsaCert,
    type:         'pdf'
  },
  {
    title:        "Cloud Computing",
    organization: "NPTEL IIT Kharagpur",
    date:         "April 2025",
    icon:         <FaCloud className="text-2xl text-emerald-300" />,
    thumbnail:    cloudThumb,
    image:        cloudCert,
    type:         'pdf'
  },
  {
    title:        "RCS Capture the Flag",
    organization: "Encrypt Edge",
    date:         "March 2025",
    icon:         <FaFlag className="text-2xl text-teal-400" />,
    thumbnail:    ctfCert,
    image:        ctfCert,
    type:         'image'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const CertificatesSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const closeModal = () => setSelectedCert(null);

  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-24 z-10" id="certificates">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Certificates
        </h2>
        <div className="w-24 h-1 bg-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {certificates.map((cert, idx) => (
          <motion.div 
            variants={cardVariants}
            key={idx} 
            onClick={() => setSelectedCert(cert)}
            className="group cursor-pointer flex flex-col overflow-hidden bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_10px_30px_rgba(45,212,191,0.2)] hover:border-teal-400/50"
          >
            {/* Thumbnail Image */}
            <div className="w-full h-48 overflow-hidden relative">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 z-10"></div>
              
              {/* Always show an image thumbnail */}
              <img
                src={cert.thumbnail}
                alt={cert.title}
                className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
                {cert.icon}
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-teal-300 transition-colors drop-shadow-sm">
                  {cert.title}
                </h3>
                <p className="text-gray-400 font-medium mb-1">
                  {cert.organization}
                </p>
              </div>
              
              <div className="mt-8 border-t border-white/10 pt-4">
                <span className="inline-block px-3 py-1 rounded-full bg-black/30 text-xs font-semibold text-teal-300 border border-white/5 tracking-wider uppercase">
                  {cert.date}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-neutral-900 rounded-2xl overflow-hidden border border-teal-400/20 shadow-[0_0_50px_rgba(45,212,191,0.2)]"
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-neutral-800 rounded-full flex items-center justify-center text-white border border-white/10 transition-colors"
              >
                <FaTimes />
              </button>
              
              {selectedCert.type === 'pdf' ? (
                <iframe 
                  src={selectedCert.image} 
                  title={selectedCert.title}
                  className="w-full h-[70vh] bg-white"
                />
              ) : (
                <img 
                  src={selectedCert.image} 
                  alt={selectedCert.title} 
                  className="w-full h-auto max-h-[70vh] object-contain rounded-t-2xl"
                />
              )}
              
              <div className="p-6 bg-neutral-900 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {selectedCert.title}
                  </h3>
                  <p className="text-teal-300 font-medium">
                    {selectedCert.organization} • <span className="text-emerald-300">{selectedCert.date}</span>
                  </p>
                </div>
                {selectedCert.icon}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificatesSection;
