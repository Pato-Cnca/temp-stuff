const { log } = require('console');
const eventEmitter = require('events');
const { EventEmitter } = require('stream');

const customEmitter = new EventEmitter()

customEmitter.on('response', (name,id) =>{
    log(`Data received. welcome user ${id}, ${name} `)
})
customEmitter.on('response', () =>{
    log(`Now commencing`)
})

customEmitter.emit('response','john', 34)

