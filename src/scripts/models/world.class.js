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


    ctx;
    canvas;
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.draw();
    }

    draw(){
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.drawImage(this.character.img, this.character.positionX, this.character.positionY, this.character.width, this.character.height);

        this.enemies.forEach(enemy => {
            this.ctx.drawImage(enemy.img, enemy.positionX, enemy.positionY, enemy.width, enemy.height);
        });

        this.clouds.forEach(cloud => {
            this.ctx.drawImage(cloud.img, cloud.positionX, cloud.positionY, cloud.width, cloud.height);
        });

        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }
}
