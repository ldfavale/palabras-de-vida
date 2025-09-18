import { useEffect, useState, useCallback } from "react";
import { getCategories } from "../services/dataService";

// Definimos un tipo simple para la categoría de Sanity
export interface SanityCategory {
  _id: string;
  title: string;
  slug: string;
}

interface UseCategoriesResult {
  categories: SanityCategory[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

function useGetCategories(): UseCategoriesResult {
  const [categories, setCategories] = useState<SanityCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCategories(); // Sanity devuelve los datos directamente
      setCategories(data || []);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { categories, loading, error, refetch };
}

export default useGetCategories;