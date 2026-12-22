'use client';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiLaravel,
  SiFlutter,
  SiExpress,
  SiPython,
  SiVuedotjs,
  SiFigma,
  SiFirebase,
  SiGithub,
  SiMongodb,
  SiPostman,
  SiGit,
  SiDocker,
  SiMysql,
  SiSupabase
} from 'react-icons/si';

// ─── 100% Exact Official Microsoft VS Code SVG ───
const VSCodeOfficialIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10" fill="none">
    <path 
      d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .32 8.653L4.47 12 .32 15.347a1 1 0 0 0 .007 1.392l1.322 1.202a1 1 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zM18 17.584l-7.382-5.584L18 6.416v11.168z" 
      fill="#007ACC" 
    />
  </svg>
);

// Brand-aligned monochrome/red Antigravity mark (replaces blue-purple default gradient)
const AntigravityIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" strokeDasharray="3 2" />
    <circle cx="12" cy="12" r="4" className="fill-red-600 dark:fill-red-400" />
    <path d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

interface SkillItem {
  name: string;
  category: 'frameworks' | 'tools';
  icon: React.ReactNode;
  bg?: string;
}

// ─── Frameworks & Languages Dataset ───
const frameworkSkills: SkillItem[] = [
  {
    name: 'JavaScript',
    category: 'frameworks',
    bg: 'bg-[#F7DF1E]',
    icon: <SiJavascript className="w-8 h-8 sm:w-10 sm:h-10 text-black" />,
  },
  {
    name: 'TypeScript',
    category: 'frameworks',
    bg: 'bg-[#3178C6]',
    icon: <SiTypescript className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    name: 'React',
    category: 'frameworks',
    icon: <SiReact className="w-8 h-8 sm:w-10 sm:h-10 text-[#61DAFB]" />,
  },
  {
    name: 'Next.js',
    category: 'frameworks',
    icon: <SiNextdotjs className="w-8 h-8 sm:w-10 sm:h-10 text-slate-900 dark:text-white" />,
  },
  {
    name: 'Tailwind CSS',
    category: 'frameworks',
    icon: <SiTailwindcss className="w-8 h-8 sm:w-10 sm:h-10 text-[#38BDF8]" />,
  },
  {
    name: 'Node.js',
    category: 'frameworks',
    icon: <SiNodedotjs className="w-8 h-8 sm:w-10 sm:h-10 text-[#5FA04E]" />,
  },
  {
    name: 'Laravel',
    category: 'frameworks',
    icon: <SiLaravel className="w-8 h-8 sm:w-10 sm:h-10 text-[#FF2D20]" />,
  },
  {
    name: 'Flutter',
    category: 'frameworks',
    icon: <SiFlutter className="w-8 h-8 sm:w-10 sm:h-10 text-[#02569B] dark:text-[#54C5F8]" />,
  },
  {
    name: 'Express.js',
    category: 'frameworks',
    icon: <SiExpress className="w-8 h-8 sm:w-10 sm:h-10 text-slate-900 dark:text-white" />,
  },
  {
    name: 'Python',
    category: 'frameworks',
    icon: <SiPython className="w-8 h-8 sm:w-10 sm:h-10 text-[#3776AB]" />,
  },
  {
    name: 'Vue.js',
    category: 'frameworks',
    icon: <SiVuedotjs className="w-8 h-8 sm:w-10 sm:h-10 text-[#4FC08D]" />,
  },
];

// ─── Tools & Ecosystem Dataset ───
const toolSkills: SkillItem[] = [
  {
    name: 'Figma',
    category: 'tools',
    icon: <SiFigma className="w-8 h-8 sm:w-10 sm:h-10 text-[#F24E1E]" />,
  },
  {
    name: 'Firebase',
    category: 'tools',
    icon: <SiFirebase className="w-8 h-8 sm:w-10 sm:h-10 text-[#FFCA28]" />,
  },
  {
    name: 'GitHub',
    category: 'tools',
    icon: <SiGithub className="w-8 h-8 sm:w-10 sm:h-10 text-slate-900 dark:text-white" />,
  },
  {
    name: 'VS Code',
    category: 'tools',
    icon: <VSCodeOfficialIcon />,
  },
  {
    name: 'Antigravity',
    category: 'tools',
    icon: <AntigravityIcon />,
  },
  {
    name: 'MongoDB',
    category: 'tools',
    icon: <SiMongodb className="w-8 h-8 sm:w-10 sm:h-10 text-[#47A248]" />,
  },
  {
    name: 'Postman',
    category: 'tools',
    bg: 'bg-[#FF6C37]',
    icon: <SiPostman className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    name: 'Git',
    category: 'tools',
    bg: 'bg-[#F05032]',
    icon: <SiGit className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    name: 'Docker',
    category: 'tools',
    bg: 'bg-[#2496ED]',
    icon: <SiDocker className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    name: 'MySQL',
    category: 'tools',
    icon: <SiMysql className="w-8 h-8 sm:w-10 sm:h-10 text-[#4479A1]" />,
  },
  {
    name: 'Supabase',
    category: 'tools',
    icon: <SiSupabase className="w-8 h-8 sm:w-10 sm:h-10 text-[#3ECF8E]" />,
  },
];

// Solid accessible skill tile with always-visible label for touch and keyboard users
const SquircleTile = ({ item, index }: { item: SkillItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.025, ease: 'easeOut' }}
      className="flex flex-col items-center gap-2 w-20 sm:w-24 select-none"
    >
      <div
        className={`w-14 h-14 sm:w-16 sm:h-16 md:w-[4.5rem] md:h-[4.5rem] rounded-2xl ${
          item.bg
            ? `${item.bg} border border-black/10 dark:border-white/10`
            : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
        } transition-colors duration-200 p-2.5 sm:p-3 flex items-center justify-center`}
      >
        <div className="flex items-center justify-center w-full h-full">
          {item.icon}
        </div>
      </div>
      <span className="text-[11px] sm:text-xs font-medium text-slate-700 dark:text-slate-300 text-center leading-tight">
        {item.name}
      </span>
    </motion.div>
  );
};

export default function Skills() {
  const { language, t } = useLanguage();

  return (
    <section id="skills" className="py-24 md:py-32 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-5xl">
        
        {/* Main Section Heading with Flourished Calligraphy */}
        <SectionHeading>{t('skills.title') || (language === 'id' ? 'Keahlian & Kemampuan' : 'Skills & Expertise')}</SectionHeading>

        <div className="space-y-16 sm:space-y-20 -mt-6">
          
          {/* ── Group 1: Frameworks & Languages ── */}
          <div>
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 text-center mb-8 tracking-tight"
            >
              {language === 'id' ? 'Framework & Bahasa Pemrograman' : 'Frameworks & Languages'}
            </motion.h3>

            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 md:gap-6 max-w-4xl mx-auto">
              {frameworkSkills.map((item, index) => (
                <SquircleTile key={item.name} item={item} index={index} />
              ))}
            </div>
          </div>

          {/* ── Group 2: Tools ── */}
          <div>
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 text-center mb-8 tracking-tight"
            >
              {language === 'id' ? 'Alat & Ekosistem' : 'Tools'}
            </motion.h3>

            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 md:gap-6 max-w-4xl mx-auto">
              {toolSkills.map((item, index) => (
                <SquircleTile key={item.name} item={item} index={index} />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
