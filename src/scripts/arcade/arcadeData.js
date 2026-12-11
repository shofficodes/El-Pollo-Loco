// --- Spiele im Arcade-Automaten ---
// playable: false = Platzhalter, wird angezeigt, kann aber nicht gestartet werden
// previews: Vorschaubilder, die unter dem Spiel angezeigt werden
const ARCADE_GAMES = [
    {
        id: 'pepe',
        title: 'PEPE & THE CHICKEN CHAOS',
        playable: true,
        previews: [
            { src: 'assets/imgs/ui/arcade_preview_menu.png', label: 'HAUPTMENÜ' },
            { src: 'assets/imgs/ui/arcade_preview_ingame.png', label: 'INGAME' }
        ]
    },
    { id: 'slot-2', title: 'COMING SOON', playable: false }
];

const ARCADE_LOADING_DURATION = 2200;   // Dauer der Lade-Anzeige in ms
const ARCADE_STAGE_WIDTH = 960;          // feste Zeichenfläche des Automaten
const ARCADE_STAGE_HEIGHT = 1080;

// sessionStorage: nach der Spielauswahl startet ein Neuladen im selben Tab direkt im Spielmenü
const ARCADE_SESSION_KEY = 'pepe-and-the-chicken-chaos-arcade-passed';
