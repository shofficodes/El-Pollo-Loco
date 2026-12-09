// speichert die gesammelten Coins pro Level im localStorage des Browsers
// Format: { "level1": 6, "level2": 3, ... }
const COIN_STORAGE_KEY = 'pepeChickenChaos_savedCoins';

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
const MASTER_COIN_STORAGE_KEY = 'pepeChickenChaos_masterCoins';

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

// abgeschlossene Level: { "level1": true }
const COMPLETED_LEVELS_STORAGE_KEY = 'pepeChickenChaos_completedLevels';

function isLevelCompleted(levelId) {
    let saved = localStorage.getItem(COMPLETED_LEVELS_STORAGE_KEY);
    return saved ? JSON.parse(saved)[levelId] === true : false;
}

function saveLevelCompleted(levelId) {
    let saved = localStorage.getItem(COMPLETED_LEVELS_STORAGE_KEY);
    let completedLevels = saved ? JSON.parse(saved) : {};
    completedLevels[levelId] = true;
    localStorage.setItem(COMPLETED_LEVELS_STORAGE_KEY, JSON.stringify(completedLevels));
}

// Summe aller gesicherten Coins über alle Level
function getTotalCollectedCoins() {
    return Object.values(loadAllSavedCoins()).reduce((sum, coins) => sum + coins, 0);
}

function getMasterCoinCount() {
    let saved = localStorage.getItem(MASTER_COIN_STORAGE_KEY);
    return saved ? Object.values(JSON.parse(saved)).filter(Boolean).length : 0;
}

// freigeschaltete Shop-Gegenstände: ["rosa", "jalapeno"]
const UNLOCKED_ITEMS_STORAGE_KEY = 'pepeChickenChaos_unlockedItems';

function loadUnlockedItems() {
    let saved = localStorage.getItem(UNLOCKED_ITEMS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
}

function saveUnlockedItem(itemId) {
    let unlockedItems = loadUnlockedItems();
    if (!unlockedItems.includes(itemId)) {
        unlockedItems.push(itemId);
    }
    localStorage.setItem(UNLOCKED_ITEMS_STORAGE_KEY, JSON.stringify(unlockedItems));
}
