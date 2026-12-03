class MovableObjects {
    positionX = 50;
    positionY = 350;
    img;

    height = 100;
    width = 100;

    imageCache = [];
    currentImage = 0;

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


    moveLeft() {

    }

    moveRight() {

    }
}