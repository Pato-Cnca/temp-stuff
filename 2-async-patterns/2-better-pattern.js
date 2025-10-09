const { log } = require("console");
const { readFile, writeFile } = require("fs").promises


//THERE'S A BETTER WAY :D
// const util = require('util');
// const readFilePromise = util.promisify(readFile)
// const writeFilePromise = util.promisify(writeFile)

const start = async () => {
    try {
        const first = await readFile('./content/first.txt','utf8')
        const second = await readFile('./content/second.txt','utf8')
        await writeFile('./content/cool-stuff-2.txt', `${first}! ${second}???`, 
            {flag:'a'})
        log(first, second)
    } catch (error) {
        log(error);
    }
}

start();
// getText('./content/first.txt')
//     .then((result) => log(result))
//     .catch((err) => log(err))

// const getText = (path) => {
    //   return new Promise((resolve, reject) => {
        //     readFile(path, "utf8", (err, data) => {
            //       if (err) {
                //         reject(err);
                //       } else {
                    //         resolve(data);
                    //       }
                    //     });
                    //   });
                    // };