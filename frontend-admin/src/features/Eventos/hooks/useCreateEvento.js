import { useState, useEffect } from 'react';
import { createEvento } from '../../../api/apiEventos';

export const useCreateEvento = (evento) =>{
    const [formulario, setFormulario] = useState({
        titulo: '',
        fechaInicio: '',
        fechaFin: '',
        lugar: '',
        descripCard: '',
        descripCompleta: '',
        imgEvento: '', 
        tipoEventosId: '',
    });

    const [preview, setPreview] = useState(null);
    

    //Escribir texto
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormulario({...formulario, [name]: value});
    };

    //Seleccionar archivo
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if(file){
            setFormulario({...formulario, imgEvento: file});
            setPreview(URL.createObjectURL(file));
        }
    };

    //Este useEffect se encarga de limpiar la memoria cada vez que se sube una img y no se guarda.
    //Esto evita que se queden archivos temporales en la memoria del navegador.  
    useEffect(() => {
        return () =>{
            if(preview){
                URL.revokeObjectURL(preview);
            }
        }
    }, [preview]);


    useEffect(() => {
        if(evento !== null){
            setFormulario(evento);
            setPreview (evento.imgEvento);
            
        } else {
            setFormulario({
                titulo: '',
                fechaInicio: '',
                fechaFin: '',
                lugar: '',
                descripCard: '',
                descripCompleta: '',
                imgEvento: '', 
                tipoEventosId: '',
            });
            setPreview(null); 
        }
    }, [evento]);


    //Enviar formulario
    const handleSubmit = async (e) => {
        e.preventDefault(); //evita que al recargar la pagina se pierdan los datos
        
        try{
            const response = await createEvento(formulario);
            if(response.success){
                alert('Evento creado correctamente');
            }

        } catch(error){
            console.log(error);
            alert('Error al crear el evento');
        }

    };

    return{
        formulario,
        preview,
        handleChange,
        handleFileChange,
        handleSubmit    
    };


};


