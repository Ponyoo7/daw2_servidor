let datos = [
 {nombre: "Nacho", telefono: "966112233", edad: 41},
 {nombre: "Ana", telefono: "911223344", edad: 36},
 {nombre: "Mario", telefono: "611998877", edad: 15},
 {nombre: "Laura", telefono: "633663366", edad: 17}
];
nuevaPersona({nombre: "Juan", telefono:"965661564", edad: 60});
nuevaPersona({nombre: "Rodolfo", telefono:"910011001", edad: 20});
borrarPersona("910011001");
console.log(datos);

//Función para añadir a una nueva persona 
function nuevaPersona(persona){
    return new Promise((resolve, reject) => {
        const existe = datos.find(d => d.telefono === persona.telefono);

        if (!existe) {
            datos.push(persona);
            resolve(persona);
        } else{
            reject("Error: el teléfono ya existe.")
        };
    })

}

//Función para eliminar a la persona
function borrarPersona(telefono){
    return new Promise((resolve, reject) => {
        const existe = datos.find(d => d.telefono === telefono);

        if (!existe) return reject('Error: no se encontraron coincidencias');

        datos = datos.filter(persona => persona.telefono != telefono);
        
        resolve(existe);
    })
}