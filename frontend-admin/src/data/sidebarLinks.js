import { Calendar, FileText, Home, LogOut, MapPin, Star, Users } from "lucide-react";

export const sidebarLinks = [
    //---------------------------------------
    // Seccion Principal
    //---------------------------------------
    {
        name: 'Dashboard',
        icon: Home,
        path: 'dashboard',
        roles: ['super_admin', 'admin', 'editor'],
    },

    //---------------------------------------
    // Sección Administracion de contenido
    //---------------------------------------
    {
        name: 'Noticias',
        icon: FileText,
        path: 'noticias',
        roles: ['super_admin', 'admin', 'editor'],
    },

    {
        name: 'Eventos',
        icon: Calendar,
        path: 'eventos',
        roles: ['super_admin', 'admin'],
    },

    {
        name: 'Testimmonios',
        icon: Star,
        path: 'testimonios',
        roles: ['super_admin', 'admin', 'editor'],
    },

    //---------------------------------------
    // Sección de configuracion del sistema
    //---------------------------------------
    {
        name: 'Usuarios y Roles',
        icon: Users,
        path: 'users',
        roles: ['super_admin'],
    },

    {
        name: 'Sedes',
        icon: MapPin,
        path: 'sedes',
        roles: ['super_admin', 'admin'],
    },
    {
        name: 'Cerrar sesion',
        icon: LogOut,
        path: 'logout',
        roles: ['super_admin', 'admin', 'editor'],
    }
];

//Enlace de cerrar sesion, siempre visible para todos 
export const LogoutLink = {
    name: 'Cerrar sesion',
    icon: LogOut,
    action: 'logout'
};
