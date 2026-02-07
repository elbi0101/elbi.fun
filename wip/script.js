const backgrounds = [
    "The Acrobat's Dream.gif",
    "Into The Screen Void.gif",
    "i_0366.gif",
    "trees_1.gif",
    "I Get Wild.gif",
    "It's a nice view but I wanna go back to my computer.gif",
    "A Past That Never Happened.gif",
    "forever with you.gif"
];

const bgA = document.getElementById('bg-a');
const bgB = document.getElementById('bg-b');
let current = bgA;
let next = bgB;
let lastBg = -1;

function pickRandom() {
    let pick;
    do {
        pick = Math.floor(Math.random() * backgrounds.length);
    } while (pick === lastBg && backgrounds.length > 1);
    lastBg = pick;
    return backgrounds[pick];
}

function crossfade() {
    // load new image into the hidden layer
    next.style.backgroundImage = `url('backgrounds/${pickRandom()}')`;

    // fade: show next, hide current
    next.style.opacity = '1';
    current.style.opacity = '0';

    // swap references
    const temp = current;
    current = next;
    next = temp;
}

// start: show first background immediately
bgA.style.backgroundImage = `url('backgrounds/${pickRandom()}')`;
bgA.style.opacity = '1';

// crossfade every 60 seconds
setInterval(crossfade, 60000);
