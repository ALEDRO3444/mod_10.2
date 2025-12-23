// Elementos del DOM
const form = document.getElementById('imcForm');
const pesoInput = document.getElementById('peso');
const alturaInput = document.getElementById('altura');
const edadInput = document.getElementById('edad');
const resultSection = document.getElementById('resultSection');
const imcValue = document.getElementById('imcValue');
const imcCategory = document.getElementById('imcCategory');
const recommendationText = document.getElementById('recommendationText');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Historial
let history = JSON.parse(localStorage.getItem('imcHistory')) || [];

/* Cálculo IMC */
function calcularIMC(peso, alturaCm) {
    const alturaM = alturaCm / 100;
    return peso / (alturaM * alturaM);
}

/* Categoría */
function obtenerCategoria(imc) {
    if (imc < 18.5) return 'Bajo peso';
    if (imc < 25) return 'Normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obesidad';
}

/* Recomendaciones */
function obtenerRecomendaciones(imc, categoria) {
    const recomendaciones = {
        'Bajo peso': 'Tu IMC está por debajo del rango saludable.',
        'Normal': 'Tu IMC es saludable.',
        'Sobrepeso': 'Considera mejorar hábitos alimenticios.',
        'Obesidad': 'Consulta con un profesional de la salud.'
    };
    return recomendaciones[categoria];
}

/* Mostrar resultado */
function mostrarResultado(imc, categoria) {
    imcValue.textContent = imc.toFixed(1);
    imcCategory.textContent = categoria;
    recommendationText.textContent = obtenerRecomendaciones(imc, categoria);
    resultSection.style.display = 'block';
}

/* Guardar en historial */
function guardarHistorial(imc, categoria) {
    const registro = {
        imc: imc.toFixed(1),
        categoria,
        fecha: new Date().toLocaleString()
    };

    history.unshift(registro);
    localStorage.setItem('imcHistory', JSON.stringify(history));
    renderHistorial();
}

/* Renderizar historial */
function renderHistorial() {
    historyList.innerHTML = '';

    if (history.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No hay cálculos previos</p>';
        clearHistoryBtn.style.display = 'none';
        return;
    }

    history.forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div>
                <strong>IMC: ${item.imc}</strong> — ${item.categoria}<br>
                <small>${item.fecha}</small>
            </div>
        `;
        historyList.appendChild(div);
    });

    clearHistoryBtn.style.display = 'block';
}

/* Validar campo */
function validarCampo(input) {
    const value = parseFloat(input.value);
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const errorSpan = input.parentElement.querySelector('.error-message');

    if (!input.value || value < min || value > max) {
        errorSpan.textContent = `Debe estar entre ${min} y ${max}`;
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

/* Eventos */
pesoInput.addEventListener('input', () => validarCampo(pesoInput));
alturaInput.addEventListener('input', () => validarCampo(alturaInput));
edadInput.addEventListener('input', () => validarCampo(edadInput));

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (
        !validarCampo(pesoInput) ||
        !validarCampo(alturaInput) ||
        !validarCampo(edadInput)
    ) {
        alert('Completa correctamente todos los campos');
        return;
    }

    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);
    const imc = calcularIMC(peso, altura);
    const categoria = obtenerCategoria(imc);

    mostrarResultado(imc, categoria);
    guardarHistorial(imc, categoria);
});

/* Borrar historial */
clearHistoryBtn.addEventListener('click', () => {
    if (confirm('¿Deseas borrar todo el historial?')) {
        history = [];
        localStorage.removeItem('imcHistory');
        renderHistorial();
    }
});

// Cargar historial al iniciar
renderHistorial();

console.log('✅ Calculadora de IMC con historial inicializada');
