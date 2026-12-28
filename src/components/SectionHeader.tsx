import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionText,
  onAction,
  centered = false,
}) => {
  return (
    <div
      className={`mb-8 md:mb-10 ${
        centered
          ? 'text-center max-w-2xl mx-auto'
          : 'flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200/80 pb-4'
      }`}
    >
      <div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-neutral-900">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
      </div>

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-900 hover:text-black group self-start sm:self-auto shrink-0 transition-colors"
        >
          <span>{actionText}</span>
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        </button>
      )}
    </div>
  );
};
