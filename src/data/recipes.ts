
export type CookingStep = {
  title: string;
  description: string;
  tamilTitle?: string;
  tamilDescription?: string;
};

export type IngredientRole =
  | 'main'
  | 'supporting'
  | 'staple'
  | 'optional';

export type RecipeIngredient = {
  id: string;
  name: string;
  tamilName: string;
  quantity: string;
  tamilQuantity?: string;
  role?: IngredientRole;
};

export type Recipe = {
  id: string;
  name: string;
  tamilName: string;
  emoji: string;
  description: string;
  tamilDescription?: string;
  prepTime: number;
  cookingTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: RecipeIngredient[];
  steps: CookingStep[];
};

export const recipes: Recipe[] = [
  {
    id: '101',
    name: 'Tomato Onion Dosa',
    tamilName: 'தக்காளி வெங்காய தோசை',
    emoji: '🥞',
    description:
      'A delicious South Indian dosa topped with fresh tomato and onion.',
    prepTime: 10,
    cookingTime: 15,
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      {
        id: '1',
        name: 'Tomato',
        tamilName: 'தக்காளி',
        quantity: '1 medium',
      },
      {
        id: '2',
        name: 'Onion',
        tamilName: 'வெங்காயம்',
        quantity: '1 medium',
      },
      {
        id: '11',
        name: 'Dosa batter',
        tamilName: 'தோசை மாவு',
        quantity: '2 cups',
      },
      {
        id: '12',
        name: 'Oil',
        tamilName: 'எண்ணெய்',
        quantity: '2 tsp',
      },
      {
        id: '13',
        name: 'Salt',
        tamilName: 'உப்பு',
        quantity: 'To taste',
      },
    ],
    steps: [
      {
        title: 'Prepare ingredients',
        description: 'Finely chop the tomato and onion.',
      },
      {
        title: 'Heat the tawa',
        description:
          'Heat a dosa tawa over medium heat and lightly grease it.',
      },
      {
        title: 'Spread the batter',
        description:
          'Pour a ladle of dosa batter and spread it evenly.',
      },
      {
        title: 'Add toppings',
        description:
          'Sprinkle tomato, onion and a little salt over the dosa.',
      },
      {
        title: 'Cook and serve',
        description:
          'Drizzle oil around the edges and cook until the batter and toppings are cooked through. Repeat with remaining batter.',
      },
    ],
  },
  {
    id: '102',
    name: 'Tomato Potato Curry',
    tamilName: 'தக்காளி உருளைக்கிழங்கு கறி',
    emoji: '🍛',
    description: 'A simple curry suitable for chapati and rice.',
    prepTime: 10,
    cookingTime: 25,
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { id: '1', name: 'Tomato', tamilName: 'தக்காளி', quantity: '2 medium' },
      { id: '2', name: 'Onion', tamilName: 'வெங்காயம்', quantity: '1 medium' },
      { id: '4', name: 'Potato', tamilName: 'உருளைக்கிழங்கு', quantity: '2 medium' },
      { id: '12', name: 'Oil', tamilName: 'எண்ணெய்', quantity: '2 tbsp' },
      { id: '13', name: 'Salt', tamilName: 'உப்பு', quantity: 'To taste' },
      { id: '14', name: 'Chilli powder', tamilName: 'மிளகாய்த்தூள்', quantity: '1 tsp' },
      { id: '15', name: 'Water', tamilName: 'தண்ணீர்', quantity: '1 cup' },
    ],
    steps: [
      { title: 'Prepare vegetables', description: 'Chop onion and tomato. Peel and cube the potatoes.' },
      { title: 'Sauté onion', description: 'Heat oil in a pan and sauté onion until soft.' },
      { title: 'Add tomato and spices', description: 'Add tomato, chilli powder and salt. Cook until soft.' },
      { title: 'Cook potatoes', description: 'Add potatoes and water. Cover and simmer until potatoes are tender.' },
      { title: 'Serve', description: 'Adjust seasoning and serve warm.' },
    ],
  },
  {
    id: '103',
    name: 'Carrot Potato Fry',
    tamilName: 'கேரட் உருளைக்கிழங்கு பொரியல்',
    emoji: '🥕',
    description: 'A quick vegetable side dish.',
    prepTime: 10,
    cookingTime: 20,
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { id: '3', name: 'Carrot', tamilName: 'கேரட்', quantity: '2 medium' },
      { id: '4', name: 'Potato', tamilName: 'உருளைக்கிழங்கு', quantity: '2 medium' },
      { id: '12', name: 'Oil', tamilName: 'எண்ணெய்', quantity: '1 tbsp' },
      { id: '13', name: 'Salt', tamilName: 'உப்பு', quantity: 'To taste' },
      { id: '14', name: 'Chilli powder', tamilName: 'மிளகாய்த்தூள்', quantity: '1/2 tsp' },
    ],
    steps: [
      { title: 'Chop vegetables', description: 'Wash, peel and dice carrot and potato into small cubes.' },
      { title: 'Heat oil', description: 'Heat oil in a frying pan.' },
      { title: 'Cook vegetables', description: 'Add vegetables, salt and chilli powder. Cover and cook on low to medium heat, stirring occasionally until tender.' },
      { title: 'Serve', description: 'Remove from heat and serve warm.' },
    ],
  },
  {
    id: '104',
    name: 'Apple Milk Smoothie',
    tamilName: 'ஆப்பிள் பால் ஸ்மூத்தி',
    emoji: '🥤',
    description: 'A quick and refreshing fruit drink.',
    prepTime: 5,
    cookingTime: 0,
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { id: '5', name: 'Apple', tamilName: 'ஆப்பிள்', quantity: '2 medium' },
      { id: '7', name: 'Milk', tamilName: 'பால்', quantity: '2 cups' },
    ],
    steps: [
      { title: 'Prepare apple', description: 'Wash, core and chop the apples.' },
      { title: 'Blend', description: 'Blend apples with chilled pasteurized milk until smooth.' },
      { title: 'Serve', description: 'Pour into glasses and serve immediately.' },
    ],
  },
  {
    id: '105',
    name: 'Bread Cheese Toast',
    tamilName: 'பிரெட் சீஸ் டோஸ்ட்',
    emoji: '🍞',
    description: 'A simple and tasty evening snack.',
    prepTime: 5,
    cookingTime: 10,
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { id: '8', name: 'Cheese', tamilName: 'சீஸ்', quantity: '2 slices' },
      { id: '9', name: 'Bread', tamilName: 'பிரெட்', quantity: '4 slices' },
    ],
    steps: [
      { title: 'Prepare bread', description: 'Place cheese between two slices of bread. Repeat for the second sandwich.' },
      { title: 'Toast', description: 'Toast both sides in a pan over medium-low heat until golden and the cheese melts.' },
      { title: 'Serve', description: 'Cut into halves and serve warm.' },
    ],
  },
];

export const getRecipeById = (id: string) =>
  recipes.find((recipe) => recipe.id === id);
