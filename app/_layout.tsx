import { Stack } from 'expo-router';

import {
    PantryProvider,
} from '../src/context/PantryContext';

export default function RootLayout() {
  return (
    <PantryProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ingredients"
          options={{ title: 'Ingredient Master' }}
        />

        <Stack.Screen
          name="pantry"
          options={{ title: 'My Kitchen' }}
        />

        <Stack.Screen
          name="recipes"
          options={{ title: 'Recipe Results' }}
        />

        <Stack.Screen
          name="recipe-details/[id]"
          options={{ headerShown: false }}
        />
      </Stack>
    </PantryProvider>
  );
}