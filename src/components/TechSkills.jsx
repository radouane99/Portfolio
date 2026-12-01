import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, ShieldCheck, Wrench, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import SpotlightCard from './SpotlightCard';

import reactIcon from '../assets/img/physics.png';
import javascriptIcon from '../assets/img/js.png';
import typescriptIcon from '../assets/img/typescript.png';
import nodejsIcon from '../assets/img/node-js.png';
import mongodbIcon from '../assets/img/database.png';
import tailwindIcon from '../assets/img/Tailwind-CSS.png';
import figmaIcon from '../assets/img/figma.png';
import gitIcon from '../assets/img/github-sign.png';
import javaIcon from '../assets/img/java.png';
import angularjs from '../assets/img/angularjs.png';
import springboot from '../assets/img/spring-boot.png';
import SeleniumLogo from '../assets/img/Selenium_Logo.png';
import MachineLearning from '../assets/img/brain.png';
import dotNet from '../assets/img/NET.png';
import Python from '../assets/img/Python.png';
import PostgresSQL from '../assets/img/PostgresSQL.png';
import supabaseImg from '../assets/img/supabase.png';
import dockerImg from '../assets/img/docker.png';
import phpImg from '../assets/img/php.png';
import istqbImg from '../assets/img/ISTQB.png';

const SKILL_CATEGORIES = [
  { id: 'all', labelKey: 'skills_section.cat_all', defaultLabel: 'All Stack', icon: Layers },
  { id: 'frontend', labelKey: 'skills_section.cat_frontend', defaultLabel: 'Frontend & UI', icon: Code2 },
  { id: 'backend', labelKey: 'skills_section.cat_backend', defaultLabel: 'Backend & DB', icon: Server },
  { id: 'qa_ai', labelKey: 'skills_section.cat_qa_ai', defaultLabel: 'QA, Testing & AI', icon: ShieldCheck },
  { id: 'devops', labelKey: 'skills_section.cat_devops', defaultLabel: 'DevOps & Tools', icon: Wrench },
];

const SKILLS_LIST = [
  { name: 'React.js', category: 'frontend', icon: reactIcon, tagKey: 'skills_section.tag_core' },
  { name: 'TypeScript', category: 'frontend', icon: typescriptIcon, tagKey: 'skills_section.tag_core' },
  { name: 'JavaScript (ES6+)', category: 'frontend', icon: javascriptIcon, tagKey: 'skills_section.tag_core' },
  { name: 'Tailwind CSS', category: 'frontend', icon: tailwindIcon, tagKey: 'skills_section.tag_core' },
  { name: 'Angular', category: 'frontend', icon: angularjs, tagKey: 'skills_section.tag_pro' },
  { name: 'Figma & UI/UX', category: 'frontend', icon: figmaIcon, tagKey: 'skills_section.tag_design' },

  { name: 'Node.js & Express', category: 'backend', icon: nodejsIcon, tagKey: 'skills_section.tag_core' },
  { name: 'Supabase', category: 'backend', icon: supabaseImg, tagKey: 'skills_section.tag_core' },
  { name: 'PostgreSQL', category: 'backend', icon: PostgresSQL, tagKey: 'skills_section.tag_core' },
  { name: 'Spring Boot', category: 'backend', icon: springboot, tagKey: 'skills_section.tag_pro' },
  { name: 'Java', category: 'backend', icon: javaIcon, tagKey: 'skills_section.tag_core' },
  { name: '.NET / C#', category: 'backend', icon: dotNet, tagKey: 'skills_section.tag_pro' },
  { name: 'PHP', category: 'backend', icon: phpImg, tagKey: 'skills_section.tag_pro' },
  { name: 'MongoDB / SQL', category: 'backend', icon: mongodbIcon, tagKey: 'skills_section.tag_pro' },

  { name: 'Selenium Automation', category: 'qa_ai', icon: SeleniumLogo, tagKey: 'skills_section.tag_expert' },
  { name: 'ISTQB® QA Testing', category: 'qa_ai', icon: istqbImg, tagKey: 'skills_section.tag_certified' },
  { name: 'Python', category: 'qa_ai', icon: Python, tagKey: 'skills_section.tag_core' },
  { name: 'Machine Learning', category: 'qa_ai', icon: MachineLearning, tagKey: 'skills_section.tag_ai' },

  { name: 'Docker', category: 'devops', icon: dockerImg, tagKey: 'skills_section.tag_devops' },
  { name: 'Git & GitHub CI/CD', category: 'devops', icon: gitIcon, tagKey: 'skills_section.tag_core' },
];

export default function TechSkills() {
  const { isDarkMode: dark } = useTheme();
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((s) => s.category === activeCategory);

  return (
    <div
      className={`py-24 px-6 border-t relative overflow-hidden ${
        dark ? 'bg-[#09090b] border-zinc-900' : 'bg-[#fafafa] border-zinc-200/70'
      }`}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Editorial Section Header */}
        <div className="mb-12 reveal">
          <div className="section-tag mb-3">
            {t('skills_section.badge', { defaultValue: 'Technical Stack' })}
          </div>
          <h2
            className={`font-head font-bold text-3xl sm:text-5xl tracking-tight mb-3 ${
              dark ? 'text-zinc-50' : 'text-zinc-950'
            }`}
          >
            {t('skills_section.title_part1', { defaultValue: 'Skills &' })}{' '}
            <span className={dark ? 'text-indigo-400' : 'text-indigo-700'}>
              {t('skills_section.title_part2', { defaultValue: 'Technologies' })}
            </span>
          </h2>
          <p
            className={`max-w-2xl text-base leading-relaxed ${
              dark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            {t('skills_section.subtitle', {
              defaultValue:
                'Production technologies across full-stack engineering, automated QA testing (ISTQB®), and cloud data architectures.',
            })}
          </p>
        </div>

        {/* Clean Monochrome Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border ${
                  active
                    ? dark
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold'
                      : 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                    : dark
                      ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
                      : 'bg-white border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t(cat.labelKey, { defaultValue: cat.defaultLabel })}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Skills Grid (No arbitrary % bars) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <SpotlightCard
                  className={`group rounded-2xl p-4 border transition-all ${
                    dark
                      ? 'bg-zinc-900/50 border-zinc-800/80 hover:border-indigo-500/40'
                      : 'bg-white border-zinc-200 hover:border-indigo-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center p-2 border shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        dark
                          ? 'bg-zinc-950 border-zinc-800'
                          : 'bg-zinc-50 border-zinc-200/80'
                      }`}
                    >
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-semibold text-sm truncate ${
                          dark ? 'text-zinc-100' : 'text-zinc-950'
                        }`}
                      >
                        {skill.name}
                      </h3>
                      <span
                        className={`inline-block text-[11px] font-mono mt-0.5 ${
                          dark ? 'text-indigo-400' : 'text-indigo-700'
                        }`}
                      >
                        {t(skill.tagKey, { defaultValue: 'Proficient' })}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
