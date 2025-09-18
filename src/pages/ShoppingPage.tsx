import ShopItem from "../components/ShopItem";
import Sidebar from "../components/ShopSidebar";
import toast from "react-hot-toast";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ProductListSkeleton } from "../components/ProductListSkeleton";
import useSearchProducts from "../hooks/useSearchProducts";
import clsx from "clsx";
import { AdjustmentsHorizontalIcon, XMarkIcon } from "@heroicons/react/24/outline";
import useGetCategories from "../hooks/useGetCategories";
import FilterPanel from "../components/FilterPanel";
import MobileFilter from "../components/MobileFilter";
import { ICON_LIST_BULLET, ICON_SQUARES } from "../utils/getIconComponent";

// Constantes para los tipos de filtro y valores por defecto
const FILTER_TYPE_CATEGORY = 'category';
const FILTER_TYPE_LAYOUT = 'layout';
const DEFAULT_CATEGORY = 'all';
const LAYOUT_STYLE_GRID = 'grid';

// Interfaces para la configuración del sidebar
export interface SidebarItemData {
  label: string;
  value: string;
  iconName?: string;
}

export interface SidebarSectionConfig {
  key: string;
  title: string;
  items: SidebarItemData[];
  filterType: string;
}

export interface ActiveFilters {
  [key: string]: string;
}

function ShoppingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileFilterOpen, setMobileFilterOpen] = useState(false);
  
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
    [FILTER_TYPE_CATEGORY]: DEFAULT_CATEGORY,
    [FILTER_TYPE_LAYOUT]: LAYOUT_STYLE_GRID,
  });

  // Hooks para obtener los datos de Sanity
  const { products, loading, error } = useSearchProducts({ searchTerm });
  const { categories, loading: loadingCategories, error: errorCategories } = useGetCategories();

  // Lógica de filtrado en el frontend
  const displayedProducts = useMemo(() => {
    const categoryFilter = activeFilters[FILTER_TYPE_CATEGORY];
    if (categoryFilter === DEFAULT_CATEGORY) {
      return products;
    }
    return products.filter(p => p.category?.slug === categoryFilter);
  }, [products, activeFilters]);

  const handleFilterChange = useCallback((filterType: string, value: string) => {
    setActiveFilters(prev => ({ ...prev, [filterType]: value }));
  }, []);

  const handleSearch = useCallback((newSearchTerm: string) => {
    setSearchTerm(newSearchTerm);
  }, []);

  useEffect(() => {
    const errorMessage = error?.message || errorCategories?.message;
    if (errorMessage) {
      toast.error(`Error: ${errorMessage}`);
    }
  }, [error, errorCategories]);

  // Construcción de la configuración del Sidebar
  const sidebarSectionsConfig = useMemo((): SidebarSectionConfig[] => {
    const categoryItems: SidebarItemData[] = categories?.map(cat => ({ label: cat.title, value: cat.slug })) || [];
    return [
      {
        key: FILTER_TYPE_CATEGORY,
        title: 'Categorías',
        items: [{ label: 'Todas', value: DEFAULT_CATEGORY }, ...categoryItems],
        filterType: FILTER_TYPE_CATEGORY,
      },
      {
        key: FILTER_TYPE_LAYOUT,
        title: 'Vista',
        items: [
          { label: 'Grilla', value: LAYOUT_STYLE_GRID, iconName: ICON_SQUARES },
          { label: 'Lista', value: 'list', iconName: ICON_LIST_BULLET },
        ],
        filterType: FILTER_TYPE_LAYOUT,
      },
    ];
  }, [categories]);

  return (
    <div className="flex justify-center w-full">
      <div className="sm:flex flex-1 sm:flex-row sm:justify-center w-full lg:max-w-6xl ">
        <Sidebar>
          <FilterPanel
            searchTerm={searchTerm}
            onSearch={handleSearch}
            loadingCategories={loadingCategories}
            sidebarSectionsConfig={sidebarSectionsConfig}
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
          />
        </Sidebar>

        <main id="product-list-container" className="flex-col p-4 md:pt-6 mt-28 flex-1">
          <div className="lg:hidden mb-4">
             <h1 className="text-2xl font-bold">Tienda</h1>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setMobileFilterOpen(prev => !prev)}
              className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-lg"
            >
              {isMobileFilterOpen ? <XMarkIcon className="h-7 w-7" /> : <AdjustmentsHorizontalIcon className="h-7 w-7" />}
            </button>
          </div>

          {loading && <ProductListSkeleton count={9} />}
          {!loading && error && <div className="p-4 text-center text-red-500">Error al cargar productos.</div>}
          {!loading && !error && displayedProducts.length === 0 && (
            <div className="p-4 text-center text-gray-500">No se encontraron productos.</div>
          )}
          {!loading && !error && displayedProducts.length > 0 && (
            <div className={clsx(
              "grid gap-4 md:gap-6 flex-1",
              activeFilters[FILTER_TYPE_LAYOUT] === LAYOUT_STYLE_GRID
                ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                : "grid-cols-1"
            )}>
              {displayedProducts.map((p) => (
                <ShopItem key={p._id} product={p} layout={activeFilters[FILTER_TYPE_LAYOUT]} />
              ))}
            </div>
          )}
        </main>

        <MobileFilter 
          isOpen={isMobileFilterOpen}
          onClose={() => setMobileFilterOpen(false)}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          activeFilters={activeFilters}
          searchTerm={searchTerm}
          sidebarSectionsConfig={sidebarSectionsConfig}
          loadingCategories={loadingCategories}
        />
      </div>
    </div>
  );
}

export default ShoppingPage;
