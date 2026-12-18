const express=require('express');
const todorouter = require('./router/todorouter');
const comment=require('./comment');
const { getAllTodos } = require('./controller/todocontroller');
const app=express();
app.use(express.json()); 
app.use('/todos',todorouter);
app.use('/comments',comment);
module.exports=app;