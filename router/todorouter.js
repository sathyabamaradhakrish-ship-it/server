const express = require('express');
const todocontroller = require('../controller/todocontroller');  
const todorouter = express.Router();

todorouter.get('/', todocontroller.getAllTodos);
todorouter.get('/:id', todocontroller.getTodoByID);
todorouter.post('/', todocontroller.createTodo);
todorouter.put('/:id', todocontroller.updateTodo);
todorouter.delete('/:id', todocontroller.deleteTodo);

module.exports = todorouter;