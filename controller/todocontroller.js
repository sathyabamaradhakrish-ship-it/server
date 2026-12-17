const Todo = require('../model/todo');

const todocontroller = {
    getAllTodos: async (request, response) => {
            const todos = await Todo.find();

            console.log(todos);

            response.json(todos);
        } 
    }

module.exports = todocontroller;