
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ingredientMap } from '../data/ingredients';

const PANTRY_KEY = '@kitchenmate/pantry/v1';

function normalizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return [
    ...new Set(
      value.filter(
        (id): id is string =>
          typeof id === 'string' &&
          ingredientMap.has(id)
      )
    ),
  ];
}

export async function loadPantry(): Promise<string[]> {
  const stored = await AsyncStorage.getItem(PANTRY_KEY);

  if (stored === null) {
    return [];
  }

  return normalizeIds(JSON.parse(stored));
}

export async function savePantry(
  ids: string[]
): Promise<void> {
  const validIds = normalizeIds(ids);

  await AsyncStorage.setItem(
    PANTRY_KEY,
    JSON.stringify(validIds)
  );
}
