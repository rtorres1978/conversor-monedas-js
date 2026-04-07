/**
 * history.js
 * Módulo para gestionar el historial de conversiones en el localStorage.
 */

const HISTORY_KEY = 'currency_converter_history';
const MAX_HISTORY_ITEMS = 10;

/**
 * Obtiene el historial almacenado en formato array
 */
function getHistory() {
    try {
        const stored = localStorage.getItem(HISTORY_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error("Error al leer el historial:", e);
    }
    return [];
}

/**
 * Guarda una nueva entrada en el historial
 * @param {Object} entry - { id, dateStr, fromVal, fromCode, toVal, toCode }
 */
function addHistoryEntry(entry) {
    const currentHistory = getHistory();
    
    // Evitar duplicados seguidos si es exactamente la misma query
    if (currentHistory.length > 0) {
        const last = currentHistory[0];
        if (last.fromVal === entry.fromVal && 
            last.fromCode === entry.fromCode && 
            last.toCode === entry.toCode) {
            return; // No guardamos si no ha cambiado lo de "from"
        }
    }
    
    // Convertir todo a números o strings correctos
    const historyItem = {
        id: Date.now().toString(),
        dateStr: new Date().toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' }),
        fromVal: Number(entry.fromVal).toFixed(2),
        fromCode: entry.fromCode,
        toVal: Number(entry.toVal).toFixed(2),
        toCode: entry.toCode,
        rate: entry.rate.toFixed(4)
    };

    // Añadir al principio del array
    currentHistory.unshift(historyItem);
    
    // Limitar el array a máximo 10 elementos
    const trimmedHistory = currentHistory.slice(0, MAX_HISTORY_ITEMS);
    
    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmedHistory));
    } catch (e) {
        console.error("Error al guardar el historial:", e);
    }
}

// Exportar globalmente
window.History = {
    getHistory,
    addHistoryEntry
};
