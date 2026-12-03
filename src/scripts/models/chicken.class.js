class Chicken extends MovableObjects {
    chickenImages = [
        'assets/imgs/enemies/chicken/chicken_normal/1.png',
        'assets/imgs/enemies/chicken/chicken_normal/2.png',
        'assets/imgs/enemies/chicken/chicken_normal/3.png', 
        'assets/imgs/enemies/chicken/chicken_normal/4.png', 
        'assets/imgs/enemies/chicken/chicken_normal/5.png', 
        'assets/imgs/enemies/chicken/chicken_normal/6.png' 
    ];
    
    constructor() {
        super().loadImage('assets/imgs/enemies/chicken/chicken_normal/1.png');

        this.positionX = 200 + Math.random() * 500;
        
        this.loadImages(this.chickenImages);
        this.animate();

        this.speed = 0.15 + Math.random() * 0.5;
        this.moveLeft();
    }

    animate() {
        setInterval(() => {
            let i = this.currentImage % this.chickenImages.length;
            let path = this.chickenImages[i];
            this.img = this.imageCache[path];
            this.currentImage++;
        }, 1000 / 9);
    }

}
