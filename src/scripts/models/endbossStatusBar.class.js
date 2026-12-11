class EndbossStatusBar extends StatusBar {
    constructor() {
        super('endboss');
        this.positionX = 720 - 20 - this.width;   // rechts oben, gespiegelt zur Lebensanzeige des Characters
    }

    // ein Balken pro Lebenspunkt: 5 Leben = 5 Balken
    resolveImageIndex() {
        return Math.round(this.percentage / 20);
    }
}
