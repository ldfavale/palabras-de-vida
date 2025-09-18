import dotenv from 'dotenv';
dotenv.config();

// seed-sanity.js
import { createClient } from '@sanity/client';
import fetch from 'node-fetch';

// --- Configuración ---
// Asegúrate de tener estas variables en un archivo .env o configurarlas directamente
// Necesitas un token con permisos de escritura. Créalo en sanity.io/manage
const projectId = process.env.SANITY_PROJECT_ID || 'vc81jfub';
const dataset = process.env.SANITY_DATASET || 'production';
const apiVersion = '2024-07-16';
const token = process.env.SANITY_WRITE_TOKEN; // ¡MUY IMPORTANTE!

if (!token) {
  console.error('Error: El token de escritura de Sanity (SANITY_WRITE_TOKEN) es requerido.');
  console.error('Puedes generar uno en https://sanity.io/manage/project/%s/api#tokens', projectId);
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false, // Requerido para operaciones de escritura
});

const FAKE_STORE_API_URL = 'https://fakestoreapi.com/products';

/**
 * Sube una imagen desde una URL al asset pipeline de Sanity
 * @param {string} url La URL de la imagen a subir
 * @returns {Promise<object>} Referencia al asset de la imagen en Sanity
 */
async function uploadImageFromUrl(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const imageBuffer = await response.buffer();
    
    console.log(`  Subiendo imagen desde ${url}...`);
    const asset = await client.assets.upload('image', imageBuffer, {
      filename: url.split('/').pop(),
    });

    return {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: asset._id,
      },
    };
  } catch (error) {
    console.warn(`  No se pudo subir la imagen ${url}:`, error.message);
    return null;
  }
}


async function seed() {
  console.log('--- Iniciando el script de seeding para Sanity ---');

  const sanitizeForId = (str) =>
    str
      .toLowerCase()
      .replace(/'/g, '') // Eliminar apóstrofes
      .replace(/\s+/g, '-') // Reemplazar espacios con guiones
      .replace(/[^a-z0-9-]/g, ''); // Eliminar otros caracteres no válidos

  // 1. Obtener productos de la API pública
  console.log(`1. Obteniendo productos desde ${FAKE_STORE_API_URL}...`);
  const response = await fetch(FAKE_STORE_API_URL);
  const productsFromApi = await response.json();
  console.log(`   Se encontraron ${productsFromApi.length} productos.`);

  // 2. Extraer, transformar y crear categorías
  console.log('\n2. Procesando y creando categorías...');
  const categories = [...new Set(productsFromApi.map(p => p.category))];
  const categoryTransaction = client.transaction();

  categories.forEach(categoryTitle => {
    const sanitizedTitle = sanitizeForId(categoryTitle);
    const categoryId = `category-${sanitizedTitle}`;
    const categoryDoc = {
      _id: categoryId,
      _type: 'category',
      title: categoryTitle.charAt(0).toUpperCase() + categoryTitle.slice(1),
      slug: { _type: 'slug', current: sanitizedTitle },
    };
    categoryTransaction.createIfNotExists(categoryDoc);
  });

  await categoryTransaction.commit();
  console.log(`   Se crearon o verificaron ${categories.length} categorías.`);

  // 3. Transformar y crear productos
  console.log('\n3. Procesando y creando productos (esto puede tardar)...');
  const productTransaction = client.transaction();

  for (const product of productsFromApi) {
    const sanitizedCategory = sanitizeForId(product.category);
    const categoryId = `category-${sanitizedCategory}`;
    const productId = `product-${product.id}`;
    
    // Subir la imagen del producto
    const imageAsset = await uploadImageFromUrl(product.image);

    const sanitizedTitle = sanitizeForId(product.title);
    const productDoc = {
      _id: productId,
      _type: 'product',
      title: product.title,
      slug: { _type: 'slug', current: sanitizedTitle.slice(0, 95) },
      price: product.price,
      description: [
        {
          _type: 'block',
          children: [{ _type: 'span', text: product.description }],
        },
      ],
      sku: `FS-${product.id}`,
      status: 'active',
      category: {
        _type: 'reference',
        _ref: categoryId,
      },
      // Solo añadir el array de imágenes si la subida fue exitosa
      ...(imageAsset && { images: [imageAsset] }),
    };
    productTransaction.createIfNotExists(productDoc);
  }

  await productTransaction.commit();
  console.log(`   Se crearon o verificaron ${productsFromApi.length} productos.`);

  console.log('\n--- ✅ Seeding completado --- ');
}

seed().catch(err => {
  console.error('\n--- ❌ Error durante el seeding ---');
  console.error(err);
  process.exit(1);
});
