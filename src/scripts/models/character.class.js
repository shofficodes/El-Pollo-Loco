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
    }

    jump() {

    }

}