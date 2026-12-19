const express=require('express');
const authrouter=express.Router();
const { registeruser } = require('../controller/authcontroller');
authrouter.post('/register', registeruser);
module.exports=authrouter;