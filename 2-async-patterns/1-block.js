const { log } = require("console");
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Home Page");
    return;
  }
  if (req.url === "/about") {
    //BLOCKING CODE
    for (let i = 0; i < 500; i++) {
      for (let j = 0; j < 500; j++) {
        log(`${i} ${j}`);
      }
    }
    res.end("This is some history about us");
    return;
  }
  res.end("Error Page");
});

server.listen(5000, () => {
  log("Server Listening...");
});
