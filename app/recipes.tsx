
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../src/context/LanguageContext';
import { localizedIngredientName, localizedRecipeName } from '../src/utils/localizedContent';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View
} from 'react-native';
import {
    SafeAreaView,
} from 'react-native-safe-area-context';

import {
    useLocalSearchParams,
    useRouter,
} from 'expo-router';
import { ingredients } from '../src/data/ingredients';
import { recipes } from '../src/data/recipes';
import { FavouriteButton } from '../src/components/recipes/FavouriteButton';
import {
    findMatchingRecipes,
    groupMatchingRecipes
} from '../src/utils/recipeMatcher';

type Recipe = {
  id: string;
  name: string;
  tamilName: string;
  emoji: string;
  cookingTime: string;
  requiredIngredients: string[];
};

export default function RecipeResultsScreen() {
  const { t } = useTranslation(); const { language } = useLanguage();
  const router = useRouter();

  const [assumeStaples, setAssumeStaples] = useState(false);

  const { ingredients: ingredientParam } =
    useLocalSearchParams<{ ingredients?: string }>();


  const selectedIds = useMemo(
    () =>
      typeof ingredientParam === 'string'
        ? ingredientParam.split(',').filter(Boolean)
        : [],
    [ingredientParam]
  );

  const selectedNames = ingredients.filter(
    item => selectedIds.includes(item.id)
  );

  const matchingRecipes = useMemo(
    () =>
      findMatchingRecipes(
        recipes,
        selectedIds,
        { assumeStaples }
      ),
    [selectedIds, assumeStaples]
  );

  const groupedRecipes = useMemo(
    () => groupMatchingRecipes(matchingRecipes),
    [matchingRecipes]
  );



  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back to ingredients</Text>
        </Pressable>

        <Text style={styles.heading}>Recipes for you 🍳</Text>

        <Text style={styles.subtitle}>
          Based on the ingredients in your kitchen.
        </Text>

        <View style={styles.selectedBox}>
          <Text style={styles.selectedTitle}>
            {t('recipes.selected')}
          </Text>

          <Text style={styles.selectedText}>
            {selectedNames.map((item) => item.name).join(' • ')}
          </Text>
        </View>

        <View style={styles.pantryOption}>
            <View style={{ flex: 1 }}>
                <Text style={styles.pantryTitle}>
                {t('recipes.assume')}
                </Text>

                <Text style={styles.pantryDescription}>
                Consider salt, oil and water available
                </Text>
            </View>

            <Switch
                value={assumeStaples}
                onValueChange={setAssumeStaples}
                trackColor={{
                false: '#DDDDDD',
                true: '#F5B79B',
                }}
                thumbColor={
                assumeStaples ? '#E56B35' : '#FFFFFF'
                }
            />
        </View>

        <Text style={styles.resultTitle}>
          {t('recipes.found', { count: matchingRecipes.length })}
        </Text>

        {matchingRecipes.map((recipe) => (
          <View key={recipe.id} style={styles.recipeCard}>
            <View style={styles.recipeHeader}>
              <Text style={styles.recipeEmoji}>{recipe.emoji}</Text>

              <View style={styles.recipeInfo}>
                <Text style={styles.recipeName}>{localizedRecipeName(recipe, language)}</Text>

                <Text style={styles.tamilName}>
                  {recipe.tamilName}
                </Text>

                <Text style={styles.time}>
                  ⏱ {recipe.cookingTime} min
                </Text>
              </View>

              <FavouriteButton recipeId={recipe.id} />

              <View style={styles.matchBadge}>
                <Text style={styles.matchPercentage}>
                  {recipe.percentage}%
                </Text>
                <Text style={styles.matchLabel}>Match</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.availableLabel}>
              ✓ Available ingredients
            </Text>

            <Text style={styles.ingredientText}>
              {recipe.matched.map((item) => item.name).join(', ')}
            </Text>

            <Text style={styles.missingLabel}>
              + Missing ingredients
            </Text>

            <Text style={styles.ingredientText}>
              {recipe.missing.length > 0
                ? recipe.missing.map((item) => item.name).join(', ')
                : 'You have everything!'}
            </Text>

            <Pressable
            style={styles.viewRecipeButton}
            onPress={() =>
                router.push({
                    pathname: '/recipe-details/[id]',
                    params: {
                    id: recipe.id,
                    ingredients: selectedIds.join(','),
                    assumeStaples: String(assumeStaples),
                    },
                })
            }
            >
                <Text style={styles.viewRecipeText}>
                    View Recipe →
                </Text>
            </Pressable>
          </View>
        ))}

        {matchingRecipes.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyEmoji}>🥺</Text>
            <Text style={styles.emptyTitle}>
              {t('recipes.empty')}
            </Text>
            <Text style={styles.subtitle}>
              {t('recipes.emptyHint')}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF7',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  backButton: {
    color: '#E56B35',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 25,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#292929',
  },
  subtitle: {
    color: '#777',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
  selectedBox: {
    backgroundColor: '#FFF0E7',
    padding: 15,
    borderRadius: 12,
    marginTop: 22,
  },
  selectedTitle: {
    fontWeight: '700',
    color: '#B9562D',
  },
  selectedText: {
    color: '#555',
    marginTop: 8,
  },
  resultTitle: {
    fontSize: 19,
    fontWeight: '800',
    marginTop: 25,
    marginBottom: 15,
    color: '#292929',
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEE9E1',
    marginBottom: 15,
  },
  recipeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recipeEmoji: {
    fontSize: 42,
    marginRight: 12,
  },
  recipeInfo: {
    flex: 1,
  },
  recipeName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#292929',
  },
  tamilName: {
    color: '#888',
    marginTop: 4,
    fontSize: 12,
  },
  time: {
    color: '#777',
    fontSize: 12,
    marginTop: 7,
  },
  matchBadge: {
    backgroundColor: '#E5F6E9',
    padding: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  matchPercentage: {
    color: '#218544',
    fontWeight: '800',
    fontSize: 17,
  },
  matchLabel: {
    color: '#218544',
    fontSize: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 15,
  },
  availableLabel: {
    color: '#218544',
    fontWeight: '700',
    fontSize: 13,
  },
  missingLabel: {
    color: '#D07828',
    fontWeight: '700',
    fontSize: 13,
    marginTop: 12,
  },
  ingredientText: {
    color: '#666',
    fontSize: 13,
    marginTop: 5,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 45,
  },
  emptyEmoji: {
    fontSize: 45,
  },
  emptyTitle: {
    fontWeight: '800',
    fontSize: 19,
    marginTop: 12,
  },
  viewRecipeButton: {
    backgroundColor: '#E56B35',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
},
viewRecipeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
},
pantryOption: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFF0E6',
  padding: 14,
  borderRadius: 12,
  marginVertical: 12,
},
pantryTitle: {
  fontSize: 15,
  fontWeight: '600',
  color: '#333',
},
pantryDescription: {
  fontSize: 12,
  color: '#777',
  marginTop: 4,
},
});
