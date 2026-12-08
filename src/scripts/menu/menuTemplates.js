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
    if (chapterNumber == 1 && level == 1) {
        return `<button class="level-btn" onclick="startGame()">${level}</button>`;
    }
    return `<button class="level-btn locked">${level}</button>`;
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
