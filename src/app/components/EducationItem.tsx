import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

interface EducationItemProps {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export function EducationItem({ degree, institution, period, details }: EducationItemProps) {
  return (
    <div className="flex gap-4 education-item">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-blue-600" />
        </div>
      </div>
      
      <div className="flex-1">
        <h3 className="text-lg text-slate-800">{degree}</h3>
        <p className="text-slate-600">{institution}</p>
        <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
          <Calendar className="w-4 h-4" />
          <span>{period}</span>
        </div>
        {details && (
          <p className="text-slate-600 text-sm mt-2 italic">{details}</p>
        )}
      </div>
    </div>
  );
}