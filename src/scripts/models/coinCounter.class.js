class CoinCounter extends DrawableObject {
    collected = 0;
    total = 0;

    // --- Anzeige-Einstellungen (zum Optimieren) ---
    fontSize = 22;
    fontFamily = "'Silkscreen', monospace";   // Pixel-Schrift aus assets/fonts
    textColor = '#ffffff';
    outlineColor = '#222034';   // gleiche Outline-Farbe wie die Sprites
    textGap = 4;                // Abstand zwischen Coin und Text

    constructor(total, positionY = 115) {
        super().loadImage('assets/imgs/coin/spin/coin_1.png');
        this.total = total;
        this.positionX = 20;
        this.positionY = positionY;
        this.width = 50;
        this.height = 50;
        document.fonts.load(`${this.fontSize}px ${this.fontFamily}`);   // Schrift vorladen, sonst zeichnet das Canvas die Ersatzschrift
    }

    setCollected(collected) {
        this.collected = collected;
    }

    drawText(ctx) {
        let text = `${this.collected}/${this.total}`;
        let x = this.positionX + this.width + this.textGap;
        let y = this.positionY + this.height / 2;
        ctx.save();
        ctx.font = `${this.fontSize}px ${this.fontFamily}`;
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 5;
        ctx.lineJoin = 'miter';
        ctx.strokeStyle = this.outlineColor;
        ctx.strokeText(text, x, y);
        ctx.fillStyle = this.textColor;
        ctx.fillText(text, x, y);
        ctx.restore();
    }
}
