import React from 'react';
import { IDOL_PORTRAIT_WELCOME } from '../data/glowFuelData';
import { ScreenId } from '../hooks/useGlowFuelStore';
import { AppHeader } from '../components/AppChrome';
import { SafeImage } from '../components/SafeImage';

interface WelcomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
  checkedTodayCount: number;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onNavigate,
  checkedTodayCount,
}) => {
  return (
    <div className="min-h-screen bg-light-surface flex flex-col">
      <AppHeader
        currentScreen="welcome"
        onNavigate={onNavigate}
        desktopPrimaryCtaLabel="開始今日同步"
        onDesktopPrimaryCta={() => onNavigate('meals')}
        rightSlot={
          <span className="md:hidden inline-flex items-center gap-1.5 text-xs font-medium text-light-primary whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              eco
            </span>
            <span>IDOL WELLNESS</span>
          </span>
        }
      />

      {/* Main Content: Matches Stitch 390px single-column on mobile, expands cleanly on desktop */}
      <main className="flex-1 w-full max-w-[430px] md:max-w-6xl mx-auto px-5 md:px-8 py-6 md:py-12 flex flex-col justify-between md:justify-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-stretch">
          {/* Portrait Visual */}
          <div className="md:col-span-5 lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-light-surface-container-lowest h-full">
              <SafeImage
                src={IDOL_PORTRAIT_WELCOME}
                alt="恩奭的健康飲食歡迎頁主視覺"
                className="w-full aspect-[4/5] md:h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Copy & Entry Actions */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-center gap-6 md:gap-8">
            <div className="flex flex-col gap-3 md:gap-4">
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-light-primary">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  eco
                </span>
                <span>IDOL WELLNESS · 與恩奭同步第 04 天</span>
              </span>

              <h1 className="font-display text-[30px] leading-[36px] md:text-[42px] md:leading-[50px] font-bold tracking-tight text-light-on-surface text-balance">
                早安，今天也和恩奭一起吃得輕盈
              </h1>

              <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-light-on-surface-variant text-pretty max-w-xl">
                專為日常設計的偶像同步健康飲食指南，不挨餓也能養出乾淨透亮的好狀態。
              </p>
            </div>

            {/* Subtle Desktop Summary Metrics (Claim-to-proof adjacency without pill clutter) */}
            <div className="hidden md:grid grid-cols-3 gap-4 py-5 border-y border-light-outline-variant/60">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs text-light-on-surface-variant">今日已跟吃</span>
                <span className="font-display text-xl font-bold text-light-primary tabular-nums">
                  {checkedTodayCount} / 3 餐
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs text-light-on-surface-variant">精選食譜庫</span>
                <span className="font-display text-xl font-bold text-light-on-surface tabular-nums">
                  6 道原型餐
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs text-light-on-surface-variant">同步夥伴</span>
                <span className="font-display text-xl font-bold text-light-secondary tabular-nums">
                  1,280 位
                </span>
              </div>
            </div>

            {/* Primary & Secondary Entry Actions */}
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('meals')}
                className="w-full sm:w-auto md:w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="font-label text-sm font-semibold whitespace-nowrap">
                  開始今日同步
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="w-full sm:w-auto md:w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-variant active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="font-label text-sm font-semibold whitespace-nowrap">
                  先查看 7 日進度
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
