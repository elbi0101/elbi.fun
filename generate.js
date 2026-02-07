/*
    Run this with Node.js whenever you add/remove gifs:

        node generate.js

    It scans the backgrounds/ and gifs/ folders
    and writes filelist.js automatically.
*/

const fs = require('fs');
const path = require('path');

function getFiles(dir) {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir)
        .filter(f => /\.(gif|webp|mp4)$/i.test(f))
        .sort();
}

const backgrounds = getFiles(path.join(__dirname, 'backgrounds'));
const artGifs = getFiles(path.join(__dirname, 'gifs'));

const output = `// AUTO-GENERATED — do not edit by hand
// Run "node generate.js" to update

const backgrounds = ${JSON.stringify(backgrounds, null, 4)};

const artGifs = ${JSON.stringify(artGifs, null, 4)};
`;

fs.writeFileSync(path.join(__dirname, 'filelist.js'), output, 'utf-8');

console.log(`Done! Found ${backgrounds.length} backgrounds and ${artGifs.length} gifs.`);
