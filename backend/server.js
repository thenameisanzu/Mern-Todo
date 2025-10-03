const express = require ("express");
const mongoose = require ("mongoose");
const cors = require ("cors");
require ("dotenv").config()

const app = express();
const PORT = process.env.PORT || 5000;

const uri = process.env.MONGO_URI;

mongoose.connect(uri)
.then (() => console.log("mongodb connection established succcessfully"))
.catch (err => console.error ("mongodb connection error", err));

app.use(cors({
    origin : process.env.CLIENT_URL || "http:localhost:3000",
    methods: "GET,HEAD,PUT, PATCH, POST, DELETE",
    credentials: true,
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("To-Do App backend is running");

});


const todoRouter = require("./routes/todo.routes");
app.use("/api/todos", todoRouter);

app.listen (PORT, ()=>{
    console.log("Server is running on port: ${PORT}");
});