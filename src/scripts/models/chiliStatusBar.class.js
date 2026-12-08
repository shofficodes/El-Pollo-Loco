class ChiliStatusBar extends StatusBar {
    constructor() {
        super('chili', 70, 60);
    }

    resolveImageIndex() {
        return Math.round(this.percentage / 20);
    }
}