/*obtengo la fecha actual
milisegundos transcurridos desde el 1 de enero de 1970 (Epoch).
forma estándar de obtener la fecha y hora actual en formato numérico*/
function getTimestamp() {
    return Date.now();
}
/*obtengo la fecha en formato largo - por defecto Es
tiene un Objeto con opciones posibles para formatear la fecha*/
function getLongTime(locale = 'es-ES') {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    }
    //traduzco la fecha al idioma pasado y al fomato construido
    return new Date().toLocaleDateString(locale, options);
}
module.exports = {
    getTimestamp,
    getLongTime
};