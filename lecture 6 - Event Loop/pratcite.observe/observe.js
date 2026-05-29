// const http =  require('http');
const fs = require('fs');
console.log("1 .  start of script ");

console.log("2 reading file synchronously");
const dataSync =  fs.readFileSync('user-detils.txt', 'utf8');
console.log("3. syanchorons file complect");


console.log("4. reading file syanchorons");
fs.readFile('user-details.txt', 'utf8' , (err, dataSync) =>{
  if(err) throw err;
  console.log("6  Asynchronous read compecte");
});
console.log("5 -  end of script");