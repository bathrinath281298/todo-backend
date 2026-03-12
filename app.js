const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let todos = [];

app.get("/todo", (req,res)=>{
 res.json(todos);
});

app.post("/todo",(req,res)=>{
 const todo={
  id: Date.now(),
  task:req.body.task
 };
 todos.push(todo);
 res.json(todo);
});

app.put("/todo/:id",(req,res)=>{
 const id=parseInt(req.params.id);
 const todo=todos.find(t=>t.id===id);
 if(todo){
   todo.task=req.body.task;
   res.json(todo);
 }
});

app.delete("/todo/:id",(req,res)=>{
 const id=parseInt(req.params.id);
 todos=todos.filter(t=>t.id!==id);
 res.send("Deleted");
});

app.listen(3000,()=>{
 console.log("Server running on port 3000");
});
