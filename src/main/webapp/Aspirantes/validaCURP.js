/**
 * Función principal que valida si una CURP es correcta
 * conforme a su estructura oficial y dígito verificador.
 *
 * @returns {boolean} true si la CURP es válida, false en caso contrario
 *
 * Estándar: ECMAScript
 */
function validarFormatoCURP() {
    // ===============================
    // 1. Obtiene valor del formulario y normalización del texto, eliminando espacios y asegurando conversión a mayusculas
    // ===============================
    const curp = document.getElementById("idFrmNuevoAspirante:new_asp_curp").value.trim().toUpperCase();

    // ===============================
    // 2. Analizar la esstructura oficial de la CURP
    // ===============================

    /**
     * Expresión regular oficial de la CURP
     *
     * Estructura:
     * 1 letra del apellido paterno
     * 1 vocal interna del apellido paterno
     * 1 letra del apellido materno
     * 1 letra del nombre
     * 2 dígitos del año de nacimiento
     * 2 dígitos del mes (01-12)
     * 2 dígitos del día (01-31)
     * 1 letra de sexo (H/M)
     * 2 letras de entidad federativa
     * 3 consonantes internas
     * 1 carácter alfanumérico (homoclave)
     * 1 dígito verificador
     */
    const regexCURP = /^[A-Z][AEIOU][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HM](AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]\d$/;

    // ===============================
    // 3. Si la CURP no cumple con el patrón oficial, se considera inválida
    // ===============================
    if (!regexCURP.test(curp)) {
        alert('La CURP ingresada NO cuenta con el formato oficial correcto, favor de validar');
        return false;
    }

    
    // ===============================
    // 4. Si el formato es correcto, se valida el dígito verificador
    // ===============================
    if (validarDigitoVerificadorCURP(curp)) {
        alert('La CURP ingresada cuenta con el formato oficial correcto');
    }
    return validarDigitoVerificadorCURP(curp);
}
// ===============================
/**
 * 5. Valida el dígito verificador de la CURP
 * usando el algoritmo oficial de RENAPO.
 *
 * @param {string} curp - CURP previamente validada por formato
 * @returns {boolean} true si el dígito verificador es correcto
 */
// ===============================

function validarDigitoVerificadorCURP(curp) {
    // ===============================
    // 6.Diccionario oficial para asignar valores numéricos a cada carácter
    // ===============================
  
    const diccionario = "0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    // Variable acumuladora para el cálculo del dígito
    let suma = 0;
    // ===============================
    // 7. Recorre los primeros 17 caracteres de la CURP
    // ===============================
    for (let i = 0; i < 17; i++) {
        // Obtiene el valor numérico del carácter actual
        const valor = diccionario.indexOf(curp.charAt(i));
        // Aplica el peso posicional (18 - posición)
        suma += valor * (18 - i);
    }

    // ===============================
    // 8. Cálculo del dígito verificador conforme al estándar
    // ===============================    
    const digitoCalculado = (10 - (suma % 10)) % 10;
    // Obtiene el dígito verificador real de la CURP
    const digitoCURP = parseInt(curp.charAt(17), 10);
    // Compara el dígito calculado contra el proporcionado

    return digitoCalculado === digitoCURP;
}
