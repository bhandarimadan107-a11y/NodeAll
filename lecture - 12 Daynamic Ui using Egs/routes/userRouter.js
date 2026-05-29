// Core Modiles
const path = require("path");


//External modules
const express = require('express');
const userRouter =  express.Router();

// local Modiles
// const rootDir =  require('../Utils/pathUtil');
const {registeredHome} = require('./hostRouter');

// this meddliwear for aribin home page
userRouter.get("/",(req, res , next) =>{
  console.log(registeredHome );
res.render('home', {registeredHome: registeredHome});

});

module.exports= userRouter;