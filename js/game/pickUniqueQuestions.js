// Speichert alle bereits "drangewesenen" Fragen (über mehrere Quiz-Starts hinweg)
const usedIds = new Set();

/**
 * Zieht `count` einzigartige Fragen aus `pool`, die NICHT in usedIds sind.
 * - Markiert die gezogenen Fragen direkt als "benutzt" (usedIds wird erweitert)
 * - Wenn nicht genug neue Fragen übrig sind, wird usedIds geleert und neu gezogen
 */
export function pickUniqueQuestions(pool, count) {
    // Alle Fragen, die noch nicht benutzt wurden
    let available = pool.filter(q => !usedIds.has(q.id));

    // Wenn nicht genug übrig sind: Reset, damit wieder Fragen möglich sind
    if (available.length < count) {
        usedIds.clear();
        available = pool.slice();
    }

    // Shuffle (Fisher-Yates wäre auch okay, hier simpel)
    const shuffled = available.slice().sort(() => Math.random() - 0.5);

    // Nimm die ersten `count`
    const picked = shuffled.slice(0, count);

    // Als benutzt markieren
    picked.forEach(q => usedIds.add(q.id));

    return picked;
}

/**
 * Optional: falls du manuell resetten willst (z.B. Level-Neustart)
 */
export function resetUsedQuestions() {
    usedIds.clear();
}
