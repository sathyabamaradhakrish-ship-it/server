const Todo = require('../model/todo');

const todocontroller = {
    getAllTodos: async (request, response) => {
        try {
            //get the todos from the databases
            const todos = await Todo.find();

            console.log(todos);

            response.json(todos);
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    }
};

module.exports = todocontroller;