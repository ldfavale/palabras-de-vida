import { NavLink } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import clsx from 'clsx';
import type { SanityCategory } from '../hooks/useGetCategories';

interface CategoryCardProps {
  category: SanityCategory;
  index: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    delay: index * 100, // Retraso escalonado
  });

  // TODO: Implementar filtro por categoría en ShoppingPage
  // Por ahora, el link no filtrará, solo llevará a la tienda.
  return (
    <NavLink
      to={`/tienda`}
      ref={ref}
      className={clsx(
        "relative flex flex-col items-center justify-center p-6 rounded-lg shadow-lg transition-all duration-700 ease-out transform",
        "hover:scale-105 hover:shadow-xl",
        "h-64 w-64 lg:h-64 lg:w-64 xl:h-72 xl:w-72 2xl:h-80 2xl:w-80",
        "bg-gray-200", // Color de fondo genérico
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <h3 className='text-2xl mt-4 text-gray-800 font-bold text-center font-graphik uppercase'>{category.title}</h3>
    </NavLink>
  );
};

export default CategoryCard;
