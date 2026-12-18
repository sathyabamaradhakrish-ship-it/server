const Todo = require('../model/todo');

const todocontroller = {
    getAllTodos: async (request, response) => {
        try {
            //get the todos from the databases
            const todos = await Todo.find();

            console.log(todos);

            response.status(200).json(todos);
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    },
        getTodoByID:async(request,response)=>{
            try{
                const{id}=request.params
                const todo=await Todo.findById(id);
                response.status(200).json(todo);
            }catch(error){
             response.status(500).json({ message: error.message });   
            }
        },
        createTodo:async(request,response)=>{
            try{
                const{title,description,isDone}=request.body;
                const newTodo=new Todo({
                    title,
                    description,
                    isDone
                });
                const todo=await newTodo.save();
                response.status(200).json(todo);
            }catch(error){
             response.status(500).json({ message: error.message });   
            }
        },
        updateTodo:async(request,response)=>{
            try{
                const {id}=request.params;
                const{title,description,isDone}=request.body;
                const updateTodo=await Todo.findByIdAndUpdate(id,{
                    title,
                    description,
                    isDone
                },{new:true});
                response.status(200).json(updateTodo);
            }catch(error){
             response.status(500).json({ message: error.message });   
            }
        },
        deleteTodo:async(request,response)=>{
            try{
                const {id}=request.params;
                await Todo.findByIdAndDelete(id);
                response.status(200).json({'message':'TodoDelete'})
            }catch{
                response.status(500).json({'message':'error in deleted msg'})
            }
        }
};


module.exports = todocontroller;