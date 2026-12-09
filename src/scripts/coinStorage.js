// speichert die gesammelten Coins pro Level im localStorage des Browsers
// Format: { "level1": 6, "level2": 3, ... }
const COIN_STORAGE_KEY = 'elPolloLoco_savedCoins';

function loadAllSavedCoins() {
    let saved = localStorage.getItem(COIN_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
}

function loadSavedCoins(levelId) {
    return loadAllSavedCoins()[levelId] || 0;
}

// überschreibt nie einen höheren Stand mit einem niedrigeren
function saveCoins(levelId, coins) {
    let saved = loadAllSavedCoins();
    saved[levelId] = Math.max(saved[levelId] || 0, coins);
    localStorage.setItem(COIN_STORAGE_KEY, JSON.stringify(saved));
}

// MasterCoin pro Level: { "level1": true }
const MASTER_COIN_STORAGE_KEY = 'elPolloLoco_masterCoins';

function hasSavedMasterCoin(levelId) {
    let saved = localStorage.getItem(MASTER_COIN_STORAGE_KEY);
    return saved ? JSON.parse(saved)[levelId] === true : false;
}

function saveMasterCoin(levelId) {
    let saved = localStorage.getItem(MASTER_COIN_STORAGE_KEY);
    let masterCoins = saved ? JSON.parse(saved) : {};
    masterCoins[levelId] = true;
    localStorage.setItem(MASTER_COIN_STORAGE_KEY, JSON.stringify(masterCoins));
}
