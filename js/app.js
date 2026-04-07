/**
 * app.js
 * Coordinador principal que arranca la aplicación.
 */

let typingTimer;
const DONE_TYPING_INTERVAL = 800; // time in ms, 800ms
let lastValueToSave = null;

async function executeConversion(saveToHistory = false) {
    const amountVal = parseFloat(UI.DOM.amountFrom.value);
    const fromCode = UI.DOM.currencyFrom.value;
    const toCode = UI.DOM.currencyTo.value;
    
    // Basic validation
    if (isNaN(amountVal) || amountVal < 0) {
        UI.updateConversionResult(0, fromCode, 0, toCode, null);
        return;
    }
    
    try {
        const ratesData = await window.API.fetchRates();
        const toVal = window.API.convertAmount(amountVal, fromCode, toCode, ratesData);
        
        // Compute 1 base -> current rate for the 1 unit text Display
        const ratePerOne = window.API.convertAmount(1, fromCode, toCode, ratesData);
        
        UI.updateConversionResult(amountVal, fromCode, toVal, toCode, { rate: ratePerOne });
        
        // Actualizar widgets (Market Pulse y Top Pairs) con datos reales
        UI.updateWidgets(ratesData);
        
        UI.updateLastUpdatedDate();
        
        if (saveToHistory) {
            window.History.addHistoryEntry({
                fromVal: amountVal,
                fromCode: fromCode,
                toVal: toVal,
                toCode: toCode,
                rate: ratePerOne
            });
            
            // Si el acordeón está abierto, se vuelve a re-renderizar para reflejar los cambios
            if (!UI.DOM.historyContent.classList.contains('hidden')) {
                UI.renderHistory();
            }
        }
        
    } catch (e) {
        console.error("Execution failed", e);
        // El error visual handling ya ocurre dentro de api.js cuando no logra hacer la petición local ni de red.
    }
}

function initApp() {
    UI.initAccordion();
    
    // Funciones principales
    
    // 1. Cuando cambian las selecciones (monedas) => execute inmediatamente y cuenta para historial
    const onChangeHandler = (e) => {
        executeConversion(true);
    };
    
    UI.DOM.currencyFrom.addEventListener('change', onChangeHandler);
    UI.DOM.currencyTo.addEventListener('change', onChangeHandler);
    
    // 2. Sobre el input de teclado (evitar que cada tecla pulse guarde 20 veces en historia)
    UI.DOM.amountFrom.addEventListener('keyup', (e) => {
        clearTimeout(typingTimer);
        // Render en tiempo real, no guardamos aún al historial para no ensuciar con "1", "10", "100" sucesivamente.
        executeConversion(false);
        
        // Configuramos para guardar en el historial en los 800ms del usuario haber parado de teclear
        typingTimer = setTimeout(() => {
            executeConversion(true);
        }, DONE_TYPING_INTERVAL);
    });
    
    UI.DOM.amountFrom.addEventListener('keydown', (e) => {
        clearTimeout(typingTimer);
    });

    // 3. Prevenir submits accidentales (aunque no tenemos formulario 'form' envolviendo por ahora, es buena practica)
    document.addEventListener('submit', (e) => {
        e.preventDefault();
    });

    // Arrancar
    executeConversion(true);
}

// Iniciar aplicación cuando se carga el DOM
document.addEventListener('DOMContentLoaded', initApp);
