class Level {
    enemies;
    clouds;
    backgroundObjects;
    throwableObjects;
    levelEndX;
    levelStartX;
    coins;
    coinsTotal;
    id;
    platforms;
    obstacles;           // Kakteen (nur Wüste)
    chapterIndex = 0;    // wird von createLevel gesetzt (Sprung-Physik, Plattform-Lücken)

    constructor(enemies, clouds, backgroundObjects, throwableObjects, levelEndX, coins = [], coinsTotal = 0, id = '', levelStartX = 0, platforms = [], obstacles = []) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.throwableObjects = throwableObjects;
        this.levelEndX = levelEndX;
        this.coins = coins;
        this.coinsTotal = coinsTotal;
        this.id = id;
        this.levelStartX = levelStartX;
        this.platforms = platforms;
        this.obstacles = obstacles;
    }
}
