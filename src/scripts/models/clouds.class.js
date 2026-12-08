class Clouds extends MovableObjects {
    width = 120;
    height = 80;
    positionY = 75;

    constructor(path, x) {
       super().loadImage(path);

        this.positionX = x;

        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.moveLeft(), 1000 / 60);
    }

    static spawnRandom(paths, minX, maxX) {
        let cloudWidth = 120;
        let minDistance = cloudWidth * 0.75;
        let freeSpace = (maxX - minX) - (paths.length - 1) * minDistance;
        let offsets = paths.map(() => Math.random() * freeSpace).sort((a, b) => a - b);
        return paths.map((path, i) => new Clouds(path, minX + offsets[i] + i * minDistance));
    }
}