const express = require('express');
const { getAllTodos } = require('../controller/todocontroller');

const todorouter = express.Router();

todorouter.get('/', getAllTodos);

module.exports = todorouter;