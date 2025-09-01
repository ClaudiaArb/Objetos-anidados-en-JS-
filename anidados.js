// const estudiante={
//     nombre:"Maria",
//     apellido:"Perez",
//     edad:"17 años",
//     direccion:{
//         pais:"El Salvador",
//         calle:"Los almendros",
//         numCasa:27
//     }

// }

// //Acceso al objeto
// console.log(estudiante);
// console.log(estudiante.direccion);

// console.log(estudiante ['direccion']);

// //agregamos nueva propiedad
// estudiante.colorOjos="Verdes";
// console.log(estudiante);

// //Agregando propiedad al objeto anidado
// estudiante.direccion.postal=503;
// console.log(estudiante);

// //Modificamos propiedad
// estudiante.direccion.numCasa=23
// console.log(estudiante);

// //Eliminando propiedades del objeto anidado
// delete estudiante.direccion.numCasa
// console.log(estudiante.direccion);

//Ejercicios 
//1.Una tienda online gestiona la información de sus productos. Cada producto debe tener: Detalles (nombre, precio, categoria) Inventario (stock, proveedor, ubicacion)Historial (fechaIngreso, ultimaVenta, ventasTotales)Tareas a realizar:Crear el objeto producto.Mostrar únicamente los detalles.Aumentar el stock en 50 unidades.Cambiar la categoría a "Electrónica".Extraer el nombre y precio en variables separadas. Mostrar el objeto actualizado.

const producto={
    detalles:{
        
    nombre:"Bocina",
    precio:"$20",
    categoria:"Sonido"
     },

 inventario:{
    stock:"20 unidades",
    proveedor:"DAS Audio",
    Ubicacion:"El Salvador"


     },

    historial:{
        fechaIngreso:"30 de agosto",
        ultimaVenta:"1 de septiembre",
        ventasTotales:"4 vendidos"
    
     },
     }

     console.log(producto.detalles);

     producto.inventario.stock="50 unidades";
     console.log(producto.inventario);

     producto.detalles.categoria="electrónica";
     console.log(producto.detalles);

const{nombre,precio}=producto.detalles;
console.log(nombre);
console.log(precio);

    
console.log(producto);

//2.Una aplicación móvil necesita gestionar los perfiles de sus usuarios. Se requiere crear un objeto anidado que contenga:Información personal (nombre, edad, email)Preferencias de la aplicación (idioma, notificaciones, tema)Estadísticas de uso (fechaRegistro, ultimoAcceso, numeroSesiones).Tareas a realizar:Crear un objeto perfilUsuario con tres objetos anidados.Mostrar cada sección de información por separado.Cambiar el idioma de "español" a "inglés".Actualizar la fecha de último acceso a la fecha actual.Eliminar una preferencia innecesaria.Extraer el email y el idioma en variables separadas.Mostrar el perfil completo actualizado.


    
const  perfilUsuario={
    InfPersonal:{
        
    nombre:"Rafael",
    edad:22,
    email:"rafael04@gmail.com"
     },

     preferencias:{
        
    idioma:"español",
    notificaciones:"activas",
    tema:"modo oscuro"
     },

     estadUso:{
        
    fRegistro:new Date("03/20/2025"),
    ultAcesso:new Date("08/29/2025"),
    numSesiones:9
     },


     }
      console.log(perfilUsuario.InfPersonal);
     console.log(perfilUsuario.preferencias);
     console.log(perfilUsuario.estadUso);

      perfilUsuario.preferencias.idioma="ingles";
     console.log(perfilUsuario.preferencias);

      perfilUsuario.estadUso.ultAcesso=new Date();
     console.log(perfilUsuario.estadUso);

      delete perfilUsuario.preferencias.tena
 console.log(perfilUsuario.preferencias);

 const {email} =perfilUsuario.InfPersonal;
console.log(email);
    
 const {idioma} =perfilUsuario.preferencias;
console.log(idioma);

console.log(perfilUsuario);

//2.Una biblioteca maneja información de sus libros:Información (titulo, autor, genero)Disponibilidad (copias, prestados, ubicacion)Registro (fechaPublicacion, fechaIngreso, ultimaRevision)Tareas a realizar:crear el objeto libro.Mostrar la información del autor.Calcular cuántos ejemplares disponibles quedan (copias - prestados).Actualizar la ultimaRevision con la fecha actual.Cambiar el género del libro.Extraer titulo y ubicacion en variables.Mostrar el objeto actualizado.

const  libro={
    informacion:{
        
    titulo:"Dracula",
    autor:"Bram stocker",
    genero:"terror"
     },

     disponibilidad:{
        
    copias:30,
    prestados:15,
    ubicacion:"San Miguel"
     },

     Registro:{
        
    fPublicacion:new Date("03/17/1999"),
    fIngreso:new Date("05//20/1999"),
    ultRevision:new Date("06/15/2002")
     },

    
      }

      console.log(libro);
     
      libro.disponibilidad.copias=libro.disponibilidad.copias - libro.disponibilidad.prestados;
     console.log(libro.disponibilidad);

      libro.Registro.ultRevision=new Date();
     console.log(libro.Registro);

     
      libro.informacion.genero="Misterio";
     console.log(libro.informacion);

      const {titulo} =libro.informacion;
console.log(titulo);
    
 const {ubicacion} =libro.disponibilidad;
console.log(ubicacion);

console.log(libro);



