const fs=require('fs');
fs.copyFileSync('node_modules/peerjs/dist/peerjs.min.js','www/peerjs.min.js');
console.log('peerjs copied');
