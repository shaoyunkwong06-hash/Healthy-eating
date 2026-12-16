import { useCallback, useEffect, useState } from 'react';
import { BodyGoalId, CHALLENGE_DAYS, MEALS_DATA } from '../data/glowFuelData';

export type ScreenId = 'welcome' | 'meals' | 'recipe' | 'progress' | 'plan';

export interface PlanSettingsState {
  goalId: BodyGoalId;
  kcalTarget: number;
  waterTargetMl: number;
  preferences: string[];
  reminders: {
    morning: boolean;
    afternoon: boolean;
    bedtime: boolean;
  };
}

export interface GlowFuelPersistedState {
  selectedMenuIds: string[];
  bookmarkedMealIds: string[];
  menuBookmarked: boolean;
  joinedTodayPlan: boolean;
  activeRecipeId: string;
  checkedSlotsByDay: Record<number, string[]>;
  waterByDay: Record<number, number>;
  checkedIngredientsByRecipe: Record<string, string[]>;
  planSettings: PlanSettingsState;
}

const STORAGE_KEY = 'glow_fuel_state_v1';

export const DEFAULT_PLAN_SETTINGS: PlanSettingsState = {
  goalId: 'tone',
  kcalTarget: 1500,
  waterTargetMl: 2000,
  preferences: ['no_sugar', 'high_protein'],
  reminders: {
    morning: true,
    afternoon: true,
    bedtime: false,
  },
};

const INITIAL_STATE: GlowFuelPersistedState = {
  selectedMenuIds: [],
  bookmarkedMealIds: [],
  menuBookmarked: false,
  joinedTodayPlan: false,
  activeRecipeId: 'salmon-poke',
  checkedSlotsByDay: {
    1: ['d1-b', 'd1-l', 'd1-d'],
    2: ['d2-b', 'd2-l', 'd2-d'],
    3: ['d3-b', 'd3-l'],
    4: ['d4-b', 'd4-l'],
    5: [],
    6: [],
    7: [],
  },
  waterByDay: {
    1: 2000,
    2: 2000,
    3: 1750,
    4: 1500,
    5: 0,
    6: 0,
    7: 0,
  },
  checkedIngredientsByRecipe: {},
  planSettings: DEFAULT_PLAN_SETTINGS,
};

function loadState(): GlowFuelPersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<GlowFuelPersistedState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      planSettings: {
        ...DEFAULT_PLAN_SETTINGS,
        ...(parsed.planSettings ?? {}),
        reminders: {
          ...DEFAULT_PLAN_SETTINGS.reminders,
          ...(parsed.planSettings?.reminders ?? {}),
        },
      },
      checkedSlotsByDay: {
        ...INITIAL_STATE.checkedSlotsByDay,
        ...(parsed.checkedSlotsByDay ?? {}),
      },
      waterByDay: {
        ...INITIAL_STATE.waterByDay,
        ...(parsed.waterByDay ?? {}),
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function formatNumber(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function useGlowFuelStore() {
  const [state, setState] = useState<GlowFuelPersistedState>(() => loadState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const toggleMenuMeal = useCallback((mealId: string) => {
    setState((prev) => {
      const exists = prev.selectedMenuIds.includes(mealId);
      const selectedMenuIds = exists
        ? prev.selectedMenuIds.filter((id) => id !== mealId)
        : [...prev.selectedMenuIds, mealId];
      return { ...prev, selectedMenuIds };
    });
  }, []);

  const toggleMenuBookmark = useCallback(() => {
    setState((prev) => ({ ...prev, menuBookmarked: !prev.menuBookmarked }));
  }, []);

  const toggleRecipeBookmark = useCallback((mealId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedMealIds.includes(mealId);
      const bookmarkedMealIds = exists
        ? prev.bookmarkedMealIds.filter((id) => id !== mealId)
        : [...prev.bookmarkedMealIds, mealId];
      return { ...prev, bookmarkedMealIds };
    });
  }, []);

  const setActiveRecipeId = useCallback((mealId: string) => {
    if (!MEALS_DATA.some((m) => m.id === mealId)) return;
    setState((prev) => ({ ...prev, activeRecipeId: mealId }));
  }, []);

  const toggleDaySlot = useCallback((day: number, slotId: string) => {
    setState((prev) => {
      const current = prev.checkedSlotsByDay[day] ?? [];
      const exists = current.includes(slotId);
      const nextSlots = exists
        ? current.filter((id) => id !== slotId)
        : [...current, slotId];
      return {
        ...prev,
        checkedSlotsByDay: {
          ...prev.checkedSlotsByDay,
          [day]: nextSlots,
        },
      };
    });
  }, []);

  const markMealCompletedToday = useCallback((mealId: string) => {
    setState((prev) => {
      const day4Config = CHALLENGE_DAYS.find((d) => d.day === 4);
      const currentD4 = prev.checkedSlotsByDay[4] ?? [];
      const matchingSlot = day4Config?.slots.find((s) => s.mealId === mealId);
      let nextD4 = currentD4;
      if (matchingSlot && !currentD4.includes(matchingSlot.slotId)) {
        nextD4 = [...currentD4, matchingSlot.slotId];
      }
      const nextMenu = prev.selectedMenuIds.includes(mealId)
        ? prev.selectedMenuIds
        : [...prev.selectedMenuIds, mealId];
      return {
        ...prev,
        selectedMenuIds: nextMenu,
        checkedSlotsByDay: {
          ...prev.checkedSlotsByDay,
          4: nextD4,
        },
      };
    });
  }, []);

  const addWaterForDay = useCallback((day: number, deltaMl: number) => {
    setState((prev) => {
      const current = prev.waterByDay[day] ?? 0;
      const next = Math.min(3500, Math.max(0, current + deltaMl));
      return {
        ...prev,
        waterByDay: {
          ...prev.waterByDay,
          [day]: next,
        },
      };
    });
  }, []);

  const toggleIngredientCheck = useCallback((recipeId: string, ingredientId: string) => {
    setState((prev) => {
      const current = prev.checkedIngredientsByRecipe[recipeId] ?? [];
      const exists = current.includes(ingredientId);
      const next = exists
        ? current.filter((id) => id !== ingredientId)
        : [...current, ingredientId];
      return {
        ...prev,
        checkedIngredientsByRecipe: {
          ...prev.checkedIngredientsByRecipe,
          [recipeId]: next,
        },
      };
    });
  }, []);

  const joinTodayPlan = useCallback(() => {
    setState((prev) => ({ ...prev, joinedTodayPlan: true }));
  }, []);

  const updatePlanSettings = useCallback((nextSettings: PlanSettingsState) => {
    setState((prev) => ({ ...prev, planSettings: nextSettings }));
  }, []);

  const resetPlanSettings = useCallback(() => {
    setState((prev) => ({ ...prev, planSettings: DEFAULT_PLAN_SETTINGS }));
  }, []);

  return {
    state,
    toggleMenuMeal,
    toggleMenuBookmark,
    toggleRecipeBookmark,
    setActiveRecipeId,
    toggleDaySlot,
    markMealCompletedToday,
    addWaterForDay,
    toggleIngredientCheck,
    joinTodayPlan,
    updatePlanSettings,
    resetPlanSettings,
  };
}
