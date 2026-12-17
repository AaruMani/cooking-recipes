
import type {
    IngredientRole,
    Recipe,
    RecipeIngredient,
} from '../data/recipes';

import { ingredients } from '../data/ingredients';

// Ingredient importance weights
const WEIGHTS: Record<IngredientRole, number> = {
  main: 5,
  supporting: 3,
  staple: 1,
  optional: 0,
};

export type MatchOptions = {
  assumeStaples?: boolean;
};

export type RecipeMatch = Recipe & {
  matched: RecipeIngredient[];
  missing: RecipeIngredient[];
  missingMain: RecipeIngredient[];
  missingOptional: RecipeIngredient[];
  assumed: RecipeIngredient[];
  percentage: number;
  readyToCook: boolean;
  selectedMatchCount: number;
};

export type RecipeGroups = {
  readyToCook: RecipeMatch[];
  almostReady: RecipeMatch[];
  suggestions: RecipeMatch[];
};

const stapleIds = new Set(
  ingredients
    .filter(item => item.isStaple)
    .map(item => item.id)
);

// ========================================
// 1. Match an individual recipe
// ========================================

export function matchRecipe(
  recipe: Recipe,
  selectedIds: string[],
  options: MatchOptions = {}
): RecipeMatch {
  const { assumeStaples = false } = options;

  const selectedSet = new Set(selectedIds);

  const matched: RecipeIngredient[] = [];
  const missing: RecipeIngredient[] = [];
  const missingMain: RecipeIngredient[] = [];
  const missingOptional: RecipeIngredient[] = [];
  const assumed: RecipeIngredient[] = [];

  let totalWeight = 0;
  let matchedWeight = 0;
  let selectedMatchCount = 0;

  for (const item of recipe.ingredients) {
    const role = item.role ?? 'supporting';
    const weight = WEIGHTS[role];

    const explicitlySelected = selectedSet.has(item.id);

    const isAssumed =
      !explicitlySelected &&
      assumeStaples &&
      role === 'staple' &&
      stapleIds.has(item.id);

    const available =
      explicitlySelected || isAssumed;

    totalWeight += weight;

    if (explicitlySelected && role !== 'optional') {
      selectedMatchCount++;
    }

    if (isAssumed) {
      assumed.push(item);
    }

    if (available) {
      matched.push(item);
      matchedWeight += weight;
    } else if (role === 'optional') {
      missingOptional.push(item);
    } else {
      missing.push(item);

      if (role === 'main') {
        missingMain.push(item);
      }
    }
  }

  const percentage =
    totalWeight > 0
      ? Math.round(
          (matchedWeight / totalWeight) * 100
        )
      : 0;

  return {
    ...recipe,
    matched,
    missing,
    missingMain,
    missingOptional,
    assumed,
    percentage,
    readyToCook:
      totalWeight > 0 && missing.length === 0,
    selectedMatchCount,
  };
}

// ========================================
// 2. Find and rank matching recipes
// ========================================

export function findMatchingRecipes(
  recipes: Recipe[],
  selectedIds: string[],
  options: MatchOptions = {}
): RecipeMatch[] {
  return recipes
    .map(recipe =>
      matchRecipe(recipe, selectedIds, options)
    )
    .filter(recipe => recipe.selectedMatchCount > 0)
    .sort((a, b) => {
      return (
        Number(b.readyToCook) -
          Number(a.readyToCook) ||
        a.missingMain.length -
          b.missingMain.length ||
        b.percentage - a.percentage ||
        (a.prepTime + a.cookingTime) -
          (b.prepTime + b.cookingTime)
      );
    });
}

// ========================================
// 3. Group matching recipes
// ========================================

export function groupMatchingRecipes(
  matches: RecipeMatch[]
): RecipeGroups {
  const groups: RecipeGroups = {
    readyToCook: [],
    almostReady: [],
    suggestions: [],
  };

  if (!Array.isArray(matches)) {
    console.warn(
      '[KitchenMate] Invalid recipe matches:',
      matches
    );

    return groups;
  }

  for (const recipe of matches) {
    if (recipe.readyToCook) {
      groups.readyToCook.push(recipe);
    } else if (
      recipe.missingMain.length === 0 &&
      recipe.missing.length <= 2
    ) {
      groups.almostReady.push(recipe);
    } else {
      groups.suggestions.push(recipe);
    }
  }

  return groups;
}
