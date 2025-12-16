import React from 'react';

interface CVSectionProps {
  title: string;
  children: React.ReactNode;
}

export function CVSection({ title, children }: CVSectionProps) {
  return (
    <section className="mb-10 cv-section">
      <h2 className="text-2xl md:text-3xl text-slate-800 mb-4 pb-2 border-b-2 border-blue-600">
        {title}
      </h2>
      <div className="mt-4">
        {children}
      </div>
    </section>
  );
}