'use client';
import { motion } from 'framer-motion';
import ArrowRight from './icons/ArrowRight';
import Mail from './icons/Mail';
import { useLanguage } from '../context/LanguageContext';
import HeroOrbit from './HeroOrbit';

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section id="hero" className="min-h-[100svh] flex items-center pt-24 pb-8 lg:pt-24 lg:pb-10 overflow-x-clip relative">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-10 lg:gap-14 xl:gap-16">

          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="w-full md:w-auto md:max-w-[495px] lg:max-w-[520px] min-w-0 text-center md:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
              className="text-red-600 dark:text-red-400 font-semibold text-sm md:text-base mb-2.5"
            >
              {language === 'id' ? 'Halo, saya' : "Hi, I'm"}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] font-bold text-slate-900 dark:text-white mb-4 tracking-tight leading-[1.08]"
            >
              <span className="block">
                <span className="font-script text-[1.28em] font-normal text-slate-800 dark:text-slate-200 mr-0.5 select-none">M</span>ukhammad
              </span>
              <span className="lg:whitespace-nowrap">
                <span className="text-red-600 dark:text-red-500">
                  <span className="font-script text-[1.28em] font-normal mr-0.5 select-none">A</span>lfaen
                </span>{' '}
                <span className="font-script text-[1.28em] font-normal text-slate-800 dark:text-slate-200 mr-0.5 select-none">F</span>adillah
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3, ease: 'easeOut' }}
              className="text-base sm:text-lg lg:text-[1.125rem] text-slate-600 dark:text-slate-300 mb-6 lg:mb-7 max-w-lg mx-auto md:mx-0 font-normal leading-relaxed"
            >
              {language === 'id'
                ? 'Mahasiswa Informatika UNSOED yang membangun sistem informasi web, aplikasi mobile, dan antarmuka produk. Berpengalaman magang di LPPM UNSOED dan Kementerian Dalam Negeri RI.'
                : 'Informatics student at Jenderal Soedirman University building web information systems, mobile apps, and product interfaces. Interned at LPPM UNSOED and Indonesia\'s Ministry of Home Affairs.'
              }
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 bg-red-600 text-white px-7 py-3 rounded-full font-medium transition-colors duration-200 hover:bg-red-700 active:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:focus-visible:outline-red-400"
              >
                {language === 'id' ? 'Lihat Proyek' : 'View Projects'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-7 py-3 rounded-xl font-medium transition-colors duration-200 hover:border-red-600 hover:text-red-600 dark:hover:border-red-400 dark:hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:focus-visible:outline-red-400"
              >
                {language === 'id' ? 'Hubungi Saya' : 'Contact Me'}
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* Photo Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
            className="flex-shrink-0 w-full md:w-auto flex justify-center"
          >
            <HeroOrbit isId={language === 'id'} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
