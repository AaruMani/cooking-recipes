
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../src/context/LanguageContext';
import { localizedQuantity, localizedRecipeDescription, localizedRecipeName, localizedStepDescription, localizedStepTitle } from '../../src/utils/localizedContent';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { WebView } from "react-native-webview";

import { getRecipeById } from '../../src/data/recipes';
import { FavouriteButton } from '../../src/components/recipes/FavouriteButton';

export default function RecipeDetailsScreen() {
  const { t } = useTranslation(); const { language } = useLanguage();
  const router = useRouter();

  const { id, ingredients, assumeStaples } =
    useLocalSearchParams<{
        id: string;
        ingredients?: string;
        assumeStaples?: string;
  }>();

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isCooking, setIsCooking] = useState(false);

  const recipe = getRecipeById(id);

  const selectedIds =
    typeof ingredients === 'string'
      ? ingredients.split(',').filter(Boolean)
      : [];

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  if (!recipe) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.emptyContainer}>
          <Text style={styles.heading}>{t('details.notFound')}</Text>
          <Pressable onPress={goBack}>
            <Text style={styles.backButton}>← Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const availableCount = recipe.ingredients.filter((item) =>
    selectedIds.includes(item.id)
  ).length;

  const matchPercentage = Math.round(
    (availableCount / recipe.ingredients.length) * 100
  );

  const toggleStep = (index: number) => {
    setCompletedSteps((previous) =>
      previous.includes(index)
        ? previous.filter((step) => step !== index)
        : [...previous, index]
    );
  };

  const progress = Math.round(
    (completedSteps.length / recipe.steps.length) * 100
  );

  const cookingCompleted =
    completedSteps.length === recipe.steps.length;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backButton}>← Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Recipe Details</Text>
        {recipe ? <FavouriteButton recipeId={recipe.id} /> : <View style={{ width: 48 }} />}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Recipe Banner */}
        <WebView
            originWhitelist={['*']}
            source={{
              uri: 'https://www.youtube-nocookie.com/embed/7kYAYLwE1Sg?autoplay=1&mute=1&playsinline=1&origin=https%3A%2F%2Fwww.youtube-nocookie.com',
              headers: {
                Referer: 'https://www.youtube-nocookie.com/',
              },
            }}
            javaScriptEnabled
            domStorageEnabled
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction={false}
            allowsFullscreenVideo
            startInLoadingState
            style={styles.video}
        />

        <Text style={styles.heading}>{localizedRecipeName(recipe, language)}</Text>
        <Text style={styles.tamilName}>{language === 'ta' ? recipe.name : recipe.tamilName}</Text>

        <Text style={styles.description}>
          {localizedRecipeDescription(recipe, language)}
        </Text>

        {/* Recipe Information */}
        <View style={styles.infoRow}>
          <InfoCard
            icon="⏱"
            label={t('details.prep')}
            value={`${recipe.prepTime} ${t('common.minutes')}`}
          />

          <InfoCard
            icon="🍳"
            label={t('details.cooking')}
            value={`${recipe.cookingTime} ${t('common.minutes')}`}
          />

          <InfoCard
            icon="👥"
            label={t('common.servings')}
            value={`${recipe.servings} ${t('common.people')}`}
          />
        </View>

        <Text style={styles.difficulty}>
          Difficulty: {recipe.difficulty} • Total: {
            recipe.prepTime + recipe.cookingTime
          } min
        </Text>

        {/* Ingredient Availability */}
        {selectedIds.length > 0 && <View style={styles.matchBox}>
          <Text style={styles.matchTitle}>
            {availableCount} of {recipe.ingredients.length}
            {' ingredients available'}
          </Text>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${matchPercentage}%` },
              ]}
            />
          </View>

          <Text style={styles.matchText}>
            {matchPercentage}% ingredient match
          </Text>
        </View>}

        {/* Ingredients */}
        <Text style={styles.sectionTitle}>Ingredients</Text>

        <View style={styles.card}>
          {recipe.ingredients.map((item) => {
            const available = selectedIds.includes(item.id);

            return (
              <View key={item.id} style={styles.ingredientRow}>
                <Text
                  style={[
                    styles.statusIcon,
                    { color: available ? '#218544' : '#999' },
                  ]}
                >
                  {available ? '✓' : '○'}
                </Text>

                <View style={styles.ingredientInfo}>
                  <Text style={styles.ingredientName}>
                    {language === 'ta' ? item.tamilName : item.name}
                  </Text>
                  <Text style={styles.smallText}>
                    {language === 'ta' ? item.name : item.tamilName}
                  </Text>
                </View>

                <Text style={styles.quantity}>
                  {localizedQuantity(item, language)}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Cooking Instructions */}
        <Text style={styles.sectionTitle}>
          Cooking Instructions
        </Text>

        {isCooking && (
          <View style={styles.matchBox}>
            <Text style={styles.matchTitle}>
              {completedSteps.length} of {recipe.steps.length}
              {' steps completed'}
            </Text>

            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%` },
                ]}
              />
            </View>

            <Text style={styles.matchText}>
              {progress}% completed
            </Text>
          </View>
        )}

        {recipe.steps.map((step, index) => {
          const completed = completedSteps.includes(index);

          return (
            <Pressable
              key={index}
              disabled={!isCooking}
              accessibilityRole="checkbox"
              accessibilityState={{
                checked: completed,
                disabled: !isCooking,
              }}
              onPress={() => toggleStep(index)}
              style={[
                styles.stepCard,
                completed && styles.completedCard,
              ]}
            >
              <View
                style={[
                  styles.stepNumber,
                  completed && styles.completedNumber,
                ]}
              >
                <Text
                  style={[
                    styles.stepNumberText,
                    completed && { color: '#FFF' },
                  ]}
                >
                  {completed ? '✓' : index + 1}
                </Text>
              </View>

              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>
                  {localizedStepTitle(step, language)}
                </Text>

                <Text style={styles.stepDescription}>
                  {localizedStepDescription(step, language)}
                </Text>
              </View>
            </Pressable>
          );
        })}

        {cookingCompleted && (
          <View style={styles.successBox}>
            <Text style={styles.successTitle}>
              🎉 Cooking completed!
            </Text>
            <Text style={styles.matchText}>
              Enjoy your delicious meal.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomBar}>
        <Pressable
          onPress={() => {
            if (isCooking) {
              setCompletedSteps([]);
              setIsCooking(false);
            } else {
              setIsCooking(true);
            }
          }}
          style={styles.primaryButton}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            {cookingCompleted
              ? 'Cook Again'
              : isCooking
                ? 'Reset Cooking Progress'
                : '🍳 Start Cooking'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

type InfoCardProps = {
  icon: string;
  label: string;
  value: string;
};

function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <Text style={styles.smallText}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#292929',
  },
  backButton: {
    color: '#E56B35',
    fontWeight: '700',
    fontSize: 15,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  hero: {
    height: 180,
    backgroundColor: '#FFF0E7',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroEmoji: {
    fontSize: 90,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#292929',
  },
  tamilName: {
    fontSize: 15,
    color: '#777',
    marginTop: 6,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginTop: 12,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#FFF0E7',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 14,
  },
  infoIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  smallText: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  infoValue: {
    fontWeight: '700',
    fontSize: 14,
    color: '#292929',
    marginTop: 5,
  },
  difficulty: {
    fontSize: 13,
    color: '#777',
    marginTop: 12,
  },
  matchBox: {
    backgroundColor: '#EAF5E9',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 10,
  },
  matchTitle: {
    color: '#218544',
    fontWeight: '700',
    fontSize: 14,
  },
  progressTrack: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#CDE5CE',
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#218544',
    borderRadius: 8,
  },
  matchText: {
    color: '#218544',
    fontSize: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#292929',
    marginTop: 25,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EEE9E1',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  statusIcon: {
    fontSize: 20,
    fontWeight: '700',
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#292929',
  },
  quantity: {
    fontSize: 13,
    color: '#666',
  },
  stepCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#FFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEE9E1',
    padding: 15,
    marginBottom: 12,
  },
  completedCard: {
    backgroundColor: '#EAF5E9',
    borderColor: '#A6D4AF',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF0E7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedNumber: {
    backgroundColor: '#218544',
  },
  stepNumberText: {
    fontWeight: '800',
    color: '#E56B35',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#292929',
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 21,
    marginTop: 6,
  },
  successBox: {
    backgroundColor: '#EAF5E9',
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 15,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#218544',
  },
  bottomBar: {
    backgroundColor: '#FFFDF7',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEE9E1',
  },
  primaryButton: {
    backgroundColor: '#E56B35',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  video: { width: 315, height: 505, alignSelf: "center", marginTop: 10, backgroundColor: "#000" }
});
