import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import type { SectionIconName } from '../types/icons';

interface SectionTitleProps {
  icon: SectionIconName;
  children: ReactNode;
  className?: string;
}

export function SectionTitle({ icon, children, className }: SectionTitleProps) {
  return (
    <h2
      className={clsx(
        'text-2xl font-bold mb-8 flex items-center gap-3 text-white',
        className
      )}
    >
      <span className="material-symbols-outlined text-primary" aria-hidden="true">
        {icon}
      </span>
      {children}
    </h2>
  );
}
