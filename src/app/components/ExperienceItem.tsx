import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

interface ExperienceItemProps {
  title: string;
  company: string;
  period: string;
  location: string;
  achievements: string[];
}

export function ExperienceItem({ title, company, period, location, achievements }: ExperienceItemProps) {
  return (
    <div className="relative pl-8 border-l-2 border-blue-200 experience-item">
      <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
      
      <div className="mb-2">
        <h3 className="text-xl text-slate-800">{title}</h3>
        <div className="flex flex-wrap items-center gap-3 text-slate-600 mt-1">
          <div className="flex items-center gap-1">
            <Briefcase className="w-4 h-4" />
            <span>{company}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{period}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
        </div>
      </div>

      <ul className="space-y-2 mt-3">
        {achievements.map((achievement, index) => (
          <li key={index} className="text-slate-700 leading-relaxed">
            • {achievement}
          </li>
        ))}
      </ul>
    </div>
  );
}