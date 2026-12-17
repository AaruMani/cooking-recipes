import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { recipes } from '../data/recipes';
import { loadFavourites, saveFavourites } from '../storage/favouritesStorage';

type FavouritesContextValue = {
  favouriteIds: string[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  addFavourite: (recipeId: string) => void;
  removeFavourite: (recipeId: string) => void;
  toggleFavourite: (recipeId: string) => void;
  isFavourite: (recipeId: string) => boolean;
  clearFavourites: () => void;
  retryLoad: () => Promise<void>;
  retrySave: () => void;
};

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);
const recipeIds = new Set(recipes.map(recipe => recipe.id));

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveVersion, setSaveVersion] = useState(0);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());
  const latestWrite = useRef(0);
  const loadRequest = useRef(0);

  const retryLoad = useCallback(async () => {
    const request = ++loadRequest.current;
    setIsLoading(true);
    setHydrated(false);
    setError(null);

    try {
      const savedIds = await loadFavourites();
      if (request !== loadRequest.current) return;
      setFavouriteIds(savedIds);
      setHydrated(true);
    } catch {
      if (request === loadRequest.current) {
        setError('Unable to load your favourite recipes.');
      }
    } finally {
      if (request === loadRequest.current) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void retryLoad();
  }, [retryLoad]);

  useEffect(() => {
    if (!hydrated) return;

    const version = ++latestWrite.current;
    const snapshot = [...favouriteIds];
    setIsSaving(true);
    writeQueue.current = writeQueue.current
      .catch(() => undefined)
      .then(() => saveFavourites(snapshot))
      .then(() => {
        if (version === latestWrite.current) {
          setError(null);
          setIsSaving(false);
        }
      })
      .catch(() => {
        if (version === latestWrite.current) {
          setError('Unable to save your favourite recipes.');
          setIsSaving(false);
        }
      });
  }, [favouriteIds, hydrated, saveVersion]);

  const canMutate = hydrated && !isLoading && !error;

  const addFavourite = useCallback((recipeId: string) => {
    if (!canMutate || !recipeIds.has(recipeId)) return;
    setFavouriteIds(previous => previous.includes(recipeId) ? previous : [recipeId, ...previous]);
  }, [canMutate]);

  const removeFavourite = useCallback((recipeId: string) => {
    if (!canMutate) return;
    setFavouriteIds(previous => previous.filter(id => id !== recipeId));
  }, [canMutate]);

  const toggleFavourite = useCallback((recipeId: string) => {
    if (!canMutate || !recipeIds.has(recipeId)) return;
    setFavouriteIds(previous => previous.includes(recipeId)
      ? previous.filter(id => id !== recipeId)
      : [recipeId, ...previous]);
  }, [canMutate]);

  const isFavourite = useCallback((recipeId: string) => favouriteIds.includes(recipeId), [favouriteIds]);

  const clearFavourites = useCallback(() => {
    if (!canMutate) return;
    setFavouriteIds([]);
  }, [canMutate]);

  const retrySave = useCallback(() => {
    if (hydrated) setSaveVersion(previous => previous + 1);
  }, [hydrated]);

  return (
    <FavouritesContext.Provider value={{ favouriteIds, isLoading, isSaving, error, addFavourite, removeFavourite, toggleFavourite, isFavourite, clearFavourites, retryLoad, retrySave }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) throw new Error('useFavourites must be used inside FavouritesProvider');
  return context;
}
