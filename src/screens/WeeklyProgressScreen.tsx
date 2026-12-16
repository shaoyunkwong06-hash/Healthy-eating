import React, { useMemo, useState } from 'react';
import { CHALLENGE_DAYS, IDOL_PORTRAIT_WELCOME } from '../data/glowFuelData';
import { ScreenId, formatNumber } from '../hooks/useGlowFuelStore';
import { AppHeader } from '../components/AppChrome';
import { SafeImage } from '../components/SafeImage';

interface WeeklyProgressScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenRecipe: (mealId: string) => void;
  checkedSlotsByDay: Record<number, string[]>;
  onToggleDaySlot: (day: number, slotId: string) => void;
  waterByDay: Record<number, number>;
  onAddWater: (day: number, deltaMl: number) => void;
  dailyKcalTarget: number;
  dailyWaterTargetMl: number;
}

export const WeeklyProgressScreen: React.FC<WeeklyProgressScreenProps> = ({
  onNavigate,
  onOpenRecipe,
  checkedSlotsByDay,
  onToggleDaySlot,
  waterByDay,
  onAddWater,
  dailyKcalTarget,
  dailyWaterTargetMl,
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(4);

  const selectedDayConfig = useMemo(
    () => CHALLENGE_DAYS.find((d) => d.day === selectedDay) ?? CHALLENGE_DAYS[3],
    [selectedDay]
  );

  // Weekly metrics computed dynamically across Days 1-4 (active days to date)
  const weeklyMetrics = useMemo(() => {
    let checkedCount = 0;
    let totalSlots = 0;
    let totalKcal = 0;
    let totalProtein = 0;

    CHALLENGE_DAYS.slice(0, 4).forEach((dayConf) => {
      const checkedForDay = checkedSlotsByDay[dayConf.day] ?? [];
      totalSlots += dayConf.slots.length;
      dayConf.slots.forEach((slot) => {
        if (checkedForDay.includes(slot.slotId)) {
          checkedCount += 1;
          totalKcal += slot.kcal;
          totalProtein += slot.protein;
        }
      });
    });

    const pct = totalSlots > 0 ? Math.round((checkedCount / totalSlots) * 100) : 0;
    const avgKcal = Math.round(totalKcal / 4);
    const avgProtein = Math.round(totalProtein / 4);

    // Count completed days out of 7 for badge countdown
    const completedDaysCount = CHALLENGE_DAYS.filter(
      (d) => (checkedSlotsByDay[d.day] ?? []).length === d.slots.length
    ).length;
    const remainingDaysForBadge = Math.max(0, 7 - completedDaysCount);

    return {
      checkedCount,
      totalSlots,
      pct,
      avgKcal,
      avgProtein,
      remainingDaysForBadge,
    };
  }, [checkedSlotsByDay]);

  const selectedDayStats = useMemo(() => {
    const checkedIds = checkedSlotsByDay[selectedDay] ?? [];
    let kcal = 0;
    selectedDayConfig.slots.forEach((slot) => {
      if (checkedIds.includes(slot.slotId)) {
        kcal += slot.kcal;
      }
    });
    return { checkedIds, kcal };
  }, [checkedSlotsByDay, selectedDay, selectedDayConfig]);

  const currentWater = waterByDay[selectedDay] ?? 0;

  return (
    <div className="min-h-screen bg-light-surface flex flex-col pb-24 md:pb-12">
      <AppHeader
        currentScreen="progress"
        onNavigate={onNavigate}
        onBack={() => onNavigate('welcome')}
        backAriaLabel="返回品牌首頁"
        desktopPrimaryCtaLabel="挑選明日餐點"
        onDesktopPrimaryCta={() => onNavigate('meals')}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('plan')}
            aria-label="前往飲食計畫設定"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              settings
            </span>
          </button>
        }
      />

      <main className="w-full max-w-[430px] md:max-w-6xl mx-auto px-5 md:px-8 pt-5 md:pt-8 flex flex-col gap-6 md:gap-8">
        {/* Page Header */}
        <section aria-label="7 日同步進度總覽" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-2">
            <h1 className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface text-balance">
              7 日同步進度
            </h1>
            <span className="font-label text-xs font-medium text-light-secondary tabular-nums whitespace-nowrap">
              WEEK 01
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
            {/* Idol Streak Banner */}
            <div className="lg:col-span-6 bg-light-surface-container-low rounded-2xl p-4 md:p-5 flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-light-surface-container">
                <SafeImage
                  src={IDOL_PORTRAIT_WELCOME}
                  alt="恩奭頭像"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium text-light-primary tabular-nums">
                  STREAK · 連續同步第 04 天
                </span>
                <p className="font-title text-base font-semibold text-light-on-surface">
                  今天也一起維持輕盈節奏吧！
                </p>
                <p className="font-body text-xs text-light-on-surface-variant">
                  已完成前 3 日潔淨飲食，今日進度同步中。
                </p>
              </div>
            </div>

            {/* 2-Column Weekly Summary Metrics */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 md:gap-4 items-stretch">
              <div className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col justify-between gap-2 h-full">
                <span className="font-label text-xs font-medium text-light-on-surface-variant">
                  本週跟吃達成
                </span>
                <span className="font-display text-[28px] leading-[34px] font-bold text-light-primary tabular-nums">
                  {weeklyMetrics.pct}%
                </span>
                <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  已打卡 {weeklyMetrics.checkedCount} / {weeklyMetrics.totalSlots} 餐
                </span>
              </div>

              <div className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col justify-between gap-2 h-full">
                <span className="font-label text-xs font-medium text-light-on-surface-variant">
                  平均每日熱量
                </span>
                <span className="font-display text-[28px] leading-[34px] font-bold text-light-secondary tabular-nums">
                  {formatNumber(weeklyMetrics.avgKcal)}
                </span>
                <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  kcal · 蛋白 {weeklyMetrics.avgProtein}g/日
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Calendar Strip + Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 7-Day Interactive Calendar Strip + Hydration */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <section aria-label="7 日挑戰日曆" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                  每日打卡日曆
                </h2>
                <span className="font-body text-xs text-light-on-surface-variant">
                  點選日期查看紀錄
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {CHALLENGE_DAYS.map((dayConf) => {
                  const isActive = selectedDay === dayConf.day;
                  const checkedCount = (checkedSlotsByDay[dayConf.day] ?? []).length;
                  const isCompleted = checkedCount === dayConf.slots.length;
                  const isPastDay = dayConf.day <= 3;

                  let iconName = 'radio_button_unchecked';
                  let filled = false;
                  if (isCompleted || (isPastDay && checkedCount > 0)) {
                    iconName = 'check_circle';
                    filled = true;
                  } else if (dayConf.day === 4) {
                    iconName = 'schedule';
                  } else if (dayConf.day === 7) {
                    iconName = 'emoji_events';
                  }

                  return (
                    <button
                      key={dayConf.day}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedDay(dayConf.day)}
                      className={`min-h-[60px] flex flex-col items-center justify-center gap-1 py-2 rounded-2xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : isPastDay || isCompleted
                          ? 'bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-variant/60'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      <span className="font-label text-xs font-medium tabular-nums">
                        {dayConf.shortLabel}
                      </span>
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={{
                          fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0",
                        }}
                        aria-hidden="true"
                      >
                        {iconName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Hydration Quick Tracker */}
            <section aria-label="今日飲水追蹤" className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium text-light-primary">
                  HYDRATION · DAY 0{selectedDay}
                </span>
                <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
                  今日飲水 {formatNumber(currentWater)} / {formatNumber(dailyWaterTargetMl)} ml
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {currentWater > 0 && (
                  <button
                    type="button"
                    aria-label="減少 250 ml 飲水"
                    onClick={() => onAddWater(selectedDay, -250)}
                    className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onAddWater(selectedDay, 250)}
                  className="min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-variant transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span className="font-label text-sm font-semibold tabular-nums whitespace-nowrap">
                    +250 ml
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* Selected Day Meal Check-in Breakdown */}
          <section aria-label="當日飲食與飲水紀錄" className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                {selectedDayConfig.title}
              </h2>
              <span className="font-label text-xs font-semibold text-light-secondary tabular-nums whitespace-nowrap">
                {formatNumber(selectedDayStats.kcal)} / {formatNumber(dailyKcalTarget)} kcal
              </span>
            </div>

            <div className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col">
              {selectedDayConfig.slots.map((slot, index) => {
                const checked = selectedDayStats.checkedIds.includes(slot.slotId);
                return (
                  <React.Fragment key={slot.slotId}>
                    {index > 0 && <div className="border-t border-light-outline-variant/60 my-3.5" />}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span
                          className={`font-label text-xs font-medium tabular-nums ${
                            checked ? 'text-light-primary' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {slot.periodLabel} · {slot.kcal} kcal
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenRecipe(slot.mealId);
                            onNavigate('recipe');
                          }}
                          className="text-left font-title text-base font-semibold text-light-on-surface hover:text-light-primary truncate transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {slot.title}
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-pressed={checked}
                        onClick={() => onToggleDaySlot(selectedDay, slot.slotId)}
                        className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          checked
                            ? 'bg-light-secondary text-light-on-secondary'
                            : 'bg-light-surface-container-low text-light-primary hover:bg-light-surface-variant'
                        }`}
                      >
                        {checked && (
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            check_circle
                          </span>
                        )}
                        <span>{checked ? '已完成' : '打卡'}</span>
                      </button>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Desktop Badge & Next Action Strip */}
            <div className="hidden md:flex items-center justify-between gap-4 bg-light-surface-container-low rounded-2xl p-5 mt-1">
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-base font-semibold text-light-on-surface">
                  距離 7 日徽章
                </span>
                <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  {weeklyMetrics.remainingDaysForBadge === 0
                    ? '恭喜解鎖 7 日健康同步徽章！'
                    : `再堅持 ${weeklyMetrics.remainingDaysForBadge} 天即可解鎖`}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('plan')}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-sm font-semibold hover:bg-light-surface-variant transition-colors"
                >
                  調整計畫目標
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('meals')}
                  className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors"
                >
                  挑選明日餐點
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-5 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-title text-base font-semibold text-light-on-surface">
            距離 7 日徽章
          </span>
          <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
            {weeklyMetrics.remainingDaysForBadge === 0
              ? '恭喜完成 7 日同步！'
              : `再堅持 ${weeklyMetrics.remainingDaysForBadge} 天即可解鎖`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('meals')}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="font-label text-sm font-semibold whitespace-nowrap">挑選明日餐點</span>
        </button>
      </div>
    </div>
  );
};
