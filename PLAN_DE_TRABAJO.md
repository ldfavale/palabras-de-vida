# Plan de Refactor Simplificado: De Amplify a Sanity (Solo Lectura)

## Objetivo
Reemplazar el backend de AWS Amplify por Sanity.io, enfocándose en una arquitectura de **solo lectura** para el frontend. Toda la gestión de contenido (crear, editar, eliminar) se realizará exclusivamente en el Sanity Studio. No se migrarán datos ni se implementará autenticación de usuarios.

---

### Fase 1: Configuración de Sanity y Definición de Contenido

- [x] **1.1: Crear el proyecto en Sanity.io:**
  - [x] Crear un nuevo proyecto desde el dashboard de `sanity.io`.

- [x] **1.2: Inicializar y Configurar el Sanity Studio:**
  - [x] En una carpeta dedicada, ejecutar `npm create sanity@latest` para crear el Studio.
  - [x] Definir los esquemas de contenido básicos en la carpeta `schemas/`:
    - `product.ts`: Para los productos.
    - `category.ts`: Para las categorías.
  - [x] Importar los esquemas en `sanity.config.ts`.

- [x] **1.3: Desplegar el Sanity Studio:**
  - [x] Ejecutar `sanity deploy` para tener un entorno de gestión de contenido funcional en la nube.
  - [x] **Acción Manual:** Cargar algunos productos y categorías de prueba directamente en el Studio desplegado.

---

### Fase 2: Refactor del Frontend y Limpieza de Código

- [x] **2.1: Eliminar Código Obsoleto de Amplify y Auth:**
  - [x] **Hooks:** Eliminar `useCreateCategory`, `useCreateProducts`, `useDeleteProduct`, `useAuth`.
  - [x] **Componentes:** Eliminar todos los componentes relacionados con autenticación y formularios de escritura.
  - [x] **Páginas:** Eliminar las páginas de autenticación y creación.
  - [x] **Rutas Protegidas:** Eliminar `ProtectedRoute` y `RedirectIfAuthenticated`.

- [x] **2.2: Implementar el Servicio de Sanity:**
  - [x] Instalar el cliente de Sanity: `npm install @sanity/client`.
  - [x] Crear `src/services/sanityService.ts` para configurar el cliente y centralizar todas las consultas GROQ.

- [x] **2.3: Refactorizar Hooks y Componentes de Lectura:**
  - [x] Reescribir los hooks `useGetCategories`, `useGetProduct`, `useGetProducts`, `useSearchProducts` para que usen `sanityService` y consultas GROQ.
  - [x] Adaptar los componentes (`ShoppingPage`, `ProductDetail`, `ShopItem`, etc.) a la nueva estructura de datos que devuelve Sanity.

---

### Fase 3: Despliegue y Limpieza Final

- [x] **3.1: Configurar Variables de Entorno y CORS:**
  - [x] En Netlify/Vercel, añadir las variables para Sanity: `VITE_SANITY_PROJECT_ID` y `VITE_SANITY_DATASET`.
  - [x] En Sanity, añadir los orígenes de CORS para `localhost` y el dominio de producción.

- [ ] **3.2: Desplegar y Probar:**
  - [ ] Hacer un despliegue de prueba en una rama de `staging` o `preview`.
  - [ ] Probar que la lectura de productos, categorías y la búsqueda funcionan correctamente.

- [ ] **3.3: Limpieza Final del Repositorio:**
  - [ ] Eliminar la carpeta `amplify/` y cualquier otro archivo de configuración de Amplify (`amplify_outputs.json`, etc.).
  - [ ] Confirmar que todos los archivos eliminados en el paso 2.1 han sido removidos del repositorio.

- [ ] **3.4: Decommission de AWS Amplify:**
  - [ ] **Acción destructiva:** Una vez verificado el nuevo despliegue, eliminar el stack de Amplify desde la consola de AWS para detener todos los costos asociados.