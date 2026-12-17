
export type Ingredient = {
  id: string;
  name: string;
  tamilName: string;
  category: string;
  emoji: string;
  isStaple?: boolean;
};

export const ingredients: Ingredient[] = [
  {
    id: '1',
    name: 'Tomato',
    tamilName: 'தக்காளி',
    category: 'Vegetables',
    emoji: '🍅',
  },
  {
    id: '2',
    name: 'Onion',
    tamilName: 'வெங்காயம்',
    category: 'Vegetables',
    emoji: '🧅',
  },
  {
    id: '3',
    name: 'Carrot',
    tamilName: 'கேரட்',
    category: 'Vegetables',
    emoji: '🥕',
  },
  {
    id: '4',
    name: 'Potato',
    tamilName: 'உருளைக்கிழங்கு',
    category: 'Vegetables',
    emoji: '🥔',
  },
  {
    id: '5',
    name: 'Apple',
    tamilName: 'ஆப்பிள்',
    category: 'Fruits',
    emoji: '🍎',
  },
  {
    id: '6',
    name: 'Banana',
    tamilName: 'வாழைப்பழம்',
    category: 'Fruits',
    emoji: '🍌',
  },
  {
    id: '7',
    name: 'Milk',
    tamilName: 'பால்',
    category: 'Dairy',
    emoji: '🥛',
  },
  {
    id: '8',
    name: 'Cheese',
    tamilName: 'சீஸ்',
    category: 'Dairy',
    emoji: '🧀',
  },
  {
    id: '9',
    name: 'Bread',
    tamilName: 'பிரெட்',
    category: 'Others',
    emoji: '🍞',
  },
  {
    id: '10',
    name: 'Peanuts',
    tamilName: 'நிலக்கடலை',
    category: 'Others',
    emoji: '🥜',
  },
  {
    id: '11',
    name: 'Dosa batter',
    tamilName: 'தோசை மாவு',
    category: 'Others',
    emoji: '🥣',
  },
  {
    id: '12',
    name: 'Oil',
    tamilName: 'எண்ணெய்',
    category: 'Pantry',
    emoji: '🫗',
    isStaple: true,
  },
  {
    id: '13',
    name: 'Salt',
    tamilName: 'உப்பு',
    category: 'Pantry',
    emoji: '🧂',
    isStaple: true,
  },
  {
    id: '14',
    name: 'Chilli powder',
    tamilName: 'மிளகாய்த்தூள்',
    category: 'Pantry',
    emoji: '🌶️',
  },
  {
    id: '15',
    name: 'Water',
    tamilName: 'தண்ணீர்',
    category: 'Pantry',
    emoji: '💧',
    isStaple: true,
  },
];

export const categories = [
  'All',
  ...new Set(
    ingredients.map(item => item.category)
  ),
];

export const ingredientMap = new Map(
  ingredients.map(item => [item.id, item])
);

export const getIngredientById = (id: string) =>
  ingredientMap.get(id);
