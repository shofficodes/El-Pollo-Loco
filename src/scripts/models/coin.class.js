class Coin extends MovableObjects {
    width = 50;
    height = 50;

    // --- Coin-Einstellungen (zum Optimieren) ---
    animationFps = 10;     // Geschwindigkeit der Drehung
    // Pepe (Hitbox ab y=359 im Stand) erreicht im Laufen nur Coins ab y≈316, im Sprung bis y≈120
    static JUMP_MIN_Y = 200;      // Sprung-Coins: höchste Position
    static JUMP_MAX_Y = 290;      // Sprung-Coins: tiefste Position, sicher über Pepes Kopf
    static GROUND_MIN_Y = 330;    // Boden-Coins: im Laufen einsammelbar
    static GROUND_MAX_Y = 390;    // knapp über dem Boden
    static MAX_GROUND_COINS = 3;  // höchstens so viele Coins pro Level ohne Springen
    collectFps = 15;       // Geschwindigkeit der Einsammel-Animation

    offset = {
        top: 6,
        left: 6,
        right: 6,
        bottom: 6
    };

    spinImages = [
        'assets/imgs/coin/spin/coin_1.png',
        'assets/imgs/coin/spin/coin_2.png',
        'assets/imgs/coin/spin/coin_3.png',
        'assets/imgs/coin/spin/coin_4.png',
        'assets/imgs/coin/spin/coin_5.png',
        'assets/imgs/coin/spin/coin_6.png'
    ];

    collectImages = [
        'assets/imgs/coin/collect/collect_1.png',
        'assets/imgs/coin/collect/collect_2.png',
        'assets/imgs/coin/collect/collect_3.png',
        'assets/imgs/coin/collect/collect_4.png',
        'assets/imgs/coin/collect/collect_5.png'
    ];

    isCollected = false;
    isFinished = false;
    collectFrame = 0;
    spinIntervalId;
    collectIntervalId;

    constructor(x, isGroundCoin = false) {
        super().loadImage(this.spinImages[0]);

        this.positionX = x;
        this.positionY = isGroundCoin
            ? Coin.randomBetween(Coin.GROUND_MIN_Y, Coin.GROUND_MAX_Y)
            : Coin.randomBetween(Coin.JUMP_MIN_Y, Coin.JUMP_MAX_Y);

        this.loadImages(this.spinImages);
        this.loadImages(this.collectImages);
        this.animate();
    }

    animate() {
        this.spinIntervalId = setStoppableInterval(() => this.playAnimation(this.spinImages), 1000 / this.animationFps);
    }

    canBeCollectedBy(character) {
        return !this.isCollected && character.isColliding(this);
    }

    // stoppt die Drehung und spielt die Einsammel-Animation einmal ab
    collect() {
        this.isCollected = true;
        clearInterval(this.spinIntervalId);
        this.collectIntervalId = setStoppableInterval(() => this.playCollectAnimation(), 1000 / this.collectFps);
    }

    playCollectAnimation() {
        if (this.collectFrame < this.collectImages.length) {
            this.img = this.imageCache[this.collectImages[this.collectFrame]];
            this.collectFrame++;
        } else {
            this.isFinished = true;
            clearInterval(this.collectIntervalId);
        }
    }

    static randomBetween(min, max) {
        return min + Math.random() * (max - min);
    }

    // höchstens MAX_GROUND_COINS zufällig gewählte Coins liegen auf Laufhöhe, alle anderen nur per Sprung
    static pickGroundCoinIndexes(amount) {
        let indexes = [...Array(amount).keys()].sort(() => Math.random() - 0.5);
        return indexes.slice(0, Math.min(Coin.MAX_GROUND_COINS, amount));
    }

    // verteilt die Coins zufällig, mit mindestens einer Coin-Breite Abstand zueinander
    static spawnRandom(amount, minX, maxX) {
        let width = 50;
        let minDistance = width * 2;
        let freeSpace = (maxX - minX) - (amount - 1) * minDistance - width;
        let offsets = [];
        for (let i = 0; i < amount; i++) {
            offsets.push(Math.random() * freeSpace);
        }
        offsets.sort((a, b) => a - b);
        let groundCoins = Coin.pickGroundCoinIndexes(amount);
        return offsets.map((offset, i) => new Coin(minX + offset + i * minDistance, groundCoins.includes(i)));
    }
}
