const { log } = require('console');
const {readFileSync, writeFileSync} = require('fs');
const fs = require('fs');


log('start');
const first = readFileSync('./content/first.txt','utf8');
const second = readFileSync('./content/second.txt','utf8');
log(first, second);

writeFileSync('./content/results.txt', 
    `${first}. ${second}? mochirooon saa ikemasuyo `, 
    {flag: 'a'}
)
log('done with this task');
log('starting the next one');
;