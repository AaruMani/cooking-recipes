
import { useMemo, useState } from 'react';

import {
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import {
    SafeAreaView,
} from 'react-native-safe-area-context';

import { Stack } from 'expo-router';

import {
    categories,
    ingredients,
} from '../src/data/ingredients';

export default function IngredientMasterScreen() {
  const [search, setSearch] = useState('');

  const [selectedCategory, setSelectedCategory] =
    useState('All');

  const filteredIngredients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return ingredients.filter(item => {
      const matchesCategory =
        selectedCategory === 'All' ||
        item.category === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.tamilName.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom', 'left', 'right']}
    >
      <Stack.Screen
        options={{
          title: 'Ingredient Master',
          headerShown: true,
          headerTintColor: '#E56B35',
          headerStyle: {
            backgroundColor: '#FFFDF7',
          },
        }}
      />

      <Text style={styles.subtitle}>
        Explore all KitchenMate ingredients
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search English or Tamil..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
      />

      <View style={styles.categoryContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map(category => (
            <Pressable
              key={category}
              onPress={() =>
                setSelectedCategory(category)
              }
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.activeCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Text style={styles.resultCount}>
        {filteredIngredients.length} of{' '}
        {ingredients.length} ingredients
      </Text>

      <FlatList
        data={filteredIngredients}
        keyExtractor={item => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>
              {item.emoji}
            </Text>

            <Text style={styles.ingredientName}>
              {item.name}
            </Text>

            <Text style={styles.tamilName}>
              {item.tamilName}
            </Text>

            <Text style={styles.categoryLabel}>
              {item.category}
            </Text>

            {item.isStaple && (
              <View style={styles.stapleBadge}>
                <Text style={styles.stapleText}>
                  Pantry staple
                </Text>
              </View>
            )}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>
              No ingredients found
            </Text>
            <Text style={styles.subtitle}>
              Try a different search or category
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF7',
    paddingHorizontal: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginVertical: 12,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#222',
  },
  categoryContainer: {
    marginVertical: 16,
  },
  categoryList: {
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
  },
  activeCategory: {
    backgroundColor: '#E56B35',
  },
  categoryText: {
    color: '#555',
    fontWeight: '500',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  resultCount: {
    color: '#777',
    fontSize: 13,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 24,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    maxWidth: '50%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  emoji: {
    fontSize: 42,
    marginBottom: 4,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    textAlign: 'center',
  },
  tamilName: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  categoryLabel: {
    fontSize: 12,
    color: '#888',
  },
  stapleBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 4,
  },
  stapleText: {
    fontSize: 11,
    color: '#2E7D32',
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyEmoji: {
    fontSize: 42,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    color: '#333',
  },
});
