/**
 * ui.js
 * Módulo para manipular el DOM visualmente, respetando las reglas strictly-Vanilla, sin innerHTML.
 */

// Cache elements
const DOM = {
    amountFrom: document.getElementById('amount-from'),
    amountTo: document.getElementById('amount-to'),
    currencyFrom: document.getElementById('currency-from'),
    currencyTo: document.getElementById('currency-to'),
    flagFrom: document.getElementById('flag-from'),
    flagTo: document.getElementById('flag-to'),
    
    rateBase: document.getElementById('rate-base'),
    rateTarget: document.getElementById('rate-target'),
    largeResultAmount: document.getElementById('large-result-amount'),
    largeResultCurrency: document.getElementById('large-result-currency'),
    
    loadingIndicator: document.getElementById('loading-indicator'),
    errorMessage: document.getElementById('error-message'),
    
    historyToggle: document.getElementById('history-toggle'),
    historyContent: document.getElementById('history-content'),
    historyChevron: document.getElementById('history-chevron'),
    historyList: document.getElementById('history-list'),
    
    lastUpdated: document.getElementById('last-updated'),
    marketPulseChart: document.getElementById('market-pulse-chart'),
    pairGbpUsd: document.getElementById('pair-gbp-usd'),
    pairJpyUsd: document.getElementById('pair-jpy-usd'),
    pairCadUsd: document.getElementById('pair-cad-usd')
};

// Simple map for fake text flags since we aren't loading images for them
const FLAG_EMOJIS = {
    "USD": "🇺🇸",
    "EUR": "🇪🇺",
    "GBP": "🇬🇧",
    "JPY": "🇯🇵",
    "CAD": "🇨🇦",
    "AUD": "🇦🇺"
};

/**
 * Actualiza los resultados de la conversión principal y la tasa en la UI
 */
function updateConversionResult(fromVal, fromCode, toVal, toCode, rateInfo) {
    if(!fromVal || isNaN(fromVal)) fromVal = 0;
    if(!toVal || isNaN(toVal)) toVal = 0;

    // Remove innerHTML, use textContent exclusively for security and strict rules
    DOM.amountTo.value = toVal.toFixed(2);
    
    DOM.largeResultAmount.textContent = toVal.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    DOM.largeResultCurrency.textContent = toCode;
    
    DOM.rateBase.textContent = `1 ${fromCode}`;
    const rateText = rateInfo ? rateInfo.rate.toFixed(4) : "0.0000";
    DOM.rateTarget.textContent = `${rateText} ${toCode}`;
    
    // Update Flags
    DOM.flagFrom.textContent = FLAG_EMOJIS[fromCode] || '🏳️';
    DOM.flagTo.textContent = FLAG_EMOJIS[toCode] || '🏳️';
}

function updateLastUpdatedDate() {
    const now = new Date();
    // Ex: 24 OCT, 2023 14:02
    const dateStr = now.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
    const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
    DOM.lastUpdated.textContent = `${dateStr} ${timeStr}`;
}

function showLoading() {
    DOM.loadingIndicator.classList.remove('hidden');
}

function hideLoading() {
    DOM.loadingIndicator.classList.add('hidden');
}

function showError() {
    DOM.errorMessage.classList.remove('hidden');
}

function hideError() {
    DOM.errorMessage.classList.add('hidden');
}

/**
 * Controlar el toggle del acordeón
 */
function initAccordion() {
    DOM.historyToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isHidden = DOM.historyContent.classList.contains('hidden');
        if (isHidden) {
            DOM.historyContent.classList.remove('hidden');
            DOM.historyChevron.classList.add('open');
            renderHistory();
        } else {
            DOM.historyContent.classList.add('hidden');
            DOM.historyChevron.classList.remove('open');
        }
    });
}

/**
 * Actualiza los widgets dinámicos: Market Pulse y Top Pairs
 */
function updateWidgets(data) {
    if (!data || !data.rates) return;
    
    // Top Pairs: GBP, JPY, CAD contra USD (base)
    // El API tiene base USD (1 USD = X EUR)
    // Para Top Pairs como "GBP / USD" necesitamos saber "1 GBP = Y USD"
    // Lo cual es (1 / rates[GBP]) en este caso.
    
    const calculatePairValue = (code) => {
        const rateToUsd = data.rates[code];
        return rateToUsd ? (1 / rateToUsd).toFixed(4) : "0.0000";
    };

    DOM.pairGbpUsd.textContent = calculatePairValue("GBP");
    DOM.pairJpyUsd.textContent = calculatePairValue("JPY");
    DOM.pairCadUsd.textContent = calculatePairValue("CAD");

    // Market Pulse Chart (Mockeado con "flujo" aleatorio basado en el valor actual)
    renderPulseChart();
}

/**
 * Renderiza el gráfico de barras dinámico
 */
function renderPulseChart() {
    // Limpiamos los hijos
    while (DOM.marketPulseChart.firstChild) {
        DOM.marketPulseChart.removeChild(DOM.marketPulseChart.firstChild);
    }
    
    // Generamos 12 barras con alturas aleatorias realistas (entre 30% y 95%)
    for (let i = 0; i < 12; i++) {
        const bar = document.createElement('div');
        bar.className = 'bar';
        
        // Simular una tendencia con una función seno + noise
        const baseHeight = 40 + Math.sin(i * 0.8) * 20;
        const randomNoise = Math.random() * 30;
        const finalHeight = Math.min(Math.max(baseHeight + randomNoise, 15), 100);
        
        bar.style.height = `${finalHeight}%`;
        
        // Efecto hover (añadido via css antes, lo confirmaremos)
        bar.title = `Valor en T${i}: ${finalHeight.toFixed(2)}`;
        
        DOM.marketPulseChart.appendChild(bar);
    }
}

/**
 * Renderizar la lista del historial. SOLO crear elementos del DOM, no innerHTML.
 */
function renderHistory() {
    const historyData = window.History.getHistory();
    
    // Limpiamos los hijos
    while (DOM.historyList.firstChild) {
        DOM.historyList.removeChild(DOM.historyList.firstChild);
    }
    
    if (historyData.length === 0) {
        const li = document.createElement('li');
        li.className = 'history-item';
        
        const dateSpan = document.createElement('span');
        dateSpan.className = 'history-item-date';
        dateSpan.textContent = 'No hay conversiones recientes.';
        
        li.appendChild(dateSpan);
        DOM.historyList.appendChild(li);
        return;
    }
    
    for (const item of historyData) {
        const li = document.createElement('li');
        li.className = 'history-item';
        
        const dateSpan = document.createElement('span');
        dateSpan.className = 'history-item-date';
        dateSpan.textContent = item.dateStr;
        
        const detailsContainer = document.createElement('div');
        detailsContainer.className = 'history-item-details';
        
        const fromSpan = document.createElement('span');
        fromSpan.textContent = `${item.fromVal} ${item.fromCode} =`;
        
        const toSpan = document.createElement('span');
        toSpan.textContent = `${item.toVal} ${item.toCode}`;
        toSpan.style.color = '#0ea5e9'; // Accent color
        
        detailsContainer.appendChild(fromSpan);
        detailsContainer.appendChild(toSpan);
        
        li.appendChild(dateSpan);
        li.appendChild(detailsContainer);
        
        DOM.historyList.appendChild(li);
    }
}

// Exportar
window.UI = {
    DOM,
    updateConversionResult,
    updateWidgets,
    updateLastUpdatedDate,
    showLoading,
    hideLoading,
    showError,
    hideError,
    initAccordion,
    renderHistory
};
