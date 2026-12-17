import { Stack } from 'expo-router';
import { PantryProvider } from '../src/context/PantryContext';
import { FavouritesProvider } from '../src/context/FavouritesContext';
export default function RootLayout() { return <PantryProvider><FavouritesProvider><Stack><Stack.Screen name="(tabs)" options={{ headerShown: false }} /><Stack.Screen name="recipes" options={{ title: 'Recipe Results' }} /><Stack.Screen name="recipe-details/[id]" options={{ headerShown: false }} /></Stack></FavouritesProvider></PantryProvider>; }
