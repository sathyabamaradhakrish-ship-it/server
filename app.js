const express=require('express');
const todorouter = require('./todorouter');
const comment=require('./comment');
const app=express();
app.use('/todos',todorouter);
app.use('/comments',comment);
module.exports=app;