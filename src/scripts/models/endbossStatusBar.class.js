class EndbossStatusBar extends StatusBar {
    constructor() {
        super('endboss');
    }

    /**
     * Rechts oben, gespiegelt zur Lebensanzeige des Characters. Wird vor jedem Zeichnen gesetzt,
     * weil der Canvas auf Touch-Geräten breiter als 720 sein kann.
     * @param {number} canvasWidth
     */
    alignRight(canvasWidth) {
        this.positionX = canvasWidth - 20 - this.width;
    }

    // ein Balken pro Lebenspunkt: 5 Leben = 5 Balken
    resolveImageIndex() {
        return Math.round(this.percentage / 20);
    }
}
