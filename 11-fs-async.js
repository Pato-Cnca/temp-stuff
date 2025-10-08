const { log } = require("console");
const { readFile, writeFile } = require("fs");

log('start')
readFile("./content/first.txt", "utf-8", (err, result) => {
  if (err) {
    log(err);
    return null;
  }
  const first = result;
  readFile("./content/second.txt", "utf-8", (err, result) => {
    if (err) {
      log(err);
      return null;
    }
    const second = result;
    writeFile(
      './content/result-async.txt',
      `${first}. ${second}? mochirooon saa ikemasuyo `,
      (err, result) => {
        if(err){
            log(err)
            return
        }
        log('done')
      }
    );
  });
});
log('starting next task');
