import React from 'react'
import { useCreateEvento } from '../hooks/useCreateEvento';

export const CreateEvento = () => {
    const {formulario, handleChange, handleFileChange, handleSubmit, preview} = useCreateEvento();
  return (
<div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Crear Nuevo Evento</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Título */}
        <div>
            <label>Título:</label>
            <input 
              type="text" name="titulo" 
              value={formulario.titulo}
              className="border p-2 w-full"
              onChange={handleChange} required 
            />
        </div>

        {/* Fechas */}
        <div className="flex gap-4">
            <div>
                <label>Fecha Inicio:</label>
                <input type="datetime-local" name="fechaInicio" value={formulario.fechaInicio} className="border p-2" onChange={handleChange} />
            </div>
            <div>
                <label>Fecha Fin:</label>
                <input type="datetime-local" name="fechaFin" value={formulario.fechaFin} className="border p-2" onChange={handleChange} />
            </div>
        </div>

        {/* Lugar */}
        <div>
            <label>Lugar:</label>
            <input type="text" name="lugar" value={formulario.lugar} className="border p-2 w-full" onChange={handleChange} />
        </div>

        {/* Tipo de Evento (ID numérico por ahora) */}
        <div>
            <label>ID Tipo Evento:</label>
            <input type="number" name="tipoEventosId" value={formulario.tipoEventosId} className="border p-2" onChange={handleChange} required />
        </div>

        {/* INPUT DE IMAGEN */}
        <div className="border p-4 rounded bg-gray-50">
            <label className="block mb-2 font-bold">Imagen del Evento:</label>
            <input 
              type="file" 
              accept="image/*" // Solo acepta imágenes
              onChange={handleFileChange} 
            />
            
            {/* Previsualización */}
            {preview && (
              <div className="mt-4">
                <p>Vista previa:</p>
                <img src={preview} alt="Vista previa" className="h-40 object-cover rounded shadow" />
              </div>
            )}
        </div>

        {/* Descripciones */}
        <div>
            <label>Descripción Corta (Card):</label>
            <textarea name="descripCard" className="border p-2 w-full" onChange={handleChange}></textarea>
        </div>
        <div>
            <label>Descripción Completa:</label>
            <textarea name="descripCompleta" className="border p-2 w-full h-32" onChange={handleChange}></textarea>
        </div>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Guardar Evento
        </button>
      </form>
    </div>  )
}
