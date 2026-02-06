/*
    *Funcion para transformar la respuesta de la base de datos
    *Recibe un objeto como parametro
    *Devuelve un objeto con la informacion transformada 
*/
export const ministroResponseDto =(resource) =>{
    //Agregamos esta validación para que no nos arroje null si no envianos nada
    if(!resource) return null;
    return {
        id:resource.id,
        nombreCompleto : `${resource.nombres} ${resource.apellidos}`,
        nombres : resource.nombres,
        apellidos : resource.apellidos,
        foto : resource.fotoUrl,
        telefono : resource.nroTelefono || "No registrado",
        cargo: resource.cargo? resource.cargo.nombre : null,
        sede: resource.sede? resource.sede.nombre : null,
        ubicacion : resource.sede ? resource.sede.ubicacion : null
    };      
};

/*
    *Funcion para transformar la respuesta de la base de datos
    *Recibe un array como parametro
    *Devuelve un array con la informacion transformada 
*/
export const ministroListDto = (resources) =>{
    if(!Array.isArray(resources)) return [];
    return resources.map(resource => ministroResponseDto(resource));

};