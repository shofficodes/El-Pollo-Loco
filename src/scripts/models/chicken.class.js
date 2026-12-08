class Chicken extends MovableObjects {
    chickenImages = [
        'assets/imgs/enemies/chicken/chicken_normal/1.png',
        'assets/imgs/enemies/chicken/chicken_normal/2.png',
        'assets/imgs/enemies/chicken/chicken_normal/3.png',
        'assets/imgs/enemies/chicken/chicken_normal/4.png',
        'assets/imgs/enemies/chicken/chicken_normal/5.png',
        'assets/imgs/enemies/chicken/chicken_normal/6.png'
    ];

    hp = 1;

    offset = {
        top: 16,
        left: 6,
        right: 6,
        bottom: 0
    };

    constructor(x) {
        super().loadImage('assets/imgs/enemies/chicken/chicken_normal/1.png');

        this.positionX = x;

        this.loadImages(this.chickenImages);
        this.speed = 0.15 + Math.random() * 0.5;
        this.applyGravity();
        this.animate();
    }

    animate() {
        setStoppableInterval(() => this.moveLeft(), 1000 / 60);
        setStoppableInterval(() => this.playAnimation(this.chickenImages), 1000 / 9);
    }

    static spawnRandom(amount, minX, maxX) {
        let chickenWidth = 100;
        let characterWidth = 100;
        let pairDistance = chickenWidth;
        let groupDistance = chickenWidth + characterWidth;
        let groupSizes = Chicken.randomGroupSizes(amount);
        let neededSpace = (amount - groupSizes.length) * pairDistance + (groupSizes.length - 1) * groupDistance;
        let freeSpace = (maxX - minX) - neededSpace;
        let offsets = groupSizes.map(() => Math.random() * freeSpace).sort((a, b) => a - b);

        let chickens = [];
        let x = minX;
        let lastOffset = 0;
        groupSizes.forEach((size, i) => {
            x += offsets[i] - lastOffset;
            lastOffset = offsets[i];
            for (let j = 0; j < size; j++) {
                chickens.push(new Chicken(x));
                x += j < size - 1 ? pairDistance : groupDistance;
            }
        });
        return chickens;
    }

    static randomGroupSizes(amount) {
        let sizes = [];
        let left = amount;
        while (left > 0) {
            let size = left >= 2 && Math.random() < 0.5 ? 2 : 1;
            sizes.push(size);
            left -= size;
        }
        return sizes;
    }

}
