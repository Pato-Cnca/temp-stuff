//npm = global command, comes with node
//npm --version

//local dependency
//npm i <packageName>


//global dependency
//npm install -g <packageName>
//sudo npm install -g <packageName> (mac)

//package.json - manifest file (important info about package/project)
//manual approach 
//npm init (step by step, press enter to skip)
//npm init -y (default)

const { log } = require('console');
const _ = require('lodash');

const items = [1,[2,[3],4]]
const newItems = _.flattenDeep(items)
log(newItems)
log('hello world')

