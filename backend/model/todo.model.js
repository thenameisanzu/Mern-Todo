const mongoose = require ("mongoose");

const TodoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required for a todo item"],
        trim: true, //remove whitespace from both ends of the string
        maxlength: [100, "Title can't be more than 100 characters"]

    },

    //A flag to indicate whether teh task has been completed or not.
    isCompleted: {
        type: Boolean,
        default: false //new tasks are uncomplted by default

    },

    dueDate: {
        type: Date,
        default: null
    },

}, { timestamps: true});

const Todo = mongoose.model("Todo", TodoSchema);

module.exports = Todo;
