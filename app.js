import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import TodoModel from "./models/todo.js";

const app = express() 

app.use(cors()) 
app.use(express.json())

const URI = `mongodb+srv://admin:admin@cluster0.1h1wvx4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

const PORT = 5000 ;
mongoose.connect(URI)

app.get('/get',(req, res) =>{
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err.message)) 
});

app.put('/update/:id', (req , res) => {
    const {id} = req.params;
    TodoModel.findByIdAndUpdate({_id : id}, { done: true })
    .then(result => res.json(result))
    .catch(err => res.json(err.message))    
});

app.delete('/delete/:id', (req , res) => {
    const {id} = req.params;
    TodoModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.json(err.message))    
});

app.post('/add',(req, res) =>{
    const task = req.body.task;
    TodoModel.create({
        task:task
    }).then(result =>res.json(result))
    .catch( err => res.json(err.message))
});

app.listen(PORT,() =>{
    console.log(`server running on http://localhost:${PORT}`)
});