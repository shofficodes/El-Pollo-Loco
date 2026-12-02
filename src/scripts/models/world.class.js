class World {
    character = new Character();
    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken()
    ];
    clouds = [
        new Clouds('assets/imgs/backgrounds/clouds/cloud_1.png'),
        new Clouds('assets/imgs/backgrounds/clouds/cloud_2.png'),
        new Clouds('assets/imgs/backgrounds/clouds/cloud_3.png')
    ];
    backgroundObjects = [
        new BackgroundObject('assets/imgs/backgrounds/layers/1_sky.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/2_mountains_far.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/3_mesas_mid.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/4_dunes_near.png', 0, 0),
        new BackgroundObject('assets/imgs/backgrounds/layers/5_ground.png', 0, 0)
    ];


    ctx;
    canvas;
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.draw();
    }

    draw(){
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.addObjectsToMap(this.backgroundObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.clouds);

        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }

    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }

    addToMap(movableObject) {
        this.ctx.drawImage(movableObject.img, movableObject.positionX, movableObject.positionY, movableObject.width, movableObject.height);
    }
}
