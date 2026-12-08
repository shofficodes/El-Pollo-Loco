class ThrowableObject extends MovableObjects {
    width = 60;
    height = 60;
    positionY = 390;

    constructor(x) {
        super().loadImage('assets/imgs/throwable/ground/ground.png');

        this.positionX = x;
    }

    static spawnRandom(amount, minX, maxX) {
        let width = 60;
        let minDistance = width + width / 2;
        let freeSpace = (maxX - minX) - (amount - 1) * minDistance;
        let offsets = [];
        for (let i = 0; i < amount; i++) {
            offsets.push(Math.random() * freeSpace);
        }
        offsets.sort((a, b) => a - b);
        return offsets.map((offset, i) => new ThrowableObject(minX + offset + i * minDistance));
    }
}
