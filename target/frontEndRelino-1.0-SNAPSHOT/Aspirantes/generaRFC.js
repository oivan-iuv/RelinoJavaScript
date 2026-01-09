/**
 * Función principal que genera la RFC sin la homoclave
 * conforme a su estructura oficial 
 *
 * Estándar: ECMAScript
 */
function contruyeRFC() {

    // ===============================
    // 1. Obtener valores del formulario
    // ===============================
    const nombreCompleto = document.getElementById("idFrmNuevoAspirante:new_asp_nombre").value.trim().toUpperCase();
    const apPat = document.getElementById("idFrmNuevoAspirante:new_asp_apaterno").value.trim().toUpperCase();
    const apMat = document.getElementById("idFrmNuevoAspirante:new_asp_amaterno").value.trim().toUpperCase();
    const fecha = document.getElementById("idFrmNuevoAspirante:new_asp_fNacimiento_input").value; // DD/MM/YYYY

    if (!nombreCompleto || !apPat || !apMat || !fecha) {
        alert("Debe capturar todos los datos para generar el RFC");
        return false;
    }

    // ===============================
    // 2. Procesar nombre (regla SAT)
    // ===============================
    let nombres = nombreCompleto.split(/\s+/);

    // Si el primer nombre es JOSE o MARIA, se ignora
    const nombresComunes = ["JOSE", "MARIA"];
    let nombre;

    if (nombresComunes.includes(nombres[0]) && nombres.length > 1) {
        nombre = nombres[1];
    } else {
        nombre = nombres[0];
    }

    // ===============================
    // 3. Obtener vocal interna del apellido paterno
    // ===============================
    function obtenerVocalInterna(texto) {
        for (let i = 1; i < texto.length; i++) {
            if (/[AEIOU]/.test(texto[i])) {
                return texto[i];
            }
        }
        return "X"; // Regla SAT
    }

    // ===============================
    // 4. Construcción del RFC
    // ===============================
    const letra1 = apPat.charAt(0);
    const letra2 = obtenerVocalInterna(apPat);
    const letra3 = apMat.charAt(0);
    const letra4 = nombre.charAt(0);

    // Fecha
    const partesFecha = fecha.split("/");
    const dia = partesFecha[0];
    const mes = partesFecha[1];
    const anio = partesFecha[2].substring(2); // últimos 2 dígitos

    const rfc = (
            letra1 +
            letra2 +
            letra3 +
            letra4 +
            anio +
            mes +
            dia
            );

  //  alert('rfc: ' + rfc);

    document.getElementById(
            "idFrmNuevoAspirante:new_asp_rfc"
            ).value = rfc;
}
