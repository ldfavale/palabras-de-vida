import { useEffect, useState } from "react";
import { getProductBySlug } from "../services/dataService";
import type { SanityCategory } from "./useGetCategories";

// Tipo extendido para el detalle del producto
export interface SanityProductDetail {
  _id: string;
  title: string;
  slug: string;
  price: number;
  sku?: string; // Añadido el campo SKU
  description: any[]; // Tipo para Portable Text
  imagesUrls?: string[];
  category?: SanityCategory;
}

interface UseProductResult {
  product: SanityProductDetail | null;
  loading: boolean;
  error: Error | null;
}

function useGetProduct(slug: string | undefined): UseProductResult {
  const [product, setProduct] = useState<SanityProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      // No es un error, simplemente no hay slug para buscar
      setProduct(null);
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProductBySlug(slug);
        
        if (data) {
          setProduct(data);
        } else {
          setError(new Error('Product not found'));
          setProduct(null);
        }

      } catch (err) {
        setError(err as Error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  return { product, loading, error };
}

export default useGetProduct;