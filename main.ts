[a] = (b = require('fs')).globSync('/input/*');
b.writeFileSync(a.replace(/in/g, 'out'), b.readFileSync(a, 'utf8').replace(/\d+\n|(.)\1*/g, (a, b) => b ? a.length + b : ''))