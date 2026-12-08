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

    // setzt so viele Wolken wie in den Bereich passen, maximal maxPerScreen pro Bildschirm
    static spawnRandom(paths, minX, maxX, maxPerScreen) {
        let cloudWidth = 120;
        let screenWidth = 720;
        let minDistance = cloudWidth * 0.75;
        let screenDistance = screenWidth + cloudWidth;
        let positions = [];
        let x = minX + Math.random() * cloudWidth;
        while (x <= maxX) {
            positions.push(x);
            let next = x + minDistance + Math.random() * cloudWidth * 3;
            let cloudOneScreenBack = positions[positions.length - maxPerScreen];
            if (cloudOneScreenBack !== undefined) {
                next = Math.max(next, cloudOneScreenBack + screenDistance);
            }
            x = next;
        }
        return positions.map((x, i) => new Clouds(paths[i % paths.length], x));
    }
}