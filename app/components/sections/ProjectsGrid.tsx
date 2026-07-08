
'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

interface Project {
  id: number;
  name: string;
  icon: LucideIcon;
  color: string;
  desc: string;
  badge?: string;
}

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <section id="projects" className="mb-16">
      <motion.h3 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-cairo font-bold mb-8 text-center"
      >
        <span className="nebula-text">أعمدة</span> الدخل
      </motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <GlassCard key={project.id} delay={index * 0.1} className="p-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl bg-white/5 ${project.color} relative`}>
                <project.icon className="w-8 h-8" />
                {project.badge && (
                  <span className="absolute -top-2 -right-2 text-xs bg-nebula/80 text-lunar px-2 py-0.5 rounded-full">
                    {project.badge}
                  </span>
                )}
              </div>
              <div>
                <h4 className="font-cairo font-bold text-lg">{project.name}</h4>
                <p className="text-sm text-lunar/60 font-tajawal">{project.desc}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
