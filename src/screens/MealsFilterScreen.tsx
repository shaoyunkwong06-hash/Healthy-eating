import React, { useMemo, useState } from 'react';
import { IDOL_PORTRAIT_HERO, MEALS_DATA, MealCategory, MealItem } from '../data/glowFuelData';
import { ScreenId, formatNumber } from '../hooks/useGlowFuelStore';
import { AppHeader } from '../components/AppChrome';
import { SafeImage } from '../components/SafeImage';

interface MealsFilterScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectRecipe: (mealId: string) => void;
  selectedMenuIds: string[];
  onToggleMenuMeal: (mealId: string) => void;
  menuBookmarked: boolean;
  onToggleMenuBookmark: () => void;
  checkedTodayCount: number;
  dailyKcalTarget: number;
}

type GoalFilter = 'all' | MealCategory;
type MacroFilter = 'all' | 'under400' | 'highProtein' | 'fast10';

const GOAL_FILTERS: { id: GoalFilter; label: string }[] = [
  { id: 'all', label: '全部菜單' },
  { id: 'morning', label: '早安元氣' },
  { id: 'protein', label: '高蛋白增肌' },
  { id: 'light', label: '輕盈控卡' },
  { id: 'quick', label: '快速備餐' },
];

const MACRO_FILTERS: { id: MacroFilter; label: string }[] = [
  { id: 'all', label: '不限條件' },
  { id: 'under400', label: '400 kcal 以下' },
  { id: 'highProtein', label: '蛋白 25g+' },
  { id: 'fast10', label: '10 分鐘內' },
];

export const MealsFilterScreen: React.FC<MealsFilterScreenProps> = ({
  onNavigate,
  onSelectRecipe,
  selectedMenuIds,
  onToggleMenuMeal,
  menuBookmarked,
  onToggleMenuBookmark,
  checkedTodayCount,
  dailyKcalTarget,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGoal, setActiveGoal] = useState<GoalFilter>('all');
  const [activeMacro, setActiveMacro] = useState<MacroFilter>('all');

  const filteredMeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MEALS_DATA.filter((meal) => {
      const matchGoal = activeGoal === 'all' || meal.categories.includes(activeGoal);
      let matchMacro = true;
      if (activeMacro === 'under400') matchMacro = meal.kcal <= 400;
      if (activeMacro === 'highProtein') matchMacro = meal.protein >= 25;
      if (activeMacro === 'fast10') matchMacro = meal.minutes <= 10;

      const matchQuery =
        !q ||
        meal.title.toLowerCase().includes(q) ||
        meal.keywords.toLowerCase().includes(q) ||
        meal.shortDescription.toLowerCase().includes(q);

      return matchGoal && matchMacro && matchQuery;
    });
  }, [searchQuery, activeGoal, activeMacro]);

  const selectedMealsStats = useMemo(() => {
    const selected = MEALS_DATA.filter((m) => selectedMenuIds.includes(m.id));
    const totalKcal = selected.reduce((acc, m) => acc + m.kcal, 0);
    return { count: selected.length, totalKcal };
  }, [selectedMenuIds]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveGoal('all');
    setActiveMacro('all');
  };

  const progressHint = useMemo(() => {
    const count = Math.max(selectedMealsStats.count, checkedTodayCount);
    if (count === 0) return '點選下方餐點卡片即可加入或查看食譜';
    if (count < 3) return '太棒了，繼續保持今天的輕盈節奏！';
    return '今日三餐全數達標，和恩奭一起完成挑戰！';
  }, [selectedMealsStats.count, checkedTodayCount]);

  const handleOpenSelectedOrDefaultRecipe = () => {
    if (selectedMenuIds.length > 0) {
      onSelectRecipe(selectedMenuIds[0]);
    } else {
      onSelectRecipe('salmon-poke');
    }
    onNavigate('recipe');
  };

  const handleOpenCardRecipe = (meal: MealItem) => {
    onSelectRecipe(meal.id);
    onNavigate('recipe');
  };

  return (
    <div className="min-h-screen bg-light-surface flex flex-col pb-24 md:pb-12">
      <AppHeader
        currentScreen="meals"
        onNavigate={onNavigate}
        onBack={() => onNavigate('welcome')}
        backAriaLabel="返回歡迎頁"
        desktopPrimaryCtaLabel="查詢食譜"
        onDesktopPrimaryCta={handleOpenSelectedOrDefaultRecipe}
        rightSlot={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleMenuBookmark}
              aria-label="收藏今日菜單"
              aria-pressed={menuBookmarked}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: menuBookmarked ? "'FILL' 1" : "'FILL' 0" }}
                aria-hidden="true"
              >
                {menuBookmarked ? 'bookmark' : 'bookmark_border'}
              </span>
            </button>
            <button
              type="button"
              onClick={resetFilters}
              aria-label="重設所有篩選條件"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                tune
              </span>
            </button>
          </div>
        }
      />

      <main className="w-full max-w-[430px] md:max-w-6xl mx-auto px-5 md:px-8 pt-5 md:pt-8 flex flex-col gap-6 md:gap-8">
        {/* Hero Section: Mobile vertical stack, Desktop 2-column split */}
        <section aria-label="偶像健康飲食主視覺" className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-stretch">
          <div className="md:col-span-5 relative rounded-3xl overflow-hidden bg-light-surface-container-lowest">
            <SafeImage
              src={IDOL_PORTRAIT_HERO}
              alt="恩奭的潔淨健康飲食日常形象照"
              className="w-full aspect-[4/5] md:aspect-[5/4] lg:h-full object-cover object-top"
            />
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest/95 text-light-primary text-xs font-medium tabular-nums">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  eco
                </span>
                <span>DAY 04 · 潔淨飲食計畫</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <h1 className="font-display text-[30px] leading-[36px] md:text-[38px] md:leading-[44px] font-bold tracking-tight text-light-on-surface text-balance">
                與恩奭一起，吃出輕盈好狀態
              </h1>
              <p className="font-body text-[14px] leading-[22px] md:text-[15px] md:leading-[24px] text-light-on-surface-variant text-pretty max-w-xl">
                不挨餓、不極端節食，跟著每日三餐的天然原型食材，養出乾淨透亮的舞台體態。
              </p>
            </div>

            {/* Daily Check-in Progress Summary */}
            <div className="bg-light-surface-container-low rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium text-light-primary">
                  TODAY&apos;S SYNC · 目標 {formatNumber(dailyKcalTarget)} kcal
                </span>
                <p className="font-title text-base font-semibold text-light-on-surface">
                  今日跟吃進度
                </p>
                <p className="font-body text-xs text-light-on-surface-variant">{progressHint}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="px-4 py-2 rounded-full bg-light-surface-container-lowest">
                  <span className="font-label text-sm font-semibold text-light-secondary tabular-nums whitespace-nowrap">
                    {Math.max(selectedMealsStats.count, checkedTodayCount)} / 3 餐
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile quick secondary screen links (unboxed, clean text links) */}
            <div className="flex md:hidden items-center justify-between gap-4 px-1 text-xs font-medium text-light-primary">
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="inline-flex items-center gap-1 py-1 hover:underline whitespace-nowrap"
              >
                <span>查看 7 日同步進度</span>
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('plan')}
                className="inline-flex items-center gap-1 py-1 text-light-on-surface-variant hover:text-light-primary hover:underline whitespace-nowrap"
              >
                <span>調整個人化計畫</span>
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  tune
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Search & Multi-Dimensional Filter Controls */}
        <section aria-label="餐點搜尋與多維度篩選" className="flex flex-col gap-4 pt-2 border-t border-light-outline-variant/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <h2 className="font-headline text-[22px] md:text-[26px] font-bold text-light-on-surface">
                  營養餐點列表
                </h2>
                <span className="font-label text-xs font-medium text-light-on-surface-variant tabular-nums whitespace-nowrap">
                  {filteredMeals.length} / {MEALS_DATA.length} 道
                </span>
              </div>
              <p className="font-body text-sm text-light-on-surface-variant">
                依飲食目標、熱量區間與蛋白質含量，快速挑選今天想跟吃的健康餐點。
              </p>
            </div>

            {/* Search Input */}
            <div className="relative flex items-center w-full md:w-80">
              <span
                className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-4 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋食材或餐點（例：鮭魚、豆腐）"
                aria-label="搜尋營養餐點"
                className="w-full min-h-[44px] rounded-full bg-light-surface-container-low border-0 pl-11 pr-4 py-2.5 font-body text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-150"
              />
            </div>
          </div>

          {/* Filter Rows */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-medium text-light-on-surface-variant">
                飲食目標
              </span>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {GOAL_FILTERS.map((chip) => {
                  const active = activeGoal === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveGoal(chip.id)}
                      className={`min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-full font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-medium text-light-on-surface-variant">
                熱量與營養條件
              </span>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {MACRO_FILTERS.map((chip) => {
                  const active = activeMacro === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveMacro(chip.id)}
                      className={`min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-full font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Filtered Meal Cards Grid */}
        {filteredMeals.length > 0 ? (
          <section
            aria-label="營養餐點清單"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {filteredMeals.map((meal) => {
              const isSelected = selectedMenuIds.includes(meal.id);
              return (
                <article
                  key={meal.id}
                  className="bg-light-surface-container-lowest rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenCardRecipe(meal)}
                    className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
                      <SafeImage
                        src={meal.imageUrl}
                        alt={meal.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="p-4 md:p-5 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <span className="font-label text-xs font-medium text-light-primary">
                            {meal.goalTagLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleOpenCardRecipe(meal)}
                            className="text-left font-title text-base font-semibold text-light-on-surface hover:text-light-primary transition-colors focus-visible:outline-none focus-visible:underline"
                          >
                            {meal.title}
                          </button>
                        </div>
                        <span className="font-label text-xs font-semibold text-light-secondary tabular-nums whitespace-nowrap pt-0.5">
                          {meal.kcal} kcal
                        </span>
                      </div>

                      <p className="font-body text-sm text-light-on-surface-variant text-pretty leading-[22px]">
                        {meal.shortDescription}
                      </p>
                    </div>

                    <footer className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/40">
                      <span className="font-label text-xs text-light-on-surface-variant tabular-nums">
                        蛋白 {meal.protein}g · 碳水 {meal.carbs}g · 脂 {meal.fat}g
                      </span>

                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onToggleMenuMeal(meal.id)}
                        className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          isSelected
                            ? 'bg-light-secondary text-light-on-secondary'
                            : 'bg-light-surface-container-low text-light-primary hover:bg-light-surface-variant'
                        }`}
                      >
                        {isSelected && (
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            check_circle
                          </span>
                        )}
                        <span>{isSelected ? '已加入菜單' : '加入菜單'}</span>
                      </button>
                    </footer>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          /* Empty State */
          <section className="bg-light-surface-container-low rounded-2xl p-8 flex flex-col items-center text-center gap-4">
            <span
              className="material-symbols-outlined text-[32px] text-light-on-surface-variant"
              aria-hidden="true"
            >
              restaurant_menu
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-base font-semibold text-light-on-surface">
                找不到符合條件的餐點
              </h3>
              <p className="font-body text-xs text-light-on-surface-variant">
                試著放寬熱量或目標條件，看看更多恩奭推薦菜單。
              </p>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors duration-150"
            >
              重設篩選條件
            </button>
          </section>
        )}

        {/* Desktop inline selection summary bar */}
        <div className="hidden md:flex items-center justify-between gap-6 bg-light-surface-container-lowest rounded-2xl px-6 py-4 border border-light-outline-variant/60">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
                已選 {selectedMealsStats.count} 道餐點
              </span>
              <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                合計 {formatNumber(selectedMealsStats.totalKcal)} kcal · 點選任意餐點圖片可切換食譜
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-sm font-semibold hover:bg-light-surface-variant transition-colors"
            >
              查看 7 日進度
            </button>
            <button
              type="button"
              onClick={handleOpenSelectedOrDefaultRecipe}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              <span>前往查詢食譜</span>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom Selection Summary Bar (matches Stitch 390px footer) */}
      <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-5 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-title text-base font-semibold text-light-on-surface tabular-nums">
            已選 {selectedMealsStats.count} 道餐點
          </span>
          <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
            合計 {formatNumber(selectedMealsStats.totalKcal)} kcal
          </span>
        </div>
        <button
          type="button"
          onClick={handleOpenSelectedOrDefaultRecipe}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="font-label text-sm font-semibold whitespace-nowrap">前往查詢食譜</span>
        </button>
      </div>
    </div>
  );
};
