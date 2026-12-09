class MasterCoin extends MovableObjects {
    // --- MasterCoin-Einstellungen (zum Optimieren) ---
    size = 60;                 // normale Größe (etwas größer als ein Coin)
    popScale = 1.6;            // so groß wird er kurz beim Aufploppen
    popDuration = 400;         // Dauer des Aufploppens in ms
    animationFps = 10;         // Geschwindigkeit der Drehung
    static SPAWN_DISTANCE = 360;           // halbe Bildschirmbreite vor dem Character
    static BOSS_DISTANCE = 3 * 50;         // mindestens 3 Coin-Breiten Abstand zum Endboss
    static SIZE = 60;

    spinImages = [
        'assets/imgs/coin_complete/spin/coin_1.png',
        'assets/imgs/coin_complete/spin/coin_2.png',
        'assets/imgs/coin_complete/spin/coin_3.png',
        'assets/imgs/coin_complete/spin/coin_4.png',
        'assets/imgs/coin_complete/spin/coin_5.png',
        'assets/imgs/coin_complete/spin/coin_6.png'
    ];

    popTime = 0;
    popIntervalId;

    constructor(x, y = 300) {
        super().loadImage(this.spinImages[0]);
        this.loadImages(this.spinImages);

        // Mittelpunkt merken, damit der Coin beim Aufploppen aus der Mitte heraus wächst
        this.centerX = x + this.size / 2;
        this.centerY = y + this.size / 2;
        this.setSize(0);

        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.playAnimation(this.spinImages), 1000 / this.animationFps);
        this.popIntervalId = setStoppableInterval(() => this.updatePop(), 1000 / 60);
    }

    // wächst von 0 über popScale zurück auf die normale Größe
    updatePop() {
        this.popTime += 1000 / 60;
        let progress = Math.min(this.popTime / this.popDuration, 1);
        let scale = progress < 0.6
            ? (progress / 0.6) * this.popScale
            : this.popScale - ((progress - 0.6) / 0.4) * (this.popScale - 1);
        this.setSize(this.size * scale);
        if (progress == 1) {
            clearInterval(this.popIntervalId);
        }
    }

    setSize(size) {
        this.width = size;
        this.height = size;
        this.positionX = this.centerX - size / 2;
        this.positionY = this.centerY - size / 2;
    }

    // halbe Bildschirmbreite vor dem Character, aber nie näher als BOSS_DISTANCE am Endboss
    static spawnX(characterX, endbossX) {
        let maxX = endbossX - MasterCoin.BOSS_DISTANCE - MasterCoin.SIZE;
        return Math.min(characterX + MasterCoin.SPAWN_DISTANCE, maxX);
    }

    // zufälliger Punkt, an dem der Spawn ausgelöst wird, so dass der Coin immer volle
    // SPAWN_DISTANCE vor dem Character und trotzdem vor dem Endboss landet
    static randomTriggerX(minX, endbossX) {
        let maxX = endbossX - MasterCoin.BOSS_DISTANCE - MasterCoin.SIZE - MasterCoin.SPAWN_DISTANCE;
        return minX + Math.random() * (maxX - minX);
    }
}
