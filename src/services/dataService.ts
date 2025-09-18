import { createClient } from '@sanity/client';

// Configuración del cliente de Sanity
const client = createClient({
  // DEBES REEMPLAZAR ESTOS VALORES
  // Búscalos en tu proyecto en sanity.io/manage
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'vc81jfub', 
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: '2024-07-15', // Usa una fecha reciente
  useCdn: true, // `false` si quieres datos frescos siempre, `true` para cache
});

/**
 * Obtiene todas las categorías activas
 */
export const getCategories = async () => {
  const query = `*[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current
  }`;
  return client.fetch(query);
};

/**
 * Obtiene todos los productos activos con su categoría
 */
export const getProducts = async () => {
  const query = `*[_type == "product" && status == 'active'] {
    _id,
    title,
    "slug": slug.current,
    price,
    sku,
    "imageUrl": images[0].asset->url,
    category->{
      _id,
      title,
      "slug": slug.current
    }
  }`;
  return client.fetch(query);
};

/**
 * Obtiene un solo producto por su slug
 * @param {string} slug - El slug del producto
 */
export const getProductBySlug = async (slug: string) => {
  const query = `*[_type == "product" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    price,
    sku,
    description,
    "imagesUrls": images[].asset->url,
    category->{
      _id,
      title,
      "slug": slug.current
    }
  }`;
  return client.fetch(query, { slug });
};

/**
 * Busca productos por un término de búsqueda. Si el término está vacío, devuelve todos los productos activos.
 * @param {string} searchTerm - El término a buscar en el título
 */
export const searchProducts = async (searchTerm: string) => {
  // Si no hay término de búsqueda, obtenemos todos los productos activos
  if (!searchTerm) {
    return getProducts();
  }

  const query = `*[_type == "product" && status == 'active' && title match $searchTerm] {
    _id,
    title,
    "slug": slug.current,
    price,
    "imageUrl": images[0].asset->url,
    category->{
      _id,
      title
    }
  }`;
  // Usamos `*` al final para buscar prefijos, ej: "libr" encontrará "libro"
  return client.fetch(query, { searchTerm: `${searchTerm}*` });
};