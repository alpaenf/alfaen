'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeading from './SectionHeading';
import { ArrowUpRight, Globe, Smartphone, Palette, Cpu, Code2, ExternalLink, Github } from 'lucide-react';
import { projects, Project } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

export default function Projects() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('Web Development');

  const categories = [
    { 
      id: 'Web Development', 
      label: language === 'id' ? 'Pengembangan Web' : 'Web Development', 
      icon: Globe 
    },
    { 
      id: 'Mobile Development', 
      label: language === 'id' ? 'Aplikasi Mobile' : 'Mobile Development', 
      icon: Smartphone 
    },
    { 
      id: 'UI/UX Design', 
      label: language === 'id' ? 'Desain UI/UX' : 'UI/UX Design', 
      icon: Palette 
    },
    { 
      id: 'Machine Learning', 
      label: language === 'id' ? 'Machine Learning' : 'Machine Learning', 
      icon: Cpu 
    },
  ] as const;

  const filteredProjects = projects.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 md:py-32 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-6xl">
        
        {/* Main Section Heading */}
        <SectionHeading>{t('projects.title') || (language === 'id' ? 'Proyek Unggulan' : 'Projects')}</SectionHeading>

        {/* Category Filter Pills */}
        <div className="flex justify-center items-center flex-wrap gap-2 sm:gap-3.5 mb-16 -mt-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 flex items-center gap-2 border overflow-hidden ${
                  isActive
                    ? 'text-white dark:text-slate-900 border-slate-900 dark:border-white'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectCategory"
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

        {/* ── Projects 2-Column Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + language}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          >
            {filteredProjects.length > 0 ? filteredProjects.map((project, index) => {
              const descriptionText = language === 'id' ? (project.descriptionId || project.description) : project.description;

              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-slate-400 dark:hover:border-slate-600 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Preview Banner Container */}
                    <div className="relative h-56 sm:h-64 md:h-68 w-full rounded-xl overflow-hidden mb-5 bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                      {project.image ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        /* Honest typographic cover plate when no screenshot exists yet */
                        <div className="relative w-full h-full bg-slate-900 p-6 flex flex-col justify-between">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] font-semibold text-slate-300 bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">
                              {project.category}
                            </span>
                            <Code2 className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
                          </div>

                          <div className="my-auto py-3">
                            <p className="text-lg sm:text-xl font-bold text-white leading-snug line-clamp-2 mb-2">
                              {project.title}
                            </p>
                            <p className="text-xs text-slate-400 truncate">
                              {project.demoLink && project.demoLink !== '#'
                                ? project.demoLink.replace(/^https?:\/\//, '')
                                : project.repoLink.replace(/^https?:\/\//, '')}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-300 pt-3 border-t border-slate-800">
                            <span>
                              {project.demoLink && project.demoLink !== '#'
                                ? (language === 'id' ? 'Situs aktif' : 'Live site')
                                : (language === 'id' ? 'Repositori sumber' : 'Source repository')}
                            </span>
                            <span className="text-slate-400">{project.tech.slice(0, 2).join(' · ')}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Project Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-2 tracking-tight group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {project.title}
                    </h3>

                    {/* Project Description */}
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                      {descriptionText}
                    </p>
                  </div>

                  {/* Card Footer: Tech Stack Badges + Action Buttons */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    
                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 sm:px-3 py-1 text-xs font-medium rounded-lg sm:rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Link Buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                      {project.demoLink && project.demoLink !== '#' ? (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm hover:scale-105 transition-all"
                          title={project.demoLink}
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : project.repoLink && project.repoLink !== '#' ? (
                        <a
                          href={project.repoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-semibold shadow-sm hover:scale-105 transition-all border border-slate-700"
                          title={project.repoLink}
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : null}

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-red-500 hover:text-red-500 dark:hover:border-red-400 dark:hover:text-red-400 hover:scale-105 transition-all shadow-sm"
                      >
                        <span>{language === 'id' ? 'Detail' : 'Details'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                  </div>
                </motion.div>
              );
            }) : (
              <div className="md:col-span-2 text-center py-14 px-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                <p className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                  {language === 'id'
                    ? 'Belum ada proyek di kategori ini.'
                    : 'No projects published in this category yet.'}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                  {language === 'id'
                    ? 'Proyek pengembangan web, mobile, dan desain UI/UX tersedia pada tab lainnya.'
                    : 'Web development, mobile, and UI/UX projects are available in the other tabs.'}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('Web Development')}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
                >
                  {language === 'id' ? 'Lihat Pengembangan Web' : 'Browse Web Development'}
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* View All Projects Page Button */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/projects"
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:border-red-600 hover:text-red-600 dark:hover:border-red-400 dark:hover:text-red-400 transition-colors"
          >
            {language === 'id' ? 'Lihat Semua Proyek' : 'View All Projects'}
          </Link>
        </div>

      </div>
    </section>
  );
}