const express=require('express');
const todorouter = require('./router/todorouter');
const comment=require('./comment');
const app=express();
app.use('/todo',todorouter);
app.use('/comments',comment);
module.exports=app;