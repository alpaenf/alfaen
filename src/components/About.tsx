'use client';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { GraduationCap, Award, Briefcase, Code2, Download, Send } from 'lucide-react';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { certificates } from '../data/certificates';

export default function About() {
  const { language, t } = useLanguage();

  const competitionAwardsCount = certificates.filter((c) => c.category === 'lomba').length;

  const highlights = [
    {
      label: language === 'id' ? 'IPK Kumulatif (UNSOED)' : 'Cumulative GPA (UNSOED)',
      value: '3.71',
      sub: '/ 4.00',
      icon: GraduationCap,
      featured: true,
    },
    {
      label: language === 'id' ? 'Penghargaan Kompetisi' : 'Competition Awards',
      value: String(competitionAwardsCount),
      sub: language === 'id' ? 'Tercatat di portofolio' : 'Listed in portfolio',
      icon: Award,
      featured: false,
    },
    {
      label: language === 'id' ? 'Proyek Web & Mobile' : 'Web & Mobile Projects',
      value: String(projects.length),
      sub: language === 'id' ? 'Proyek terpublikasi' : 'Published entries',
      icon: Code2,
      featured: false,
    },
    {
      label: language === 'id' ? 'Peran Kerja & Organisasi' : 'Work & Org Roles',
      value: String(experiences.length),
      sub: language === 'id' ? 'Profesional & HMIF' : 'Professional & HMIF',
      icon: Briefcase,
      featured: false,
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <SectionHeading>{t('about.title') || (language === 'id' ? 'Tentang Saya' : 'About Me')}</SectionHeading>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-12">
          {/* Left Column: Biography & Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Education Card */}
            <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  Universitas Jenderal Soedirman
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {language === 'id'
                    ? 'S1 Teknik Informatika · Fakultas Teknik (IPK: 3.71 / 4.00)'
                    : 'B.Sc. in Computer Science · Faculty of Engineering (GPA: 3.71 / 4.00)'}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
              {language === 'id'
                ? 'Mahasiswa S1 Informatika di Universitas Jenderal Soedirman dengan fokus pada rekayasa perangkat lunak, desain antarmuka, dan pengembangan aplikasi web serta mobile. Berpengalaman membangun sistem informasi berbasis web melalui proyek akademik, magang, dan kegiatan organisasi.'
                : 'Undergraduate Informatics student at Jenderal Soedirman University focusing on software engineering, interface design, and web and mobile application development. Experienced in building web information systems through academic projects, internships, and student organizations.'}
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              {language === 'id'
                ? 'Saat ini aktif sebagai Co-Founder di Teknologi Inovasi Soedirman, Head of Creative & Business Development HMIF, serta memiliki pengalaman magang di LPPM UNSOED dan Kementerian Dalam Negeri RI.'
                : 'Currently active as Co-Founder at Teknologi Inovasi Soedirman and Head of Creative & Business Development at HMIF, with internship experience at LPPM UNSOED and Indonesia\'s Ministry of Home Affairs.'}
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3.5 flex-wrap">
              <a
                href="#contact"
                className="min-h-[46px] inline-flex items-center gap-2 bg-red-600 text-white px-7 py-3 rounded-full font-medium transition-colors duration-200 hover:bg-red-700 active:bg-red-800 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:focus-visible:outline-red-400"
              >
                <span>{language === 'id' ? 'Hubungi Saya' : 'Get in Touch'}</span>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="/CV MUKHAMMAD ALFAEN FADILLAH.pdf"
                download="CV MUKHAMMAD ALFAEN FADILLAH.pdf"
                className="min-h-[46px] inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-7 py-3 rounded-xl font-medium transition-colors duration-200 hover:border-red-600 hover:text-red-600 dark:hover:border-red-400 dark:hover:text-red-400 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:focus-visible:outline-red-400"
              >
                <span>{language === 'id' ? 'Unduh CV' : 'Download CV'}</span>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Verifiable Counts from Portfolio Data */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="lg:col-span-6 grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className={`rounded-2xl p-6 border flex flex-col justify-between transition-colors ${
                    item.featured
                      ? 'bg-slate-900 dark:bg-slate-800 border-slate-800 dark:border-slate-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        item.featured
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span
                        className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                          item.featured ? 'text-white' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {item.value}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          item.featured
                            ? 'text-red-300'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.sub}
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm font-medium leading-snug ${
                        item.featured
                          ? 'text-slate-200'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
