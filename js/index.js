document.getElementById("btnCalcular").addEventListener("click", calcularArea);
document.getElementById("btnLimpiar").addEventListener("click", limpiarFormulario);

function calcularArea() {
    let base = document.getElementById("base").value.trim();
    let altura = document.getElementById("altura").value.trim();

    if (base === "" || altura === "") {
        Swal.fire("Error", "Por favor, completa todos los campos.", "error");
        return;
    }
    if (isNaN(base) || isNaN(altura)) {
        Swal.fire("Error", "Ingresa solo números válidos.", "error");
        return;
    }
    if (parseFloat(base) <= 0 || parseFloat(altura) <= 0) {
        Swal.fire("Error", "Los valores deben ser positivos.", "error");
        return;
    }
    let area = parseFloat(base) * parseFloat(altura);
    document.getElementById("resultado").value = area.toFixed(2);

    Swal.fire("¡Éxito!", `El área es de ${area.toFixed(2)} cm².`, "success");
}

function limpiarFormulario() {
    document.getElementById("formArea").reset();
    document.getElementById("resultado").value = "";
}
