import React from 'react';
import { Menu, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/useAuth'; // Ajusta la ruta a tu hook

export const Navbar = () => {
  const { logout } = useAuth(); // Usamos la función de cerrar sesión

  return (
    <header className="h-12 bg-surface border-b border-gray-200 flex items-center justify-between px-4 z-10 sticky top-0">
      
      {/* SECCIÓN IZQUIERDA: Branding y Breadcrumbs */}
      <div className="flex items-center gap-6">
        {/* Título de Marca (Visible si se colapsa el sidebar, opcional) */}

        {/* Separador vertical */}
        <div className="h-6 w-px bg-gray-300 hidden md:block"></div>

        {/* Breadcrumbs (Ruta actual) */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="hover:text-primary cursor-pointer transition-colors">Inicio</span>
          <ChevronRight size={14} />
          <span className="font-medium text-primary">Dashboard</span>
        </div>
      </div>

      {/* SECCIÓN CENTRAL: Título de la página */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden lg:block">
        <h2 className="text-lg font-bold text-primary">Dashboard</h2>
      </div>

      {/* SECCIÓN DERECHA: Acciones y Perfil */}
      <div className="flex items-center gap-6">
        
        {/* Botón Menú Móvil (Solo visible en pantallas pequeñas) */}
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg lg:hidden">
            <Menu size={20} />
        </button>

<button 
    onClick={logout}
    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
    title="Cerrar sesión"
>
    <LogOut size={16} />
    <span className="hidden md:inline">Salir</span>
</button>
      </div>

    </header>
  );
};