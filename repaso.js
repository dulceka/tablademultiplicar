// Espera a que el documento esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias a los elementos del DOM
    const formulario = document.getElementById('formulario-tabla');
    const inputNumero = document.getElementById('numero');
    const resultadosDiv = document.getElementById('resultados');

    // 2. Asignar el evento 'submit' del formulario a la función principal
    formulario.addEventListener('submit', generarTabla);

    /**
     * Función principal que resuelve el ejercicio.
     * Utiliza operadores, condicionales y ciclos en una sola solución.
     */
    function generarTabla(event) {
        // Evita que el formulario haga un envío tradicional y recargue la página
        event.preventDefault(); 

        // Limpia los resultados anteriores
        resultadosDiv.innerHTML = ''; 
        
        // Convierte el valor del input a un número entero
        const numero = parseInt(inputNumero.value); 

        // 2. Verificar con un condicional si el número está dentro del rango correcto (1 al 10)
        // Uso de operadores de comparación (>=, <=) y lógico (&&)
        if (numero >= 1 && numero <= 10) { 
            
            let sumaTotal = 0; 
            let tablaHTML = '';

            // 3. Si el número es válido, usa un ciclo for para mostrar la tabla de multiplicar
            // La tabla va del 1 al 10.
            for (let i = 1; i <= 10; i++) {
                
                // Operador de multiplicación para calcular el resultado
                const resultado = numero * i; 
                
                // Operador de suma/acumulación (sumaTotal = sumaTotal + resultado)
                sumaTotal += resultado; 
                
                // Construye la línea de la tabla (ej: 5 x 1 = 5)
                tablaHTML += `<p>${numero} x ${i} = ${resultado}</p>`;
            }

            // Muestra la tabla en pantalla
            resultadosDiv.innerHTML += tablaHTML;

            // 4. Muestra la suma de todos los resultados
            resultadosDiv.innerHTML += `<h3>La suma total es: ${sumaTotal}</h3>`;

        } else {
            // Muestra un mensaje de error si el número no está en el rango
            resultadosDiv.innerHTML = '<p class="error">Error: Por favor, ingrese un número **válido** del 1 al 10.</p>';
        }
    }
});