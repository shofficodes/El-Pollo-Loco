class Level {
    enemies;
    clouds;
    backgroundObjects;
    throwableObjects;
    levelEndX;

    constructor(enemies, clouds, backgroundObjects, throwableObjects, levelEndX) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.throwableObjects = throwableObjects;
        this.levelEndX = levelEndX;
    }
}
