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
    const existe = datos.find(d => d.telefono === persona.telefono);

    if (existe) {
        console.log('Ya existe una persona con el mismo número de telèfono.');
    } else{
        datos.push(persona);
        console.log('Persona añadida correctamente.')
    };
}

//Función para eliminar a la persona
function borrarPersona(telefono){
    datos = datos.filter(persona => persona.telefono != telefono);
}