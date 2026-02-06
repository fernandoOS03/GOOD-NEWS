export const eventoResponseDto = (resource) => {
    
    if(!resource) return null;

    return {
        id : resource.id,
        titulo : resource.titulo,
        fechaInicio : resource.fechaInicio,
        fechaFin : resource.fechaFin,
        lugar : resource.lugar,
        descripcionCorta : resource.descripCard,
        descripcionCompleta : resource.descripCompleta,
        foto : resource.imgEvento,
        tipo : resource.tipoEvento ? resource.tipoEvento.evento : null,
    };

};


export const eventoListadoDto = (resources) =>{
    if (!Array.isArray(resources)) return [];
    return resources.map(resource => eventoResponseDto(resource));

};