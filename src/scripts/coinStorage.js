// speichert den gesamten Spielstand in einem einzigen localStorage-Eintrag
// Format: {
//   savedCoins:      { "level1": 6, "level2": 3, ... },
//   masterCoins:     { "level1": true },
//   completedLevels: { "level1": true },
//   unlockedItems:   ["rosa", "jalapeno"],
//   equippedItems:   { character: "rosa", weapon: "chili" },
//   chapterBonuses:  { "chapter1": 50 },
//   language:        "en"
// }
const STORAGE_KEY = 'pepe-and-the-chicken-chaos';

function createEmptySaveData() {
    return { savedCoins: {}, masterCoins: {}, completedLevels: {}, unlockedItems: [], equippedItems: {}, chapterBonuses: {} };
}

// fehlende Bereiche werden mit leeren Werten ergänzt
function loadSaveData() {
    let saved = localStorage.getItem(STORAGE_KEY);
    return Object.assign(createEmptySaveData(), saved ? JSON.parse(saved) : {});
}

function writeSaveData(saveData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
}

// Coins pro Level
function loadAllSavedCoins() {
    return loadSaveData().savedCoins;
}

function loadSavedCoins(levelId) {
    return loadAllSavedCoins()[levelId] || 0;
}

// überschreibt nie einen höheren Stand mit einem niedrigeren
function saveCoins(levelId, coins) {
    let saveData = loadSaveData();
    saveData.savedCoins[levelId] = Math.max(saveData.savedCoins[levelId] || 0, coins);
    writeSaveData(saveData);
}

// MasterCoin pro Level
function hasSavedMasterCoin(levelId) {
    return loadSaveData().masterCoins[levelId] === true;
}

function saveMasterCoin(levelId) {
    let saveData = loadSaveData();
    saveData.masterCoins[levelId] = true;
    writeSaveData(saveData);
}

// abgeschlossene Level
function isLevelCompleted(levelId) {
    return loadSaveData().completedLevels[levelId] === true;
}

function saveLevelCompleted(levelId) {
    let saveData = loadSaveData();
    saveData.completedLevels[levelId] = true;
    writeSaveData(saveData);
}

// Summe aller gesicherten Coins über alle Level
function getTotalCollectedCoins() {
    return Object.values(loadAllSavedCoins()).reduce((sum, coins) => sum + coins, 0);
}

function getMasterCoinCount() {
    return Object.values(loadSaveData().masterCoins).filter(Boolean).length;
}

// freigeschaltete Shop-Gegenstände
function loadUnlockedItems() {
    return loadSaveData().unlockedItems;
}

function saveUnlockedItem(itemId) {
    let saveData = loadSaveData();
    if (!saveData.unlockedItems.includes(itemId)) {
        saveData.unlockedItems.push(itemId);
    }
    writeSaveData(saveData);
}

// ausgewählter Charakter / ausgewählte Waffe, type ist 'character' oder 'weapon'
function loadEquippedItemId(type) {
    return loadSaveData().equippedItems[type];
}

function saveEquippedItem(type, itemId) {
    let saveData = loadSaveData();
    saveData.equippedItems[type] = itemId;
    writeSaveData(saveData);
}

// Kapitel-Bonus: wird pro Kapitel nur einmal gutgeschrieben
function hasChapterBonus(chapterId) {
    return loadSaveData().chapterBonuses[chapterId] !== undefined;
}

function saveChapterBonus(chapterId, coins) {
    let saveData = loadSaveData();
    saveData.chapterBonuses[chapterId] = coins;
    writeSaveData(saveData);
}

function getTotalBonusCoins() {
    return Object.values(loadSaveData().chapterBonuses).reduce((sum, coins) => sum + coins, 0);
}

// gewählte Sprache ('de' oder 'en'), undefined, solange noch keine gewählt wurde
function loadLanguage() {
    return loadSaveData().language;
}

function saveLanguage(language) {
    let saveData = loadSaveData();
    saveData.language = language;
    writeSaveData(saveData);
}

// löscht den gesamten Spielstand, die gewählte Sprache bleibt erhalten
function resetSaveData() {
    let language = loadLanguage();
    localStorage.removeItem(STORAGE_KEY);
    if (language) saveLanguage(language);
}
