/**
 * HTML für einen Eintrag der Spieleliste im Arcade-Automaten.
 * @param {{id: string, title: string, playable: boolean}} game - Spiel aus ARCADE_GAMES
 * @param {number} index - Position in der Liste (ab 0)
 * @param {boolean} isSelected - true, wenn der Eintrag gerade ausgewählt ist
 * @returns {string} HTML eines Listeneintrags
 */
function arcadeGameTemplate(game, index, isSelected) {
    let classes = `game-list__item${isSelected ? ' is-selected' : ''}${game.playable ? '' : ' is-locked'}`;
    return `
        <li>
            <button type="button" class="${classes}" role="option" aria-selected="${isSelected}"
                onclick="selectArcadeGame(${index})" ondblclick="selectArcadeGame(${index}); startArcadeGame()">
                <span class="game-list__marker" aria-hidden="true">
                    <svg width="14" height="16" viewBox="0 0 16 18"><path d="M2 1.5l12 7.5-12 7.5z" fill="#2b1a4f" stroke="#2b1a4f" stroke-width="3" stroke-linejoin="round"/></svg>
                </span>
                <span class="game-list__num">${String(index + 1).padStart(2, '0')}</span>
                <span>${game.title}</span>
            </button>
            ${game.previews ? arcadePreviewTemplate(game.previews) : ''}
        </li>`;
}


/**
 * HTML für die Vorschaubilder unter einem Spiel.
 * @param {{src: string, label: string}[]} previews - Bilder mit Beschriftung
 * @returns {string} HTML der Vorschau
 */
function arcadePreviewTemplate(previews) {
    let figures = previews.map(preview => `
        <figure class="game-preview__item">
            <img src="${preview.src}" alt="Vorschau ${preview.label}">
            <figcaption>${preview.label}</figcaption>
        </figure>`).join('');
    return `<div class="game-preview" aria-hidden="true">${figures}</div>`;
}
