import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  visible: boolean;
  onClick: () => void;
}

export function BackToTopButton({ visible, onClick }: BackToTopButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll back to top"
      className={`glass-btn-rim-light group/glass fixed right-3.5 bottom-[70px] sm:right-5 sm:bottom-[78px] z-40 inline-flex rounded-full p-[1.25px] shadow-[0_8px_24px_rgba(8,26,51,0.1)] hover:shadow-[0_12px_28px_rgba(0,184,169,0.2)] transition-all duration-200 ease-peak cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <span className="glass-btn-surface-light inline-flex items-center justify-center w-11 h-11 rounded-full text-[#081A33] group-hover/glass:text-[#00B8A9] shadow-[inset_0_1px_1px_rgba(255,255,255,0.92)] transition-colors">
        <ArrowUp className="w-4 h-4" />
      </span>
    </button>
  );
}
