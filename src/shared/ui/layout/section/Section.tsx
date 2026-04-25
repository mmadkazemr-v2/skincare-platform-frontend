import React from 'react';
import { cn } from '../../../utils/cn';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'article';
}

export const Section: React.FC<SectionProps> = ({ children, className, as: Component = 'section' }) => {
  return (
    <Component className={cn('py-8 md:py-12 lg:py-16', className)}>
      {children}
    </Component>
  );
};
