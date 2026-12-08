class Level {
    enemies;
    clouds;
    backgroundObjects;
    throwableObjects;
    levelEndX;
    coins;

    constructor(enemies, clouds, backgroundObjects, throwableObjects, levelEndX, coins = []) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.throwableObjects = throwableObjects;
        this.levelEndX = levelEndX;
        this.coins = coins;
    }
}
