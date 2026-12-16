import React, { useMemo, useState } from 'react';
import { IDOL_PORTRAIT_WELCOME, MEALS_DATA } from '../data/glowFuelData';
import { ScreenId } from '../hooks/useGlowFuelStore';
import { AppHeader } from '../components/AppChrome';
import { SafeImage } from '../components/SafeImage';

interface RecipeDetailScreenProps {
  recipeId: string;
  onSelectRecipe: (mealId: string) => void;
  onNavigate: (screen: ScreenId) => void;
  isBookmarked: boolean;
  onToggleBookmark: (mealId: string) => void;
  checkedIngredientIds: string[];
  onToggleIngredient: (recipeId: string, ingredientId: string) => void;
  isCompletedToday: boolean;
  onCompleteDish: (mealId: string) => void;
}

export const RecipeDetailScreen: React.FC<RecipeDetailScreenProps> = ({
  recipeId,
  onSelectRecipe,
  onNavigate,
  isBookmarked,
  onToggleBookmark,
  checkedIngredientIds,
  onToggleIngredient,
  isCompletedToday,
  onCompleteDish,
}) => {
  const [servings, setServings] = useState(1);

  const meal = useMemo(
    () => MEALS_DATA.find((m) => m.id === recipeId) ?? MEALS_DATA[1],
    [recipeId]
  );

  const formatQty = (baseQty: number, unit: string) => {
    const val = baseQty * servings;
    const formatted = Number.isInteger(val)
      ? val.toString()
      : val.toFixed(1).replace(/\.0$/, '');
    return `${formatted} ${unit}`;
  };

  const handleCompleteAndGoProgress = () => {
    onCompleteDish(meal.id);
    onNavigate('progress');
  };

  return (
    <div className="min-h-screen bg-light-surface flex flex-col pb-24 md:pb-12">
      <AppHeader
        currentScreen="recipe"
        onNavigate={onNavigate}
        onBack={() => onNavigate('meals')}
        backAriaLabel="返回營養餐點列表"
        desktopPrimaryCtaLabel={isCompletedToday ? '已完成今日打卡' : '完成料理並打卡'}
        onDesktopPrimaryCta={handleCompleteAndGoProgress}
        rightSlot={
          <button
            type="button"
            onClick={() => onToggleBookmark(meal.id)}
            aria-label="收藏此食譜"
            aria-pressed={isBookmarked}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: isBookmarked ? "'FILL' 1" : "'FILL' 0" }}
              aria-hidden="true"
            >
              {isBookmarked ? 'bookmark' : 'bookmark_border'}
            </span>
          </button>
        }
      />

      <main className="w-full max-w-[430px] md:max-w-6xl mx-auto px-5 md:px-8 pt-4 md:pt-8 flex flex-col gap-6">
        {/* Quick Meal Switcher Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {MEALS_DATA.map((item) => {
            const active = item.id === meal.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectRecipe(item.id);
                  setServings(1);
                }}
                aria-pressed={active}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Main 2-column layout on desktop, faithful vertical flow on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Hero Photo, Title, Idol Note, 4-Column Macros */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="aspect-[16/10] w-full rounded-3xl overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={meal.imageUrl}
                alt={meal.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span className="font-label text-light-primary">{meal.slotLabel}</span>
                <span aria-hidden="true" className="text-light-outline">
                  ·
                </span>
                <span className="font-label text-light-on-surface-variant tabular-nums">
                  {meal.minutes} 分鐘
                </span>
              </div>
              <h1 className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface text-balance">
                {meal.title}
              </h1>
              <p className="font-body text-sm leading-[22px] text-light-on-surface-variant text-pretty">
                {meal.detailDescription}
              </p>
            </div>

            {/* Idol Cooking Note */}
            <div className="bg-light-surface-container-low rounded-2xl p-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-light-surface-container">
                <SafeImage
                  src={IDOL_PORTRAIT_WELCOME}
                  alt="恩奭頭像"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-xs font-medium text-light-primary">
                  恩奭的料理小筆記
                </span>
                <p className="font-body text-xs leading-[18px] text-light-on-surface">
                  {meal.idolNote}
                </p>
              </div>
            </div>

            {/* 4-Column Macro Summary */}
            <section aria-label="營養成分總覽" className="grid grid-cols-4 gap-2 items-stretch">
              <div className="bg-light-surface-container-lowest rounded-2xl p-3 flex flex-col items-center gap-1 text-center">
                <span className="font-display text-base font-semibold text-light-secondary tabular-nums">
                  {meal.kcal * servings}
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">kcal</span>
              </div>
              <div className="bg-light-surface-container-lowest rounded-2xl p-3 flex flex-col items-center gap-1 text-center">
                <span className="font-display text-base font-semibold text-light-primary tabular-nums">
                  {meal.protein * servings}g
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">蛋白質</span>
              </div>
              <div className="bg-light-surface-container-lowest rounded-2xl p-3 flex flex-col items-center gap-1 text-center">
                <span className="font-display text-base font-semibold text-light-on-surface tabular-nums">
                  {meal.carbs * servings}g
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">碳水</span>
              </div>
              <div className="bg-light-surface-container-lowest rounded-2xl p-3 flex flex-col items-center gap-1 text-center">
                <span className="font-display text-base font-semibold text-light-on-surface tabular-nums">
                  {meal.fat * servings}g
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">好脂肪</span>
              </div>
            </section>
          </div>

          {/* Right Column: Ingredients with Serving Stepper & Step-by-Step Instructions */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Section 1: Ingredients */}
            <section aria-label="食材清單" className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                  食材清單
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="減少份數"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    disabled={servings <= 1}
                    className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40 inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="font-label text-sm font-semibold text-light-primary tabular-nums min-w-14 text-center">
                    {servings} 人份
                  </span>
                  <button
                    type="button"
                    aria-label="增加份數"
                    onClick={() => setServings((s) => Math.min(4, s + 1))}
                    disabled={servings >= 4}
                    className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40 inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
              </div>

              <div className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col">
                {meal.ingredients.map((ing, index) => {
                  const checked = checkedIngredientIds.includes(ing.id);
                  return (
                    <React.Fragment key={ing.id}>
                      {index > 0 && <div className="border-t border-light-outline-variant/60 my-3" />}
                      <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[36px]">
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleIngredient(meal.id, ing.id)}
                            className="w-5 h-5 rounded-[6px] text-light-primary focus:ring-light-primary border-light-outline-variant cursor-pointer accent-light-primary"
                          />
                          <span
                            className={`font-body text-sm transition-colors ${
                              checked
                                ? 'line-through text-light-on-surface-variant'
                                : 'text-light-on-surface'
                            }`}
                          >
                            {ing.name}
                          </span>
                        </span>
                        <span className="font-label text-xs font-medium text-light-on-surface-variant tabular-nums shrink-0">
                          {formatQty(ing.baseQty, ing.unit)}
                        </span>
                      </label>
                    </React.Fragment>
                  );
                })}
              </div>
            </section>

            {/* Section 2: Step-by-Step Instructions */}
            <section aria-label="料理步驟" className="flex flex-col gap-3">
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                料理步驟
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3">
                {meal.steps.map((step) => (
                  <article
                    key={step.code}
                    className="bg-light-surface-container-lowest rounded-2xl p-4 md:p-5 flex flex-col gap-1.5"
                  >
                    <span className="font-label text-xs font-medium text-light-primary tabular-nums">
                      {step.code} · {step.title}
                    </span>
                    <p className="font-body text-sm leading-[22px] text-light-on-surface text-pretty">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Desktop Bottom Action Strip */}
            <div className="hidden md:flex items-center justify-between gap-4 bg-light-surface-container-lowest rounded-2xl p-5 border border-light-outline-variant/60">
              <div className="flex flex-col">
                <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
                  {meal.mealPeriodLabel} · {meal.kcal} kcal
                </span>
                <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  高蛋白 {meal.protein}g · {meal.minutes} 分鐘
                </span>
              </div>
              <button
                type="button"
                onClick={handleCompleteAndGoProgress}
                className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-label text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isCompletedToday
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                {isCompletedToday && (
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    check_circle
                  </span>
                )}
                <span>{isCompletedToday ? '已完成打卡 · 查看進度' : '完成料理並打卡'}</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-5 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
            {meal.mealPeriodLabel} · {meal.kcal} kcal
          </span>
          <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
            高蛋白 {meal.protein}g · {meal.minutes} 分鐘
          </span>
        </div>
        <button
          type="button"
          onClick={handleCompleteAndGoProgress}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            isCompletedToday
              ? 'bg-light-secondary text-light-on-secondary'
              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
          }`}
        >
          <span className="font-label text-sm font-semibold whitespace-nowrap">
            {isCompletedToday ? '已完成打卡' : '完成料理並打卡'}
          </span>
        </button>
      </div>
    </div>
  );
};
