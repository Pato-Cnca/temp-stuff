const { log } = require("console");
const path = require("path");

log(path.sep);

const filePath = path.join("/content", "subcontent", "test.txt");
log(filePath);

const base = path.basename(filePath)
log(base);

const absolute = path.resolve(__dirname, 'content', 'subcontent', 'test.txt');

log(absolute);