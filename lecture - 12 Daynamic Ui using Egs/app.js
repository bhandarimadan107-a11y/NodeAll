//Core Modules
const path  = require('path');

// externl  modules
const express =  require('express');


 // Local module
 const userRouter =  require('./routes/userRouter');
const {hostRouter} = require('./routes/hostRouter');
const rootDir =  require('./Utils/pathUtil');

 const app = express();

 // Import Ujs in app.js
 app.set('view engine' , 'ejs');
 app.set('views','views');

 app.use(express.urlencoded()); // this line for value show
app.use(userRouter);
app.use("/host",hostRouter);
app.use(express.static(path.join(rootDir , 'public')));


app.use((req, res , next) =>{
res.sendFile(path.join(rootDir, 'views', '404page.html'));
});


 const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server listion on address http://localhost:${PORT}`);
});