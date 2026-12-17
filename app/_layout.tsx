import { Stack } from 'expo-router';
import { PantryProvider } from '../src/context/PantryContext';
export default function RootLayout() { return <PantryProvider><Stack><Stack.Screen name="(tabs)" options={{ headerShown: false }} /><Stack.Screen name="recipes" options={{ title: 'Recipe Results' }} /><Stack.Screen name="recipe-details/[id]" options={{ headerShown: false }} /></Stack></PantryProvider>; }
