
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';


type Ingredient = {
  id: string;
  name: string;
  tamilName: string;
  category: string;
  emoji: string;
};

const categories = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Others'];

const ingredients: Ingredient[] = [
  { id: '1', name: 'Tomato', tamilName: 'தக்காளி', category: 'Vegetables', emoji: '🍅' },
  { id: '2', name: 'Onion', tamilName: 'வெங்காயம்', category: 'Vegetables', emoji: '🧅' },
  { id: '3', name: 'Carrot', tamilName: 'கேரட்', category: 'Vegetables', emoji: '🥕' },
  { id: '4', name: 'Potato', tamilName: 'உருளைக்கிழங்கு', category: 'Vegetables', emoji: '🥔' },
  { id: '5', name: 'Apple', tamilName: 'ஆப்பிள்', category: 'Fruits', emoji: '🍎' },
  { id: '6', name: 'Banana', tamilName: 'வாழைப்பழம்', category: 'Fruits', emoji: '🍌' },
  { id: '7', name: 'Milk', tamilName: 'பால்', category: 'Dairy', emoji: '🥛' },
  { id: '8', name: 'Cheese', tamilName: 'சீஸ்', category: 'Dairy', emoji: '🧀' },
  { id: '9', name: 'Bread', tamilName: 'பிரெட்', category: 'Others', emoji: '🍞' },
  { id: '10', name: 'Peanuts', tamilName: 'நிலக்கடலை', category: 'Others', emoji: '🥜' },
];

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const router = useRouter();

  const filteredIngredients = useMemo(() => {
    return ingredients.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        item.category === selectedCategory;

      const query = search.trim().toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.tamilName.includes(search.trim());

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const toggleIngredient = (id: string) => {
    setSelectedIngredients((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

 const findRecipes = () => {
  if (selectedIngredients.length === 0) {
    alert('Please select at least one ingredient.');
    return;
  }

  router.push({
    pathname: '/recipes',
    params: {
      ingredients: selectedIngredients.join(','),
    },
  });
};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF7" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>🍳 KitchenMate</Text>
            <Text style={styles.tagline}>
              Your ingredients. Your next meal.
            </Text>
          </View>
          <Text style={styles.profileIcon}>👤</Text>
        </View>

        {/* Welcome */}
        <View style={styles.welcomeSection}>
          <Text style={styles.heading}>
            What can we cook today?
          </Text>
          <Text style={styles.subHeading}>
            Select the ingredients available in your kitchen.
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search ingredients..."
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const active = selectedCategory === category;

            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryButton,
                  active && styles.activeCategory,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Ingredients */}
        <View style={styles.ingredientHeader}>
          <Text style={styles.sectionTitle}>Available ingredients</Text>
          <Text style={styles.selectedCount}>
            {selectedIngredients.length} selected
          </Text>
        </View>

        <View style={styles.ingredientGrid}>
          {filteredIngredients.map((item) => {
            const selected = selectedIngredients.includes(item.id);

            return (
              <Pressable
                key={item.id}
                onPress={() => toggleIngredient(item.id)}
                style={[
                  styles.ingredientCard,
                  selected && styles.selectedIngredientCard,
                ]}
              >
                <Text style={styles.ingredientEmoji}>{item.emoji}</Text>
                <Text style={styles.ingredientName}>{item.name}</Text>
                <Text style={styles.tamilName}>{item.tamilName}</Text>
                {selected && (
                  <Text style={styles.checkMark}>✓</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {filteredIngredients.length === 0 && (
          <Text style={styles.emptyText}>
            No ingredients found. Try another search.
          </Text>
        )}

        {/* Find Recipes */}
        <Pressable
          onPress={findRecipes}
          style={({ pressed }) => [
            styles.findButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.findButtonText}>
            Find Recipes ({selectedIngredients.length}) →
          </Text>
        </Pressable>

        <Text style={styles.footerText}>
          Cook something delicious with what you have ❤️
        </Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    fontSize: 23,
    fontWeight: '800',
    color: '#E56B35',
  },
  tagline: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  profileIcon: {
    fontSize: 25,
  },
  welcomeSection: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 25,
    fontWeight: '800',
    color: '#292929',
  },
  subHeading: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
    lineHeight: 21,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE5DD',
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 52,
    marginBottom: 25,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#292929',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#292929',
    marginBottom: 14,
  },
  categoryList: {
    gap: 10,
    paddingBottom: 25,
  },
  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: '#F1EEE8',
  },
  activeCategory: {
    backgroundColor: '#E56B35',
  },
  categoryText: {
    color: '#555',
    fontSize: 13,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  ingredientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedCount: {
    color: '#E56B35',
    fontSize: 13,
    fontWeight: '700',
  },
  ingredientGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  ingredientCard: {
    width: '48%',
    minHeight: 125,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEE9E1',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    position: 'relative',
  },
  selectedIngredientCard: {
    borderColor: '#E56B35',
    borderWidth: 2,
    backgroundColor: '#FFF4EC',
  },
  ingredientEmoji: {
    fontSize: 30,
    marginBottom: 7,
  },
  ingredientName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#292929',
  },
  tamilName: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  checkMark: {
    position: 'absolute',
    top: 7,
    right: 10,
    color: '#E56B35',
    fontSize: 17,
    fontWeight: '800',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    paddingVertical: 25,
  },
  findButton: {
    backgroundColor: '#E56B35',
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  findButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  footerText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 18,
  },
});
