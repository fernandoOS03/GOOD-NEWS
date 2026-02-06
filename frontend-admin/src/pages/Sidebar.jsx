import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { sidebarLinks } from '../data/sidebarLinks'; // Asumo que aquí tienes tus datos
// Asegúrate de importar tus iconos necesarios aquí si no vienen dentro de sidebarLinks
import { ChevronLeft } from 'lucide-react'; // Ejemplo para el botón de colapsar

export const Sidebar = () => {
  // Usamos useLocation para saber en qué ruta estamos y "pintar" el activo
  const location = useLocation();

  return (
    // 1. CONTENEDOR PRINCIPAL
    // h-screen: Ocupa todo el alto.
    // w-64: Un ancho fijo estándar (256px).
    // bg-primary: Tu azul oscuro (#0B1220).
    // flex-col: Para apilar Header, Nav y Footer verticalmente.
    <aside className="h-screen w-64 bg-primary text-white flex flex-col font-sans border-r border-gray-800/50">
      
      {/* 2. HEADER (Logo y botón colapsar) */}
      <div className="h-16 flex items-center justify-between px-6 mb-4">
        <h1 className="text-lg font-bold tracking-tight">Good News</h1>
        <button className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <ChevronLeft size={20} />
        </button>
      </div>

      {/* 3. NAVEGACIÓN (Scrollable) 
          flex-1: Toma todo el espacio disponible empujando el footer hacia abajo.
          overflow-y-auto: Permite scroll si la pantalla es muy bajita.
      */}
      <nav className="flex-1 px-4 space-y-6 overflow-y-auto">
        
        {/* GRUPO 1: PRINCIPAL */}
        <div>
            {/* Texto de categoría estilo "label" */}
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Principal
            </p>
            {/* Filtramos o renderizamos manualmente los links de este grupo */}
            <ul className="space-y-1">
                {sidebarLinks.slice(0, 1).map((item) => (
                   <SidebarLink key={item.path} item={item} currentPath={location.pathname} />
                ))}
            </ul>
        </div>

        {/* GRUPO 2: ADMINISTRACIÓN DE CONTENIDO */}
        <div>
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Administración de Contenido
            </p>
            <ul className="space-y-1">
                {/* Asumiendo que estos son los siguientes en tu array */}
                {sidebarLinks.slice(1, 4).map((item) => (
                   <SidebarLink key={item.path} item={item} currentPath={location.pathname} />
                ))}
            </ul>
        </div>

        {/* GRUPO 3: CONFIGURACIÓN DE SISTEMA */}
        <div>
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Configuración de Sistema
            </p>
            <ul className="space-y-1">
                {sidebarLinks.slice(4).map((item) => (
                   <SidebarLink key={item.path} item={item} currentPath={location.pathname} />
                ))}
            </ul>
        </div>

      </nav>

      {/* 4. FOOTER (Perfil de Usuario) 
          mt-auto: Asegura que se quede pegado al fondo si el contenido es corto.
      */}
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 mb-2 px-2">Sesión activa</p>
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
            {/* Avatar con inicial */}
            <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-sm font-bold border-2 border-primary group-hover:border-gray-600 transition-colors">
                F
            </div>
            {/* Info Texto */}
            <div className="flex flex-col">
                <span className="text-sm font-medium text-white">Fernando</span>
                <span className="text-xs text-gray-400">Super Admin</span>
            </div>
        </div>
      </div>

    </aside>
  );
};

// COMPONENTE AUXILIAR PARA EL LINK INDIVIDUAL
// Esto ayuda a mantener el código limpio y manejar la lógica de "Activo"
const SidebarLink = ({ item, currentPath }) => {
    // Verificamos si la ruta actual coincide con el link
    const isActive = currentPath === item.path;

    return (
        <li>
            <Link
                to={item.path}
                className={`
                    relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive 
                        ? 'bg-white/10 text-white' // Estilo Activo: Fondo sutil + Texto blanco
                        : 'text-gray-400 hover:text-white hover:bg-white/5' // Estilo Inactivo: Texto gris
                    }
                `}
            >
                {/* Línea de acento naranja (Brand) solo si está activo */}
                {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-brand" />
                )}

                {/* Icono */}
                <item.icon size={20} className={isActive ? 'text-brand' : 'text-gray-400'} />
                
                {/* Texto */}
                <span>{item.name}</span>
            </Link>
        </li>
    );
};