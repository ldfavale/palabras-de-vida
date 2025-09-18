import { useCallback, useEffect, useState } from "react";
import { getProducts, searchProducts } from "../services/dataService";
import type { SanityProduct } from "./useGetProducts";

interface UseSearchProductsResult {
  products: SanityProduct[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export interface UseSearchProductsParams {
  searchTerm: string;
}

function useSearchProducts({ searchTerm }: UseSearchProductsParams): UseSearchProductsResult {
  const [products, setProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [refetchIndex, setRefetchIndex] = useState(0);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let resultData;
      if (!searchTerm) {
        // Si no hay término de búsqueda, trae todos los productos
        resultData = await getProducts();
      } else {
        // Si hay término de búsqueda, busca
        resultData = await searchProducts(searchTerm);
      }
      setProducts(resultData || []);
    } catch (err) {
      setError(err as Error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, refetchIndex]);

  const refetch = useCallback(() => {
    setRefetchIndex((prev) => prev + 1);
  }, []);

  return {
    products,
    loading,
    error,
    refetch,
  };
}

export default useSearchProducts;