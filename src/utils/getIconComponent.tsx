import React from 'react';
import { Squares2X2Icon, ListBulletIcon } from '@heroicons/react/24/outline';

// Constantes para los nombres de los iconos, para evitar strings mágicos
export const ICON_SQUARES = 'ICON_SQUARES';
export const ICON_LIST_BULLET = 'ICON_LIST_BULLET';

/**
 * Devuelve un componente de icono basado en un nombre de icono.
 * @param iconName - El nombre del icono a renderizar.
 * @returns Un nodo de React o undefined.
 */
export const getIconComponent = (iconName?: string): React.ReactNode => {
  if (iconName === ICON_SQUARES) return <Squares2X2Icon className="w-4 h-4" />;
  if (iconName === ICON_LIST_BULLET) return <ListBulletIcon className="w-4 h-4" />;
  return undefined;
};
