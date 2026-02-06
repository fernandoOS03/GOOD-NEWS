import React, { useState } from 'react';
import { useAuth } from '../context/useAuth.jsx';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, KeyRound, Mail, ShieldCheck } from 'lucide-react'; // Iconos para darle vida

export const LoginPage = () => {
    const { login, loading, error } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [contrasenia, setContrasenia] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, contrasenia);
        if (success) {
            navigate('/admin', { replace: true });
        }
    };

    return (
        // 1. Contenedor Principal (Usa tu color de fondo semántico)
        <div className="min-h-screen bg-background flex items-center justify-center p-4 font-sans">
            
            {/* 2. Tarjeta Flotante (Grid de 2 columnas) */}
            <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-surface rounded-2xl shadow-2xl overflow-hidden min-h-[300px]">
                
                {/* --- LADO IZQUIERDO (Branding - Color Primary) --- */}
                {/* 'hidden lg:flex' lo oculta en móviles */}
                <div className="hidden lg:flex flex-col justify-between bg-primary p-8 text-white relative">
                    {/* Elemento decorativo de fondo (opcional) */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <ShieldCheck className="w-8 h-8 text-brand" /> {/* Icono en naranja (Brand) */}
                            <h3 className="text-2xl font-bold tracking-wide">Good News</h3>
                        </div>

                        <p className="text-gray-400 text-sm">
                           Panel de administración para gestionar noticias, eventos y testimonios. 
                        </p>
                    </div>

                    {/* Espacio para la imagen decorativa del dashboard 
                    <div className="relative z-10 mt-8 rounded-xl bg-white/5 border border-white/10 p-4 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                        {/* Aquí simulamos la imagen del dashboard con un div, puedes poner una <img> real luego 
                        <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                            <span className="text-gray-500 text-sm">Vista previa del Dashboard</span>
                        </div>
                    </div>*/}

                    <div className="relative z-10 text-xs text-gray-500 mt-8">
                        Acceso restringido. Si olvidaste tus credenciales, utiliza la opción de cambio de contraseña o contacta al administrador. 
                    </div>
                </div>

                {/* --- LADO DERECHO (Formulario - Color Surface) --- */}
                <div className="p-8 md:p-8 flex flex-col justify-center bg-surface">
                    <div className="max-w-md w-full mx-auto">
                        
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Iniciar Sesión</h2>
                            <p className="text-gray-500 text-sm">Ingresa tus credenciales para acceder  al panel de Good News.</p>
                        </div>

                        {/* Error Alert */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-lg">
                                <p className="font-bold">Error de acceso</p>
                                <p>{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Email Input */}
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-700 block">
                                    Correo Electrónico
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        id="email"
                                        type="email"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition-all placeholder:text-gray-400 text-gray-800"
                                        placeholder="nombre@buenasnuevas.org"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label htmlFor="password" name="password" className="text-sm font-medium text-gray-700">
                                        Contraseña
                                    </label>
                                    <a href="#" className="text-sm text-primary font-medium hover:text-brand transition-colors">
                                        ¿Olvidaste tu contraseña?
                                    </a>
                                </div>
                                <div className="relative">
                                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        id="password"
                                        type="password"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition-all placeholder:text-gray-400 text-gray-800"
                                        placeholder="••••••••"
                                        value={contrasenia}
                                        onChange={(e) => setContrasenia(e.target.value)}
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Submit Button (Primary) */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary hover:bg-gray-900 text-white font-bold py-2 rounded-full transition-all duration-200 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Verificando...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Ingresar</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                         {/* Botón Secundario (Cambiar contraseña) */}
                         <div className="mt-2">
                            <button 
                                type="button"
                                className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-full transition-colors text-sm flex items-center justify-center gap-2"
                            >
                                <KeyRound className="w-4 h-4" />
                                Cambiar contraseña
                            </button>
                         </div>

                         <div className="flex items-center justify-between mt-4 gap-2">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                            <input type="checkbox" id="remember" />
                            <label htmlFor="remember">Mantener sesión iniciada en este dispositivo</label>
                            </div>
                           <p className="text-sm text-gray-500">© 2024 Good News · Panel administrativo</p>
                            </div>

                    </div>
                </div>
            </div>
        </div>
    );
};