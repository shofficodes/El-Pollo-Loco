class BackgroundObject extends MovableObjects {
    width = 720;
    height = 480;
    
    constructor(imagePath, x, y, width, height) {
        super().loadImage(imagePath);
        this.positionX = x;
        this.positionY = y;
    }
}