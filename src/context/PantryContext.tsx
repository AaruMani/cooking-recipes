
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from 'react';

import {
    loadPantry,
    savePantry,
} from '../storage/pantryStorage';

import { ingredientMap } from '../data/ingredients';

type PantryContextValue = {
  ingredientIds: string[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  addIngredient: (id: string) => void;
  removeIngredient: (id: string) => void;
  clearPantry: () => void;
  retryLoad: () => Promise<void>;
  retrySave: () => void;
};

const PantryContext =
  createContext<PantryContextValue | undefined>(
    undefined
  );

export function PantryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [ingredientIds, setIngredientIds] =
    useState<string[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [saveVersion, setSaveVersion] = useState(0);

  const writeQueue = useRef<Promise<void>>(
    Promise.resolve()
  );

  const latestWrite = useRef(0);

  const retryLoad = useCallback(async () => {
    setIsLoading(true);
    setHydrated(false);
    setError(null);

    try {
      const savedIds = await loadPantry();

      setIngredientIds(savedIds);
      setHydrated(true);
    } catch {
      setError('Unable to load your kitchen.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void retryLoad();
  }, [retryLoad]);

  useEffect(() => {
    if (!hydrated) return;

    const version = ++latestWrite.current;
    const snapshot = [...ingredientIds];

    setIsSaving(true);

    writeQueue.current = writeQueue.current
      .catch(() => undefined)
      .then(() => savePantry(snapshot))
      .then(() => {
        if (version === latestWrite.current) {
          setError(null);
          setIsSaving(false);
        }
      })
      .catch(() => {
        if (version === latestWrite.current) {
          setError('Unable to save your kitchen.');
          setIsSaving(false);
        }
      });
  }, [ingredientIds, hydrated, saveVersion]);

  function addIngredient(id: string) {
    if (!hydrated || !ingredientMap.has(id)) {
      return;
    }

    setIngredientIds(previous =>
      previous.includes(id)
        ? previous
        : [...previous, id]
    );
  }

  function removeIngredient(id: string) {
    if (!hydrated) return;

    setIngredientIds(previous =>
      previous.filter(item => item !== id)
    );
  }

  function clearPantry() {
    if (!hydrated) return;

    setIngredientIds([]);
  }

  function retrySave() {
    if (!hydrated) return;

    setSaveVersion(previous => previous + 1);
  }

  return (
    <PantryContext.Provider
      value={{
        ingredientIds,
        isLoading,
        isSaving,
        error,
        addIngredient,
        removeIngredient,
        clearPantry,
        retryLoad,
        retrySave,
      }}
    >
      {children}
    </PantryContext.Provider>
  );
}

export function usePantry() {
  const context = useContext(PantryContext);

  if (!context) {
    throw new Error(
      'usePantry must be used inside PantryProvider'
    );
  }

  return context;
}
