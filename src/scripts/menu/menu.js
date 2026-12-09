let currentLanguage = 'de';
let currentShopTab = 'characters';

function initMenu() {
    setLanguage(currentLanguage);
    showMenuScreen('mainMenu');
}

function showMenuScreen(screenId) {
    document.querySelectorAll('.menu-screen').forEach(screen => screen.classList.add('d-none'));
    document.getElementById(screenId).classList.remove('d-none');
    if (screenId == 'levelMenu') {
        renderLevelMenu();   // neu zeichnen, damit Haken und MasterCoins aktuell sind
    }
}

// Kapitel 1 Level 1 = level1, Kapitel 2 Level 1 = level5 usw.
function getLevelId(chapterNumber, level) {
    let levelsBefore = CHAPTERS.slice(0, chapterNumber - 1).reduce((sum, chapter) => sum + chapter.levels, 0);
    return `level${levelsBefore + level}`;
}

function startGame() {
    document.getElementById('menu').classList.add('d-none');
    init();
}

// liefert den Text zum Schlüssel in der aktuellen Sprache
function t(key) {
    return TRANSLATIONS[currentLanguage][key];
}

function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('.flag-btn').forEach(flag => {
        flag.classList.toggle('active', flag.dataset.language == language);
    });
    renderLevelMenu();
    renderShop();
}

function renderLevelMenu() {
    let html = '';
    CHAPTERS.forEach((chapter, i) => html += chapterTemplate(chapter, i));
    document.getElementById('chapterList').innerHTML = html;
}

function showShopTab(tab) {
    currentShopTab = tab;
    renderShop();
}

function renderShop() {
    let items = currentShopTab == 'characters' ? SHOP_CHARACTERS : SHOP_WEAPONS;
    let html = '';
    items.forEach(item => html += shopItemTemplate(item));
    document.getElementById('shopItems').innerHTML = html;
    document.querySelectorAll('.shop-tab').forEach(tabButton => {
        tabButton.classList.toggle('active', tabButton.dataset.tab == currentShopTab);
    });
}
