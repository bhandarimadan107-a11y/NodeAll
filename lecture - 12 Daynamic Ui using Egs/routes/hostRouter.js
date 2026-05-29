//Core MOdules
const path =  require('path');

//External Modules
const express =  require('express');
const hostRouter =  express.Router();

//Locla Modules
const rootDir =  require('../Utils/pathUtil');


// this is for add-hoem page work to submit form
hostRouter.get("/add-home",(req, res, next) =>{
  res.sendFile(path.join (rootDir , 'views' , 'addHome.html'));

});

const registeredHome = [];

// this  is a middlewere for back to go home
hostRouter.post("/add-home",(req, res, next) =>{
 console.log("Home Registration sucessfully for :",req.body, req.body.houseName);
 registeredHome.push({houseName: req.body.houseName});

   res.sendFile(path.join (rootDir , 'views' , 'homeAdded.html'));

});


exports.hostRouter = hostRouter;
exports.registeredHome= registeredHome; 