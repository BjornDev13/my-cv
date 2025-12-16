import React from 'react';
import { ExternalLink, Code } from 'lucide-react';

interface ProjectCardProps {
  name: string;
  description: string;
  technologies: string[];
  link: string;
}

export function ProjectCard({ name, description, technologies, link }: ProjectCardProps) {
  return (
    <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 hover:border-blue-400 hover:shadow-md transition project-card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Code className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg text-slate-800">{name}</h3>
        </div>
        <a 
          href={link}
          className="text-blue-600 hover:text-blue-700 transition"
          aria-label="Ver proyecto"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>
      
      <p className="text-slate-600 mb-4 text-sm leading-relaxed">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-white text-slate-700 rounded text-xs border border-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}