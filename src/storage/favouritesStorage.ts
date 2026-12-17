import AsyncStorage from '@react-native-async-storage/async-storage';

import { recipes } from '../data/recipes';

export const FAVOURITES_STORAGE_KEY = '@kitchenmate/favourites/v1';

const recipeIds = new Set(recipes.map(recipe => recipe.id));

function normalizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return [...new Set(value.filter(
    (id): id is string => typeof id === 'string' && recipeIds.has(id)
  ))];
}

export async function loadFavourites(): Promise<string[]> {
  const stored = await AsyncStorage.getItem(FAVOURITES_STORAGE_KEY);

  if (stored === null) {
    return [];
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error('Saved favourites data is invalid.');
  }

  return normalizeIds(parsed);
}

export async function saveFavourites(recipeIdsToSave: string[]): Promise<void> {
  const validIds = normalizeIds(recipeIdsToSave);
  await AsyncStorage.setItem(
    FAVOURITES_STORAGE_KEY,
    JSON.stringify(validIds)
  );
}
