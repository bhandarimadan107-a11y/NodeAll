// Core Modiles
const path = require("path");


//External modules
const express = require('express');
const userRouter =  express.Router();

// local Modiles
// const rootDir =  require('../Utils/pathUtil');

// this meddliwear for aribin home page
userRouter.get("/",(req, res , next) =>{
res.render('home', {});

});

module.exports= userRouter;