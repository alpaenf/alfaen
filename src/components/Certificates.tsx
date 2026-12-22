'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeading from './SectionHeading';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Trophy,
  BadgeCheck,
  GraduationCap,
  Users,
  LayoutGrid,
  Calendar,
  Building2
} from 'lucide-react';
import { certificates, Certificate } from '../data/certificates';
import { useLanguage } from '../context/LanguageContext';

// Rotasi dan translasi offset halus agar tumpukan kartu terlihat rapi & elegan
const stackOffsets = [
  { rotate: 0,    x: 0,   y: 0,   scale: 1 },
  { rotate: -2.5, x: -4,  y: -8,  scale: 0.96 },
  { rotate: 2,    x: 4,   y: -16, scale: 0.92 },
  { rotate: -1,   x: -2,  y: -24, scale: 0.88 },
];

export default function Certificates() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const categories = [
    {
      id: 'all',
      label: language === 'id' ? 'Semua Sertifikat' : 'All Certificates',
      icon: LayoutGrid
    },
    { 
      id: 'lomba', 
      label: language === 'id' ? 'Prestasi & Lomba' : 'Achievements & Competitions', 
      icon: Trophy 
    },
    { 
      id: 'sertifikasi', 
      label: language === 'id' ? 'Sertifikasi & Karir' : 'Certifications & Career', 
      icon: BadgeCheck 
    },
    { 
      id: 'pelatihan', 
      label: language === 'id' ? 'Pelatihan & Workshop' : 'Trainings & Workshops', 
      icon: GraduationCap 
    },
    { 
      id: 'organisasi', 
      label: language === 'id' ? 'Organisasi & Pengabdian' : 'Organization & Community', 
      icon: Users 
    },
  ] as const;

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'all') return certificates;
    return certificates.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Handle category tab change
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setActiveIndex(0);
  };

  const currentCert = filteredCertificates[activeIndex] || filteredCertificates[0];

  const goNext = () => {
    if (filteredCertificates.length <= 1) return;
    setActiveIndex((i) => (i + 1) % filteredCertificates.length);
  };

  const goPrev = () => {
    if (filteredCertificates.length <= 1) return;
    setActiveIndex((i) => (i - 1 + filteredCertificates.length) % filteredCertificates.length);
  };

  // Buat urutan tampilan untuk tumpukan
  const displayOrder = filteredCertificates.map((_, i) => {
    const offset = (i - activeIndex + filteredCertificates.length) % filteredCertificates.length;
    return { cert: filteredCertificates[i], offset };
  }).sort((a, b) => a.offset - b.offset);

  return (
    <section id="certificates" className="py-24 md:py-32 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-6xl">
        
        {/* Main Section Heading */}
        <SectionHeading>{t('certificates.title') || (language === 'id' ? 'Sertifikat & Prestasi' : 'Certificates & Honors')}</SectionHeading>

        {/* ── Category Filter Pills ── */}
        <div className="flex justify-center items-center flex-wrap gap-2 sm:gap-3 mb-16 -mt-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 flex items-center gap-2 border overflow-hidden ${
                  isActive
                    ? 'text-white dark:text-slate-900 border-slate-900 dark:border-white'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCertCategory"
                    className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-white z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Main Content Area ── */}
        {filteredCertificates.length > 0 ? (
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 max-w-5xl mx-auto">

            {/* ── Left Side: Interactive 3D Card Stack (Enlarged & Offside) ── */}
            <div 
              className="relative flex items-center justify-center shrink-0 w-full max-w-[500px] h-[300px] sm:h-[350px] md:h-[380px] my-2"
            >
              {displayOrder.map(({ cert, offset }) => {
                const isActive = offset === 0;
                const stackStyle = stackOffsets[Math.min(offset, stackOffsets.length - 1)];
                const behindCount = Math.min(offset, 4);

                return (
                  <motion.div
                    key={cert.slug}
                    layout
                    animate={{
                      rotate: isActive ? 0 : stackStyle.rotate,
                      x: isActive ? 0 : stackStyle.x,
                      y: isActive ? 0 : stackStyle.y,
                      scale: isActive ? 1 : stackStyle.scale,
                      zIndex: isActive ? 30 : 20 - behindCount,
                      opacity: offset > 3 ? 0 : 1 - behindCount * 0.12,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className="absolute w-[310px] sm:w-[410px] md:w-[450px] h-[230px] sm:h-[285px] md:h-[305px]"
                  >
                    {isActive ? (
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={language === 'id' ? `Tampilkan sertifikat berikutnya setelah ${cert.title}` : `Show next certificate after ${cert.title}`}
                        className="w-full h-full text-left rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 shadow-xl shadow-slate-300/40 dark:shadow-black/60 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                      >
                        {cert.image ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={cert.image}
                              alt={cert.title}
                              fill
                              sizes="(max-width: 640px) 310px, (max-width: 768px) 410px, 450px"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="relative w-full h-full p-6 sm:p-7 flex flex-col justify-between overflow-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 dark:bg-red-500" />
                            <div className="relative z-10 flex items-center justify-between">
                              <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                                {cert.date}
                              </span>
                              <div className="w-9 h-9 rounded-xl bg-red-600/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                                <Award className="w-5 h-5" aria-hidden="true" />
                              </div>
                            </div>
                            <div className="relative z-10 my-auto py-2">
                              <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 mb-2 tracking-tight">
                                {cert.title}
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate flex items-center gap-2 font-medium">
                                <Building2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                                {cert.issuer}
                              </p>
                            </div>
                            <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                              <span>
                                {cert.verifyLink && cert.verifyLink !== '#'
                                  ? (language === 'id' ? 'Tautan verifikasi tersedia' : 'Verification link available')
                                  : (language === 'id' ? 'Arsip sertifikat' : 'Certificate record')}
                              </span>
                              <span className="text-red-600 dark:text-red-400 font-semibold">
                                {language === 'id' ? 'Berikutnya' : 'Next'}
                              </span>
                            </div>
                          </div>
                        )}
                      </button>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-full h-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 shadow-md shadow-slate-200/40 dark:shadow-black/40"
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* ── Right Side: Detail Information Panel ── */}
            {currentCert && (
              <div className="flex flex-col items-start max-w-lg w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCert.slug}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full"
                  >
                    {/* Accent Line */}
                    <div className="h-1 w-14 rounded-full bg-red-600 dark:bg-red-500 mb-4" />

                    {/* Date */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{currentCert.date}</span>
                    </div>

                    {/* Certificate Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2 leading-snug tracking-tight">
                      {currentCert.title}
                    </h3>

                    {/* Issuer */}
                    <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-4 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                      {currentCert.issuer}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      {language === 'id' ? (currentCert.descriptionId || currentCert.description) : currentCert.description}
                    </p>

                    {/* Action Detail Link */}
                    <Link
                      href={`/certificates/${currentCert.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-800 dark:text-slate-200 hover:text-red-600 dark:hover:text-red-400 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors border border-slate-300 dark:border-slate-600 hover:border-red-600"
                    >
                      <span>{language === 'id' ? 'Lihat Detail Sertifikat' : 'View Certificate Detail'}</span>
                    </Link>
                  </motion.div>
                </AnimatePresence>

                {/* ── Navigation Carousel Controls ── */}
                <div className="flex items-center gap-4 mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 w-full justify-between sm:justify-start">
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={goPrev}
                      className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-red-500 hover:text-red-500 transition-all shadow-sm"
                      aria-label="Previous Certificate"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Step Dots */}
                    <div className="flex gap-1.5 px-2">
                      {filteredCertificates.slice(0, 8).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveIndex(i)}
                          className={`rounded-full transition-all duration-300 ${
                            i === activeIndex
                              ? 'w-6 h-2 bg-red-600'
                              : 'w-2 h-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                          }`}
                          aria-label={`Go to slide ${i + 1}`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={goNext}
                      className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-red-500 hover:text-red-500 transition-all shadow-sm"
                      aria-label="Next Certificate"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tabular-nums">
                    {activeIndex + 1} / {filteredCertificates.length}
                  </p>
                </div>

              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-600 dark:text-slate-300">
            {language === 'id' ? 'Belum ada sertifikat di kategori ini.' : 'No certificates found in this category.'}
          </div>
        )}

        {/* ── View All Certificates Page Link ── */}
        <div className="mt-14 text-center">
          <Link
            href="/certificates"
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:border-red-600 hover:text-red-600 dark:hover:border-red-400 dark:hover:text-red-400 transition-colors"
          >
            <span>{language === 'id' ? 'Lihat Semua Sertifikat' : 'View All Certificates'}</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
