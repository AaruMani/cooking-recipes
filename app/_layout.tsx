import { Stack } from 'expo-router';
import { PantryProvider } from '../src/context/PantryContext';
import { FavouritesProvider } from '../src/context/FavouritesContext';
import { LanguageProvider } from '../src/context/LanguageContext';
import { useTranslation } from 'react-i18next';
import '../src/i18n';
function RootNavigator() { const { t } = useTranslation(); return <Stack><Stack.Screen name="(tabs)" options={{ headerShown: false }} /><Stack.Screen name="recipes" options={{ title: t('recipes.title') }} /><Stack.Screen name="recipe-details/[id]" options={{ headerShown: false }} /></Stack>; }
export default function RootLayout() { return <LanguageProvider><PantryProvider><FavouritesProvider><RootNavigator /></FavouritesProvider></PantryProvider></LanguageProvider>; }
