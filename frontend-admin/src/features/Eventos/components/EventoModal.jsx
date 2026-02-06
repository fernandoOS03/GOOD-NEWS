import React from 'react'
import { X } from 'lucide-react'

export const EventoModal = ({isOpen, evento, onClose}) => {
    if(!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            
            {/* CAPA 2: La Ventana Blanca */}
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative overflow-y-auto max-h-[90vh]">
                
                {/* Botón de Cerrar (X) en la esquina */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
                >
                    <X size={24} /> {/* O pon simplemente "X" si no tienes iconos */}
                </button>

                {/* Encabezado Dinámico */}
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    {evento ? 'Editar Evento' : 'Crear Nuevo Evento'}
                </h2>

                {/* AQUÍ PEGÁREMOS EL FORMULARIO LUEGO */}
                <div className="border-2 border-dashed border-gray-300 p-10 text-center text-gray-400">
                    Aquí irán tus inputs...
                </div>

            </div>
        </div>
  )
}

                {/* AQUÍ PEGÁREMOS EL FORMULARIO LUEGO 

<EventoModal>
    isOpen = {isModalOpen}
    evento = {eventoSeleccionado}
    onClose = {() => setIsModalOpen(false)}
</EventoModal>

*/}