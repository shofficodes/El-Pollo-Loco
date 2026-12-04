class MovableObjects {
    positionX = 50;
    positionY = 350;
    img;

    height = 100;
    width = 100;

    imageCache = [];
    currentImage = 0;

    speed = 0.15;
    otherDirection = false;

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    loadImages(arr) {
        arr.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    playAnimation(arr) {
        let i = this.currentImage % arr.length;
        this.img = this.imageCache[arr[i]];
        this.currentImage++;
    }


    moveLeft() {
        setInterval(() => {
            this.positionX -= this.speed;
        }, 1000 / 60);
    }

    moveRight() {

    }
}