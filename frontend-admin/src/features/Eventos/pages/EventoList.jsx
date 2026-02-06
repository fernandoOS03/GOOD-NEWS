import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus, Calendar, MapPin } from 'lucide-react';
import { useEventoList } from '../hooks/useEventoList';
import { EventoModal } from '../components/EventoModal';

export const EventosList = () => {
    // 2. USAMOS EL HOOK (Destructuramos lo que retornaste)
    const { eventos, 
            loading, 
            handleDelete, 
            setIsModalOpen, 
            setEventoSeleccionado,
            isModalOpen,
            eventoSeleccionado
          
    } = useEventoList();

    if (loading) return <div className="p-10 text-center">Cargando eventos...</div>;

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Gestión de Eventos</h2>
                
                {/* Botón Crear 
                <Link 
                    to="/admin/eventos/create" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
                >
                    <Plus size={20} />
                    Nuevo Evento
                </Link>
                */}

                <button 
                onClick = {() => {setIsModalOpen(true); setEventoSeleccionado(null);}}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors">
                    <Plus size={20} />
                    Nuevo Evento
                </button>

            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                            <th className="py-3 px-6">Imagen</th>
                            <th className="py-3 px-6">Título</th>
                            <th className="py-3 px-6">Fecha / Lugar</th>
                            <th className="py-3 px-6 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {eventos.map((evento) => (
                            <tr key={evento.id} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="py-3 px-6 text-left">
                                    {/* Muestra la imagen. Si no hay, pone una gris por defecto */}
                                    <img 
                                        src={evento.imgEvento || 'https://via.placeholder.com/150'} 
                                        alt={evento.titulo} 
                                        className="w-12 h-12 rounded object-cover border"
                                    />
                                </td>
                                <td className="py-3 px-6 text-left font-medium">
                                    {evento.titulo}
                                </td>
                                <td className="py-3 px-6 text-left">
                                    <div className="flex flex-col text-xs text-gray-500 gap-1">
                                        <span className="flex items-center gap-1">
                                            <Calendar size={12}/> {evento.fechaInicio}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin size={12}/> {evento.lugar}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-3 px-6 text-center">
                                    <div className="flex item-center justify-center gap-4">
                                        {/* Botón Editar (Solo redirige por ahora) 
                                        <Link to={`/admin/eventos/editar/${evento.id}`}>
                                            <Edit size={18} className="text-blue-500 hover:text-blue-700 cursor-pointer" />
                                        </Link>
                                        */}

                                        <button onClick = {() => {setIsModalOpen(true); setEventoSeleccionado(evento);}}>
                                            <Edit size={18} className="text-blue-500 hover:text-blue-700 cursor-pointer" />
                                        </button>
                                        
                                        {/* Botón Eliminar (Usa tu función del hook) */}
                                        <button onClick={() => handleDelete(evento.id)}>
                                            <Trash2 size={18} className="text-red-500 hover:text-red-700 cursor-pointer" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {eventos.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-6 text-gray-500">
                                    No hay eventos registrados aún.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <EventoModal 
                isOpen={isModalOpen}
                evento={eventoSeleccionado}
                onClose={() => setIsModalOpen(false)
            }>
            </EventoModal>
        </div>
    );
};