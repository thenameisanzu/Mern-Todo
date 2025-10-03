const Todo = require("../model/todo.model");

exports.getTodos = async (req, res) => {
    try {
        const todos = (await Todo.find()).sort({ createdAt: -1 });
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({ message: "Error fetching todos", error: error.message});

    }
};

exports.createTodo = async (req, res) => {
    const { title, dueDate} = req.body;

    if (!title) {
        return res.status(400).json ({message: "Title is required to create  a todo"});

    }
    try {
        const newTodo = new Todo ({ title, dueDate});
        
        await newTodo.save();

        res.status(201).json(newTodo);

    } catch (error) {
        res.status(500).json ({message: "Error creating todo", error: error})
    }
};

exports.updateTodo = async (req,res) => {
    const {id}= req.params;

    const { title, isCompleted, dueDate} = req.body;

    try {
        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            {$set: { title, isCompleted, dueDate}},
            { new: true, runValidators: true}
        );
    }

}