const express =  require('express');
const app = express();
const bodyParser =  require('body-parser');

app.use((req,res,next) =>{
console.log("This is a first" , req.url, req.method);
next();
});


app.use((req, res , next) =>{
  console.log("this is a thirt" , req.url, req.method);
  next();
});


// app.use((req, res , next) =>{
//   console.log("this is a thirt" , req.url, req.method);
//   res.send("<P>This is a thirt middlewere</P>")
//   next();

// });

app.post("/concate-us",(req, res ,next) =>{
console.log("This is a for contact", req.url , req.method);
res.send(`

        <form>
          <input type="text" name="username" placeholder="Enter name" />
          <br><br>

          <input type="email" name="email" placeholder="Enter email" />
          <br><br>

          <button type="submit">Submit</button>
        </form>
    
    
  `);
  next();
});

app.use(bodyParser.urlencoded());

app.use((req, res , next) =>{
  console.log("this is a sex" , req.url, req.method , req.body);
  res.send("<P>This is a for submet</P>");

});



const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server listion on address http://localhost:${PORT}`);
});
