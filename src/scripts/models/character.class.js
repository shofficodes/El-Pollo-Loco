class Character extends MovableObjects {
    characterImgs = [
        'assets/imgs/character/walk_1.png',
        'assets/imgs/character/walk_2.png',
        'assets/imgs/character/walk_3.png',
        'assets/imgs/character/walk_4.png',
        'assets/imgs/character/walk_5.png',
        'assets/imgs/character/walk_6.png'
    ];

    constructor() {
        super().loadImage('assets/imgs/character/walk_1.png');
        this.loadImages(this.characterImgs);

        this.animate();
    }

    world;

    animate() {
        setInterval(() => {
            if (this.world.keyboard.right) {
                let i = this.currentImage % this.characterImgs.length;
                let path = this.characterImgs[i];
                this.img = this.imageCache[path];
                this.currentImage++;
            }
        }, 1000 / 6);
    }

    jump() {

    }

}