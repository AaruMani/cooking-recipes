import type { SupportedLanguage } from '../i18n/types';
import type { CookingStep, Recipe, RecipeIngredient } from '../data/recipes';
import type { Ingredient } from '../data/ingredients';
export const localizedIngredientName = (item: Pick<Ingredient, 'name' | 'tamilName'>, lang: SupportedLanguage) => lang === 'ta' ? item.tamilName : item.name;
export const secondaryIngredientName = (item: Pick<Ingredient, 'name' | 'tamilName'>, lang: SupportedLanguage) => lang === 'ta' ? item.name : item.tamilName;
export const localizedRecipeName = (item: Pick<Recipe, 'name' | 'tamilName'>, lang: SupportedLanguage) => lang === 'ta' ? item.tamilName : item.name;
export const localizedRecipeDescription = (item: Recipe, lang: SupportedLanguage) => lang === 'ta' ? (item.tamilDescription ?? item.description) : item.description;
export const localizedQuantity = (item: RecipeIngredient, lang: SupportedLanguage) => lang === 'ta' ? (item.tamilQuantity ?? item.quantity) : item.quantity;
export const localizedStepTitle = (item: CookingStep, lang: SupportedLanguage) => lang === 'ta' ? (item.tamilTitle ?? item.title) : item.title;
export const localizedStepDescription = (item: CookingStep, lang: SupportedLanguage) => lang === 'ta' ? (item.tamilDescription ?? item.description) : item.description;

