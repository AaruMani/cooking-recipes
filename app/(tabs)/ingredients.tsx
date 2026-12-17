
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../src/context/LanguageContext';
import { localizedIngredientName, secondaryIngredientName } from '../../src/utils/localizedContent';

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



import {
  categories,
  ingredients,
} from '../../src/data/ingredients';

export default function IngredientMasterScreen() {
  const { t } = useTranslation();
  const { language } = useLanguage();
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

      <Text style={styles.subtitle}>
        {t('ingredients.subtitle')}
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder={t('ingredients.searchPlaceholder')}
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
                  {t(`categories.${category}`)}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Text style={styles.resultCount}>
        {t('ingredients.resultCount', { shown: filteredIngredients.length, total: ingredients.length })}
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
              {localizedIngredientName(item, language)}
            </Text>

            <Text style={styles.tamilName}>
              {secondaryIngredientName(item, language)}
            </Text>

            <Text style={styles.categoryLabel}>
              {item.category}
            </Text>

            {item.isStaple && (
              <View style={styles.stapleBadge}>
                <Text style={styles.stapleText}>
                  {t('ingredients.staple')}
                </Text>
              </View>
            )}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>
              {t('ingredients.empty')}
            </Text>
            <Text style={styles.subtitle}>
              {t('ingredients.tryAgain')}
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



