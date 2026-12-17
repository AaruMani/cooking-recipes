import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { Theme } from '../../constants/theme';
import { useFavourites } from '../../context/FavouritesContext';

type FavouriteButtonProps = {
  recipeId: string;
  size?: number;
  disabled?: boolean;
};

export function FavouriteButton({ recipeId, size = 24, disabled = false }: FavouriteButtonProps) {
  const { isFavourite, toggleFavourite, isLoading, error } = useFavourites();
  const saved = isFavourite(recipeId);
  const unavailable = disabled || isLoading || Boolean(error);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={saved ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: saved, disabled: unavailable }}
      disabled={unavailable}
      hitSlop={6}
      onPress={() => toggleFavourite(recipeId)}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, unavailable && styles.disabled]}
    >
      <Ionicons name={saved ? 'heart' : 'heart-outline'} size={size} color={saved ? Theme.colors.primary : Theme.colors.inactive} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  disabled: { opacity: 0.45 },
});
