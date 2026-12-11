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

    constructor(enemies, clouds, backgroundObjects, throwableObjects, levelEndX, coins = [], coinsTotal = 0, id = '', levelStartX = 0) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.throwableObjects = throwableObjects;
        this.levelEndX = levelEndX;
        this.coins = coins;
        this.coinsTotal = coinsTotal;
        this.id = id;
        this.levelStartX = levelStartX;
    }
}
