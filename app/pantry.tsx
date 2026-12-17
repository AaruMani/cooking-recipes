
import { useMemo, useState } from 'react';

import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Stack, useRouter } from 'expo-router';

import { ingredients } from '../src/data/ingredients';
import { recipes } from '../src/data/recipes';

import {
    usePantry,
} from '../src/context/PantryContext';

import {
    findMatchingRecipes,
} from '../src/utils/recipeMatcher';

export default function PantryScreen() {
  const router = useRouter();

  const {
    ingredientIds,
    isLoading,
    isSaving,
    error,
    addIngredient,
    removeIngredient,
    clearPantry,
    retryLoad,
    retrySave,
  } = usePantry();

  const [search, setSearch] = useState('');
  const [showCatalog, setShowCatalog] = useState(false);

  const selectedSet = useMemo(
    () => new Set(ingredientIds),
    [ingredientIds]
  );

  const readyCount = useMemo(
    () =>
      findMatchingRecipes(
        recipes,
        ingredientIds,
        { assumeStaples: false }
      ).filter(recipe => recipe.readyToCook).length,
    [ingredientIds]
  );

  const visibleIngredients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return ingredients.filter(item => {
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.tamilName.includes(query);

      const matchesInventory =
        showCatalog
          ? !selectedSet.has(item.id)
          : selectedSet.has(item.id);

      return matchesSearch && matchesInventory;
    });
  }, [search, showCatalog, selectedSet]);

  function findRecipes() {
    if (ingredientIds.length === 0) return;

    router.push({
      pathname: '/recipes',
      params: {
        ingredients: ingredientIds.join(','),
      },
    });
  }

  function confirmClear() {
    Alert.alert(
      'Clear My Kitchen?',
      'All saved ingredients will be removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearPantry,
        },
      ]
    );
  }

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#E56B35"
        />
        <Text>Loading your kitchen...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom', 'left', 'right']}
    >
      <Stack.Screen
        options={{
          title: 'My Kitchen',
          headerShown: true,
        }}
      />

      <Text style={styles.subtitle}>
        Your personal kitchen inventory
      </Text>

      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text>Available ingredients</Text>
          <Text style={styles.count}>
            {ingredientIds.length}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text>Ready to cook</Text>
          <Text style={styles.readyCount}>
            {readyCount}
          </Text>
        </View>
      </View>

      <Text style={styles.saveStatus}>
        {isSaving
          ? 'Saving inventory...'
          : error
            ? error
            : 'Saved on this device'}
      </Text>

      {error && (
        <Pressable
          style={styles.outlineButton}
          onPress={() => {
            if (error.includes('load')) {
              void retryLoad();
            } else {
              retrySave();
            }
          }}
        >
          <Text style={styles.orangeText}>
            Retry
          </Text>
        </Pressable>
      )}

      <Pressable
        style={styles.outlineButton}
        onPress={() => {
          setShowCatalog(previous => !previous);
          setSearch('');
        }}
      >
        <Text style={styles.orangeText}>
          {showCatalog
            ? '← Back to My Kitchen'
            : '+ Add ingredients'}
        </Text>
      </Pressable>

      <TextInput
        style={styles.search}
        placeholder="Search English or Tamil..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>
        {showCatalog
          ? 'Add from Ingredient Master'
          : 'My available ingredients'}
      </Text>

      <FlatList
        data={visibleIngredients}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <View style={styles.ingredientRow}>
            <Text style={styles.emoji}>
              {item.emoji}
            </Text>

            <View style={styles.ingredientInfo}>
              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.tamil}>
                {item.tamilName}
              </Text>

              <Text style={styles.tamil}>
                {item.category}
              </Text>
            </View>

            <Pressable
              style={styles.actionButton}
              onPress={() =>
                showCatalog
                  ? addIngredient(item.id)
                  : removeIngredient(item.id)
              }
            >
              <Text style={styles.orangeText}>
                {showCatalog ? 'Add' : 'Remove'}
              </Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.subtitle}>
              {showCatalog
                ? 'No more matching ingredients'
                : search
                  ? 'No matching ingredients'
                  : 'Your kitchen is empty'}
            </Text>
          </View>
        }
      />

      {!showCatalog && (
        <>
          <Pressable
            disabled={ingredientIds.length === 0}
            style={[
              styles.primaryButton,
              ingredientIds.length === 0 &&
                styles.disabledButton,
            ]}
            onPress={findRecipes}
          >
            <Text style={styles.primaryText}>
              Find Recipes From My Kitchen
            </Text>
          </Pressable>

          {ingredientIds.length > 0 && (
            <Pressable
              onPress={confirmClear}
              style={styles.clearButton}
            >
              <Text style={styles.clearText}>
                Clear all ingredients
              </Text>
            </Pressable>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF7',
    paddingHorizontal: 16,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginVertical: 12,
  },
  summary: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    padding: 14,
    backgroundColor: '#FFF0E6',
    borderRadius: 14,
    gap: 8,
  },
  count: {
    fontSize: 28,
    fontWeight: '700',
    color: '#E56B35',
  },
  readyCount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#218544',
  },
  saveStatus: {
    fontSize: 12,
    color: '#777',
    marginVertical: 10,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#E56B35',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  orangeText: {
    color: '#E56B35',
    fontWeight: '600',
  },
  search: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 14,
    color: '#222',
    fontSize: 15,
  },
  heading: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
    marginVertical: 14,
  },
  list: {
    paddingBottom: 12,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  emoji: {
    fontSize: 34,
  },
  ingredientInfo: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  tamil: {
    fontSize: 12,
    color: '#777',
  },
  actionButton: {
    padding: 10,
    backgroundColor: '#FFF0E6',
    borderRadius: 8,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  primaryButton: {
    backgroundColor: '#E56B35',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginVertical: 10,
  },
  primaryText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 15,
  },
  disabledButton: {
    opacity: 0.5,
  },
  clearButton: {
    alignItems: 'center',
    padding: 12,
  },
  clearText: {
    color: '#C62828',
    fontSize: 13,
  },
});
