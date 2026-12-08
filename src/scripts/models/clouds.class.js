class Clouds extends MovableObjects {
    width = 120;
    height = 80;
    positionY = 75;

    constructor(path) {
       super().loadImage(path);

        this.positionX = Math.random() * 700;

        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.moveLeft(), 1000 / 60);
    }
}