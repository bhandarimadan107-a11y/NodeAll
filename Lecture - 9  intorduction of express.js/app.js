//Core modules
// const http = require("http");
//External Modules
const express = require("express");
// Local Midules
// const  userRequestHandler = require('./user');

const app = express();

app.use( "/" ,(req, res, next) => {
  console.log("Came in first meddleware", req.url, req.method);
  //  res.send("<p>Came in first meddleware</p>")
  next();
});


app.post( "/" ,(req, res, next) => {
  console.log("Came in another meddleware", req.url, req.method);
  res.send("<p>Came in another meddleware</p>")
  
});

app.use( "/submit-details" ,(req, res, next) => {
  console.log("came in second meddiwarre", req.url, req.method);
  res.send("<h1> wllcome to your page");
});

// const server = http.createServer(app);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server listion on address http://localhost:${PORT}`);
});
