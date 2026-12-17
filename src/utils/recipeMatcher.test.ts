
import { recipes } from '../data/recipes';
import {
    findMatchingRecipes,
    groupMatchingRecipes,
    matchRecipe,
} from './recipeMatcher';

function assertEqual(
  actual: unknown,
  expected: unknown,
  message: string
) {
  if (actual !== expected) {
    throw new Error(
      `${message}: Expected ${expected}, received ${actual}`
    );
  }

  console.log(`PASS: ${message}`);
}

const dosa = recipes.find(
  recipe => recipe.id === '101'
);

if (!dosa) {
  throw new Error('Dosa recipe not found');
}

// Test 1: Only tomato
const result1 = matchRecipe(dosa, ['1']);

assertEqual(result1.percentage, 33, 'Tomato match');
assertEqual(result1.readyToCook, false, 'Not ready');

// Test 2: Tomato and onion
const result2 = matchRecipe(dosa, ['1', '2']);

assertEqual(result2.percentage, 53, 'Tomato + onion');
assertEqual(result2.missingMain.length, 1, 'Missing main');

// Test 3: Assume pantry staples
const result3 = matchRecipe(
  dosa,
  ['1', '2'],
  { assumeStaples: true }
);

assertEqual(result3.percentage, 67, 'Assumed staples');
assertEqual(result3.assumed.length, 2, 'Two staples');

// Test 4: All main and supporting ingredients
const result4 = matchRecipe(
  dosa,
  ['1', '2', '11'],
  { assumeStaples: true }
);

assertEqual(result4.percentage, 100, 'Complete match');
assertEqual(result4.readyToCook, true, 'Ready to cook');

// Test 5: No ingredients selected
const result5 = findMatchingRecipes(
  recipes,
  [],
  { assumeStaples: true }
);

assertEqual(result5.length, 0, 'No irrelevant recipes');

// Test 6: Duplicate selected ingredients
const result6 = matchRecipe(
  dosa,
  ['1', '1', '2']
);

assertEqual(result6.percentage, 53, 'Duplicate handling');

// Test 7: Unknown ingredient
const result7 = matchRecipe(dosa, ['999']);

assertEqual(result7.percentage, 0, 'Unknown ingredient');

// Test 8: Recipe grouping
const groups = groupMatchingRecipes([result4]);

assertEqual(groups.readyToCook.length, 1, 'Ready group');
assertEqual(groups.suggestions.length, 0, 'Suggestions group');

console.log('All matching engine tests passed!');
