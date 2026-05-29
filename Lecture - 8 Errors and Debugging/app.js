const http = require("http");
const testingSyntax =  require('./syntax');
const  runTimeErros =  require('./runtime');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  // testingSyntax();
   runTimeErros();
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server listion on address http://localhost:${PORT}`);
});
