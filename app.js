function calcularEdad(fechaNacimiento) {
    var nacimiento = new Date(fechaNacimiento);
    var hoy = new Date();
    var edad = hoy.getFullYear() - nacimiento.getFullYear();
    if (hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth()) &&
            hoy.getDate() < nacimiento.getDate()) {
        edad--;
    }
    return edad;
}
var edad = calcularEdad("2001-02-05");
console.log("Usted tiene: ", edad);
