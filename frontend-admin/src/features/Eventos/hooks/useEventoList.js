import { useEffect, useState } from 'react';
import { getAllEvents, deleteEvento } from '../../../api/apiEventos';

export const useEventoList = () => {
   const [eventos, setEventos] = useState([]);
   const [loading, setLoading] = useState(true);   
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
   
   //funcion para traer los datos   
   const loadEventos = async () => {
      try{
         const response = await getAllEvents();
         setEventos(response.data || []); 

      } catch(error){
         console.log(`Error al cargar los eventos ${error}`);

      } finally{
         setLoading(false);
      }
   };

   useEffect(() =>{
      loadEventos();
   }, []);

   const handleDelete = async (id) => {
      if(window.confirm("Estas seguro de eliminar el evento")){
         try{
            await deleteEvento(id);
            loadEventos();
         } catch(error){   
            alert("Error al eliminar el evento");
            console.log(`Error al eliminar el evento ${error}`);
         }
      }  
   };

   return {loadEventos, handleDelete, eventos, loading, isModalOpen, eventoSeleccionado, setIsModalOpen, setEventoSeleccionado};

};

