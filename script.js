function calcularPromedio() {
    let suma = 0;
    for (let i = 1; i <= 4; i++) {
        let nota = parseFloat(prompt(`Ingrese la calificación ${i}:`));
        if (isNaN(nota)) {
            alert("Ingrese un valor válido.");
            return;
        }
        suma += nota;
    }
    let promedio = suma / 4;
    const resultado = document.getElementById("resultado");
    if (promedio >= 61) {
        resultado.innerHTML = `<div class="alert alert-success">Aprobado con promedio de ${promedio.toFixed(2)}</div>`;
    } else {
        resultado.innerHTML = `<div class="alert alert-danger">Reprobado con promedio de ${promedio.toFixed(2)}</div>`;
    }
}