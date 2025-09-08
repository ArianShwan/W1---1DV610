const fs = require('fs')

const fileContent = fs.readFileSync("./code.js", "utf8")

const lines = fileContent.split('\n')

const antalRader = lines.length
console.log(antalRader)

const kommentarer = fileContent.match(/\/\/.*/g) || []
const antalKommentarer = kommentarer.length
console.log(antalKommentarer)