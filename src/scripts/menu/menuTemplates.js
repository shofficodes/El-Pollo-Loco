function chapterTemplate(chapter, chapterIndex) {
    let buttons = '';
    for (let level = 1; level <= chapter.levels; level++) {
        buttons += levelButtonTemplate(chapterIndex + 1, level);
    }
    return `
        <div class="chapter">
            <h3 class="chapter-title">${t('chapter')} ${chapterIndex + 1}: ${t(chapter.titleKey)}</h3>
            <div class="chapter-levels">${buttons}</div>
        </div>`;
}

// nur Kapitel 1 Level 1 ist spielbar, alle anderen sind gesperrt
function levelButtonTemplate(chapterNumber, level) {
    let levelId = getLevelId(chapterNumber, level);
    if (chapterNumber == 1 && level == 1) {
        return `
            <button class="level-btn" onclick="startGame()">
                ${level}
                ${levelProgressTemplate(levelId)}
            </button>`;
    }
    return `<button class="level-btn locked">${level}</button>`;
}

// Haken für abgeschlossen, MasterCoin oben rechts, wenn er gesammelt ist
function levelProgressTemplate(levelId) {
    let html = '';
    if (isLevelCompleted(levelId)) {
        html += `<img class="level-check" src="assets/imgs/ui/icons/check.png" alt="">`;
    }
    if (hasSavedMasterCoin(levelId)) {
        html += `<img class="level-master-coin" src="assets/imgs/coin_complete/spin/coin_1.png" alt="">`;
    }
    return html;
}

function shopItemTemplate(item) {
    let action = item.owned
        ? `<span class="shop-owned">${t('equipped')}</span>`
        : `<button class="shop-buy-btn"><img src="assets/imgs/coin/spin/coin_1.png" alt="">${item.price}</button>`;
    return `
        <div class="shop-item">
            <img class="shop-item-img" src="${item.img}" style="filter: ${item.filter}" alt="${item.name}">
            <span class="shop-item-name">${item.name}</span>
            ${action}
        </div>`;
}
