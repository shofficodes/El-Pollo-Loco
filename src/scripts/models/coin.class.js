class Coin extends MovableObjects {
    width = 50;
    height = 50;

    // --- Coin-Einstellungen (zum Optimieren) ---
    animationFps = 10;     // Geschwindigkeit der Drehung
    minY = 220;            // höchste Position (per Sprung erreichbar)
    maxY = 390;            // tiefste Position (knapp über dem Boden)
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

    constructor(x) {
        super().loadImage(this.spinImages[0]);

        this.positionX = x;
        this.positionY = this.minY + Math.random() * (this.maxY - this.minY);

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
        return offsets.map((offset, i) => new Coin(minX + offset + i * minDistance));
    }
}
