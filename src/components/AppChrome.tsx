import React from 'react';
import { ScreenId } from '../hooks/useGlowFuelStore';

interface AppHeaderProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onBack?: () => void;
  backAriaLabel?: string;
  rightSlot?: React.ReactNode;
  desktopPrimaryCtaLabel?: string;
  onDesktopPrimaryCta?: () => void;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'welcome', label: '品牌首頁' },
  { id: 'meals', label: '今日菜單' },
  { id: 'recipe', label: '食譜詳情' },
  { id: 'progress', label: '7日進度' },
  { id: 'plan', label: '計畫設定' },
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentScreen,
  onNavigate,
  onBack,
  backAriaLabel = '返回上一頁',
  rightSlot,
  desktopPrimaryCtaLabel = '今日同步',
  onDesktopPrimaryCta,
}) => {
  return (
    <header className="w-full border-b border-light-outline-variant/40 md:border-light-outline-variant/60 bg-light-surface/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand / Mobile Contextual Back */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label={backAriaLabel}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -ml-1.5 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            className="font-display text-base md:text-lg font-semibold tracking-tight text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            GLOW &amp; FUEL
          </button>
        </div>

        {/* Zone 2: Desktop 5-link Navigation (hidden on mobile to match Stitch shell) */}
        <nav aria-label="主要導覽" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 font-label text-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                  isActive
                    ? 'font-semibold text-light-primary'
                    : 'font-medium text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-light-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Right Contextual Action */}
        <div className="flex items-center gap-2 shrink-0">
          {rightSlot}
          <button
            type="button"
            onClick={onDesktopPrimaryCta || (() => onNavigate('meals'))}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {desktopPrimaryCtaLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
