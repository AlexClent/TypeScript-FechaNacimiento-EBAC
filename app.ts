function calcularEdad(fechaNacimiento: string): number {
    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (
        hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth()) &&
        hoy.getDate() < nacimiento.getDate()
    ) {
        edad--;
    }
    return edad;
}

const edad = calcularEdad("2001-02-05");
console.log("Usted tiene: ", edad);



