// Modules - Encapsulated Code (only share minimum)
// CommonJS, every file is module by default

const fnames = require('./4-names')
const sayHi = require('./5-utils')
const data = require('./6-alternative-flavor')
require('./7-crazy-stuff')



console.log(fnames);
sayHi('Susas')
sayHi(fnames.john)
sayHi(fnames.peter)