import React from 'react';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'white' | 'gray';
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  className = '',
  background = 'white',
  id
}) => {
  const bgStyles = {
    white: 'bg-white',
    gray: 'bg-gray-50',
  };
  
  return (
    <section id={id} className={`py-16 ${bgStyles[background]} ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};
