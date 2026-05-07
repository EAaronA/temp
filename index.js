function convertir() {

    let valor = document.getElementById("temperatura").value;

    let temperatura = Number(valor);

    if (valor === "" || isNaN(temperatura)) {
        alert("⚠️ Ingresa un número válido");
        return;
    }

    let kelvin = temperatura + 273.15;
    let fahrenheit = (temperatura * 9/5) + 32;

    document.getElementById("resultado").innerHTML = `
        <p>🔥 Fahrenheit: ${fahrenheit.toFixed(2)} °F</p>
        <p>❄️ Kelvin: ${kelvin.toFixed(2)} K</p>
    `;
}