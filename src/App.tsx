/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ScreenId, useGlowFuelStore } from './hooks/useGlowFuelStore';
import { MealsFilterScreen } from './screens/MealsFilterScreen';
import { PlanSettingsScreen } from './screens/PlanSettingsScreen';
import { RecipeDetailScreen } from './screens/RecipeDetailScreen';
import { WeeklyProgressScreen } from './screens/WeeklyProgressScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';

function getInitialScreenFromHash(): ScreenId {
  const hash = window.location.hash.replace('#', '');
  if (
    hash === 'welcome' ||
    hash === 'meals' ||
    hash === 'recipe' ||
    hash === 'progress' ||
    hash === 'plan'
  ) {
    return hash;
  }
  return 'welcome';
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(() => getInitialScreenFromHash());
  const {
    state,
    toggleMenuMeal,
    toggleMenuBookmark,
    toggleRecipeBookmark,
    setActiveRecipeId,
    toggleDaySlot,
    markMealCompletedToday,
    addWaterForDay,
    toggleIngredientCheck,
    updatePlanSettings,
    resetPlanSettings,
  } = useGlowFuelStore();

  const navigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.location.hash = screen;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setCurrentScreen(getInitialScreenFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const checkedTodayIds = state.checkedSlotsByDay[4] ?? [];
  const checkedTodayCount = checkedTodayIds.length;
  const activeRecipeCompletedToday =
    (state.activeRecipeId === 'yogurt-bowl' && checkedTodayIds.includes('d4-b')) ||
    (state.activeRecipeId === 'salmon-poke' && checkedTodayIds.includes('d4-l')) ||
    (state.activeRecipeId === 'tofu-salad' && checkedTodayIds.includes('d4-d')) ||
    state.selectedMenuIds.includes(state.activeRecipeId);

  if (currentScreen === 'meals') {
    return (
      <MealsFilterScreen
        onNavigate={navigate}
        onSelectRecipe={setActiveRecipeId}
        selectedMenuIds={state.selectedMenuIds}
        onToggleMenuMeal={toggleMenuMeal}
        menuBookmarked={state.menuBookmarked}
        onToggleMenuBookmark={toggleMenuBookmark}
        checkedTodayCount={checkedTodayCount}
        dailyKcalTarget={state.planSettings.kcalTarget}
      />
    );
  }

  if (currentScreen === 'recipe') {
    return (
      <RecipeDetailScreen
        recipeId={state.activeRecipeId}
        onSelectRecipe={setActiveRecipeId}
        onNavigate={navigate}
        isBookmarked={state.bookmarkedMealIds.includes(state.activeRecipeId)}
        onToggleBookmark={toggleRecipeBookmark}
        checkedIngredientIds={state.checkedIngredientsByRecipe[state.activeRecipeId] ?? []}
        onToggleIngredient={toggleIngredientCheck}
        isCompletedToday={activeRecipeCompletedToday}
        onCompleteDish={markMealCompletedToday}
      />
    );
  }

  if (currentScreen === 'progress') {
    return (
      <WeeklyProgressScreen
        onNavigate={navigate}
        onOpenRecipe={setActiveRecipeId}
        checkedSlotsByDay={state.checkedSlotsByDay}
        onToggleDaySlot={toggleDaySlot}
        waterByDay={state.waterByDay}
        onAddWater={addWaterForDay}
        dailyKcalTarget={state.planSettings.kcalTarget}
        dailyWaterTargetMl={state.planSettings.waterTargetMl}
      />
    );
  }

  if (currentScreen === 'plan') {
    return (
      <PlanSettingsScreen
        onNavigate={navigate}
        planSettings={state.planSettings}
        onSavePlan={updatePlanSettings}
        onResetPlan={resetPlanSettings}
      />
    );
  }

  return <WelcomeScreen onNavigate={navigate} checkedTodayCount={checkedTodayCount} />;
}
