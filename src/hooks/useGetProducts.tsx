import { useEffect, useState } from "react";
import { getProducts } from "../services/dataService";
import type { SanityCategory } from "./useGetCategories";

// Definimos el tipo para un producto de Sanity
export interface SanityProduct {
  _id: string;
  title: string;
  slug: string;
  price: number;
  sku?: string; // Añadido el campo SKU
  imageUrl?: string;
  category?: SanityCategory;
}

interface UseProductsResult {
  products: SanityProduct[];
  loading: boolean;
  error: Error | null;
}

function useGetProducts(): UseProductsResult {
  const [products, setProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProducts();
        setProducts(data || []);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
}

export default useGetProducts;
