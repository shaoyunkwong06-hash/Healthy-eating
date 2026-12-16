import React, { useEffect, useState } from 'react';
import {
  BODY_GOALS,
  DIETARY_PREFERENCES,
  IDOL_PORTRAIT_WELCOME,
  REMINDER_OPTIONS,
} from '../data/glowFuelData';
import {
  DEFAULT_PLAN_SETTINGS,
  PlanSettingsState,
  ScreenId,
  formatNumber,
} from '../hooks/useGlowFuelStore';
import { AppHeader } from '../components/AppChrome';
import { SafeImage } from '../components/SafeImage';

interface PlanSettingsScreenProps {
  onNavigate: (screen: ScreenId) => void;
  planSettings: PlanSettingsState;
  onSavePlan: (next: PlanSettingsState) => void;
  onResetPlan: () => void;
}

export const PlanSettingsScreen: React.FC<PlanSettingsScreenProps> = ({
  onNavigate,
  planSettings,
  onSavePlan,
  onResetPlan,
}) => {
  const [draft, setDraft] = useState<PlanSettingsState>(planSettings);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(planSettings);
  }, [planSettings]);

  const handleSelectGoal = (goalId: PlanSettingsState['goalId'], recommendedKcal: number) => {
    setSavedNotice(false);
    setDraft((prev) => ({
      ...prev,
      goalId,
      kcalTarget: recommendedKcal,
    }));
  };

  const handleTogglePreference = (prefId: string) => {
    setSavedNotice(false);
    setDraft((prev) => {
      const exists = prev.preferences.includes(prefId);
      const preferences = exists
        ? prev.preferences.filter((id) => id !== prefId)
        : [...prev.preferences, prefId];
      return { ...prev, preferences };
    });
  };

  const handleToggleReminder = (remId: keyof PlanSettingsState['reminders']) => {
    setSavedNotice(false);
    setDraft((prev) => ({
      ...prev,
      reminders: {
        ...prev.reminders,
        [remId]: !prev.reminders[remId],
      },
    }));
  };

  const handleSave = () => {
    onSavePlan(draft);
    setSavedNotice(true);
  };

  const handleReset = () => {
    onResetPlan();
    setDraft(DEFAULT_PLAN_SETTINGS);
    setSavedNotice(false);
  };

  return (
    <div className="min-h-screen bg-light-surface flex flex-col pb-24 md:pb-12">
      <AppHeader
        currentScreen="plan"
        onNavigate={onNavigate}
        onBack={() => onNavigate('progress')}
        backAriaLabel="返回 7 日進度"
        desktopPrimaryCtaLabel={savedNotice ? '已儲存同步計畫' : '儲存計畫設定'}
        onDesktopPrimaryCta={handleSave}
        rightSlot={
          <button
            type="button"
            onClick={handleReset}
            aria-label="恢復預設飲食計畫"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              restart_alt
            </span>
          </button>
        }
      />

      <main className="w-full max-w-[430px] md:max-w-6xl mx-auto px-5 md:px-8 pt-5 md:pt-8 flex flex-col gap-6 md:gap-8">
        {/* Page Title & Idol Sync Reference */}
        <section aria-label="個人化計畫標題" className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-center">
          <div className="lg:col-span-7 flex flex-col gap-1.5">
            <h1 className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface text-balance">
              個人化飲食計畫設定
            </h1>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant text-pretty max-w-xl">
              依照你的作息與體態目標微調熱量與飲水節奏，用最舒服的方式一起維持好狀態。
            </p>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-low rounded-2xl p-4 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-light-surface-container">
              <SafeImage
                src={IDOL_PORTRAIT_WELCOME}
                alt="恩奭頭像"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-xs font-medium text-light-primary">
                IDOL BENCHMARK
              </span>
              <p className="font-body text-xs text-light-on-surface tabular-nums">
                恩奭同步基準：1,450 kcal · 95g 蛋白 · 2,000 ml 飲水
              </p>
            </div>
          </div>
        </section>

        {/* 2-Column Settings Grid on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Left Column: Goal Selection & Daily Calorie / Hydration Targets */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Section 1: Body Goal */}
            <section aria-label="選擇體態目標" className="flex flex-col gap-3">
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                1. 選擇目前目標
              </h2>
              <div className="flex flex-col gap-2.5">
                {BODY_GOALS.map((goal) => {
                  const selected = draft.goalId === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectGoal(goal.id, goal.recommendedKcal)}
                      className={`w-full text-left bg-light-surface-container-lowest rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        selected
                          ? 'border-2 border-light-primary'
                          : 'border border-light-outline-variant hover:border-light-outline'
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-title text-base font-semibold text-light-on-surface">
                          {goal.title}
                        </span>
                        <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                          {goal.subtitle}
                        </span>
                      </div>
                      <span
                        className={`material-symbols-outlined text-[22px] shrink-0 ${
                          selected ? 'text-light-primary' : 'text-light-outline'
                        }`}
                        style={{
                          fontVariationSettings: selected ? "'FILL' 1" : "'FILL' 0",
                        }}
                        aria-hidden="true"
                      >
                        {selected ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Section 2: Daily Calorie & Hydration Targets */}
            <section aria-label="每日熱量與飲水設定" className="flex flex-col gap-3">
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                2. 每日攝取目標
              </h2>

              <div className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col gap-4">
                {/* Calorie Slider */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="kcalRange"
                      className="font-title text-base font-semibold text-light-on-surface"
                    >
                      每日熱量目標
                    </label>
                    <span className="font-label text-sm font-semibold text-light-secondary tabular-nums">
                      {formatNumber(draft.kcalTarget)} kcal
                    </span>
                  </div>
                  <input
                    id="kcalRange"
                    type="range"
                    min={1200}
                    max={2200}
                    step={50}
                    value={draft.kcalTarget}
                    onChange={(e) => {
                      setSavedNotice(false);
                      setDraft((prev) => ({
                        ...prev,
                        kcalTarget: parseInt(e.target.value, 10),
                      }));
                    }}
                    className="w-full accent-light-primary cursor-pointer h-2"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-label text-xs text-light-on-surface-variant tabular-nums">
                      1,200 kcal
                    </span>
                    <span className="font-label text-xs text-light-on-surface-variant tabular-nums">
                      2,200 kcal
                    </span>
                  </div>
                </div>

                <div className="border-t border-light-outline-variant/60" />

                {/* Water Stepper */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-base font-semibold text-light-on-surface">
                      每日飲水量
                    </span>
                    <span className="font-body text-xs text-light-on-surface-variant">
                      每次調整 250 ml
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="減少每日飲水量"
                      disabled={draft.waterTargetMl <= 1250}
                      onClick={() => {
                        setSavedNotice(false);
                        setDraft((prev) => ({
                          ...prev,
                          waterTargetMl: Math.max(1250, prev.waterTargetMl - 250),
                        }));
                      }}
                      className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40 inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span className="font-label text-sm font-semibold text-light-primary tabular-nums min-w-[76px] text-center">
                      {formatNumber(draft.waterTargetMl)} ml
                    </span>
                    <button
                      type="button"
                      aria-label="增加每日飲水量"
                      disabled={draft.waterTargetMl >= 3500}
                      onClick={() => {
                        setSavedNotice(false);
                        setDraft((prev) => ({
                          ...prev,
                          waterTargetMl: Math.min(3500, prev.waterTargetMl + 250),
                        }));
                      }}
                      className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40 inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Dietary Preferences & Reminders */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Section 3: Dietary Preferences */}
            <section aria-label="飲食偏好與忌口" className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                  3. 飲食偏好與忌口
                </h2>
                <span className="font-body text-xs text-light-on-surface-variant">可複選</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {DIETARY_PREFERENCES.map((pref) => {
                  const selected = draft.preferences.includes(pref.id);
                  return (
                    <button
                      key={pref.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleTogglePreference(pref.id)}
                      className={`min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-full font-label text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        selected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      {pref.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Section 4: Reminders */}
            <section aria-label="同步提醒時間" className="flex flex-col gap-3">
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                4. 偶像同步提醒
              </h2>

              <div className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col">
                {REMINDER_OPTIONS.map((rem, index) => {
                  const checked = draft.reminders[rem.id];
                  return (
                    <React.Fragment key={rem.id}>
                      {index > 0 && <div className="border-t border-light-outline-variant/60 my-3.5" />}
                      <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[44px]">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-title text-base font-semibold text-light-on-surface">
                            {rem.title}
                          </span>
                          <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                            {rem.subtitle}
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleReminder(rem.id)}
                          aria-label={`開啟${rem.title}`}
                          className="w-5 h-5 rounded-[6px] text-light-primary focus:ring-light-primary border-light-outline-variant cursor-pointer accent-light-primary"
                        />
                      </label>
                    </React.Fragment>
                  );
                })}
              </div>
            </section>

            {/* Desktop Save Bar */}
            <div className="hidden md:flex items-center justify-between gap-4 bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant/60">
              <div className="flex flex-col">
                <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
                  目標 {formatNumber(draft.kcalTarget)} kcal
                </span>
                <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  每日飲水 {formatNumber(draft.waterTargetMl)} ml
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-sm font-semibold hover:bg-light-surface-container-high transition-colors"
                >
                  恢復預設
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-label text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                    savedNotice
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                  }`}
                >
                  {savedNotice && (
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      check_circle
                    </span>
                  )}
                  <span>{savedNotice ? '已儲存同步計畫' : '儲存計畫設定'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom Save Bar */}
      <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-5 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
            目標 {formatNumber(draft.kcalTarget)} kcal
          </span>
          <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
            每日飲水 {formatNumber(draft.waterTargetMl)} ml
          </span>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            savedNotice
              ? 'bg-light-secondary text-light-on-secondary'
              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
          }`}
        >
          <span className="font-label text-sm font-semibold whitespace-nowrap">
            {savedNotice ? '已儲存同步計畫' : '儲存計畫設定'}
          </span>
        </button>
      </div>
    </div>
  );
};
